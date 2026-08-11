using System;
using UnityEngine;
using UnityEngine.UI;

public class ArrowFlowManager : MonoBehaviour
{
    public enum FlowState
    {
        PointToReception,
        PointToCashBundle,
        PointToUnlockPoint,
        PointToDoctorRoom,
        PointToCapsuleCounter,
        PointToTreatmentChair,
        PointToEmergencyUnlockPoint,
        PointToEmergencyBed,
        PointToEmergencyCapsule,
        Done
    }

    public FlowState currentState = FlowState.PointToReception;
    public event Action<FlowState> OnFlowStateChanged;

    [Header("Arrow")]
    public GameObject arrowObject;
    public Transform playerTransform;
    public float distanceFromPlayer = 1.5f;
    public float heightOffset = 0.2f;
    public float modelRotationOffsetY = 0f;
    [SerializeField] private Renderer arrowRenderer;

    [SerializeField] private Text messageText;

    [Header("Targets")]
    public Transform receptionTarget;
    public Transform cashBundleTarget;
    public Transform unlockPointTarget;
    public Transform emergencyUnlockPointTarget;
    public Transform doctorRoomTarget;
    public Transform capsuleCounterTarget;
    public Transform emergencyCapsuleTarget;
    public Transform emergencyBedTarget;

    [HideInInspector] public Transform activeTreatmentChairTarget;

    private bool _doctorRoomUnlocked;
    private int _suppressCount;
    private Transform _trackedTarget;
    private bool _hasCustomCashTarget;
    private Transform _arrowTransform;

    private static readonly string[] Messages =
    {
        "Serve 2 Patients at Reception",
        "Collect Cash!",
        "Unlock the Doctor Room!",
        "Serve Patients at Doctor Counter",
        "Pick up the Capsule!",
        "Deliver Medicine to Patient!",
        "Unlock the Emergency Room!",
        "Deliver Medicine to Emergency Patient!",
        "Pick up Emergency Capsule!",
        ""
    };
    private string _currentMessage = "";
    private bool _arrowVisible;

    private static readonly Vector3 Up = Vector3.up;

    private void Start()
    {
        if (arrowObject != null)
        {
            _arrowTransform = arrowObject.transform;
            arrowObject.SetActive(true);
        }
        if (arrowRenderer != null) arrowRenderer.enabled = false;
        _arrowVisible = false;

        TransitionTo(FlowState.PointToReception);
    }

    private void LateUpdate()
    {
        if (!_arrowVisible || _trackedTarget == null || playerTransform == null || _arrowTransform == null) return;

        Vector3 playerPos = playerTransform.position;
        Vector3 direction = _trackedTarget.position - playerPos;
        direction.y = 0f;

        float sqrMag = direction.sqrMagnitude;
        if (sqrMag > 0.01f)
        {
            Vector3 dir = direction / Mathf.Sqrt(sqrMag);
            float yAngle = Mathf.Atan2(dir.x, dir.z) * Mathf.Rad2Deg;

            _arrowTransform.position = playerPos + dir * distanceFromPlayer + Up * heightOffset;
            _arrowTransform.rotation = Quaternion.Euler(90f, yAngle + modelRotationOffsetY, 180f);
        }
    }

    public void HideTemporarily()
    {
        _suppressCount++;
        HideArrowVisual();
    }

    public void Restore()
    {
        _suppressCount = Mathf.Max(0, _suppressCount - 1);
        if (_suppressCount == 0) RefreshArrow();
    }

    public void ForceRestore()
    {
        _suppressCount = 0;
        RefreshArrow();
    }

    public void SetDoctorCashBundleTarget(Transform doctorCashTarget)
    {
        _hasCustomCashTarget = true;
        currentState = FlowState.PointToCashBundle;
        _trackedTarget = doctorCashTarget;
        RefreshArrow();
        ShowMessage("Collect Cash!");
        OnFlowStateChanged?.Invoke(FlowState.PointToCashBundle);
    }

    public void OnCashCollected()
    {
        if (currentState != FlowState.PointToCashBundle) return;
        _hasCustomCashTarget = false;

        TransitionTo(_doctorRoomUnlocked
            ? FlowState.PointToEmergencyUnlockPoint
            : FlowState.PointToUnlockPoint);
    }

