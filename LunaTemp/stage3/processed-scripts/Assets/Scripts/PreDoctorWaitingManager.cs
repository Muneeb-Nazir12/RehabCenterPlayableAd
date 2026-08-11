using UnityEngine;

public class PreDoctorWaitingManager : MonoBehaviour
{
    [SerializeField] private Transform lobbyStandPoint;
    [SerializeField] private Transform preDoctorWaypoint;
    [SerializeField] private Transform waitingChair;

    private bool _roomUnlocked;
    private PatientController _waitingPatient;
    private bool _waitingChairOccupied;

    private PatientController _standingPatient0;
    private PatientController _standingPatient1;
    private int _standingCount;

    private static readonly Quaternion StandSpotRotation = Quaternion.Euler(0f, 90f, 0f);

    public void EnqueuePatient(PatientController patient)
    {
        if (patient == null) return;

        if (_roomUnlocked)
        {
            RouteUnlockedPatient(patient);
            return;
        }

        if (_standingCount == 0) _standingPatient0 = patient;
        else _standingPatient1 = patient;

        MoveToStandSpot(patient, _standingCount);
        _standingCount++;
    }

    public void PatientArrived(PatientController patient)
    {
        if (patient != null && patient.AnimationController != null)
            patient.AnimationController.PlayIdle();
    }

    public void OnBuildingUnlocked()
    {
        _roomUnlocked = true;

        PatientController p0 = _standingPatient0;
        PatientController p1 = _standingPatient1;
        _standingPatient0 = null;
        _standingPatient1 = null;
        _standingCount = 0;

        if (p0 != null) RouteUnlockedPatient(p0);
        if (p1 != null) RouteUnlockedPatient(p1);
    }

    public void OnCheckupChairFreed()
    {
        if (_waitingPatient == null) return;

        PatientController next = _waitingPatient;
        _waitingPatient = null;
        _waitingChairOccupied = false;

        var doc = GameManager.Instance != null ? GameManager.Instance.doctor : null;
        if (doc == null) return;

        Transform seat = doc.GetCheckupChairTransform();
        doc.ReserveCheckupChair();
        next.GoToCheckupChair(seat);
    }

    private void RouteUnlockedPatient(PatientController patient)
    {
        if (patient == null) return;
        var doc = GameManager.Instance != null ? GameManager.Instance.doctor : null;
        if (doc == null) return;

        if (!doc.IsCheckupChairOccupied)
            SendToCheckupChair(patient, doc);
        else if (!_waitingChairOccupied)
        {
            _waitingChairOccupied = true;
            _waitingPatient = patient;
            SendToWaitingChair(patient);
        }
        else
        {
            MoveToStandSpot(patient, _standingCount);
            _standingCount++;
        }
    }

    private void SendToCheckupChair(PatientController patient, DoctorCounterManager doc)
    {
        Transform seat = doc.GetCheckupChairTransform();
        doc.ReserveCheckupChair();

        if (lobbyStandPoint != null && preDoctorWaypoint != null && seat != null)
            patient.SendToSeatViaPath(lobbyStandPoint, preDoctorWaypoint, seat, isCheckupChair: true);
        else if (preDoctorWaypoint != null && seat != null)
            patient.SendToChairViaWaypoint(preDoctorWaypoint, seat, isCheckup: true);
        else if (seat != null)
            patient.GoToCheckupChair(seat);
    }

    private void SendToWaitingChair(PatientController patient)
    {
        if (lobbyStandPoint != null && preDoctorWaypoint != null && waitingChair != null)
            patient.SendToSeatViaPath(lobbyStandPoint, preDoctorWaypoint, waitingChair, isCheckupChair: false);
        else if (preDoctorWaypoint != null && waitingChair != null)
            patient.SendToChairViaWaypoint(preDoctorWaypoint, waitingChair, isCheckup: false);
        else if (waitingChair != null)
            patient.GoToWaitingChair(waitingChair);
    }

    private void MoveToStandSpot(PatientController patient, int index)
    {
        if (lobbyStandPoint == null || patient == null) return;
        Vector3 pos = lobbyStandPoint.position;
        pos.x -= index * 1.2f;
        patient.GoToWaitSpot(pos, StandSpotRotation);
    }
}