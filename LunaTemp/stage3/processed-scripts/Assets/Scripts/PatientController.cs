using UnityEngine;

public class PatientController : MonoBehaviour
{
    [SerializeField] private bool isEmergencyPatient;
    public bool IsEmergencyPatient => isEmergencyPatient;

    [SerializeField] private float moveSpeed = 2.5f;
    [SerializeField] private float exitMoveSpeed = 4f;
    [SerializeField] private float rotationSpeed = 10f;

    [SerializeField] private PatientAnimationController animationController;
    public PatientAnimationController AnimationController => animationController;

    [SerializeField] private float waitingChairYRotation = 180f;
    [SerializeField] private float checkupChairYRotation = 90f;
    [SerializeField] private float treatmentChairYRotation = 0f;
    [SerializeField] private float preDoctorQueueYRotation = 90f;
    [SerializeField] private float emergencyQueueYRotation = 90f;

    public bool LockRotation { get; set; }

    private enum PatientState
    {
        None, Reception, PreDoctorQueue, CheckupChair,
        WaitingChair, TreatmentChair, EmergencyQueue, EmergencyBed, Exit
    }

    private PatientState _state;
    private Transform _targetPoint;
    private bool _isMoving;
    private float _currentMoveSpeed;

    private Transform[] _pathPoints;
    private int _pathIndex;
    private bool _isOnPath;
    private PatientState _pendingFinalState;

    private Transform[] _exitWaypoints;
    private int _exitWaypointIndex;
    private System.Action<PatientController> _onExitComplete;

    private Vector3 _waitSpotPosition;
    private bool _usingWaitSpotVector;

    // Cached rotation targets — avoids Quaternion.Euler allocation every LateUpdate frame
    private Quaternion _waitingChairRot;
    private Quaternion _checkupChairRot;
    private Quaternion _treatmentChairRot;
    private Quaternion _preDoctorQueueRot;
    private Quaternion _emergencyQueueRot;

    private Transform _transform;

    private TreatmentAreaManager _assignedTreatmentArea;
    public void SetAssignedTreatmentArea(TreatmentAreaManager area) => _assignedTreatmentArea = area;

    private void Awake()
    {
        _transform = transform;
        _currentMoveSpeed = moveSpeed;

        // Pre-bake all rotation targets once
        _waitingChairRot = Quaternion.Euler(0f, waitingChairYRotation, 0f);
        _checkupChairRot = Quaternion.Euler(0f, checkupChairYRotation, 0f);
        _treatmentChairRot = Quaternion.Euler(0f, treatmentChairYRotation, 0f);
        _preDoctorQueueRot = Quaternion.Euler(0f, preDoctorQueueYRotation, 0f);
        _emergencyQueueRot = Quaternion.Euler(0f, emergencyQueueYRotation, 0f);
    }

    private void Update()
    {
        if (!_isMoving) return;
        if (_usingWaitSpotVector) { MoveToVector3(); return; }
        if (_targetPoint != null) MoveToTarget();
    }

    private void LateUpdate()
    {
        if (LockRotation || _isMoving) return;

        Quaternion targetRot = _transform.rotation;
        switch (_state)
        {
            case PatientState.CheckupChair: targetRot = _checkupChairRot; break;
            case PatientState.WaitingChair: targetRot = _waitingChairRot; break;
            case PatientState.TreatmentChair: targetRot = _treatmentChairRot; break;
            case PatientState.PreDoctorQueue: targetRot = _preDoctorQueueRot; break;
            case PatientState.EmergencyQueue: targetRot = _emergencyQueueRot; break;
            default: return;
        }

        if (_transform.rotation != targetRot)
            _transform.rotation = targetRot;
    }

    public void ForceRotation(Vector3 eulerAngles) =>
        _transform.rotation = Quaternion.Euler(eulerAngles);

