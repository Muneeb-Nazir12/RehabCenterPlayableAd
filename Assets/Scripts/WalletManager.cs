using UnityEngine;
using UnityEngine.UI;
using System.Text;

public class WalletManager : MonoBehaviour
{
    public const int XP_RECEPTION_SERVE = 1;
    public const int XP_DOCTOR_SERVE = 1;

    [SerializeField] private Text xpText;
    [SerializeField] private Text moneyText;

    private int _currentXP;
    private const int MaxXP = 20;
    private float _currentMoney;

    private int _displayedXP = -1;
    private int _displayedMoney = -1;

    private readonly StringBuilder _sb = new StringBuilder(16);

    private void Start()
    {
        UpdateXPUI();
        UpdateMoneyUI();
    }

    public void AddXP(int amount)
    {
        _currentXP = Mathf.Min(_currentXP + amount, MaxXP);
        UpdateXPUI();
    }

    public void AddMoney(float amount)
    {
        _currentMoney += amount;
        UpdateMoneyUI();

        if (GameManager.Instance != null)
        {
            var af = GameManager.Instance.arrowFlow;
            if (af != null && af.currentState == ArrowFlowManager.FlowState.PointToCashBundle)
                af.OnCashCollected();
        }
    }

    public bool SpendMoney(float amount)
    {
        if (amount < 0.01f) return true;
        if (_currentMoney + 0.01f < amount) return false;
        _currentMoney = Mathf.Max(0f, _currentMoney - amount);
        UpdateMoneyUI();
        return true;
    }

    public float GetMoney() => _currentMoney;

    private void UpdateXPUI()
    {
        if (_currentXP == _displayedXP || xpText == null) return;
        _displayedXP = _currentXP;

        _sb.Clear();
        _sb.Append(_currentXP);
        _sb.Append('/');
        _sb.Append(MaxXP);
        xpText.text = _sb.ToString();
    }

    private void UpdateMoneyUI()
    {
        int rounded = Mathf.RoundToInt(_currentMoney);
        if (rounded == _displayedMoney || moneyText == null) return;
        _displayedMoney = rounded;

        _sb.Clear();
        _sb.Append('$');
        _sb.Append(rounded);
        moneyText.text = _sb.ToString();
    }
}