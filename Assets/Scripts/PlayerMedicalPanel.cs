using UnityEngine;
using UnityEngine.UI;
using System.Text;

public class PlayerMedicinePanel : MonoBehaviour
{
    [SerializeField] private GameObject panelRoot;
    [SerializeField] private CanvasGroup canvasGroup;
    [SerializeField] private Image fillImage;
    [SerializeField] private Text counterText;
    [SerializeField] private Transform headAnchor;

    [SerializeField] private bool enableBillboard = true;
    [SerializeField] private float billboardTiltX = -30f;
    [SerializeField] private float postDeliveryLingerTime = 1f;

    private const int CAPACITY = 2;
    private bool _insideTrigger;

    private Transform _camTransform;
    private Quaternion _tiltOffset;

    private readonly StringBuilder _sb = new StringBuilder(8);
    private int _displayedCount = -1;
    private bool _isLingering;
    private float _lingerTimer;
    private bool _isVisible;

    private Transform _panelTransform;

    private void Awake()
    {
        if (Camera.main != null) _camTransform = Camera.main.transform;
        _panelTransform = panelRoot.transform;
        _tiltOffset = Quaternion.Euler(billboardTiltX, 0f, 0f);
        HideVisual();
    }

    private Vector3 _lastDir;

    private void LateUpdate()
    {
        if (!_isVisible) return;

        if (_camTransform == null && Camera.main != null)
            _camTransform = Camera.main.transform;

        if (headAnchor != null)
            _panelTransform.position = headAnchor.position;

        if (enableBillboard && _camTransform != null)
        {
            Vector3 dir = _camTransform.position - _panelTransform.position;
            float sqrMag = dir.sqrMagnitude;
            if (sqrMag > 0.0001f)
            {
                Vector3 normDir = dir / Mathf.Sqrt(sqrMag);
                if ((normDir - _lastDir).sqrMagnitude > 0.0001f)
                {
                    _lastDir = normDir;
                    _panelTransform.rotation = Quaternion.LookRotation(-normDir) * _tiltOffset;
                }
            }
        }

        if (_isLingering)
        {
            _lingerTimer -= Time.deltaTime;
            if (_lingerTimer <= 0f)
            {
                _isLingering = false;
                if (!_insideTrigger)
                    HideVisual();
            }
        }
    }

    public void ShowPanel()
    {
        _insideTrigger = true;
        CancelLinger();
        ShowVisual();
        UpdateUI(CapsuleManager.Count);
    }

    public void HidePanel()
    {
        _insideTrigger = false;
        if (!_isLingering)
            HideVisual();
    }

    public void HideAfterDelivery()
    {
        if (_insideTrigger)
        {
            UpdateUI(CapsuleManager.Count);
            return;
        }
        ShowVisual();
        UpdateUI(CapsuleManager.Count);
        CancelLinger();
        _isLingering = true;
        _lingerTimer = postDeliveryLingerTime;
    }

    public void UpdateUI(int currentCount)
    {
        if (!_isVisible) return;

        if (fillImage != null)
            fillImage.fillAmount = (float)currentCount / CAPACITY;

        if (counterText != null && currentCount != _displayedCount)
        {
            _displayedCount = currentCount;
            _sb.Clear();
            _sb.Append(currentCount);
            _sb.Append('/');
            _sb.Append(CAPACITY);
            counterText.text = _sb.ToString();
        }
    }

    private void ShowVisual()
    {
        _isVisible = true;
        canvasGroup.alpha = 1f;
        canvasGroup.blocksRaycasts = true;
    }

    private void HideVisual()
    {
        _isVisible = false;
        canvasGroup.alpha = 0f;
        canvasGroup.blocksRaycasts = false;
    }

    private void CancelLinger()
    {
        _isLingering = false;
        _lingerTimer = 0f;
    }
}