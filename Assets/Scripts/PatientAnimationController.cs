using UnityEngine;

public class PatientAnimationController : MonoBehaviour
{
    [SerializeField] private Animator animator;

    [SerializeField] private string animStateParam = "AnimStat";

    private static readonly int STATE_IDLE = 0;
    private static readonly int STATE_WALK = 1;
    private static readonly int STATE_SIT = 2;
    private static readonly int STATE_WALK_AFTER_TREAT = 4;
    private static readonly int STATE_ABNORMAL = 3;

    private int _animStateHash;

    private void Awake()
    {
        _animStateHash = Animator.StringToHash(animStateParam);
    }

    private void SetState(int state)
    {
        if (animator != null)
            animator.SetInteger(_animStateHash, state);
    }

    public void PlayIdle() => SetState(STATE_IDLE);
    public void PlayWalk() => SetState(STATE_WALK);
    public void SitOnChair() => SetState(STATE_SIT);
    public void PlayWalkAfterTreatment() => SetState(STATE_WALK_AFTER_TREAT);
    public void PlayAbnormal() => SetState(STATE_ABNORMAL);
}