    public void OnDoctorRoomUnlocked()
    {
        if (_doctorRoomUnlocked) return;
        _doctorRoomUnlocked = true;
        TransitionTo(FlowState.PointToDoctorRoom);
    }

    public void GoToReceptionState() => TransitionTo(FlowState.PointToReception);
    public void GoToDoctorRoomState() => TransitionTo(FlowState.PointToDoctorRoom);
    public void GoToCashBundleState() => TransitionTo(FlowState.PointToCashBundle);
    public void GoToCapsuleCounterState() => TransitionTo(FlowState.PointToCapsuleCounter);
    public void GoToTreatmentChairState() => TransitionTo(FlowState.PointToTreatmentChair);
    public void GoToEmergencyUnlockPointState() => TransitionTo(FlowState.PointToEmergencyUnlockPoint);
    public void GoToEmergencyBedState() => TransitionTo(FlowState.PointToEmergencyBed);
    public void GoToEmergencyCapsuleState() => TransitionTo(FlowState.PointToEmergencyCapsule);
    public void GoToDoneState() => TransitionTo(FlowState.Done);

    public void ShowMessage(FlowState state)
    {
        int i = (int)state;
        if (i >= Messages.Length) return;
        string msg = Messages[i];
        if (msg == _currentMessage) return;
        _currentMessage = msg;
        if (messageText != null) messageText.text = msg;
    }

    public void ShowMessage(string text)
    {
        if (text == _currentMessage) return;
        _currentMessage = text;
        if (messageText != null) messageText.text = text;
    }

    public void ShowCashBundleMessage() => ShowMessage(FlowState.PointToCashBundle);
    public void ShowDoctorRoomMessage() => ShowMessage(FlowState.PointToDoctorRoom);
    public void ShowCapsuleCounterMessage() => ShowMessage(FlowState.PointToCapsuleCounter);
    public void ShowTreatmentChairMessage() => ShowMessage(FlowState.PointToTreatmentChair);
    public void ShowEmergencyUnlockPointMessage() => ShowMessage(FlowState.PointToEmergencyUnlockPoint);
    public void ShowEmergencyBedMessage() => ShowMessage(FlowState.PointToEmergencyBed);
    public void ShowEmergencyCapsuleMessage() => ShowMessage(FlowState.PointToEmergencyCapsule);

    private void TransitionTo(FlowState newState)
    {
        if (newState != FlowState.PointToCashBundle)
            _hasCustomCashTarget = false;

        FlowState previous = currentState;
        currentState = newState;
        UpdateTrackedTarget();
        RefreshArrow();

        if (newState != FlowState.Done)
            ShowMessage(newState);

        if (newState != previous)
            OnFlowStateChanged?.Invoke(newState);
    }

    private void UpdateTrackedTarget()
    {
        if (currentState == FlowState.PointToCashBundle && _hasCustomCashTarget) return;
        Transform t = TargetForState(currentState);
        if (t != null) _trackedTarget = t;
    }

    private void RefreshArrow()
    {
        if (currentState == FlowState.Done || _suppressCount > 0)
            HideArrowVisual();
        else
            ShowArrowVisual();
    }

    private void ShowArrowVisual()
    {
        if (arrowRenderer == null || _trackedTarget == null || _arrowVisible) return;
        _arrowVisible = true;
        arrowRenderer.enabled = true;
    }

    private void HideArrowVisual()
    {
        if (arrowRenderer == null || !_arrowVisible) return;
        _arrowVisible = false;
        arrowRenderer.enabled = false;
    }

    private Transform TargetForState(FlowState state)
    {
        switch (state)
        {
            case FlowState.PointToReception: return receptionTarget;
            case FlowState.PointToCashBundle: return cashBundleTarget;
            case FlowState.PointToUnlockPoint: return unlockPointTarget;
            case FlowState.PointToEmergencyUnlockPoint: return emergencyUnlockPointTarget;
            case FlowState.PointToDoctorRoom: return doctorRoomTarget;
            case FlowState.PointToCapsuleCounter: return capsuleCounterTarget;
            case FlowState.PointToTreatmentChair: return activeTreatmentChairTarget;
            case FlowState.PointToEmergencyBed: return emergencyBedTarget;
            case FlowState.PointToEmergencyCapsule: return emergencyCapsuleTarget;
            default: return null;
        }
    }
}