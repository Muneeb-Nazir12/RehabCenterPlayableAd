using System.Collections;
using UnityEngine;

public class CameraFollower : MonoBehaviour
{
    [SerializeField] private Vector3 positionOffset;
    [SerializeField] private float followSpeed = 5f;
    [SerializeField] private Transform character;

    [SerializeField] private float focusMoveDuration = 1f;
    [SerializeField] private float focusWaitDuration = 2f;
    [SerializeField] private float returnMoveDuration = 1f;

    private bool _isFocusing;
    private Coroutine _focusCoroutine;
    private Transform _transform;

    private WaitForSeconds _waitFocus;

    private void Awake()
    {
        _transform = transform;
        _waitFocus = new WaitForSeconds(focusWaitDuration);
    }

    private void LateUpdate()
    {
        if (_isFocusing || character == null) return;
        _transform.position = Vector3.Lerp(
            _transform.position,
            character.position + positionOffset,
            followSpeed * Time.deltaTime);
    }

    public void FocusOnBuilding(Transform focusPoint)
    {
        if (_focusCoroutine != null) StopCoroutine(_focusCoroutine);
        _focusCoroutine = StartCoroutine(FocusRoutine(focusPoint));
    }

    private IEnumerator FocusRoutine(Transform focusPoint)
    {
        _isFocusing = true;

        Vector3 startPos = _transform.position;
        Vector3 returnPos = character != null ? character.position + positionOffset : startPos;

        yield return MoveCamera(startPos, focusPoint.position, focusMoveDuration);
        yield return _waitFocus;
        if (character != null) returnPos = character.position + positionOffset;
        yield return MoveCamera(_transform.position, returnPos, returnMoveDuration);

        _transform.position = returnPos;
        _isFocusing = false;
        _focusCoroutine = null;
    }

    private IEnumerator MoveCamera([Bridge.Ref] Vector3 from, [Bridge.Ref] Vector3 to, float duration)
    {
        float elapsed = 0f;
        float invDur = duration > 0f ? 1f / duration : 1f;

        while (elapsed < duration)
        {
            elapsed += Time.deltaTime;
            float t = Mathf.SmoothStep(0f, 1f, elapsed * invDur);
            _transform.position = Vector3.Lerp(from, to, t);
            yield return null;
        }
        _transform.position = to;
    }
}