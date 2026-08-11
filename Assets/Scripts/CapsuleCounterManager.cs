using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class CapsuleManager : MonoBehaviour
{
    public static int Count = 0;
    public static readonly List<CapsuleManager> capsuleInstances = new List<CapsuleManager>();

    private const int CAPACITY = 2;

    [SerializeField] private GameObject greenCircle;
    [SerializeField] private GameObject whiteCircle;

    [SerializeField] private GameObject rackSlot0;
    [SerializeField] private GameObject rackSlot1;

    [SerializeField] private GameObject pickupPanel;
    [SerializeField] private Image pickupFill;
    [SerializeField] private float pickupTime = 1f;

    [SerializeField] private GameObject handSlot0;
    [SerializeField] private GameObject handSlot1;

    private bool _playerInside;
    private bool _isPickingUp;
    private Coroutine _pickupCoroutine;
    private GameObject[] _slots;
    private GameObject _handChild0;
    private GameObject _handChild1;

    private static GameManager GM => GameManager.Instance;

    private void Awake()
    {
        _slots = new GameObject[] { rackSlot0, rackSlot1 };
        if (handSlot0 != null && handSlot0.transform.childCount > 0)
            _handChild0 = handSlot0.transform.GetChild(0).gameObject;
        if (handSlot1 != null && handSlot1.transform.childCount > 0)
            _handChild1 = handSlot1.transform.GetChild(0).gameObject;

        if (!capsuleInstances.Contains(this)) capsuleInstances.Add(this);
        ApplyRack();
        RefreshHand();
    }

    private void OnDestroy()
    {
        capsuleInstances.Remove(this);
    }

    private void OnTriggerEnter(Collider other)
    {
        _playerInside = true;
        ShowGreenCircle();
        if (GM != null && GM.playerMedicinePanel != null) GM.playerMedicinePanel.ShowPanel();
        if (Count < CAPACITY && !_isPickingUp)
            _pickupCoroutine = StartCoroutine(PickupRoutine());
    }

    private void OnTriggerExit(Collider other)
    {
        _playerInside = false;
        CancelPickup();
        ShowWhiteCircle();
        if (GM != null && GM.playerMedicinePanel != null) GM.playerMedicinePanel.HidePanel();
    }

    private IEnumerator PickupRoutine()
    {
        _isPickingUp = true;
        float timer = 0f;
        if (pickupFill != null) pickupFill.fillAmount = 0f;

        float invTime = pickupTime > 0f ? 1f / pickupTime : 1f;

        while (timer < pickupTime)
        {
            timer += Time.deltaTime;
            if (pickupFill != null) pickupFill.fillAmount = timer * invTime;
            yield return null;
        }

        if (pickupFill != null) pickupFill.fillAmount = 0f;
        _isPickingUp = false;

        Count++;
        RefreshAll();
        if (GM != null && GM.playerAnimation != null) GM.playerAnimation.OnMedicinePickedUp();
        OnCapsulePickedUp();

        if (Count < CAPACITY && _playerInside)
            _pickupCoroutine = StartCoroutine(PickupRoutine());
    }

    private void OnCapsulePickedUp()
    {
        if (GM == null) return;
        var af = GM.arrowFlow;
        if (af == null) return;

        if (af.currentState == ArrowFlowManager.FlowState.PointToCapsuleCounter)
        {
            Transform targetChair = GM.treatmentArea != null ? GM.treatmentArea.GetNextOccupiedChairTarget() : null;
            if (targetChair != null)
            {
                af.activeTreatmentChairTarget = targetChair;
                af.GoToTreatmentChairState();
                af.ForceRestore();
                af.ShowTreatmentChairMessage();
            }
        }
        else if (af.currentState == ArrowFlowManager.FlowState.PointToEmergencyCapsule)
        {
            af.GoToEmergencyBedState();
            af.ForceRestore();
            af.ShowEmergencyBedMessage();
        }
    }

    private void CancelPickup()
    {
        if (_pickupCoroutine != null) { StopCoroutine(_pickupCoroutine); _pickupCoroutine = null; }
        _isPickingUp = false;
        if (pickupFill != null) pickupFill.fillAmount = 0f;
    }

    public static void RemoveMedicine()
    {
        if (Count <= 0) return;
        Count--;
        RefreshAll();
        if (GameManager.Instance != null && GameManager.Instance.playerAnimation != null)
            GameManager.Instance.playerAnimation.OnMedicineDelivered();
    }

    public static void RefreshAll()
    {
        if (GameManager.Instance != null && GameManager.Instance.playerMedicinePanel != null)
            GameManager.Instance.playerMedicinePanel.UpdateUI(Count);

        int instanceCount = capsuleInstances.Count;
        for (int i = 0; i < instanceCount; i++)
        {
            var m = capsuleInstances[i];
            if (m == null) continue;
            m.ApplyRack();
            m.RefreshHand();
        }
    }

    private void ApplyRack()
    {
        for (int i = 0; i < _slots.Length; i++)
        {
            if (_slots[i] == null) continue;
            _slots[i].SetActive(i >= Count);
        }
    }

    private void RefreshHand()
    {
        ApplyHandSlot(handSlot0, _handChild0, 0);
        ApplyHandSlot(handSlot1, _handChild1, 1);
    }

    private static void ApplyHandSlot(GameObject slot, GameObject child, int index)
    {
        if (slot == null) return;
        bool held = index < Count;
        slot.SetActive(held);
        if (held && child != null)
            child.SetActive(true);
    }

    private void ShowGreenCircle() { if (greenCircle) greenCircle.SetActive(true); if (whiteCircle) whiteCircle.SetActive(false); }
    private void ShowWhiteCircle() { if (greenCircle) greenCircle.SetActive(false); if (whiteCircle) whiteCircle.SetActive(true); }
}