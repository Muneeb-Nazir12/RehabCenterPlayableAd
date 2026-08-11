using UnityEngine;

public class CashBundle : MonoBehaviour
{
    [SerializeField] private float cashValuePerRow = 100f;
    [SerializeField] private GameObject player;
    [SerializeField] private GameObject row1;
    [SerializeField] private GameObject row2;

    private int _activeRows;
    private bool _collected;

    private static GameManager GM => GameManager.Instance;

    public void AddCashRow()
    {
        if (_activeRows >= 2) return;
        _activeRows++;
        _collected = false;
        if (_activeRows == 1)
        {
            if (row1 != null) row1.SetActive(true);
        }
        else
        {
            if (row2 != null) row2.SetActive(true);
        }
    }

    private void OnTriggerEnter(Collider other)
    {
        if (_collected || _activeRows == 0 || player == null || other == null) return;
        if (other.gameObject != player && other.transform.root.gameObject != player) return;

        _collected = true;
        float total = cashValuePerRow * _activeRows;
        _activeRows = 0;
        if (row1 != null) row1.SetActive(false);
        if (row2 != null) row2.SetActive(false);

        if (GM != null)
        {
            if (GM.audioManager != null) GM.audioManager.PlayCashCollectSound();
            if (GM.wallet != null) GM.wallet.AddMoney(total);
        }

        _collected = false;
    }
}