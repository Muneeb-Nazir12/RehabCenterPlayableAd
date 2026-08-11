using System.Collections;
using UnityEngine;
using UnityEngine.UI;

public class DoctorCounterManager : MonoBehaviour
{
    [SerializeField] private float serveTime = 2f;
    public GameObject player;
    [SerializeField] private Collider doctorTrigger;
    [SerializeField] private GameObject greenCircle;
    [SerializeField] private GameObject whiteCircle;
    [SerializeField] private Image progressFillImage;
    [SerializeField] private CashBundle doctorCashBundle;

    [SerializeField] private Transform checkupChair;
    [SerializeField] private Transform treatmentChairPoint;

    public GameObject wardUnlockObject;

    [SerializeField] private BuildingUnlockManager emergencyBuilding;
    [SerializeField] private Transform doctorRoomCashBundleTarget;

    private bool _checkupChairOccupied;
    private PatientController _patientAtCheckup;
    private PatientController _currentPatient;
    private Coroutine _serveCoroutine;

    private bool _treatmentChairOccupied;
    private PatientController _treatmentPatient;

    private bool _playerInTrigger;
    private bool _isServing;
    private bool _isPaused;
    private float _currentServeTimer;

    public static bool HasActiveMedicineRequirement { get; private set; }

    public bool IsCheckupChairOccupied => _checkupChairOccupied;
    public int patientTreated;

    private bool _wardUnlocked;
    private int _treatmentDeliveriesCompleted;

    private ArrowFlowManager ArrowFlow => GameManager.Instance?.arrowFlow;
    private AudioManager Audio => GameManager.Instance?.audioManager;
    private WalletManager Wallet => GameManager.Instance?.wallet;
    private PlayerAnimationController PlayerAnim => GameManager.Instance?.playerAnimation;
    private PreDoctorWaitingManager PreDoctorWaiting => GameManager.Instance?.preDoctorWaiting;
    private TutorialPanelController TutorialPanel => GameManager.Instance?.tutorialPanel;
    private MedicineDeliveryManager MedicineDelivery => GameManager.Instance?.medicineDelivery;
    private PreEmergencyWaitingManager PreEmergencyWaiting => GameManager.Instance?.preEmergencyWaiting;
    private TreatmentAreaManager TreatmentArea => GameManager.Instance?.treatmentArea;

    private void Awake()
    {
        HasActiveMedicineRequirement = false;
        if (progressFillImage != null) progressFillImage.fillAmount = 0f;
    }

    private void OnTriggerEnter(Collider other)
    {
        if (other == null || other.gameObject != player) return;

        _playerInTrigger = true;
        ShowGreenCircle();
        PlayerAnim?.SetAtDoctor(true);

        if (_isPaused && _currentPatient != null)
            ResumeServe();
        else if (!_isServing)
            TryServeNext();
    }

    private void OnTriggerExit(Collider other)
    {
        if (other == null || other.gameObject != player) return;

        _playerInTrigger = false;
        ShowWhiteCircle();
        PlayerAnim?.SetAtDoctor(false);

        if (_isServing)
            PauseServe();
    }

    public void ReserveCheckupChair() => _checkupChairOccupied = true;
    public Transform GetCheckupChairTransform() => checkupChair;

    public void PatientReadyAtCheckup(PatientController patient)
    {
        _patientAtCheckup = patient;
        if (patient != null && patient.AnimationController != null)
            patient.AnimationController.SitOnChair();

        var af = ArrowFlow;
        if (af != null)
        {
            var s = af.currentState;
            bool inLaterFlow =
                s == ArrowFlowManager.FlowState.PointToCapsuleCounter ||
                s == ArrowFlowManager.FlowState.PointToTreatmentChair ||
                s == ArrowFlowManager.FlowState.Done;

            if (!inLaterFlow) af.GoToDoctorRoomState();
        }

        if (_playerInTrigger && !_isServing && !_isPaused)
            TryServeNext();
    }

    private void TryServeNext()
    {
        if (_isServing || !_playerInTrigger || _patientAtCheckup == null) return;
        PatientController next = _patientAtCheckup;
        _patientAtCheckup = null;
        _isPaused = false;
        BeginServe(next);
    }

    private void BeginServe(PatientController patient)
    {
        _currentPatient = patient;
        _isServing = true;
        _isPaused = false;
        _currentServeTimer = 0f;
        if (patient != null && patient.AnimationController != null)
            patient.AnimationController.SitOnChair();
        if (progressFillImage != null) progressFillImage.fillAmount = 0f;
        _serveCoroutine = StartCoroutine(ServeCoroutine());
    }

    private void PauseServe()
    {
        if (_serveCoroutine != null) { StopCoroutine(_serveCoroutine); _serveCoroutine = null; }
        _isServing = false;
        _isPaused = true;
        _currentServeTimer = 0f;
        if (progressFillImage != null) progressFillImage.fillAmount = 0f;
    }

