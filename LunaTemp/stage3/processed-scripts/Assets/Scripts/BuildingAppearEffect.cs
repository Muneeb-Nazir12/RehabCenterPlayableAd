using System.Collections;
using UnityEngine;

public class BuildingAppearEffect : MonoBehaviour
{
    [SerializeField] private GameObject building;
    [SerializeField] private float duration = 0.5f;
    private Vector3 _targetScale;
    private Transform _buildingTransform;

    private void Awake()
    {
        if (building == null) return;
        _buildingTransform = building.transform;
        _targetScale = _buildingTransform.localScale;
        if (building.activeSelf)
        {
            _buildingTransform.localScale = Vector3.zero;
        }
    }

    public void Show()
    {
        if (building != null) StartCoroutine(ShowRoutine());
    }

    private IEnumerator ShowRoutine()
    {
        _buildingTransform.localScale = Vector3.zero;
        building.SetActive(true);

        float elapsed = 0f;
        float invDuration = duration > 0f ? 1f / duration : 1f;

        while (elapsed < duration)
        {
            elapsed += Time.deltaTime;
            float t = Mathf.SmoothStep(0f, 1f, elapsed * invDuration);
            _buildingTransform.localScale = _targetScale * t;
            yield return null;
        }
        _buildingTransform.localScale = _targetScale;
    }
}