using UnityEngine;

public class PlayerAnimationController : MonoBehaviour
{
    [SerializeField] private Animator animator;
    [SerializeField] private CharacterMovement _movement;

    [SerializeField] private string idleTrigger = "isIdle";
    [SerializeField] private string walkingTrigger = "isWalking";
    [SerializeField] private string idleWithHoldingTrigger = "isIdleWithHolding";
    [SerializeField] private string runWithHoldingTrigger = "isRunWithHolding";

    private int _idleHash;
    private int _walkingHash;
    private int _idleWithHoldingHash;
    private int _runWithHoldingHash;

    private int _currentHash = -1;
    private bool _atReception;
    private bool _atDoctor;

    private bool _lastMoving;
    private bool _lastAtService;
    private bool _lastHasItem;

    private void Awake()
    {
        _idleHash = Animator.StringToHash(idleTrigger);
        _walkingHash = Animator.StringToHash(walkingTrigger);
        _idleWithHoldingHash = Animator.StringToHash(idleWithHoldingTrigger);
        _runWithHoldingHash = Animator.StringToHash(runWithHoldingTrigger);
    }

    private void Update()
    {
        if (_movement == null) return;

        bool isMoving = _movement.IsMoving;
        bool atService = _atReception || _atDoctor;
        bool hasItem = CapsuleManager.Count >= 1;

        if (isMoving == _lastMoving && atService == _lastAtService && hasItem == _lastHasItem) return;

        _lastMoving = isMoving;
        _lastAtService = atService;
        _lastHasItem = hasItem;

        RefreshAnimation(isMoving, atService, hasItem);
    }

    public void SetAtReception(bool state) { _atReception = state; ForceRefresh(); }
    public void SetAtDoctor(bool state) { _atDoctor = state; ForceRefresh(); }

    public void OnMedicinePickedUp() => ForceRefresh();
    public void OnMedicineDelivered() => ForceRefresh();

    private void ForceRefresh()
    {
        if (_movement != null)
            _lastMoving = !_movement.IsMoving;
        else
            _lastMoving = !_lastMoving;
    }

    private void RefreshAnimation(bool isMoving, bool atService, bool hasItem)
    {
        if (animator == null) return;

        int targetHash = atService
            ? (hasItem ? _idleWithHoldingHash : _idleHash)
            : (hasItem ? (isMoving ? _runWithHoldingHash : _idleWithHoldingHash)
                       : (isMoving ? _walkingHash : _idleHash));

        if (targetHash == _currentHash) return;

        if (_currentHash != -1) animator.ResetTrigger(_currentHash);
        _currentHash = targetHash;
        animator.SetTrigger(targetHash);
    }
}