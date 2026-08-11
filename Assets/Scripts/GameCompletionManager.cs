using UnityEngine;
using UnityEngine.UI;   
using UnityEngine.EventSystems;

public class GameCompletionManager : MonoBehaviour
{
    [SerializeField] private GameObject completionPanel;
    [SerializeField] private Button installButton;
    [SerializeField] private EventSystem eventSystem;

    void Awake()
    {
        eventSystem.enabled = false; 
    }

    public void TriggerCompletion()
    {
        completionPanel.SetActive(true);
        eventSystem.enabled = true;
        installButton.onClick.RemoveAllListeners();
        installButton.onClick.AddListener(OnInstallClicked);
        Luna.Unity.LifeCycle.GameEnded();
        Time.timeScale = 0f;
    }

    private void OnInstallClicked() => Luna.Unity.Playable.InstallFullGame();
}