using System.Collections;
using UnityEngine;

public class EmergencyRoomManager : MonoBehaviour
{
    [SerializeField] private Transform bed0Point1_DoctorRoom;
    [SerializeField] private Transform bed0Point2_EREntry;
    [SerializeField] private Transform bed0Point3;
    [SerializeField] private Transform bed0Point4_LayTarget;
    [SerializeField] private Transform bed0Point5_Abnormal;
    [SerializeField] private Transform bed0Point6_GetUp;
    [SerializeField] private Transform bed0Point7_EREntry;
    [SerializeField] private EmergencyTreatmentAreaManager bedTreatmentArea;
    [SerializeField] private int bedSlotIndex = 2;

    private enum BedState { Free, PatientWalking, WaitingForCapsule, CapsuleDelivered }

    private BedState _bedState = BedState.Free;
    private PatientController _bedPatient;

    private WaitForSeconds _waitOneFrame;

    private ArrowFlowManager ArrowFlow => GameManager.Instance?.arrowFlow;
    private MedicineDeliveryManager MedicineDelivery => GameManager.Instance?.medicineDelivery;
    private TutorialPanelController TutorialPanel => GameManager.Instance?.tutorialPanel;
    private GameCompletionManager GameCompletion => GameManager.Instance?.gameCompletion;

    private void Awake()
    {
        _waitOneFrame = new WaitForSeconds(0.05f);
    }

    public bool HasFreeBed() => _bedState == BedState.Free;

    public void SendPatientToBed(PatientController patient)
    {
        if (_bedState != BedState.Free || patient == null) return;

        _bedState = BedState.PatientWalking;
        _bedPatient = patient;

        bedTreatmentArea?.RegisterDelivery(patient);
        MedicineDelivery?.RegisterTreatmentTarget(patient, bedSlotIndex);

        StartCoroutine(BedSequence(patient));
    }

    public void OnCapsuleDelivered(PatientController patient)
    {
        if (_bedPatient != patient || _bedState != BedState.WaitingForCapsule) return;
        _bedState = BedState.CapsuleDelivered;
        TutorialPanel?.ShowStep();
        StartCoroutine(AfterCapsuleSequence(patient));
    }

    private IEnumerator BedSequence(PatientController patient)
    {
        if (patient == null) yield break;
        yield return WalkTo(patient, bed0Point1_DoctorRoom);
        yield return WalkTo(patient, bed0Point2_EREntry);
        yield return WalkTo(patient, bed0Point3);
        yield return WalkTo(patient, bed0Point4_LayTarget);
        yield return _waitOneFrame;

        if (patient == null) yield break;
        patient.LockRotation = true;
        if (bed0Point5_Abnormal != null) patient.transform.position = bed0Point5_Abnormal.position;
        patient.ForceRotation(new Vector3(0f, -90f, 0f));
        if (patient.AnimationController != null) patient.AnimationController.PlayAbnormal();

        bedTreatmentArea?.ArmDelivery();
        _bedState = BedState.WaitingForCapsule;

        SetArrowForBed();
    }

    private IEnumerator AfterCapsuleSequence(PatientController patient)
    {
        if (patient == null) yield break;
        patient.LockRotation = true;
        if (bed0Point6_GetUp != null) patient.transform.position = bed0Point6_GetUp.position;
        patient.ForceRotation(new Vector3(0f, 270f, 0f));

        yield return _waitOneFrame;

        if (patient == null) yield break;
        if (patient.AnimationController != null) patient.AnimationController.PlayWalkAfterTreatment();
        patient.LockRotation = false;

        yield return _waitOneFrame;

        if (bed0Point7_EREntry != null && patient != null)
            yield return WalkToNoAnim(patient, bed0Point7_EREntry);

        ArrowFlow?.GoToDoneState();
        GameCompletion?.TriggerCompletion();

        if (CharacterMovement.instance != null && CharacterMovement.instance.joystick != null)
            CharacterMovement.instance.joystick.OnGameEnd();

        _bedState = BedState.Free;
        _bedPatient = null;

        if (patient != null) patient.gameObject.SetActive(false);
    }

    private void SetArrowForBed()
    {
        var af = ArrowFlow;
        if (af == null) return;

        if (CapsuleManager.Count > 0)
        {
            af.GoToEmergencyBedState();
            af.ForceRestore();
            af.ShowEmergencyBedMessage();
        }
        else
        {
            af.GoToEmergencyCapsuleState();
            af.ForceRestore();
            af.ShowEmergencyCapsuleMessage();
        }
    }

    private IEnumerator WalkTo(PatientController patient, Transform point)
    {
        if (patient == null || point == null) yield break;
        patient.WalkToPointDirect(point);
        while (patient != null && patient.IsMoving)
            yield return null;
    }

    private IEnumerator WalkToNoAnim(PatientController patient, Transform point)
    {
        if (patient == null || point == null) yield break;
        patient.WalkToPointDirectNoAnim(point);
        while (patient != null && patient.IsMoving)
            yield return null;
    }
}