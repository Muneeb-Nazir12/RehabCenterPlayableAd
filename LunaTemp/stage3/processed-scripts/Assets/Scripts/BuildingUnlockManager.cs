using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class BuildingUnlockManager : MonoBehaviour
{
    [SerializeField] private BuildingAppearEffect buildingAppearEffect;
    [SerializeField] private Transform cameraFocusPoint;

    [SerializeField] private float unlockCost = 200f;
    [SerializeField] private float drainRatePerSecond = 50f;

    [SerializeField] private GameObject unlockPanel;
    [SerializeField] private Text unlockCostText;
    [SerializeField] private Image fillImage;

    [SerializeField] private GameObject cashDropPrefab;
    [SerializeField] private Transform cashSpawnPoint;
    [SerializeField] private float cashDropSpeed = 2f;
    [SerializeField] private float cashSpawnInterval = 0.25f;
    [SerializeField] private int cashPoolSize = 5;

    [SerializeField] private List<GameObject> objectsToHideOnUnlock;

    [SerializeField] private GameObject greenCircle;
    [SerializeField] private GameObject whiteCircle;

    [SerializeField] private bool notifyPreDoctorWaiting = false;
    [SerializeField] private bool notifyPreEmergencyWaiting = false;

    [SerializeField] private CameraFollower cameraFollower;
    public float UnlockCost => unlockCost;

    private bool _isUnlocked;
    private bool _isDraining;
    private float _totalDrained;
    private int _lastDisplayedCost = -1;

    private Coroutine _drainCoroutine;
    private Coroutine _cashDropCoroutine;

    private static readonly List<GameObject> _cashPool = new List<GameObject>();
    private WaitForSeconds _waitCashInterval;
    private WaitForSeconds _waitDrainTick;

    private const float DRAIN_TICK = 0.05f;

    private static GameManager GM => GameManager.Instance;

    private void Awake()
    {
        _waitCashInterval = new WaitForSeconds(cashSpawnInterval);
        _waitDrainTick = new WaitForSeconds(DRAIN_TICK);
        UpdateCostText(0f);
        if (fillImage != null) fillImage.fillAmount = 0f;
        InitCashPool();
    }

    private void InitCashPool()
    {
        if (_cashPool.Count > 0) return;

        for (int i = 0; i < cashPoolSize; i++)
        {
            if (cashDropPrefab == null || cashSpawnPoint == null) break;
            GameObject cash = Instantiate(cashDropPrefab, cashSpawnPoint.position, Quaternion.identity);
            cash.SetActive(false);
            _cashPool.Add(cash);
        }
    }

    private GameObject GetPooledCash()
    {
        int count = _cashPool.Count;
        for (int i = 0; i < count; i++)
        {
            if (_cashPool[i] != null && !_cashPool[i].activeSelf) return _cashPool[i];
        }
        return null;
    }

    private void OnTriggerEnter(Collider other)
    {
        ShowGreenCircle();
        if (GM != null && GM.arrowFlow != null) GM.arrowFlow.HideTemporarily();
        StartDrain();
    }

    private void OnTriggerExit(Collider other)
    {
        ShowWhiteCircle();
        PauseDrain();
        if (!_isUnlocked && GM != null && GM.arrowFlow != null) GM.arrowFlow.Restore();
    }

    private void StartDrain()
    {
        if (_isDraining || _isUnlocked || GM == null || GM.wallet == null) return;

        float money = GM.wallet.GetMoney();
        if (money < 0.01f)
        {
            if (notifyPreEmergencyWaiting && GM.arrowFlow != null)
            {
                GM.arrowFlow.GoToCashBundleState();
                GM.arrowFlow.Restore();
                GM.arrowFlow.ShowCashBundleMessage();
            }
            return;
        }

        _isDraining = true;
        _drainCoroutine = StartCoroutine(DrainCoroutine());
        _cashDropCoroutine = StartCoroutine(CashDropCoroutine());
    }

    private void PauseDrain()
    {
        if (!_isDraining) return;
        _isDraining = false;
        if (_drainCoroutine != null) { StopCoroutine(_drainCoroutine); _drainCoroutine = null; }
        if (_cashDropCoroutine != null) { StopCoroutine(_cashDropCoroutine); _cashDropCoroutine = null; }
        HideAllPooledCash();
    }

    private IEnumerator DrainCoroutine()
    {
        while (_totalDrained < unlockCost)
        {
            float needed = Mathf.Min(drainRatePerSecond * DRAIN_TICK, unlockCost - _totalDrained);

            if (GM == null || GM.wallet == null) yield break;

            if (!GM.wallet.SpendMoney(needed))
            {
                float remaining = GM.wallet.GetMoney();
                if (remaining >= 0.01f && GM.wallet.SpendMoney(remaining))
                    _totalDrained += remaining;
                else
                {
                    PauseDrain();
                    yield break;
                }
            }
            else
            {
                _totalDrained += needed;
            }

            if (fillImage != null) fillImage.fillAmount = _totalDrained / unlockCost;
            UpdateCostText(_totalDrained);

            yield return _waitDrainTick;
        }

        if (fillImage != null) fillImage.fillAmount = 1f;
        _isDraining = false;

        if (_cashDropCoroutine != null) { StopCoroutine(_cashDropCoroutine); _cashDropCoroutine = null; }
        HideAllPooledCash();
        UnlockBuilding();
    }

    private struct ActiveCash
    {
        public GameObject go;
        public Transform tx;
        public float spawnX;
        public float spawnZ;
    }

    private readonly List<ActiveCash> _activeCashList = new List<ActiveCash>(8);

    private void Update()
    {
        if (_activeCashList.Count == 0) return;

        const float endY = -1f;
        float dt = Time.deltaTime;
        float speed = cashDropSpeed;

        for (int i = _activeCashList.Count - 1; i >= 0; i--)
        {
            ActiveCash cash = _activeCashList[i];
            if (cash.go == null || !cash.go.activeSelf)
            {
                _activeCashList.RemoveAt(i);
                continue;
            }

            Vector3 pos = cash.tx.position;
            float newY = Mathf.MoveTowards(pos.y, endY, speed * dt);
            cash.tx.position = new Vector3(cash.spawnX, newY, cash.spawnZ);

            if (Mathf.Approximately(newY, endY) || newY <= endY)
            {
                cash.go.SetActive(false);
                _activeCashList.RemoveAt(i);
            }
        }
    }

    private IEnumerator CashDropCoroutine()
    {
        while (_isDraining)
        {
            GameObject cash = GetPooledCash();
            if (cash != null && cashSpawnPoint != null)
            {
                Vector3 spawnPos = cashSpawnPoint.position;
                spawnPos.y = 2f;
                Transform tx = cash.transform;
                tx.position = spawnPos;
                cash.SetActive(true);

                _activeCashList.Add(new ActiveCash
                {
                    go = cash,
                    tx = tx,
                    spawnX = spawnPos.x,
                    spawnZ = spawnPos.z
                });
            }
            yield return _waitCashInterval;
        }
    }

    private void HideAllPooledCash()
    {
        int count = _cashPool.Count;
        for (int i = 0; i < count; i++)
        {
            if (_cashPool[i] != null) _cashPool[i].SetActive(false);
        }
        _activeCashList.Clear();
    }

    private void UpdateCostText(float drained)
    {
        if (unlockCostText == null) return;
        int remaining = Mathf.FloorToInt(Mathf.Max(0f, unlockCost - drained));
        if (remaining != _lastDisplayedCost)
        {
            _lastDisplayedCost = remaining;
            unlockCostText.text = $"${remaining}";
        }
    }

    private void UnlockBuilding()
    {
        if (_isUnlocked) return;
        _isUnlocked = true;

        if (GM != null)
        {
            if (GM.audioManager != null) GM.audioManager.PlayUnlockSound();
            if (GM.arrowFlow != null) GM.arrowFlow.Restore();
        }

        if (unlockPanel != null) unlockPanel.SetActive(false);
        if (buildingAppearEffect != null) buildingAppearEffect.Show();

        if (cameraFollower != null && cameraFocusPoint != null)
            cameraFollower.FocusOnBuilding(cameraFocusPoint);

        if (objectsToHideOnUnlock != null)
        {
            int count = objectsToHideOnUnlock.Count;
            for (int i = 0; i < count; i++)
                objectsToHideOnUnlock[i]?.SetActive(false);
        }

        ShowWhiteCircle();

        if (notifyPreDoctorWaiting && GM != null)
        {
            if (GM.arrowFlow != null) GM.arrowFlow.OnDoctorRoomUnlocked();
            if (GM.preDoctorWaiting != null) GM.preDoctorWaiting.OnBuildingUnlocked();
        }

        if (notifyPreEmergencyWaiting && GM != null && GM.preEmergencyWaiting != null)
            GM.preEmergencyWaiting.OnBuildingUnlocked();
    }

    private void ShowGreenCircle() { if (greenCircle) greenCircle.SetActive(true); if (whiteCircle) whiteCircle.SetActive(false); }
    private void ShowWhiteCircle() { if (greenCircle) greenCircle.SetActive(false); if (whiteCircle) whiteCircle.SetActive(true); }
}