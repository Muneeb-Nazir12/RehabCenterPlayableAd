using System.Collections.Generic;
using UnityEngine;

public class PreEmergencyWaitingManager : MonoBehaviour
{
    [SerializeField] private Transform lobbyStandPoint;
    [SerializeField] private Transform preEmergencyWaitingPoint;

    private bool _wardUnlocked;
    private readonly List<PatientController> _lobbyQueue = new List<PatientController>();
    private readonly List<PatientController> _waitingForBed = new List<PatientController>();

    private ArrowFlowManager ArrowFlow => GameManager.Instance?.arrowFlow;

    public void EnqueuePatient(PatientController patient)
    {
        if (patient == null) return;
        if (_wardUnlocked)
            RouteToWaitingPoint(patient);
        else
        {
            int index = _lobbyQueue.Count;
            _lobbyQueue.Add(patient);
            MoveToLobbySpot(patient, index);
        }
    }

    public void PatientArrived(PatientController patient)
    {
        if (patient == null) return;
        if (!_wardUnlocked)
        {
            if (patient.AnimationController != null) patient.AnimationController.PlayIdle();
            return;
        }
        TrySendToBed(patient);
    }

    public void OnBuildingUnlocked()
    {
        _wardUnlocked = true;

        int count = _lobbyQueue.Count;
        for (int i = 0; i < count; i++)
        {
            PatientController p = _lobbyQueue[i];
            if (p != null) RouteToWaitingPoint(p);
        }
        _lobbyQueue.Clear();

        var af = ArrowFlow;
        if (af != null)
        {
            if (CapsuleManager.Count > 0)
            {
                af.GoToEmergencyBedState();
                af.ForceRestore();
                af.ShowEmergencyBedMessage();
            }
            else
            {
                af.GoToEmergencyCapsuleState();
                af.ForceRestore();
                af.ShowEmergencyCapsuleMessage();
            }
        }
    }

    private void RouteToWaitingPoint(PatientController patient)
    {
        if (patient == null) return;
        if (preEmergencyWaitingPoint != null)
            patient.GoToEmergencyQueue(preEmergencyWaitingPoint);
        else
            TrySendToBed(patient);
    }

    private void TrySendToBed(PatientController patient)
    {
        if (patient == null) return;
        var er = GameManager.Instance != null ? GameManager.Instance.emergencyRoom : null;
        if (er != null && er.HasFreeBed())
            er.SendPatientToBed(patient);
        else
        {
            _waitingForBed.Add(patient);
            if (patient.AnimationController != null) patient.AnimationController.PlayIdle();
        }
    }

    private void MoveToLobbySpot(PatientController patient, int index)
    {
        if (lobbyStandPoint == null || patient == null) return;
        Vector3 pos = lobbyStandPoint.position + new Vector3(-index * 1f, 0f, 0f);
        patient.GoToWaitSpot(pos, Quaternion.Euler(0f, 90f, 0f), isEmergencyLobby: true);
    }
}