    private void ResumeServe()
    {
        if (!_isPaused || _currentPatient == null) return;
        _isPaused = false;
        _isServing = true;
        _serveCoroutine = StartCoroutine(ServeCoroutine());
    }

    private IEnumerator ServeCoroutine()
    {
        if (!_playerInTrigger) { PauseServe(); yield break; }

        float invServeTime = serveTime > 0f ? 1f / serveTime : 1f;

        while (_currentServeTimer < serveTime)
        {
            if (!_playerInTrigger) { PauseServe(); yield break; }
            _currentServeTimer += Time.deltaTime;
            if (progressFillImage != null)
                progressFillImage.fillAmount = _currentServeTimer * invServeTime;
            yield return null;
        }

        if (progressFillImage != null) progressFillImage.fillAmount = 0f;
        Audio?.PlayServingSound();

        PatientController served = _currentPatient;
        patientTreated++;
        _currentPatient = null;
        _isServing = false;
        _isPaused = false;
        _currentServeTimer = 0f;
        _serveCoroutine = null;

        if (served != null) served.transform.rotation = Quaternion.identity;

        doctorCashBundle?.AddCashRow();
        Wallet?.AddXP(WalletManager.XP_DOCTOR_SERVE);

        _checkupChairOccupied = false;
        PreDoctorWaiting?.OnCheckupChairFreed();

        if (served != null)
        {
            if (served.IsEmergencyPatient)
                PreEmergencyWaiting?.EnqueuePatient(served);
            else
                SendPatientToNormalTreatment(served);
        }

        TutorialPanel?.ShowStep();

        if (!_wardUnlocked) UpdateArrowAfterServe();

        TryUnlockWard();

        if (_playerInTrigger) { ShowGreenCircle(); TryServeNext(); }
        else ShowWhiteCircle();
    }

    private void UpdateArrowAfterServe()
    {
        var af = ArrowFlow;
        if (af == null) return;

        if (CapsuleManager.Count < 1)
        {
            af.GoToCapsuleCounterState();
            af.ForceRestore();
            af.ShowCapsuleCounterMessage();
        }
        else
        {
            Transform targetChair = TreatmentArea?.GetNextOccupiedChairTarget();
            if (targetChair != null)
            {
                af.activeTreatmentChairTarget = targetChair;
                af.GoToTreatmentChairState();
                af.ForceRestore();
                af.ShowTreatmentChairMessage();
            }
        }
    }

    private void SendPatientToNormalTreatment(PatientController patient)
    {
        if (_treatmentChairOccupied || treatmentChairPoint == null || patient == null) return;
        _treatmentChairOccupied = true;
        _treatmentPatient = patient;
        patient.GoToTreatmentChair(treatmentChairPoint);
        MedicineDelivery?.RegisterTreatmentTarget(patient, 0);
        HasActiveMedicineRequirement = true;
    }

    public void FreeTreatmentChair(PatientController patient)
    {
        if (_treatmentPatient != patient) return;
        _treatmentPatient = null;
        _treatmentChairOccupied = false;
        HasActiveMedicineRequirement = false;
    }

    public void OnTreatmentDeliveryCompleted()
    {
        _treatmentDeliveriesCompleted++;
        TryUnlockWard();
    }

    public void OnTreatmentComplete()
    {
        var af = ArrowFlow;
        if (_wardUnlocked || af == null) return;

        if (patientTreated < 2)
        {
            af.GoToDoctorRoomState();
            af.ForceRestore();
            af.ShowDoctorRoomMessage();
        }
        else
        {
            TryUnlockWard();
        }
    }

    private void TryUnlockWard()
    {
        if (_wardUnlocked) return;
        if (_treatmentDeliveriesCompleted < 1 || patientTreated < 2) return;

        _wardUnlocked = true;
        if (wardUnlockObject != null) wardUnlockObject.SetActive(true);
        var af = ArrowFlow;
        if (af == null) return;
        float required = emergencyBuilding != null ? emergencyBuilding.UnlockCost : 200f;
        float money = Wallet != null ? Wallet.GetMoney() : 0f;

        if (money >= required)
        {
            af.GoToEmergencyUnlockPointState();
            af.ForceRestore();
            af.ShowEmergencyUnlockPointMessage();
        }
        else
        {
            af.SetDoctorCashBundleTarget(doctorRoomCashBundleTarget);
            af.ForceRestore();
        }
    }

    private void ShowGreenCircle() { if (greenCircle) greenCircle.SetActive(true); if (whiteCircle) whiteCircle.SetActive(false); }
    private void ShowWhiteCircle() { if (greenCircle) greenCircle.SetActive(false); if (whiteCircle) whiteCircle.SetActive(true); }
}