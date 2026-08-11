using System.Collections;
using UnityEngine;

public class TreatmentAreaManager : MonoBehaviour
{
    [SerializeField] private Transform chairTarget;
    public Transform ChairTarget => chairTarget;

    [SerializeField] private Collider areaTrigger;
    [SerializeField] private float armProximityRadius = 2f;

    [SerializeField] private GameObject capsulePanel;
    [SerializeField] private ParticleSystem treatmentVFX;
    [SerializeField] private float vfxYOffset = 1f;

    [SerializeField] private Transform exitWaypoint0;
    [SerializeField] private Transform exitWaypoint1;
    [SerializeField] private Transform exitWaypoint2;

    private PatientController _assignedPatient;
    private float _armProximitySqr;

    public bool IsOccupied { get; private set; }
    public bool playerInsideTrigger;
    private bool _patientReachedChair;
    private bool _deliveryInProgress;

    private Transform[] _exitPath;
    private Transform _vfxTransform;

    private readonly System.Action<PatientController> _onPatientExitComplete =
        p => { if (p != null) p.gameObject.SetActive(false); };

    private DoctorCounterManager DoctorCounter => GameManager.Instance?.doctor;
    private MedicineDeliveryManager MedicineDelivery => GameManager.Instance?.medicineDelivery;
    private PlayerMedicinePanel MedicinePanel => GameManager.Instance?.playerMedicinePanel;
    private AudioManager Audio => GameManager.Instance?.audioManager;
    private TutorialPanelController TutorialPanel => GameManager.Instance?.tutorialPanel;

    private void Awake()
    {
        _armProximitySqr = armProximityRadius * armProximityRadius;
        _vfxTransform = treatmentVFX != null ? treatmentVFX.transform : null;

        int count = (exitWaypoint0 != null ? 1 : 0)
                  + (exitWaypoint1 != null ? 1 : 0)
                  + (exitWaypoint2 != null ? 1 : 0);
        if (count > 0)
        {
            _exitPath = new Transform[count];
            int i = 0;
            if (exitWaypoint0 != null) _exitPath[i++] = exitWaypoint0;
            if (exitWaypoint1 != null) _exitPath[i++] = exitWaypoint1;
            if (exitWaypoint2 != null) _exitPath[i] = exitWaypoint2;
        }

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
        if (!IsOccupied || !_patientReachedChair || _deliveryInProgress || CapsuleManager.Count <= 0) return;

        playerInsideTrigger = true;
        CompleteDelivery();
    }

    private void OnTriggerExit(Collider other)
    {
        playerInsideTrigger = false;
    }

    public void RegisterDelivery(PatientController patient)
    {
        _assignedPatient = patient;
        IsOccupied = true;
        _patientReachedChair = false;
        _deliveryInProgress = false;
        playerInsideTrigger = false;
        if (capsulePanel != null) capsulePanel.SetActive(false);
        if (areaTrigger != null) areaTrigger.enabled = false;
        if (patient != null) patient.SetAssignedTreatmentArea(this);
    }

    public void PatientReachedTreatmentChair()
    {
        if (!IsOccupied || _assignedPatient == null || _patientReachedChair) return;
        _patientReachedChair = true;
        ArmDelivery();
    }

    public void ArmDelivery()
    {
        if (!IsOccupied || _assignedPatient == null || !_patientReachedChair) return;

        if (capsulePanel != null) capsulePanel.SetActive(true);
        if (areaTrigger != null) areaTrigger.enabled = true;

        if (CapsuleManager.Count > 0 && playerInsideTrigger)
            CompleteDelivery();
    }

    private void CompleteDelivery()
    {
        if (!IsOccupied || _deliveryInProgress) return;
        _deliveryInProgress = true;
        playerInsideTrigger = false;
        StartCoroutine(FinishAfterFrame());
    }

    private IEnumerator FinishAfterFrame()
    {
        yield return null;

        if (capsulePanel != null) capsulePanel.SetActive(false);

        if (_vfxTransform != null && chairTarget != null && treatmentVFX != null)
        {
            _vfxTransform.position = new Vector3(
                chairTarget.position.x,
                chairTarget.position.y + vfxYOffset,
                chairTarget.position.z);
            treatmentVFX.gameObject.SetActive(true);
            treatmentVFX.Play();
        }

        Audio?.PlayTreatmentCompleteSound();

        CapsuleManager.RemoveMedicine();
        MedicinePanel?.HideAfterDelivery();

        PatientController completed = _assignedPatient;
        if (DoctorCounter != null)
        {
            DoctorCounter.FreeTreatmentChair(completed);
            DoctorCounter.OnTreatmentDeliveryCompleted();
        }
        SendPatientOut(completed);
        MedicineDelivery?.OnDeliveryComplete(completed);

        IsOccupied = false;
        _patientReachedChair = false;
        _deliveryInProgress = false;
        _assignedPatient = null;
        playerInsideTrigger = false;
        if (areaTrigger != null) areaTrigger.enabled = false;

        TutorialPanel?.ShowStep();
        if (DoctorCounter != null) DoctorCounter.OnTreatmentComplete();
    }

    private void SendPatientOut(PatientController patient)
    {
        if (patient == null) return;
        if (_exitPath != null)
            patient.LeaveViaWaypoints(_exitPath, _onPatientExitComplete);
        else
            patient.gameObject.SetActive(false);
    }

    public Transform GetNextOccupiedChairTarget() => IsOccupied ? chairTarget : null;
}