    private void MoveToTarget()
    {
        Vector3 pos = _transform.position;
        Vector3 targetXZ = new Vector3(_targetPoint.position.x, pos.y, _targetPoint.position.z);
        Vector3 dir = targetXZ - pos;
        float sqrDist = dir.sqrMagnitude;
        float step = _currentMoveSpeed * Time.deltaTime;

        if (sqrDist <= step * step || sqrDist < 0.0025f)
        {
            _transform.position = targetXZ;
            PrepareToArrive();
            return;
        }

        if (!LockRotation && sqrDist > 0.0001f)
        {
            Quaternion targetRot = Quaternion.LookRotation(dir);
            _transform.rotation = Quaternion.RotateTowards(
                _transform.rotation, targetRot, rotationSpeed * 60f * Time.deltaTime);
        }

        _transform.position = Vector3.MoveTowards(pos, targetXZ, step);
    }

    private void MoveToVector3()
    {
        Vector3 pos = _transform.position;
        Vector3 target = new Vector3(_waitSpotPosition.x, pos.y, _waitSpotPosition.z);
        Vector3 dir = target - pos;
        float sqrDist = dir.sqrMagnitude;
        float step = _currentMoveSpeed * Time.deltaTime;

        if (sqrDist <= step * step || sqrDist < 0.0025f)
        {
            _transform.position = target;
            _usingWaitSpotVector = false;
            _isMoving = false;
            Arrived();
            return;
        }

        if (!LockRotation && sqrDist > 0.0001f)
        {
            Quaternion targetRot = Quaternion.LookRotation(dir);
            _transform.rotation = Quaternion.RotateTowards(
                _transform.rotation, targetRot, rotationSpeed * 60f * Time.deltaTime);
        }

        _transform.position = Vector3.MoveTowards(pos, target, step);
    }

    private void PrepareToArrive()
    {
        _isMoving = false;

        if (_isOnPath && _pathIndex < _pathPoints.Length - 1)
        {
            _pathIndex++;
            _targetPoint = _pathPoints[_pathIndex];
            _isMoving = true;
            return;
        }

        _targetPoint = null;
        if (_isOnPath) { _isOnPath = false; _state = _pendingFinalState; }
        Arrived();
    }

    private void Arrived()
    {
        if (animationController == null) return;

        switch (_state)
        {
            case PatientState.None:
                animationController.PlayIdle();
                break;
            case PatientState.Reception:
                GameManager.Instance.reception?.PatientReachedReception(this);
                break;
            case PatientState.PreDoctorQueue:
                _transform.rotation = _preDoctorQueueRot;
                animationController.PlayIdle();
                GameManager.Instance.preDoctorWaiting?.PatientArrived(this);
                break;
            case PatientState.CheckupChair:
                _transform.rotation = _checkupChairRot;
                animationController.SitOnChair();
                GameManager.Instance.doctor?.PatientReadyAtCheckup(this);
                break;
            case PatientState.WaitingChair:
                _transform.rotation = _waitingChairRot;
                animationController.SitOnChair();
                break;
            case PatientState.TreatmentChair:
                _transform.rotation = _treatmentChairRot;
                animationController.SitOnChair();
                _assignedTreatmentArea?.PatientReachedTreatmentChair();
                break;
            case PatientState.EmergencyQueue:
                _transform.rotation = _emergencyQueueRot;
                animationController.PlayIdle();
                GameManager.Instance.preEmergencyWaiting?.PatientArrived(this);
                break;
            case PatientState.EmergencyBed:
                break;
            case PatientState.Exit:
                HandleExitArrival();
                break;
        }
    }

    private void HandleExitArrival()
    {
        if (Time.timeScale == 0f) return;

        if (_exitWaypoints != null && _exitWaypointIndex < _exitWaypoints.Length - 1)
        {
            _exitWaypointIndex++;
            _targetPoint = _exitWaypoints[_exitWaypointIndex];
            _isMoving = true;
        }
        else
        {
            _onExitComplete?.Invoke(this);
            gameObject.SetActive(false);
        }
    }

