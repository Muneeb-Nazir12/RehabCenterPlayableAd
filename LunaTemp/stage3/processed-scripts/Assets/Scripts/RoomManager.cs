using System.Collections.Generic;
using UnityEngine;

public class RoomManager : MonoBehaviour
{
    [Header("Room Identity")]
    public string roomName = "Room";

    [Header("Player Reference")]
    [SerializeField] private Collider playerCollider;

    [Header("Start Active? (tick for the room the player spawns in)")]
    [SerializeField] private bool startActive = false;

    [Header("Scripts to enable when player is in this room")]
    public List<MonoBehaviour> roomScripts = new List<MonoBehaviour>();

    [Header("Colliders to enable when player is in this room")]
    public List<Collider> roomColliders = new List<Collider>();

    private static readonly List<RoomManager> _allRooms = new List<RoomManager>();
    private static RoomManager _activeRoom;

    private void Awake()
    {
        if (!_allRooms.Contains(this)) _allRooms.Add(this);
    }

    private void Start()
    {
        if (startActive)
        {
            int count = _allRooms.Count;
            for (int i = 0; i < count; i++)
                if (_allRooms[i] != null && _allRooms[i] != this) _allRooms[i].SetRoomActive(false);

            SetRoomActive(true);
            _activeRoom = this;
        }
        else
        {
            SetRoomActive(false);
        }
    }

    private void OnDestroy()
    {
        _allRooms.Remove(this);
        if (_activeRoom == this) _activeRoom = null;
    }

    private void OnTriggerEnter(Collider other)
    {
        if (other == null || playerCollider == null || other != playerCollider) return;
        if (_activeRoom == this) return;
        if (_activeRoom != null) _activeRoom.SetRoomActive(false);
        SetRoomActive(true);
        _activeRoom = this;
    }

    private void SetRoomActive(bool active)
    {
        if (roomScripts != null)
        {
            int count = roomScripts.Count;
            for (int i = 0; i < count; i++)
                if (roomScripts[i] != null) roomScripts[i].enabled = active;
        }

        if (roomColliders != null)
        {
            int count = roomColliders.Count;
            for (int i = 0; i < count; i++)
                if (roomColliders[i] != null) roomColliders[i].enabled = active;
        }
    }
}