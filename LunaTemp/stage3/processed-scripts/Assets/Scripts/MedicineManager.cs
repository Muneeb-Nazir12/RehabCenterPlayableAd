using UnityEngine;

public class MedicineDeliveryManager : MonoBehaviour
{
    [SerializeField] private TreatmentAreaManager treatmentArea;
    [SerializeField] private EmergencyTreatmentAreaManager emergencyBed;

    private PatientController _pendingNormal;
    private PatientController _pendingEmergency;

    public void RegisterTreatmentTarget(PatientController patient, int slotIndex)
    {
        if (patient == null) return;
        if (slotIndex == 0)
        {
            _pendingNormal = patient;
            if (treatmentArea != null) treatmentArea.RegisterDelivery(patient);
        }
        else
        {
            _pendingEmergency = patient;
            if (emergencyBed != null) emergencyBed.RegisterDelivery(patient);
        }
    }

    public void OnDeliveryComplete(PatientController patient)
    {
        if (patient == null) return;
        if (_pendingNormal == patient) _pendingNormal = null;
        else if (_pendingEmergency == patient) _pendingEmergency = null;
    }
}