    public void GoToReceptionCounter(Transform point) { StartMove(PatientState.Reception, point); animationController.PlayWalk(); }
    public void GoToQueueSpot(Transform point) { StartMove(PatientState.None, point); animationController.PlayWalk(); }
    public void GoToCheckupChair(Transform point) { StartMove(PatientState.CheckupChair, point); animationController.PlayWalk(); }
    public void GoToWaitingChair(Transform point) { StartMove(PatientState.WaitingChair, point); animationController.PlayWalk(); }
    public void GoToTreatmentChair(Transform point) { StartMove(PatientState.TreatmentChair, point); animationController.PlayWalk(); }
    public void GoToEmergencyQueue(Transform point) { StartMove(PatientState.EmergencyQueue, point); animationController.PlayWalk(); }

    public void GoToWaitSpot([Bridge.Ref] Vector3 position, [Bridge.Ref] Quaternion rotation, bool isEmergencyLobby = false)
    {
        if (!_isMoving)
        {
            float dx = _transform.position.x - position.x;
            float dz = _transform.position.z - position.z;
            if (dx * dx + dz * dz < 0.0025f) return;
        }
        _isOnPath = false;
        _usingWaitSpotVector = true;
        _state = isEmergencyLobby ? PatientState.EmergencyQueue : PatientState.PreDoctorQueue;
        _currentMoveSpeed = moveSpeed;
        _waitSpotPosition = position;
        _isMoving = true;
        animationController.PlayWalk();
    }

    public void SendToChairViaWaypoint(Transform waypoint, Transform chair, bool isCheckup)
    {
        _currentMoveSpeed = moveSpeed;
        _pendingFinalState = isCheckup ? PatientState.CheckupChair : PatientState.WaitingChair;
        _usingWaitSpotVector = false;

        if (waypoint != null)
        {
            _pathPoints = new Transform[] { waypoint, chair };
            _pathIndex = 0;
            _isOnPath = true;
            _state = PatientState.None;
            _targetPoint = _pathPoints[0];
        }
        else
        {
            _isOnPath = false;
            _state = _pendingFinalState;
            _targetPoint = chair;
        }
        _isMoving = true;
        animationController.PlayWalk();
    }

    public void SendToSeatViaPath(Transform doorWaypoint, Transform midWaypoint,
        Transform finalSeat, bool isCheckupChair)
    {
        _pathPoints = new Transform[] { doorWaypoint, midWaypoint, finalSeat };
        _pathIndex = 0;
        _isOnPath = true;
        _usingWaitSpotVector = false;
        _currentMoveSpeed = moveSpeed;
        _pendingFinalState = isCheckupChair ? PatientState.CheckupChair : PatientState.WaitingChair;
        _state = PatientState.None;
        _targetPoint = _pathPoints[0];
        _isMoving = true;
        animationController.PlayWalk();
    }

    public void LeaveViaWaypoints(Transform[] waypoints, System.Action<PatientController> onComplete)
    {
        if (waypoints == null || waypoints.Length == 0) return;

        _exitWaypoints = waypoints;
        _exitWaypointIndex = 0;
        _onExitComplete = onComplete;
        _isOnPath = false;
        _usingWaitSpotVector = false;
        _state = PatientState.Exit;
        _currentMoveSpeed = exitMoveSpeed;
        _targetPoint = _exitWaypoints[0];
        _isMoving = true;
        animationController?.PlayWalkAfterTreatment();
    }

    public void WalkToPointDirect(Transform point)
    {
        if (point == null) return;
        _isOnPath = false;
        _usingWaitSpotVector = false;
        _state = PatientState.EmergencyBed;
        _currentMoveSpeed = moveSpeed;
        _targetPoint = point;
        _isMoving = true;
        animationController?.PlayWalk();
    }

    public void WalkToPointDirectNoAnim(Transform point)
    {
        if (point == null) return;
        _isOnPath = false;
        _usingWaitSpotVector = false;
        _state = PatientState.EmergencyBed;
        _currentMoveSpeed = moveSpeed;
        _targetPoint = point;
        _isMoving = true;
    }

    private void StartMove(PatientState state, Transform point)
    {
        _isOnPath = false;
        _usingWaitSpotVector = false;
        _state = state;
        _currentMoveSpeed = moveSpeed;
        _targetPoint = point;
        _isMoving = true;
    }

    public bool IsMoving => _isMoving;
}