using UnityEngine;

public class GameManager : MonoBehaviour
{
    public static GameManager Instance { get; private set; }

    [Header("Core Managers")]
    [SerializeField] public WalletManager wallet;
    [SerializeField] public ArrowFlowManager arrowFlow;
    [SerializeField] public AudioManager audioManager;

    [Header("Gameplay Managers")]
    [SerializeField] public ReceptionManager reception;
    [SerializeField] public DoctorCounterManager doctor;
    [SerializeField] public MedicineDeliveryManager medicineDelivery;
    [SerializeField] public TreatmentAreaManager treatmentArea;
    [SerializeField] public EmergencyRoomManager emergencyRoom;

    [Header("Waiting / Queue Managers")]
    [SerializeField] public PreDoctorWaitingManager preDoctorWaiting;
    [SerializeField] public PreEmergencyWaitingManager preEmergencyWaiting;

    [Header("UI / Presentation")]
    [SerializeField] public PlayerMedicinePanel playerMedicinePanel;
    [SerializeField] public PlayerAnimationController playerAnimation;
    [SerializeField] public TutorialPanelController tutorialPanel;
    [SerializeField] public GameCompletionManager gameCompletion;

    [Header("Dual Instance References (Multiple Objects in Scene)")]
    [SerializeField] public PatientController patient1;
    [SerializeField] public PatientController patient2;
    [SerializeField] public BuildingUnlockManager doctorUnlockManager;
    [SerializeField] public BuildingUnlockManager emergencyUnlockManager;
    [SerializeField] public CapsuleManager normalCapsuleCounter;
    [SerializeField] public CapsuleManager emergencyCapsuleCounter;
    [SerializeField] public PatientAnimationController patientAnimation1;
    [SerializeField] public PatientAnimationController patientAnimation2;

    private void Awake()
    {
        Instance = this;
    }

    private void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }
}