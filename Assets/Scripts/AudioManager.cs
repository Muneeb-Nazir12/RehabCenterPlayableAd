using UnityEngine;

public class AudioManager : MonoBehaviour
{
    [SerializeField] private AudioSource bgmSource;
    [SerializeField] private AudioClip bgmClip;

    [SerializeField] private AudioSource _cashSource;
    [SerializeField] private AudioClip cashCollectClip;
    [SerializeField] private AudioSource _servingSource;
    [SerializeField] private AudioClip servingClip;
    [SerializeField] private AudioSource _unlockSource;
    [SerializeField] private AudioClip unlockClip;
    [SerializeField] private AudioSource _treatmentSource;
    [SerializeField] private AudioClip treatmentCompleteClip;

    private void Awake()
    {
        if (bgmSource != null) bgmSource.Play();
    }

    public void PlayCashCollectSound() { if (_cashSource != null) _cashSource.Play(); }
    public void PlayServingSound() { if (_servingSource != null) _servingSource.Play(); }
    public void PlayUnlockSound() { if (_unlockSource != null) _unlockSource.Play(); }
    public void PlayTreatmentCompleteSound() { if (_treatmentSource != null) _treatmentSource.Play(); }
}