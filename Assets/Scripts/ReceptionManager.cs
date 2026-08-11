using System.Collections;
using UnityEngine;
using UnityEngine.UI;

public class ReceptionManager : MonoBehaviour
{
    [SerializeField] private GameObject greenCircle;
    [SerializeField] private GameObject whiteCircle;

    [SerializeField] private Transform counterSpot;

    [SerializeField] private PatientController patient1;
    [SerializeField] private PatientController patient2;

    [SerializeField] private Image progressFillImage;
    [SerializeField] private float serveTime = 1.2f;
    [SerializeField] private CashBundle receptionCashBundle;
    [SerializeField] private TutorialPanelController treatmentPanelController;

    private PatientController _patientAtCounter;
    private PatientController _currentPatient;
    private Coroutine _serveCoroutine;

    private bool _playerInTrigger;
    private bool _isServing;
    private float _currentServeTimer;
    private int _patientsServed;

    private static GameManager GM => GameManager.Instance;

    private void Start()
    {
        if (progressFillImage != null) progressFillImage.fillAmount = 0f;
        _patientAtCounter = patient1;
        if (GM != null && GM.arrowFlow != null) GM.arrowFlow.GoToReceptionState();
    }

    public void PatientReachedReception(PatientController patient)
    {
        if (patient != null && patient.AnimationController != null)
            patient.AnimationController.PlayIdle();
        _patientAtCounter = patient;
        if (_playerInTrigger) TryServeNext();
    }

    private void OnTriggerEnter(Collider other)
    {
        _playerInTrigger = true;
        ShowGreenCircle();

        if (GM != null)
        {
            if (GM.playerAnimation != null) GM.playerAnimation.SetAtReception(true);

            if (GM.arrowFlow != null)
            {
                if (_patientsServed < 2) GM.arrowFlow.HideTemporarily();
                else GM.arrowFlow.Restore();
            }
        }

        if (_currentPatient != null && !_isServing) ResumeServe();
        else TryServeNext();
    }

    private void OnTriggerExit(Collider other)
    {
        _playerInTrigger = false;
        ShowWhiteCircle();
        if (GM != null)
        {
            if (GM.playerAnimation != null) GM.playerAnimation.SetAtReception(false);
            if (_patientsServed < 2 && GM.arrowFlow != null) GM.arrowFlow.Restore();
        }

        PauseServing();
    }

    private void TryServeNext()
    {
        if (_isServing || _patientAtCounter == null) return;
        PatientController next = _patientAtCounter;
        _patientAtCounter = null;
        BeginServe(next);
    }

    private void BeginServe(PatientController patient)
    {
        _currentPatient = patient;
        _isServing = true;
        _currentServeTimer = 0f;
        if (patient != null && patient.AnimationController != null)
            patient.AnimationController.PlayIdle();
        if (progressFillImage != null) progressFillImage.fillAmount = 0f;
        _serveCoroutine = StartCoroutine(ServeCoroutine());
    }

    private void ResumeServe()
    {
        if (_currentPatient == null) return;
        _isServing = true;
        float inv = serveTime > 0f ? 1f / serveTime : 1f;
        if (progressFillImage != null) progressFillImage.fillAmount = _currentServeTimer * inv;
        _serveCoroutine = StartCoroutine(ServeCoroutine());
    }

    private void PauseServing()
    {
        if (_serveCoroutine != null)
        {
            StopCoroutine(_serveCoroutine);
            _serveCoroutine = null;
        }
        _isServing = false;
    }

    private IEnumerator ServeCoroutine()
    {
        float inv = serveTime > 0f ? 1f / serveTime : 1f;

        while (_currentServeTimer < serveTime)
        {
            _currentServeTimer += Time.deltaTime;
            if (progressFillImage != null)
                progressFillImage.fillAmount = Mathf.Min(_currentServeTimer * inv, 1f);
            yield return null;
        }
        if (progressFillImage != null) progressFillImage.fillAmount = 0f;

        if (GM != null && GM.audioManager != null) GM.audioManager.PlayServingSound();

        PatientController served = _currentPatient;
        _currentPatient = null;
        _isServing = false;
        _currentServeTimer = 0f;
        _serveCoroutine = null;

        if (receptionCashBundle != null) receptionCashBundle.AddCashRow();
        if (GM != null)
        {
            if (GM.wallet != null) GM.wallet.AddXP(WalletManager.XP_RECEPTION_SERVE);
            if (GM.preDoctorWaiting != null && served != null) GM.preDoctorWaiting.EnqueuePatient(served);
        }

        _patientsServed++;

        if (_patientsServed == 1)
        {
            if (patient2 != null) patient2.GoToReceptionCounter(counterSpot);
            if (GM != null && GM.arrowFlow != null)
            {
                GM.arrowFlow.GoToReceptionState();
                if (!_playerInTrigger) GM.arrowFlow.Restore();
            }
        }
        else if (_patientsServed >= 2)
        {
            if (GM != null && GM.arrowFlow != null)
            {
                GM.arrowFlow.GoToCashBundleState();
                GM.arrowFlow.Restore();
            }
            if (treatmentPanelController != null) treatmentPanelController.ShowStep();
        }
    }

    private void ShowGreenCircle() { if (greenCircle) greenCircle.SetActive(true); if (whiteCircle) whiteCircle.SetActive(false); }
    private void ShowWhiteCircle() { if (greenCircle) greenCircle.SetActive(false); if (whiteCircle) whiteCircle.SetActive(true); }
}