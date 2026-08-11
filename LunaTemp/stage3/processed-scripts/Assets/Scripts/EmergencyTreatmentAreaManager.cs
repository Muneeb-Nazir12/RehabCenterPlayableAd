using System.Collections;
using UnityEngine;

public class EmergencyTreatmentAreaManager : MonoBehaviour
{
    [SerializeField] private Transform player;
    [SerializeField] private Collider areaTrigger;
    [SerializeField] private GameObject capsulePanel;
    [SerializeField] private float armProximityRadius = 2f;

    [SerializeField] private ParticleSystem treatmentVFX;
    [SerializeField] private Transform bedTarget;
    [SerializeField] private float vfxYOffset = 1f;

    [SerializeField] private float deliveryAcceptDelay = 1.5f;

    private PatientController _assignedPatient;
    public bool IsOccupied { get; private set; }
    public bool playerInsideTrigger;

    private bool _didSuppressArrow;
    private bool _patientReachedBed;
    private bool _isReady;
    private float _armProximitySqr;
    private GameObject _playerGO;
    private WaitForSeconds _waitDeliveryAccept;

    private ArrowFlowManager ArrowFlow => GameManager.Instance?.arrowFlow;
    private EmergencyRoomManager EmergencyRoom => GameManager.Instance?.emergencyRoom;
    private MedicineDeliveryManager MedicineDelivery => GameManager.Instance?.medicineDelivery;
    private PlayerMedicinePanel MedicinePanel => GameManager.Instance?.playerMedicinePanel;
    private AudioManager Audio => GameManager.Instance?.audioManager;
    private TutorialPanelController TutorialPanel => GameManager.Instance?.tutorialPanel;

    private void Awake()
    {
        _armProximitySqr = armProximityRadius * armProximityRadius;
        _waitDeliveryAccept = new WaitForSeconds(deliveryAcceptDelay);

        if (player != null) _playerGO = player.gameObject;

        if (areaTrigger != null) areaTrigger.enabled = false;
        if (capsulePanel != null) capsulePanel.SetActive(false);

        if (treatmentVFX != null)
        {
            treatmentVFX.Stop();
            treatmentVFX.gameObject.SetActive(false);
        }
    }

    private void OnTriggerEnter(Collider other)
    {
        if (!IsPlayer(other) || !IsOccupied || !_patientReachedBed || !_isReady || CapsuleManager.Count <= 0) return;
        playerInsideTrigger = true;
        SuppressArrow();
        CompleteDelivery();
    }

    private void OnTriggerExit(Collider other)
    {
        if (!IsPlayer(other)) return;
        playerInsideTrigger = false;
        RestoreArrow();
    }

    private void CompleteDelivery()
    {
        if (!IsOccupied) return;
        playerInsideTrigger = false;
        StartCoroutine(FinishAfterFrame());
    }

    private IEnumerator FinishAfterFrame()
    {
        yield return null;

        if (capsulePanel != null) capsulePanel.SetActive(false);

        if (treatmentVFX != null && bedTarget != null)
        {
            treatmentVFX.transform.position = new Vector3(
                bedTarget.position.x,
                bedTarget.position.y + vfxYOffset,
                bedTarget.position.z);
            treatmentVFX.gameObject.SetActive(true);
            treatmentVFX.Clear();
            treatmentVFX.Play();
        }

        Audio?.PlayTreatmentCompleteSound();
        CapsuleManager.RemoveMedicine();
        MedicinePanel?.HideAfterDelivery();

        EmergencyRoom?.OnCapsuleDelivered(_assignedPatient);
        MedicineDelivery?.OnDeliveryComplete(_assignedPatient);

        IsOccupied = false;
        _patientReachedBed = false;
        _isReady = false;
        _assignedPatient = null;
        if (areaTrigger != null) areaTrigger.enabled = false;

        TutorialPanel?.ShowStep();

        RestoreArrow();
    }

    public void RegisterDelivery(PatientController patient)
    {
        _assignedPatient = patient;
        IsOccupied = true;
        _patientReachedBed = false;
        _isReady = false;
        _didSuppressArrow = false;
        if (capsulePanel != null) capsulePanel.SetActive(false);
    }

    public void ArmDelivery()
    {
        _patientReachedBed = true;
        if (capsulePanel != null) capsulePanel.SetActive(true);
        if (areaTrigger != null) areaTrigger.enabled = true;
        StartCoroutine(ReadyAfterDelay());
    }

    private IEnumerator ReadyAfterDelay()
    {
        yield return _waitDeliveryAccept;

        if (!IsOccupied || !_patientReachedBed) yield break;

        _isReady = true;

        if (CapsuleManager.Count <= 0) yield break;

        if (areaTrigger != null && player != null)
        {
            Vector3 triggerPos = areaTrigger.transform.position;
            Vector3 diff = player.position - triggerPos;
            if (!playerInsideTrigger && diff.sqrMagnitude <= _armProximitySqr)
            {
                playerInsideTrigger = true;
                SuppressArrow();
                CompleteDelivery();
            }
        }
    }

    private void SuppressArrow()
    {
        if (_didSuppressArrow || !IsOccupied) return;
        _didSuppressArrow = true;
        if (ArrowFlow != null) ArrowFlow.HideTemporarily();
    }

    private void RestoreArrow()
    {
        if (!_didSuppressArrow) return;
        _didSuppressArrow = false;
        if (ArrowFlow != null) ArrowFlow.Restore();
    }

    private bool IsPlayer(Collider other)
    {
        if (other == null || _playerGO == null) return false;
        return other.gameObject == _playerGO || other.transform.root.gameObject == _playerGO;
    }
}