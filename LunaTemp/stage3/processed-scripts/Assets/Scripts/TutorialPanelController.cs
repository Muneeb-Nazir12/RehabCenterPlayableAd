using System;
using System.Collections;
using UnityEngine;

public class TutorialPanelController : MonoBehaviour
{
    [SerializeField] private RectTransform panelRect;
    [SerializeField] private CanvasGroup canvasGroup;

    [SerializeField] private float holdDuration = 0.8f;
    [SerializeField] private float shiversDuration = 0.3f;
    [SerializeField] private float shiverStrength = 10f;

    [Header("Show on Arrow Flow Change")]
    [SerializeField] private bool showOnFlowStateChange = true;

    private Coroutine _activeRoutine;
    private Vector2 _ownStartPos;
    private Vector2 _shiverOffset;
    private WaitForSeconds _waitHold;

    private ArrowFlowManager _subscribedFlow;

    private void Awake()
    {
        if (panelRect != null) _ownStartPos = panelRect.anchoredPosition;
        _waitHold = new WaitForSeconds(holdDuration);
        HideVisual();
    }

    private void Start()
    {
        if (GameManager.Instance != null && GameManager.Instance.arrowFlow != null)
        {
            _subscribedFlow = GameManager.Instance.arrowFlow;
            _subscribedFlow.OnFlowStateChanged += HandleFlowStateChanged;
        }
    }

    private void OnDestroy()
    {
        if (_subscribedFlow != null)
        {
            _subscribedFlow.OnFlowStateChanged -= HandleFlowStateChanged;
            _subscribedFlow = null;
        }

        if (_activeRoutine != null)
        {
            StopCoroutine(_activeRoutine);
            _activeRoutine = null;
        }
    }

    private void HandleFlowStateChanged(ArrowFlowManager.FlowState newState)
    {
        if (!showOnFlowStateChange) return;
        if (newState == ArrowFlowManager.FlowState.PointToReception) return;
        if (newState == ArrowFlowManager.FlowState.Done) return;
        ShowStep();
    }

    public void ShowStep(Action onComplete = null)
    {
        if (panelRect == null) return;
        if (_activeRoutine != null) StopCoroutine(_activeRoutine);
        _activeRoutine = StartCoroutine(RunStep(onComplete));
    }

    private void ShowVisual()
    {
        if (canvasGroup != null)
        {
            canvasGroup.alpha = 1f;
            canvasGroup.blocksRaycasts = true;
        }
    }

    private void HideVisual()
    {
        if (canvasGroup != null)
        {
            canvasGroup.alpha = 0f;
            canvasGroup.blocksRaycasts = false;
        }
        if (panelRect != null) panelRect.anchoredPosition = _ownStartPos;
    }

    private IEnumerator RunStep(Action onComplete)
    {
        if (panelRect != null) panelRect.anchoredPosition = _ownStartPos;
        ShowVisual();

        yield return _waitHold;
        onComplete?.Invoke();

        float t = 0f;
        bool skip = false;
        while (t < shiversDuration)
        {
            t += Time.deltaTime;
            if (!skip && panelRect != null)
            {
                _shiverOffset.x = UnityEngine.Random.Range(-shiverStrength, shiverStrength);
                _shiverOffset.y = UnityEngine.Random.Range(-shiverStrength, shiverStrength);
                panelRect.anchoredPosition = _ownStartPos + _shiverOffset;
            }
            skip = !skip;
            yield return null;
        }

        HideVisual();
        _activeRoutine = null;
    }
}