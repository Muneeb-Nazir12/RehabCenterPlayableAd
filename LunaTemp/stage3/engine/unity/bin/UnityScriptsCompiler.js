if ( TRACE ) { TRACE( JSON.parse( '["ArrowFlowManager#init","ArrowFlowManager#init","ArrowFlowManager#Start","ArrowFlowManager#LateUpdate","ArrowFlowManager#HideTemporarily","ArrowFlowManager#Restore","ArrowFlowManager#ForceRestore","ArrowFlowManager#SetDoctorCashBundleTarget","ArrowFlowManager#OnCashCollected","ArrowFlowManager#OnDoctorRoomUnlocked","ArrowFlowManager#GoToReceptionState","ArrowFlowManager#GoToDoctorRoomState","ArrowFlowManager#GoToCashBundleState","ArrowFlowManager#GoToCapsuleCounterState","ArrowFlowManager#GoToTreatmentChairState","ArrowFlowManager#GoToEmergencyUnlockPointState","ArrowFlowManager#GoToEmergencyBedState","ArrowFlowManager#GoToEmergencyCapsuleState","ArrowFlowManager#GoToDoneState","ArrowFlowManager#ShowMessage","ArrowFlowManager#ShowMessage$1","ArrowFlowManager#ShowCashBundleMessage","ArrowFlowManager#ShowDoctorRoomMessage","ArrowFlowManager#ShowCapsuleCounterMessage","ArrowFlowManager#ShowTreatmentChairMessage","ArrowFlowManager#ShowEmergencyUnlockPointMessage","ArrowFlowManager#ShowEmergencyBedMessage","ArrowFlowManager#ShowEmergencyCapsuleMessage","ArrowFlowManager#TransitionTo","ArrowFlowManager#UpdateTrackedTarget","ArrowFlowManager#RefreshArrow","ArrowFlowManager#ShowArrowVisual","ArrowFlowManager#HideArrowVisual","ArrowFlowManager#TargetForState","AudioManager#Awake","AudioManager#PlayCashCollectSound","AudioManager#PlayServingSound","AudioManager#PlayUnlockSound","AudioManager#PlayTreatmentCompleteSound","BuildingAppearEffect#init","BuildingAppearEffect#Awake","BuildingAppearEffect#Show","BuildingAppearEffect#ShowRoutine","BuildingUnlockManager#GM#get","BuildingUnlockManager#init","BuildingUnlockManager#UnlockCost#get","BuildingUnlockManager#init","BuildingUnlockManager#Awake","BuildingUnlockManager#InitCashPool","BuildingUnlockManager#GetPooledCash","BuildingUnlockManager#OnTriggerEnter","BuildingUnlockManager#OnTriggerExit","BuildingUnlockManager#StartDrain","BuildingUnlockManager#PauseDrain","BuildingUnlockManager#DrainCoroutine","BuildingUnlockManager#Update","BuildingUnlockManager#CashDropCoroutine","BuildingUnlockManager#HideAllPooledCash","BuildingUnlockManager#UpdateCostText","BuildingUnlockManager#UnlockBuilding","BuildingUnlockManager#ShowGreenCircle","BuildingUnlockManager#ShowWhiteCircle","BuildingUnlockManager.ActiveCash#getDefaultValue","BuildingUnlockManager.ActiveCash#ctor","BuildingUnlockManager.ActiveCash#getHashCode","BuildingUnlockManager.ActiveCash#equals","BuildingUnlockManager.ActiveCash#$clone","CameraFollower#init","CameraFollower#Awake","CameraFollower#LateUpdate","CameraFollower#FocusOnBuilding","CameraFollower#FocusRoutine","CameraFollower#MoveCamera","CapsuleManager#GM#get","CapsuleManager#init","CapsuleManager#RemoveMedicine","CapsuleManager#RefreshAll","CapsuleManager#ApplyHandSlot","CapsuleManager#init","CapsuleManager#Awake","CapsuleManager#OnDestroy","CapsuleManager#OnTriggerEnter","CapsuleManager#OnTriggerExit","CapsuleManager#PickupRoutine","CapsuleManager#OnCapsulePickedUp","CapsuleManager#CancelPickup","CapsuleManager#ApplyRack","CapsuleManager#RefreshHand","CapsuleManager#ShowGreenCircle","CapsuleManager#ShowWhiteCircle","CashBundle#GM#get","CashBundle#init","CashBundle#AddCashRow","CashBundle#OnTriggerEnter","CharacterMovement#init","CharacterMovement#init","CharacterMovement#Awake","CharacterMovement#FixedUpdate","CharacterMovement#Move","CharacterMovement#ApplyBraking","DoctorCounterManager#IsCheckupChairOccupied#get","DoctorCounterManager#ArrowFlow#get","DoctorCounterManager#Audio#get","DoctorCounterManager#Wallet#get","DoctorCounterManager#PlayerAnim#get","DoctorCounterManager#PreDoctorWaiting#get","DoctorCounterManager#TutorialPanel#get","DoctorCounterManager#MedicineDelivery#get","DoctorCounterManager#PreEmergencyWaiting#get","DoctorCounterManager#TreatmentArea#get","DoctorCounterManager#init","DoctorCounterManager#Awake","DoctorCounterManager#OnTriggerEnter","DoctorCounterManager#OnTriggerExit","DoctorCounterManager#ReserveCheckupChair","DoctorCounterManager#GetCheckupChairTransform","DoctorCounterManager#PatientReadyAtCheckup","DoctorCounterManager#TryServeNext","DoctorCounterManager#BeginServe","DoctorCounterManager#PauseServe","DoctorCounterManager#ResumeServe","DoctorCounterManager#ServeCoroutine","DoctorCounterManager#UpdateArrowAfterServe","DoctorCounterManager#SendPatientToNormalTreatment","DoctorCounterManager#FreeTreatmentChair","DoctorCounterManager#OnTreatmentDeliveryCompleted","DoctorCounterManager#OnTreatmentComplete","DoctorCounterManager#TryUnlockWard","DoctorCounterManager#ShowGreenCircle","DoctorCounterManager#ShowWhiteCircle","DoorOpen#init","DoorOpen#Awake","DoorOpen#OnTriggerEnter","DoorOpen#OnTriggerExit","EmergencyRoomManager#ArrowFlow#get","EmergencyRoomManager#MedicineDelivery#get","EmergencyRoomManager#TutorialPanel#get","EmergencyRoomManager#GameCompletion#get","EmergencyRoomManager#init","EmergencyRoomManager#Awake","EmergencyRoomManager#HasFreeBed","EmergencyRoomManager#SendPatientToBed","EmergencyRoomManager#OnCapsuleDelivered","EmergencyRoomManager#BedSequence","EmergencyRoomManager#AfterCapsuleSequence","EmergencyRoomManager#SetArrowForBed","EmergencyRoomManager#WalkTo","EmergencyRoomManager#WalkToNoAnim","EmergencyTreatmentAreaManager#ArrowFlow#get","EmergencyTreatmentAreaManager#EmergencyRoom#get","EmergencyTreatmentAreaManager#MedicineDelivery#get","EmergencyTreatmentAreaManager#MedicinePanel#get","EmergencyTreatmentAreaManager#Audio#get","EmergencyTreatmentAreaManager#TutorialPanel#get","EmergencyTreatmentAreaManager#init","EmergencyTreatmentAreaManager#Awake","EmergencyTreatmentAreaManager#OnTriggerEnter","EmergencyTreatmentAreaManager#OnTriggerExit","EmergencyTreatmentAreaManager#CompleteDelivery","EmergencyTreatmentAreaManager#FinishAfterFrame","EmergencyTreatmentAreaManager#RegisterDelivery","EmergencyTreatmentAreaManager#ArmDelivery","EmergencyTreatmentAreaManager#ReadyAfterDelay","EmergencyTreatmentAreaManager#SuppressArrow","EmergencyTreatmentAreaManager#RestoreArrow","EmergencyTreatmentAreaManager#IsPlayer","FootstepParticleController#init","FootstepParticleController#OnDisable","FootstepParticleController#Update","GameCompletionManager#Awake","GameCompletionManager#TriggerCompletion","GameCompletionManager#OnInstallClicked","GameManager#Awake","GameManager#OnDestroy","MedicineDeliveryManager#RegisterTreatmentTarget","MedicineDeliveryManager#OnDeliveryComplete","PatientAnimationController#init","PatientAnimationController#init","PatientAnimationController#Awake","PatientAnimationController#SetState","PatientAnimationController#PlayIdle","PatientAnimationController#PlayWalk","PatientAnimationController#SitOnChair","PatientAnimationController#PlayWalkAfterTreatment","PatientAnimationController#PlayAbnormal","PatientController#IsEmergencyPatient#get","PatientController#AnimationController#get","PatientController#IsMoving#get","PatientController#init","PatientController#SetAssignedTreatmentArea","PatientController#Awake","PatientController#Update","PatientController#LateUpdate","PatientController#ForceRotation","PatientController#MoveToTarget","PatientController#MoveToVector3","PatientController#PrepareToArrive","PatientController#Arrived","PatientController#HandleExitArrival","PatientController#GoToReceptionCounter","PatientController#GoToQueueSpot","PatientController#GoToCheckupChair","PatientController#GoToWaitingChair","PatientController#GoToTreatmentChair","PatientController#GoToEmergencyQueue","PatientController#GoToWaitSpot","PatientController#SendToChairViaWaypoint","PatientController#SendToSeatViaPath","PatientController#LeaveViaWaypoints","PatientController#WalkToPointDirect","PatientController#WalkToPointDirectNoAnim","PatientController#StartMove","PlayableDynamicJoystick#init","PlayableDynamicJoystick#Horizontal#get","PlayableDynamicJoystick#Vertical#get","PlayableDynamicJoystick#Direction#get","PlayableDynamicJoystick#init","PlayableDynamicJoystick#OnGameEnd","PlayableDynamicJoystick#Start","PlayableDynamicJoystick#Update","PlayableDynamicJoystick#IsPointerOverUI","PlayableDynamicJoystick#OnDrag","PlayableDynamicJoystick#OnMouseDown","PlayableDynamicJoystick#OnMouseUp","PlayableDynamicJoystick#SetBackgroundAlpha","PlayableDynamicJoystick#ScreenPointToAnchoredPosition","PlayableDynamicJoystick#HandleInput","PlayableDynamicJoystick#FormatInput","PlayerAnimationController#init","PlayerAnimationController#Awake","PlayerAnimationController#Update","PlayerAnimationController#SetAtReception","PlayerAnimationController#SetAtDoctor","PlayerAnimationController#OnMedicinePickedUp","PlayerAnimationController#OnMedicineDelivered","PlayerAnimationController#ForceRefresh","PlayerAnimationController#RefreshAnimation","PlayerMedicinePanel#init","PlayerMedicinePanel#init","PlayerMedicinePanel#Awake","PlayerMedicinePanel#LateUpdate","PlayerMedicinePanel#ShowPanel","PlayerMedicinePanel#HidePanel","PlayerMedicinePanel#HideAfterDelivery","PlayerMedicinePanel#UpdateUI","PlayerMedicinePanel#ShowVisual","PlayerMedicinePanel#HideVisual","PlayerMedicinePanel#CancelLinger","PreDoctorWaitingManager#init","PreDoctorWaitingManager#EnqueuePatient","PreDoctorWaitingManager#PatientArrived","PreDoctorWaitingManager#OnBuildingUnlocked","PreDoctorWaitingManager#OnCheckupChairFreed","PreDoctorWaitingManager#RouteUnlockedPatient","PreDoctorWaitingManager#SendToCheckupChair","PreDoctorWaitingManager#SendToWaitingChair","PreDoctorWaitingManager#MoveToStandSpot","PreEmergencyWaitingManager#ArrowFlow#get","PreEmergencyWaitingManager#init","PreEmergencyWaitingManager#EnqueuePatient","PreEmergencyWaitingManager#PatientArrived","PreEmergencyWaitingManager#OnBuildingUnlocked","PreEmergencyWaitingManager#RouteToWaitingPoint","PreEmergencyWaitingManager#TrySendToBed","PreEmergencyWaitingManager#MoveToLobbySpot","ReceptionManager#GM#get","ReceptionManager#init","ReceptionManager#Start","ReceptionManager#PatientReachedReception","ReceptionManager#OnTriggerEnter","ReceptionManager#OnTriggerExit","ReceptionManager#TryServeNext","ReceptionManager#BeginServe","ReceptionManager#ResumeServe","ReceptionManager#PauseServing","ReceptionManager#ServeCoroutine","ReceptionManager#ShowGreenCircle","ReceptionManager#ShowWhiteCircle","RoomManager#init","RoomManager#init","RoomManager#Awake","RoomManager#Start","RoomManager#OnDestroy","RoomManager#OnTriggerEnter","RoomManager#SetRoomActive","TreatmentAreaManager#ChairTarget#get","TreatmentAreaManager#DoctorCounter#get","TreatmentAreaManager#MedicineDelivery#get","TreatmentAreaManager#MedicinePanel#get","TreatmentAreaManager#Audio#get","TreatmentAreaManager#TutorialPanel#get","TreatmentAreaManager#init","TreatmentAreaManager#Awake","TreatmentAreaManager#OnTriggerEnter","TreatmentAreaManager#OnTriggerExit","TreatmentAreaManager#RegisterDelivery","TreatmentAreaManager#PatientReachedTreatmentChair","TreatmentAreaManager#ArmDelivery","TreatmentAreaManager#CompleteDelivery","TreatmentAreaManager#FinishAfterFrame","TreatmentAreaManager#SendPatientOut","TreatmentAreaManager#GetNextOccupiedChairTarget","TutorialPanelController#init","TutorialPanelController#Awake","TutorialPanelController#Start","TutorialPanelController#OnDestroy","TutorialPanelController#HandleFlowStateChanged","TutorialPanelController#ShowStep","TutorialPanelController#ShowVisual","TutorialPanelController#HideVisual","TutorialPanelController#RunStep","WalletManager#init","WalletManager#init","WalletManager#Start","WalletManager#AddXP","WalletManager#AddMoney","WalletManager#SpendMoney","WalletManager#GetMoney","WalletManager#UpdateXPUI","WalletManager#UpdateMoneyUI"]' ) ); }
/**
 * @version 1.0.9718.34292
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*ArrowFlowManager start.*/
    Bridge.define("ArrowFlowManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Messages: null,
                Up: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#init", this ); }

                    this.Up = new UnityEngine.Vector3();
                    this.Messages = System.Array.init([
                        "Serve 2 Patients at Reception", 
                        "Collect Cash!", 
                        "Unlock the Doctor Room!", 
                        "Serve Patients at Doctor Counter", 
                        "Pick up the Capsule!", 
                        "Deliver Medicine to Patient!", 
                        "Unlock the Emergency Room!", 
                        "Deliver Medicine to Emergency Patient!", 
                        "Pick up Emergency Capsule!", 
                        ""
                    ], System.String);
                    this.Up = pc.Vec3.UP.clone();
                }
            }
        },
        fields: {
            currentState: 0,
            arrowObject: null,
            playerTransform: null,
            distanceFromPlayer: 0,
            heightOffset: 0,
            modelRotationOffsetY: 0,
            arrowRenderer: null,
            messageText: null,
            receptionTarget: null,
            cashBundleTarget: null,
            unlockPointTarget: null,
            emergencyUnlockPointTarget: null,
            doctorRoomTarget: null,
            capsuleCounterTarget: null,
            emergencyCapsuleTarget: null,
            emergencyBedTarget: null,
            activeTreatmentChairTarget: null,
            _doctorRoomUnlocked: false,
            _suppressCount: 0,
            _trackedTarget: null,
            _hasCustomCashTarget: false,
            _arrowTransform: null,
            _currentMessage: null,
            _arrowVisible: false
        },
        events: {
            OnFlowStateChanged: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#init", this ); }

                this.currentState = ArrowFlowManager.FlowState.PointToReception;
                this.distanceFromPlayer = 1.5;
                this.heightOffset = 0.2;
                this.modelRotationOffsetY = 0.0;
                this._currentMessage = "";
            }
        },
        methods: {
            /*ArrowFlowManager.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#Start", this ); }

                if (UnityEngine.GameObject.op_Inequality(this.arrowObject, null)) {
                    this._arrowTransform = this.arrowObject.transform;
                    this.arrowObject.SetActive(true);
                }
                if (UnityEngine.Component.op_Inequality(this.arrowRenderer, null)) {
                    this.arrowRenderer.enabled = false;
                }
                this._arrowVisible = false;

                this.TransitionTo(ArrowFlowManager.FlowState.PointToReception);
            },
            /*ArrowFlowManager.Start end.*/

            /*ArrowFlowManager.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#LateUpdate", this ); }

                if (!this._arrowVisible || UnityEngine.Component.op_Equality(this._trackedTarget, null) || UnityEngine.Component.op_Equality(this.playerTransform, null) || UnityEngine.Component.op_Equality(this._arrowTransform, null)) {
                    return;
                }

                var playerPos = this.playerTransform.position.$clone();
                var direction = this._trackedTarget.position.$clone().sub( playerPos );
                direction.y = 0.0;

                var sqrMag = direction.lengthSq();
                if (sqrMag > 0.01) {
                    var dir = direction.$clone().scale( 1.0 / ( Math.sqrt(sqrMag) ) );
                    var yAngle = Math.atan2(dir.x, dir.z) * UnityEngine.Mathf.Rad2Deg;

                    this._arrowTransform.position = playerPos.$clone().add( dir.$clone().clone().scale( this.distanceFromPlayer ) ).add( ArrowFlowManager.Up.$clone().clone().scale( this.heightOffset ) );
                    this._arrowTransform.rotation = new pc.Quat().setFromEulerAngles_Unity( 90.0, yAngle + this.modelRotationOffsetY, 180.0 );
                }
            },
            /*ArrowFlowManager.LateUpdate end.*/

            /*ArrowFlowManager.HideTemporarily start.*/
            HideTemporarily: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#HideTemporarily", this ); }

                this._suppressCount = (this._suppressCount + 1) | 0;
                this.HideArrowVisual();
            },
            /*ArrowFlowManager.HideTemporarily end.*/

            /*ArrowFlowManager.Restore start.*/
            Restore: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#Restore", this ); }

                this._suppressCount = UnityEngine.Mathf.Max(0, ((this._suppressCount - 1) | 0));
                if (this._suppressCount === 0) {
                    this.RefreshArrow();
                }
            },
            /*ArrowFlowManager.Restore end.*/

            /*ArrowFlowManager.ForceRestore start.*/
            ForceRestore: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ForceRestore", this ); }

                this._suppressCount = 0;
                this.RefreshArrow();
            },
            /*ArrowFlowManager.ForceRestore end.*/

            /*ArrowFlowManager.SetDoctorCashBundleTarget start.*/
            SetDoctorCashBundleTarget: function (doctorCashTarget) {
if ( TRACE ) { TRACE( "ArrowFlowManager#SetDoctorCashBundleTarget", this ); }

                this._hasCustomCashTarget = true;
                this.currentState = ArrowFlowManager.FlowState.PointToCashBundle;
                this._trackedTarget = doctorCashTarget;
                this.RefreshArrow();
                this.ShowMessage$1("Collect Cash!");
                !Bridge.staticEquals(this.OnFlowStateChanged, null) ? this.OnFlowStateChanged(ArrowFlowManager.FlowState.PointToCashBundle) : null;
            },
            /*ArrowFlowManager.SetDoctorCashBundleTarget end.*/

            /*ArrowFlowManager.OnCashCollected start.*/
            OnCashCollected: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#OnCashCollected", this ); }

                if (this.currentState !== ArrowFlowManager.FlowState.PointToCashBundle) {
                    return;
                }
                this._hasCustomCashTarget = false;

                this.TransitionTo(this._doctorRoomUnlocked ? ArrowFlowManager.FlowState.PointToEmergencyUnlockPoint : ArrowFlowManager.FlowState.PointToUnlockPoint);
            },
            /*ArrowFlowManager.OnCashCollected end.*/

            /*ArrowFlowManager.OnDoctorRoomUnlocked start.*/
            OnDoctorRoomUnlocked: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#OnDoctorRoomUnlocked", this ); }

                if (this._doctorRoomUnlocked) {
                    return;
                }
                this._doctorRoomUnlocked = true;
                this.TransitionTo(ArrowFlowManager.FlowState.PointToDoctorRoom);
            },
            /*ArrowFlowManager.OnDoctorRoomUnlocked end.*/

            /*ArrowFlowManager.GoToReceptionState start.*/
            GoToReceptionState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToReceptionState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToReception);
            },
            /*ArrowFlowManager.GoToReceptionState end.*/

            /*ArrowFlowManager.GoToDoctorRoomState start.*/
            GoToDoctorRoomState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToDoctorRoomState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToDoctorRoom);
            },
            /*ArrowFlowManager.GoToDoctorRoomState end.*/

            /*ArrowFlowManager.GoToCashBundleState start.*/
            GoToCashBundleState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToCashBundleState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToCashBundle);
            },
            /*ArrowFlowManager.GoToCashBundleState end.*/

            /*ArrowFlowManager.GoToCapsuleCounterState start.*/
            GoToCapsuleCounterState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToCapsuleCounterState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToCapsuleCounter);
            },
            /*ArrowFlowManager.GoToCapsuleCounterState end.*/

            /*ArrowFlowManager.GoToTreatmentChairState start.*/
            GoToTreatmentChairState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToTreatmentChairState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToTreatmentChair);
            },
            /*ArrowFlowManager.GoToTreatmentChairState end.*/

            /*ArrowFlowManager.GoToEmergencyUnlockPointState start.*/
            GoToEmergencyUnlockPointState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToEmergencyUnlockPointState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToEmergencyUnlockPoint);
            },
            /*ArrowFlowManager.GoToEmergencyUnlockPointState end.*/

            /*ArrowFlowManager.GoToEmergencyBedState start.*/
            GoToEmergencyBedState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToEmergencyBedState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToEmergencyBed);
            },
            /*ArrowFlowManager.GoToEmergencyBedState end.*/

            /*ArrowFlowManager.GoToEmergencyCapsuleState start.*/
            GoToEmergencyCapsuleState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToEmergencyCapsuleState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.PointToEmergencyCapsule);
            },
            /*ArrowFlowManager.GoToEmergencyCapsuleState end.*/

            /*ArrowFlowManager.GoToDoneState start.*/
            GoToDoneState: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#GoToDoneState", this ); }

                this.TransitionTo(ArrowFlowManager.FlowState.Done);
            },
            /*ArrowFlowManager.GoToDoneState end.*/

            /*ArrowFlowManager.ShowMessage start.*/
            ShowMessage: function (state) {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowMessage", this ); }

                var i = state;
                if (i >= ArrowFlowManager.Messages.length) {
                    return;
                }
                var msg = ArrowFlowManager.Messages[i];
                if (Bridge.referenceEquals(msg, this._currentMessage)) {
                    return;
                }
                this._currentMessage = msg;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.messageText, null)) {
                    this.messageText.text = msg;
                }
            },
            /*ArrowFlowManager.ShowMessage end.*/

            /*ArrowFlowManager.ShowMessage$1 start.*/
            ShowMessage$1: function (text) {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowMessage$1", this ); }

                if (Bridge.referenceEquals(text, this._currentMessage)) {
                    return;
                }
                this._currentMessage = text;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.messageText, null)) {
                    this.messageText.text = text;
                }
            },
            /*ArrowFlowManager.ShowMessage$1 end.*/

            /*ArrowFlowManager.ShowCashBundleMessage start.*/
            ShowCashBundleMessage: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowCashBundleMessage", this ); }

                this.ShowMessage(ArrowFlowManager.FlowState.PointToCashBundle);
            },
            /*ArrowFlowManager.ShowCashBundleMessage end.*/

            /*ArrowFlowManager.ShowDoctorRoomMessage start.*/
            ShowDoctorRoomMessage: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowDoctorRoomMessage", this ); }

                this.ShowMessage(ArrowFlowManager.FlowState.PointToDoctorRoom);
            },
            /*ArrowFlowManager.ShowDoctorRoomMessage end.*/

            /*ArrowFlowManager.ShowCapsuleCounterMessage start.*/
            ShowCapsuleCounterMessage: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowCapsuleCounterMessage", this ); }

                this.ShowMessage(ArrowFlowManager.FlowState.PointToCapsuleCounter);
            },
            /*ArrowFlowManager.ShowCapsuleCounterMessage end.*/

            /*ArrowFlowManager.ShowTreatmentChairMessage start.*/
            ShowTreatmentChairMessage: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowTreatmentChairMessage", this ); }

                this.ShowMessage(ArrowFlowManager.FlowState.PointToTreatmentChair);
            },
            /*ArrowFlowManager.ShowTreatmentChairMessage end.*/

            /*ArrowFlowManager.ShowEmergencyUnlockPointMessage start.*/
            ShowEmergencyUnlockPointMessage: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowEmergencyUnlockPointMessage", this ); }

                this.ShowMessage(ArrowFlowManager.FlowState.PointToEmergencyUnlockPoint);
            },
            /*ArrowFlowManager.ShowEmergencyUnlockPointMessage end.*/

            /*ArrowFlowManager.ShowEmergencyBedMessage start.*/
            ShowEmergencyBedMessage: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowEmergencyBedMessage", this ); }

                this.ShowMessage(ArrowFlowManager.FlowState.PointToEmergencyBed);
            },
            /*ArrowFlowManager.ShowEmergencyBedMessage end.*/

            /*ArrowFlowManager.ShowEmergencyCapsuleMessage start.*/
            ShowEmergencyCapsuleMessage: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowEmergencyCapsuleMessage", this ); }

                this.ShowMessage(ArrowFlowManager.FlowState.PointToEmergencyCapsule);
            },
            /*ArrowFlowManager.ShowEmergencyCapsuleMessage end.*/

            /*ArrowFlowManager.TransitionTo start.*/
            TransitionTo: function (newState) {
if ( TRACE ) { TRACE( "ArrowFlowManager#TransitionTo", this ); }

                if (newState !== ArrowFlowManager.FlowState.PointToCashBundle) {
                    this._hasCustomCashTarget = false;
                }

                var previous = this.currentState;
                this.currentState = newState;
                this.UpdateTrackedTarget();
                this.RefreshArrow();

                if (newState !== ArrowFlowManager.FlowState.Done) {
                    this.ShowMessage(newState);
                }

                if (newState !== previous) {
                    !Bridge.staticEquals(this.OnFlowStateChanged, null) ? this.OnFlowStateChanged(newState) : null;
                }
            },
            /*ArrowFlowManager.TransitionTo end.*/

            /*ArrowFlowManager.UpdateTrackedTarget start.*/
            UpdateTrackedTarget: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#UpdateTrackedTarget", this ); }

                if (this.currentState === ArrowFlowManager.FlowState.PointToCashBundle && this._hasCustomCashTarget) {
                    return;
                }
                var t = this.TargetForState(this.currentState);
                if (UnityEngine.Component.op_Inequality(t, null)) {
                    this._trackedTarget = t;
                }
            },
            /*ArrowFlowManager.UpdateTrackedTarget end.*/

            /*ArrowFlowManager.RefreshArrow start.*/
            RefreshArrow: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#RefreshArrow", this ); }

                if (this.currentState === ArrowFlowManager.FlowState.Done || this._suppressCount > 0) {
                    this.HideArrowVisual();
                } else {
                    this.ShowArrowVisual();
                }
            },
            /*ArrowFlowManager.RefreshArrow end.*/

            /*ArrowFlowManager.ShowArrowVisual start.*/
            ShowArrowVisual: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#ShowArrowVisual", this ); }

                if (UnityEngine.Component.op_Equality(this.arrowRenderer, null) || UnityEngine.Component.op_Equality(this._trackedTarget, null) || this._arrowVisible) {
                    return;
                }
                this._arrowVisible = true;
                this.arrowRenderer.enabled = true;
            },
            /*ArrowFlowManager.ShowArrowVisual end.*/

            /*ArrowFlowManager.HideArrowVisual start.*/
            HideArrowVisual: function () {
if ( TRACE ) { TRACE( "ArrowFlowManager#HideArrowVisual", this ); }

                if (UnityEngine.Component.op_Equality(this.arrowRenderer, null) || !this._arrowVisible) {
                    return;
                }
                this._arrowVisible = false;
                this.arrowRenderer.enabled = false;
            },
            /*ArrowFlowManager.HideArrowVisual end.*/

            /*ArrowFlowManager.TargetForState start.*/
            TargetForState: function (state) {
if ( TRACE ) { TRACE( "ArrowFlowManager#TargetForState", this ); }

                switch (state) {
                    case ArrowFlowManager.FlowState.PointToReception: 
                        return this.receptionTarget;
                    case ArrowFlowManager.FlowState.PointToCashBundle: 
                        return this.cashBundleTarget;
                    case ArrowFlowManager.FlowState.PointToUnlockPoint: 
                        return this.unlockPointTarget;
                    case ArrowFlowManager.FlowState.PointToEmergencyUnlockPoint: 
                        return this.emergencyUnlockPointTarget;
                    case ArrowFlowManager.FlowState.PointToDoctorRoom: 
                        return this.doctorRoomTarget;
                    case ArrowFlowManager.FlowState.PointToCapsuleCounter: 
                        return this.capsuleCounterTarget;
                    case ArrowFlowManager.FlowState.PointToTreatmentChair: 
                        return this.activeTreatmentChairTarget;
                    case ArrowFlowManager.FlowState.PointToEmergencyBed: 
                        return this.emergencyBedTarget;
                    case ArrowFlowManager.FlowState.PointToEmergencyCapsule: 
                        return this.emergencyCapsuleTarget;
                    default: 
                        return null;
                }
            },
            /*ArrowFlowManager.TargetForState end.*/


        },
        overloads: {
            "ShowMessage(string)": "ShowMessage$1"
        }
    });
    /*ArrowFlowManager end.*/

    /*ArrowFlowManager+FlowState start.*/
    Bridge.define("ArrowFlowManager.FlowState", {
        $kind: 1006,
        statics: {
            fields: {
                PointToReception: 0,
                PointToCashBundle: 1,
                PointToUnlockPoint: 2,
                PointToDoctorRoom: 3,
                PointToCapsuleCounter: 4,
                PointToTreatmentChair: 5,
                PointToEmergencyUnlockPoint: 6,
                PointToEmergencyBed: 7,
                PointToEmergencyCapsule: 8,
                Done: 9
            }
        }
    });
    /*ArrowFlowManager+FlowState end.*/

    /*AudioManager start.*/
    Bridge.define("AudioManager", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            bgmSource: null,
            bgmClip: null,
            _cashSource: null,
            cashCollectClip: null,
            _servingSource: null,
            servingClip: null,
            _unlockSource: null,
            unlockClip: null,
            _treatmentSource: null,
            treatmentCompleteClip: null
        },
        methods: {
            /*AudioManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "AudioManager#Awake", this ); }

                if (UnityEngine.Component.op_Inequality(this.bgmSource, null)) {
                    this.bgmSource.Play();
                }
            },
            /*AudioManager.Awake end.*/

            /*AudioManager.PlayCashCollectSound start.*/
            PlayCashCollectSound: function () {
if ( TRACE ) { TRACE( "AudioManager#PlayCashCollectSound", this ); }

                if (UnityEngine.Component.op_Inequality(this._cashSource, null)) {
                    this._cashSource.Play();
                }
            },
            /*AudioManager.PlayCashCollectSound end.*/

            /*AudioManager.PlayServingSound start.*/
            PlayServingSound: function () {
if ( TRACE ) { TRACE( "AudioManager#PlayServingSound", this ); }

                if (UnityEngine.Component.op_Inequality(this._servingSource, null)) {
                    this._servingSource.Play();
                }
            },
            /*AudioManager.PlayServingSound end.*/

            /*AudioManager.PlayUnlockSound start.*/
            PlayUnlockSound: function () {
if ( TRACE ) { TRACE( "AudioManager#PlayUnlockSound", this ); }

                if (UnityEngine.Component.op_Inequality(this._unlockSource, null)) {
                    this._unlockSource.Play();
                }
            },
            /*AudioManager.PlayUnlockSound end.*/

            /*AudioManager.PlayTreatmentCompleteSound start.*/
            PlayTreatmentCompleteSound: function () {
if ( TRACE ) { TRACE( "AudioManager#PlayTreatmentCompleteSound", this ); }

                if (UnityEngine.Component.op_Inequality(this._treatmentSource, null)) {
                    this._treatmentSource.Play();
                }
            },
            /*AudioManager.PlayTreatmentCompleteSound end.*/


        }
    });
    /*AudioManager end.*/

    /*BuildingAppearEffect start.*/
    Bridge.define("BuildingAppearEffect", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            building: null,
            duration: 0,
            _targetScale: null,
            _buildingTransform: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "BuildingAppearEffect#init", this ); }

                this._targetScale = new UnityEngine.Vector3();
                this.duration = 0.5;
            }
        },
        methods: {
            /*BuildingAppearEffect.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "BuildingAppearEffect#Awake", this ); }

                if (UnityEngine.GameObject.op_Equality(this.building, null)) {
                    return;
                }
                this._buildingTransform = this.building.transform;
                this._targetScale = this._buildingTransform.localScale.$clone();
                if (this.building.activeSelf) {
                    this._buildingTransform.localScale = pc.Vec3.ZERO.clone();
                }
            },
            /*BuildingAppearEffect.Awake end.*/

            /*BuildingAppearEffect.Show start.*/
            Show: function () {
if ( TRACE ) { TRACE( "BuildingAppearEffect#Show", this ); }

                if (UnityEngine.GameObject.op_Inequality(this.building, null)) {
                    this.StartCoroutine$1(this.ShowRoutine());
                }
            },
            /*BuildingAppearEffect.Show end.*/

            /*BuildingAppearEffect.ShowRoutine start.*/
            ShowRoutine: function () {
if ( TRACE ) { TRACE( "BuildingAppearEffect#ShowRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    elapsed,
                    invDuration,
                    t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this._buildingTransform.localScale = pc.Vec3.ZERO.clone();
                                        this.building.SetActive(true);

                                        elapsed = 0.0;
                                        invDuration = this.duration > 0.0 ? 1.0 / this.duration : 1.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( elapsed < this.duration ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    elapsed += UnityEngine.Time.deltaTime;
                                        t = pc.math.smoothstep(0.0, 1.0, elapsed * invDuration);
                                        this._buildingTransform.localScale = this._targetScale.$clone().clone().scale( t );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this._buildingTransform.localScale = this._targetScale.$clone();

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*BuildingAppearEffect.ShowRoutine end.*/


        }
    });
    /*BuildingAppearEffect end.*/

    /*BuildingUnlockManager start.*/
    Bridge.define("BuildingUnlockManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                DRAIN_TICK: 0,
                _cashPool: null
            },
            props: {
                GM: {
                    get: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#GM#get", this ); }

                        return GameManager.Instance;
                    }
                }
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#init", this ); }

                    this.DRAIN_TICK = 0.05;
                    this._cashPool = new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor();
                }
            }
        },
        fields: {
            buildingAppearEffect: null,
            cameraFocusPoint: null,
            unlockCost: 0,
            drainRatePerSecond: 0,
            unlockPanel: null,
            unlockCostText: null,
            fillImage: null,
            cashDropPrefab: null,
            cashSpawnPoint: null,
            cashDropSpeed: 0,
            cashSpawnInterval: 0,
            cashPoolSize: 0,
            objectsToHideOnUnlock: null,
            greenCircle: null,
            whiteCircle: null,
            notifyPreDoctorWaiting: false,
            notifyPreEmergencyWaiting: false,
            cameraFollower: null,
            _isUnlocked: false,
            _isDraining: false,
            _totalDrained: 0,
            _lastDisplayedCost: 0,
            _drainCoroutine: null,
            _cashDropCoroutine: null,
            _waitCashInterval: null,
            _waitDrainTick: null,
            _activeCashList: null
        },
        props: {
            UnlockCost: {
                get: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#UnlockCost#get", this ); }

                    return this.unlockCost;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#init", this ); }

                this.unlockCost = 200.0;
                this.drainRatePerSecond = 50.0;
                this.cashDropSpeed = 2.0;
                this.cashSpawnInterval = 0.25;
                this.cashPoolSize = 5;
                this.notifyPreDoctorWaiting = false;
                this.notifyPreEmergencyWaiting = false;
                this._lastDisplayedCost = -1;
                this._activeCashList = new (System.Collections.Generic.List$1(BuildingUnlockManager.ActiveCash)).$ctor2(8);
            }
        },
        methods: {
            /*BuildingUnlockManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#Awake", this ); }

                this._waitCashInterval = new UnityEngine.WaitForSeconds(this.cashSpawnInterval);
                this._waitDrainTick = new UnityEngine.WaitForSeconds(BuildingUnlockManager.DRAIN_TICK);
                this.UpdateCostText(0.0);
                if (UnityEngine.MonoBehaviour.op_Inequality(this.fillImage, null)) {
                    this.fillImage.fillAmount = 0.0;
                }
                this.InitCashPool();
            },
            /*BuildingUnlockManager.Awake end.*/

            /*BuildingUnlockManager.InitCashPool start.*/
            InitCashPool: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#InitCashPool", this ); }

                if (BuildingUnlockManager._cashPool.Count > 0) {
                    return;
                }

                for (var i = 0; i < this.cashPoolSize; i = (i + 1) | 0) {
                    if (UnityEngine.GameObject.op_Equality(this.cashDropPrefab, null) || UnityEngine.Component.op_Equality(this.cashSpawnPoint, null)) {
                        break;
                    }
                    var cash = UnityEngine.Object.Instantiate$2(UnityEngine.GameObject, this.cashDropPrefab, this.cashSpawnPoint.position, pc.Quat.IDENTITY.clone());
                    cash.SetActive(false);
                    BuildingUnlockManager._cashPool.add(cash);
                }
            },
            /*BuildingUnlockManager.InitCashPool end.*/

            /*BuildingUnlockManager.GetPooledCash start.*/
            GetPooledCash: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#GetPooledCash", this ); }

                var count = BuildingUnlockManager._cashPool.Count;
                for (var i = 0; i < count; i = (i + 1) | 0) {
                    if (UnityEngine.GameObject.op_Inequality(BuildingUnlockManager._cashPool.getItem(i), null) && !BuildingUnlockManager._cashPool.getItem(i).activeSelf) {
                        return BuildingUnlockManager._cashPool.getItem(i);
                    }
                }
                return null;
            },
            /*BuildingUnlockManager.GetPooledCash end.*/

            /*BuildingUnlockManager.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "BuildingUnlockManager#OnTriggerEnter", this ); }

                this.ShowGreenCircle();
                if (UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.arrowFlow, null)) {
                    BuildingUnlockManager.GM.arrowFlow.HideTemporarily();
                }
                this.StartDrain();
            },
            /*BuildingUnlockManager.OnTriggerEnter end.*/

            /*BuildingUnlockManager.OnTriggerExit start.*/
            OnTriggerExit: function (other) {
if ( TRACE ) { TRACE( "BuildingUnlockManager#OnTriggerExit", this ); }

                this.ShowWhiteCircle();
                this.PauseDrain();
                if (!this._isUnlocked && UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.arrowFlow, null)) {
                    BuildingUnlockManager.GM.arrowFlow.Restore();
                }
            },
            /*BuildingUnlockManager.OnTriggerExit end.*/

            /*BuildingUnlockManager.StartDrain start.*/
            StartDrain: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#StartDrain", this ); }

                if (this._isDraining || this._isUnlocked || UnityEngine.MonoBehaviour.op_Equality(BuildingUnlockManager.GM, null) || UnityEngine.MonoBehaviour.op_Equality(BuildingUnlockManager.GM.wallet, null)) {
                    return;
                }

                var money = BuildingUnlockManager.GM.wallet.GetMoney();
                if (money < 0.01) {
                    if (this.notifyPreEmergencyWaiting && UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.arrowFlow, null)) {
                        BuildingUnlockManager.GM.arrowFlow.GoToCashBundleState();
                        BuildingUnlockManager.GM.arrowFlow.Restore();
                        BuildingUnlockManager.GM.arrowFlow.ShowCashBundleMessage();
                    }
                    return;
                }

                this._isDraining = true;
                this._drainCoroutine = this.StartCoroutine$1(this.DrainCoroutine());
                this._cashDropCoroutine = this.StartCoroutine$1(this.CashDropCoroutine());
            },
            /*BuildingUnlockManager.StartDrain end.*/

            /*BuildingUnlockManager.PauseDrain start.*/
            PauseDrain: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#PauseDrain", this ); }

                if (!this._isDraining) {
                    return;
                }
                this._isDraining = false;
                if (this._drainCoroutine != null) {
                    this.StopCoroutine$2(this._drainCoroutine);
                    this._drainCoroutine = null;
                }
                if (this._cashDropCoroutine != null) {
                    this.StopCoroutine$2(this._cashDropCoroutine);
                    this._cashDropCoroutine = null;
                }
                this.HideAllPooledCash();
            },
            /*BuildingUnlockManager.PauseDrain end.*/

            /*BuildingUnlockManager.DrainCoroutine start.*/
            DrainCoroutine: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#DrainCoroutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    needed,
                    remaining,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if ( this._totalDrained < this.unlockCost ) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 11;
                                        continue;
                                }
                                case 1: {
                                    needed = UnityEngine.Mathf.Min(this.drainRatePerSecond * BuildingUnlockManager.DRAIN_TICK, this.unlockCost - this._totalDrained);

                                        if (UnityEngine.MonoBehaviour.op_Equality(BuildingUnlockManager.GM, null) || UnityEngine.MonoBehaviour.op_Equality(BuildingUnlockManager.GM.wallet, null)) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 2: {
                                    return false;
                                }
                                case 3: {
                                    if (!BuildingUnlockManager.GM.wallet.SpendMoney(needed)) {
                                            $step = 4;
                                            continue;
                                        } else  {
                                            $step = 8;
                                            continue;
                                        }
                                }
                                case 4: {
                                    remaining = BuildingUnlockManager.GM.wallet.GetMoney();
                                        if (remaining >= 0.01 && BuildingUnlockManager.GM.wallet.SpendMoney(remaining)) {
                                            $step = 5;
                                            continue;
                                        } else  {
                                            $step = 6;
                                            continue;
                                        }
                                }
                                case 5: {
                                    this._totalDrained += remaining;
                                    $step = 7;
                                    continue;
                                }
                                case 6: {
                                    this.PauseDrain();
                                        return false;
                                    $step = 7;
                                    continue;
                                }
                                case 7: {
                                    $step = 9;
                                    continue;
                                }
                                case 8: {
                                    this._totalDrained += needed;
                                    $step = 9;
                                    continue;
                                }
                                case 9: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(this.fillImage, null)) {
                                            this.fillImage.fillAmount = this._totalDrained / this.unlockCost;
                                        }
                                        this.UpdateCostText(this._totalDrained);

                                        $enumerator.current = this._waitDrainTick;
                                        $step = 10;
                                        return true;
                                }
                                case 10: {
                                    
                                        $step = 0;
                                        continue;
                                }
                                case 11: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(this.fillImage, null)) {
                                            this.fillImage.fillAmount = 1.0;
                                        }
                                        this._isDraining = false;

                                        if (this._cashDropCoroutine != null) {
                                            this.StopCoroutine$2(this._cashDropCoroutine);
                                            this._cashDropCoroutine = null;
                                        }
                                        this.HideAllPooledCash();
                                        this.UnlockBuilding();

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*BuildingUnlockManager.DrainCoroutine end.*/

            /*BuildingUnlockManager.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#Update", this ); }

                if (this._activeCashList.Count === 0) {
                    return;
                }

                var endY = -1.0;
                var dt = UnityEngine.Time.deltaTime;
                var speed = this.cashDropSpeed;

                for (var i = (this._activeCashList.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var cash = this._activeCashList.getItem(i).$clone();
                    if (UnityEngine.GameObject.op_Equality(cash.go, null) || !cash.go.activeSelf) {
                        this._activeCashList.removeAt(i);
                        continue;
                    }

                    var pos = cash.tx.position.$clone();
                    var newY = UnityEngine.Mathf.MoveTowards(pos.y, endY, speed * dt);
                    cash.tx.position = new pc.Vec3( cash.spawnX, newY, cash.spawnZ );

                    if (UnityEngine.Mathf.Approximately(newY, endY) || newY <= endY) {
                        cash.go.SetActive(false);
                        this._activeCashList.removeAt(i);
                    }
                }
            },
            /*BuildingUnlockManager.Update end.*/

            /*BuildingUnlockManager.CashDropCoroutine start.*/
            CashDropCoroutine: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#CashDropCoroutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    cash,
                    spawnPos,
                    tx,
                    $t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if ( this._isDraining ) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 1: {
                                    cash = this.GetPooledCash();
                                        if (UnityEngine.GameObject.op_Inequality(cash, null) && UnityEngine.Component.op_Inequality(this.cashSpawnPoint, null)) {
                                            spawnPos = this.cashSpawnPoint.position.$clone();
                                            spawnPos.y = 2.0;
                                            tx = cash.transform;
                                            tx.position = spawnPos.$clone();
                                            cash.SetActive(true);

                                            this._activeCashList.add(($t = new BuildingUnlockManager.ActiveCash(), $t.go = cash, $t.tx = tx, $t.spawnX = spawnPos.x, $t.spawnZ = spawnPos.z, $t));
                                        }
                                        $enumerator.current = this._waitCashInterval;
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    
                                        $step = 0;
                                        continue;
                                }
                                case 3: {

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*BuildingUnlockManager.CashDropCoroutine end.*/

            /*BuildingUnlockManager.HideAllPooledCash start.*/
            HideAllPooledCash: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#HideAllPooledCash", this ); }

                var count = BuildingUnlockManager._cashPool.Count;
                for (var i = 0; i < count; i = (i + 1) | 0) {
                    if (UnityEngine.GameObject.op_Inequality(BuildingUnlockManager._cashPool.getItem(i), null)) {
                        BuildingUnlockManager._cashPool.getItem(i).SetActive(false);
                    }
                }
                this._activeCashList.clear();
            },
            /*BuildingUnlockManager.HideAllPooledCash end.*/

            /*BuildingUnlockManager.UpdateCostText start.*/
            UpdateCostText: function (drained) {
if ( TRACE ) { TRACE( "BuildingUnlockManager#UpdateCostText", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.unlockCostText, null)) {
                    return;
                }
                var remaining = Math.floor(UnityEngine.Mathf.Max(0.0, this.unlockCost - drained));
                if (remaining !== this._lastDisplayedCost) {
                    this._lastDisplayedCost = remaining;
                    this.unlockCostText.text = System.String.format("${0}", [Bridge.box(remaining, System.Int32)]);
                }
            },
            /*BuildingUnlockManager.UpdateCostText end.*/

            /*BuildingUnlockManager.UnlockBuilding start.*/
            UnlockBuilding: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#UnlockBuilding", this ); }

                var $t;
                if (this._isUnlocked) {
                    return;
                }
                this._isUnlocked = true;

                if (UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM, null)) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.audioManager, null)) {
                        BuildingUnlockManager.GM.audioManager.PlayUnlockSound();
                    }
                    if (UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.arrowFlow, null)) {
                        BuildingUnlockManager.GM.arrowFlow.Restore();
                    }
                }

                if (UnityEngine.GameObject.op_Inequality(this.unlockPanel, null)) {
                    this.unlockPanel.SetActive(false);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.buildingAppearEffect, null)) {
                    this.buildingAppearEffect.Show();
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.cameraFollower, null) && UnityEngine.Component.op_Inequality(this.cameraFocusPoint, null)) {
                    this.cameraFollower.FocusOnBuilding(this.cameraFocusPoint);
                }

                if (this.objectsToHideOnUnlock != null) {
                    var count = this.objectsToHideOnUnlock.Count;
                    for (var i = 0; i < count; i = (i + 1) | 0) {
                        UnityEngine.GameObject.op_Inequality(($t = this.objectsToHideOnUnlock.getItem(i)), null) ? $t.SetActive(false) : null;
                    }
                }

                this.ShowWhiteCircle();

                if (this.notifyPreDoctorWaiting && UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM, null)) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.arrowFlow, null)) {
                        BuildingUnlockManager.GM.arrowFlow.OnDoctorRoomUnlocked();
                    }
                    if (UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.preDoctorWaiting, null)) {
                        BuildingUnlockManager.GM.preDoctorWaiting.OnBuildingUnlocked();
                    }
                }

                if (this.notifyPreEmergencyWaiting && UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(BuildingUnlockManager.GM.preEmergencyWaiting, null)) {
                    BuildingUnlockManager.GM.preEmergencyWaiting.OnBuildingUnlocked();
                }
            },
            /*BuildingUnlockManager.UnlockBuilding end.*/

            /*BuildingUnlockManager.ShowGreenCircle start.*/
            ShowGreenCircle: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#ShowGreenCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(false);
                }
            },
            /*BuildingUnlockManager.ShowGreenCircle end.*/

            /*BuildingUnlockManager.ShowWhiteCircle start.*/
            ShowWhiteCircle: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager#ShowWhiteCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(true);
                }
            },
            /*BuildingUnlockManager.ShowWhiteCircle end.*/


        }
    });
    /*BuildingUnlockManager end.*/

    /*BuildingUnlockManager+ActiveCash start.*/
    Bridge.define("BuildingUnlockManager.ActiveCash", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager.ActiveCash#getDefaultValue", this ); }
 return new BuildingUnlockManager.ActiveCash(); }
            }
        },
        fields: {
            go: null,
            tx: null,
            spawnX: 0,
            spawnZ: 0
        },
        ctors: {
            ctor: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager.ActiveCash#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "BuildingUnlockManager.ActiveCash#getHashCode", this ); }

                var h = Bridge.addHash([3401068842, this.go, this.tx, this.spawnX, this.spawnZ]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "BuildingUnlockManager.ActiveCash#equals", this ); }

                if (!Bridge.is(o, BuildingUnlockManager.ActiveCash)) {
                    return false;
                }
                return Bridge.equals(this.go, o.go) && Bridge.equals(this.tx, o.tx) && Bridge.equals(this.spawnX, o.spawnX) && Bridge.equals(this.spawnZ, o.spawnZ);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "BuildingUnlockManager.ActiveCash#$clone", this ); }

                var s = to || new BuildingUnlockManager.ActiveCash();
                s.go = this.go;
                s.tx = this.tx;
                s.spawnX = this.spawnX;
                s.spawnZ = this.spawnZ;
                return s;
            }
        }
    });
    /*BuildingUnlockManager+ActiveCash end.*/

    /*CameraFollower start.*/
    Bridge.define("CameraFollower", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            positionOffset: null,
            followSpeed: 0,
            character: null,
            focusMoveDuration: 0,
            focusWaitDuration: 0,
            returnMoveDuration: 0,
            _isFocusing: false,
            _focusCoroutine: null,
            _transform: null,
            _waitFocus: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CameraFollower#init", this ); }

                this.positionOffset = new UnityEngine.Vector3();
                this.followSpeed = 5.0;
                this.focusMoveDuration = 1.0;
                this.focusWaitDuration = 2.0;
                this.returnMoveDuration = 1.0;
            }
        },
        methods: {
            /*CameraFollower.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "CameraFollower#Awake", this ); }

                this._transform = this.transform;
                this._waitFocus = new UnityEngine.WaitForSeconds(this.focusWaitDuration);
            },
            /*CameraFollower.Awake end.*/

            /*CameraFollower.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "CameraFollower#LateUpdate", this ); }

                if (this._isFocusing || UnityEngine.Component.op_Equality(this.character, null)) {
                    return;
                }
                this._transform.position = new pc.Vec3().lerp( this._transform.position, this.character.position.$clone().add( this.positionOffset ), this.followSpeed * UnityEngine.Time.deltaTime );
            },
            /*CameraFollower.LateUpdate end.*/

            /*CameraFollower.FocusOnBuilding start.*/
            FocusOnBuilding: function (focusPoint) {
if ( TRACE ) { TRACE( "CameraFollower#FocusOnBuilding", this ); }

                if (this._focusCoroutine != null) {
                    this.StopCoroutine$2(this._focusCoroutine);
                }
                this._focusCoroutine = this.StartCoroutine$1(this.FocusRoutine(focusPoint));
            },
            /*CameraFollower.FocusOnBuilding end.*/

            /*CameraFollower.FocusRoutine start.*/
            FocusRoutine: function (focusPoint) {
if ( TRACE ) { TRACE( "CameraFollower#FocusRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    startPos,
                    returnPos,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this._isFocusing = true;

                                        startPos = this._transform.position.$clone();
                                        returnPos = UnityEngine.Component.op_Inequality(this.character, null) ? this.character.position.$clone().add( this.positionOffset ) : startPos.$clone();

                                        $enumerator.current = this.MoveCamera(startPos, focusPoint.position, this.focusMoveDuration);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    $enumerator.current = this._waitFocus;
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    if (UnityEngine.Component.op_Inequality(this.character, null)) {
                                            returnPos = this.character.position.$clone().add( this.positionOffset );
                                        }
                                        $enumerator.current = this.MoveCamera(this._transform.position, returnPos, this.returnMoveDuration);
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    this._transform.position = returnPos.$clone();
                                        this._isFocusing = false;
                                        this._focusCoroutine = null;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*CameraFollower.FocusRoutine end.*/

            /*CameraFollower.MoveCamera start.*/
            MoveCamera: function (from, to, duration) {
if ( TRACE ) { TRACE( "CameraFollower#MoveCamera", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    elapsed,
                    invDur,
                    t,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    elapsed = 0.0;
                                        invDur = duration > 0.0 ? 1.0 / duration : 1.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( elapsed < duration ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    elapsed += UnityEngine.Time.deltaTime;
                                        t = pc.math.smoothstep(0.0, 1.0, elapsed * invDur);
                                        this._transform.position = new pc.Vec3().lerp( from, to, t );
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this._transform.position = to.$clone();

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*CameraFollower.MoveCamera end.*/


        }
    });
    /*CameraFollower end.*/

    /*CapsuleManager start.*/
    Bridge.define("CapsuleManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                CAPACITY: 0,
                Count: 0,
                capsuleInstances: null
            },
            props: {
                GM: {
                    get: function () {
if ( TRACE ) { TRACE( "CapsuleManager#GM#get", this ); }

                        return GameManager.Instance;
                    }
                }
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CapsuleManager#init", this ); }

                    this.CAPACITY = 2;
                    this.Count = 0;
                    this.capsuleInstances = new (System.Collections.Generic.List$1(CapsuleManager)).ctor();
                }
            },
            methods: {
                /*CapsuleManager.RemoveMedicine:static start.*/
                RemoveMedicine: function () {
if ( TRACE ) { TRACE( "CapsuleManager#RemoveMedicine", this ); }

                    if (CapsuleManager.Count <= 0) {
                        return;
                    }
                    CapsuleManager.Count = (CapsuleManager.Count - 1) | 0;
                    CapsuleManager.RefreshAll();
                    if (UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance, null) && UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance.playerAnimation, null)) {
                        GameManager.Instance.playerAnimation.OnMedicineDelivered();
                    }
                },
                /*CapsuleManager.RemoveMedicine:static end.*/

                /*CapsuleManager.RefreshAll:static start.*/
                RefreshAll: function () {
if ( TRACE ) { TRACE( "CapsuleManager#RefreshAll", this ); }

                    if (UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance, null) && UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance.playerMedicinePanel, null)) {
                        GameManager.Instance.playerMedicinePanel.UpdateUI(CapsuleManager.Count);
                    }

                    var instanceCount = CapsuleManager.capsuleInstances.Count;
                    for (var i = 0; i < instanceCount; i = (i + 1) | 0) {
                        var m = CapsuleManager.capsuleInstances.getItem(i);
                        if (UnityEngine.MonoBehaviour.op_Equality(m, null)) {
                            continue;
                        }
                        m.ApplyRack();
                        m.RefreshHand();
                    }
                },
                /*CapsuleManager.RefreshAll:static end.*/

                /*CapsuleManager.ApplyHandSlot:static start.*/
                ApplyHandSlot: function (slot, child, index) {
if ( TRACE ) { TRACE( "CapsuleManager#ApplyHandSlot", this ); }

                    if (UnityEngine.GameObject.op_Equality(slot, null)) {
                        return;
                    }
                    var held = index < CapsuleManager.Count;
                    slot.SetActive(held);
                    if (held && UnityEngine.GameObject.op_Inequality(child, null)) {
                        child.SetActive(true);
                    }
                },
                /*CapsuleManager.ApplyHandSlot:static end.*/


            }
        },
        fields: {
            greenCircle: null,
            whiteCircle: null,
            rackSlot0: null,
            rackSlot1: null,
            pickupPanel: null,
            pickupFill: null,
            pickupTime: 0,
            handSlot0: null,
            handSlot1: null,
            _playerInside: false,
            _isPickingUp: false,
            _pickupCoroutine: null,
            _slots: null,
            _handChild0: null,
            _handChild1: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CapsuleManager#init", this ); }

                this.pickupTime = 1.0;
            }
        },
        methods: {
            /*CapsuleManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "CapsuleManager#Awake", this ); }

                this._slots = System.Array.init([this.rackSlot0, this.rackSlot1], UnityEngine.GameObject);
                if (UnityEngine.GameObject.op_Inequality(this.handSlot0, null) && this.handSlot0.transform.childCount > 0) {
                    this._handChild0 = this.handSlot0.transform.GetChild(0).gameObject;
                }
                if (UnityEngine.GameObject.op_Inequality(this.handSlot1, null) && this.handSlot1.transform.childCount > 0) {
                    this._handChild1 = this.handSlot1.transform.GetChild(0).gameObject;
                }

                if (!CapsuleManager.capsuleInstances.contains(this)) {
                    CapsuleManager.capsuleInstances.add(this);
                }
                this.ApplyRack();
                this.RefreshHand();
            },
            /*CapsuleManager.Awake end.*/

            /*CapsuleManager.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "CapsuleManager#OnDestroy", this ); }

                CapsuleManager.capsuleInstances.remove(this);
            },
            /*CapsuleManager.OnDestroy end.*/

            /*CapsuleManager.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "CapsuleManager#OnTriggerEnter", this ); }

                this._playerInside = true;
                this.ShowGreenCircle();
                if (UnityEngine.MonoBehaviour.op_Inequality(CapsuleManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(CapsuleManager.GM.playerMedicinePanel, null)) {
                    CapsuleManager.GM.playerMedicinePanel.ShowPanel();
                }
                if (CapsuleManager.Count < CapsuleManager.CAPACITY && !this._isPickingUp) {
                    this._pickupCoroutine = this.StartCoroutine$1(this.PickupRoutine());
                }
            },
            /*CapsuleManager.OnTriggerEnter end.*/

            /*CapsuleManager.OnTriggerExit start.*/
            OnTriggerExit: function (other) {
if ( TRACE ) { TRACE( "CapsuleManager#OnTriggerExit", this ); }

                this._playerInside = false;
                this.CancelPickup();
                this.ShowWhiteCircle();
                if (UnityEngine.MonoBehaviour.op_Inequality(CapsuleManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(CapsuleManager.GM.playerMedicinePanel, null)) {
                    CapsuleManager.GM.playerMedicinePanel.HidePanel();
                }
            },
            /*CapsuleManager.OnTriggerExit end.*/

            /*CapsuleManager.PickupRoutine start.*/
            PickupRoutine: function () {
if ( TRACE ) { TRACE( "CapsuleManager#PickupRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    timer,
                    invTime,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this._isPickingUp = true;
                                        timer = 0.0;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.pickupFill, null)) {
                                            this.pickupFill.fillAmount = 0.0;
                                        }

                                        invTime = this.pickupTime > 0.0 ? 1.0 / this.pickupTime : 1.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( timer < this.pickupTime ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    timer += UnityEngine.Time.deltaTime;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.pickupFill, null)) {
                                            this.pickupFill.fillAmount = timer * invTime;
                                        }
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(this.pickupFill, null)) {
                                            this.pickupFill.fillAmount = 0.0;
                                        }
                                        this._isPickingUp = false;

                                        CapsuleManager.Count = (CapsuleManager.Count + 1) | 0;
                                        CapsuleManager.RefreshAll();
                                        if (UnityEngine.MonoBehaviour.op_Inequality(CapsuleManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(CapsuleManager.GM.playerAnimation, null)) {
                                            CapsuleManager.GM.playerAnimation.OnMedicinePickedUp();
                                        }
                                        this.OnCapsulePickedUp();

                                        if (CapsuleManager.Count < CapsuleManager.CAPACITY && this._playerInside) {
                                            this._pickupCoroutine = this.StartCoroutine$1(this.PickupRoutine());
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*CapsuleManager.PickupRoutine end.*/

            /*CapsuleManager.OnCapsulePickedUp start.*/
            OnCapsulePickedUp: function () {
if ( TRACE ) { TRACE( "CapsuleManager#OnCapsulePickedUp", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(CapsuleManager.GM, null)) {
                    return;
                }
                var af = CapsuleManager.GM.arrowFlow;
                if (UnityEngine.MonoBehaviour.op_Equality(af, null)) {
                    return;
                }

                if (af.currentState === ArrowFlowManager.FlowState.PointToCapsuleCounter) {
                    var targetChair = UnityEngine.MonoBehaviour.op_Inequality(CapsuleManager.GM.treatmentArea, null) ? CapsuleManager.GM.treatmentArea.GetNextOccupiedChairTarget() : null;
                    if (UnityEngine.Component.op_Inequality(targetChair, null)) {
                        af.activeTreatmentChairTarget = targetChair;
                        af.GoToTreatmentChairState();
                        af.ForceRestore();
                        af.ShowTreatmentChairMessage();
                    }
                } else if (af.currentState === ArrowFlowManager.FlowState.PointToEmergencyCapsule) {
                    af.GoToEmergencyBedState();
                    af.ForceRestore();
                    af.ShowEmergencyBedMessage();
                }
            },
            /*CapsuleManager.OnCapsulePickedUp end.*/

            /*CapsuleManager.CancelPickup start.*/
            CancelPickup: function () {
if ( TRACE ) { TRACE( "CapsuleManager#CancelPickup", this ); }

                if (this._pickupCoroutine != null) {
                    this.StopCoroutine$2(this._pickupCoroutine);
                    this._pickupCoroutine = null;
                }
                this._isPickingUp = false;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.pickupFill, null)) {
                    this.pickupFill.fillAmount = 0.0;
                }
            },
            /*CapsuleManager.CancelPickup end.*/

            /*CapsuleManager.ApplyRack start.*/
            ApplyRack: function () {
if ( TRACE ) { TRACE( "CapsuleManager#ApplyRack", this ); }

                for (var i = 0; i < this._slots.length; i = (i + 1) | 0) {
                    if (UnityEngine.GameObject.op_Equality(this._slots[i], null)) {
                        continue;
                    }
                    this._slots[i].SetActive(i >= CapsuleManager.Count);
                }
            },
            /*CapsuleManager.ApplyRack end.*/

            /*CapsuleManager.RefreshHand start.*/
            RefreshHand: function () {
if ( TRACE ) { TRACE( "CapsuleManager#RefreshHand", this ); }

                CapsuleManager.ApplyHandSlot(this.handSlot0, this._handChild0, 0);
                CapsuleManager.ApplyHandSlot(this.handSlot1, this._handChild1, 1);
            },
            /*CapsuleManager.RefreshHand end.*/

            /*CapsuleManager.ShowGreenCircle start.*/
            ShowGreenCircle: function () {
if ( TRACE ) { TRACE( "CapsuleManager#ShowGreenCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(false);
                }
            },
            /*CapsuleManager.ShowGreenCircle end.*/

            /*CapsuleManager.ShowWhiteCircle start.*/
            ShowWhiteCircle: function () {
if ( TRACE ) { TRACE( "CapsuleManager#ShowWhiteCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(true);
                }
            },
            /*CapsuleManager.ShowWhiteCircle end.*/


        }
    });
    /*CapsuleManager end.*/

    /*CashBundle start.*/
    Bridge.define("CashBundle", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            props: {
                GM: {
                    get: function () {
if ( TRACE ) { TRACE( "CashBundle#GM#get", this ); }

                        return GameManager.Instance;
                    }
                }
            }
        },
        fields: {
            cashValuePerRow: 0,
            player: null,
            row1: null,
            row2: null,
            _activeRows: 0,
            _collected: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CashBundle#init", this ); }

                this.cashValuePerRow = 100.0;
            }
        },
        methods: {
            /*CashBundle.AddCashRow start.*/
            AddCashRow: function () {
if ( TRACE ) { TRACE( "CashBundle#AddCashRow", this ); }

                if (this._activeRows >= 2) {
                    return;
                }
                this._activeRows = (this._activeRows + 1) | 0;
                this._collected = false;
                if (this._activeRows === 1) {
                    if (UnityEngine.GameObject.op_Inequality(this.row1, null)) {
                        this.row1.SetActive(true);
                    }
                } else {
                    if (UnityEngine.GameObject.op_Inequality(this.row2, null)) {
                        this.row2.SetActive(true);
                    }
                }
            },
            /*CashBundle.AddCashRow end.*/

            /*CashBundle.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "CashBundle#OnTriggerEnter", this ); }

                if (this._collected || this._activeRows === 0 || UnityEngine.GameObject.op_Equality(this.player, null) || UnityEngine.Component.op_Equality(other, null)) {
                    return;
                }
                if (UnityEngine.GameObject.op_Inequality(other.gameObject, this.player) && UnityEngine.GameObject.op_Inequality(other.transform.root.gameObject, this.player)) {
                    return;
                }

                this._collected = true;
                var total = this.cashValuePerRow * this._activeRows;
                this._activeRows = 0;
                if (UnityEngine.GameObject.op_Inequality(this.row1, null)) {
                    this.row1.SetActive(false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.row2, null)) {
                    this.row2.SetActive(false);
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(CashBundle.GM, null)) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(CashBundle.GM.audioManager, null)) {
                        CashBundle.GM.audioManager.PlayCashCollectSound();
                    }
                    if (UnityEngine.MonoBehaviour.op_Inequality(CashBundle.GM.wallet, null)) {
                        CashBundle.GM.wallet.AddMoney(total);
                    }
                }

                this._collected = false;
            },
            /*CashBundle.OnTriggerEnter end.*/


        }
    });
    /*CashBundle end.*/

    /*CharacterMovement start.*/
    Bridge.define("CharacterMovement", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                instance: null,
                Zero3: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CharacterMovement#init", this ); }

                    this.Zero3 = new UnityEngine.Vector3();
                    this.Zero3 = pc.Vec3.ZERO.clone();
                }
            }
        },
        fields: {
            joystick: null,
            playerCamera: null,
            moveSpeed: 0,
            rotationSpeed: 0,
            canMove: false,
            rb: null,
            movementThreshold: 0,
            _footstep: null,
            IsMoving: false,
            _movementThresholdSqr: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CharacterMovement#init", this ); }

                this.moveSpeed = 4.0;
                this.rotationSpeed = 15.0;
                this.movementThreshold = 0.01;
            }
        },
        methods: {
            /*CharacterMovement.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "CharacterMovement#Awake", this ); }

                CharacterMovement.instance = this;
                this._movementThresholdSqr = this.movementThreshold * this.movementThreshold;

                this.rb.linearVelocity = CharacterMovement.Zero3.$clone();
                this.rb.angularVelocity = CharacterMovement.Zero3.$clone();
                this.rb.constraints = 112;

                this.playerCamera.gameObject.SetActive(true);
                this.playerCamera.enabled = true;
                this.canMove = true;
            },
            /*CharacterMovement.Awake end.*/

            /*CharacterMovement.FixedUpdate start.*/
            FixedUpdate: function () {
if ( TRACE ) { TRACE( "CharacterMovement#FixedUpdate", this ); }

                var h = UnityEngine.MonoBehaviour.op_Inequality(this.joystick, null) ? this.joystick.Horizontal : 0.0;
                var v = UnityEngine.MonoBehaviour.op_Inequality(this.joystick, null) ? this.joystick.Vertical : 0.0;
                var inputSqr = h * h + v * v;

                if (this.canMove) {
                    this.Move(h, v, inputSqr);
                } else {
                    this.ApplyBraking();
                }

                this.IsMoving = this.canMove && inputSqr > this._movementThresholdSqr;
            },
            /*CharacterMovement.FixedUpdate end.*/

            /*CharacterMovement.Move start.*/
            Move: function (h, v, sqrMag) {
if ( TRACE ) { TRACE( "CharacterMovement#Move", this ); }

                if (sqrMag > 0.01) {
                    var dir = new pc.Vec3( h, 0.0, v ).scale( 1.0 / ( Math.sqrt(sqrMag) ) );

                    var targetVelocity = dir.$clone().clone().scale( this.moveSpeed );
                    var currentVel = this.rb.linearVelocity.$clone();
                    var velocityDiff = targetVelocity.$clone().sub( currentVel );
                    velocityDiff.y = 0.0;
                    if (velocityDiff.lengthSq() > 0.0001) {
                        this.rb.AddForce$1(velocityDiff, UnityEngine.ForceMode.VelocityChange);
                    }

                    var targetRot = new pc.Quat().lookRotation( dir, pc.Vec3.UP );
                    this.rb.MoveRotation(pc.Quat.rotateTowards( this.rb.rotation.$clone(), targetRot.$clone(), this.rotationSpeed * 50.0 * UnityEngine.Time.fixedDeltaTime ));
                } else {
                    this.ApplyBraking();
                }
            },
            /*CharacterMovement.Move end.*/

            /*CharacterMovement.ApplyBraking start.*/
            ApplyBraking: function () {
if ( TRACE ) { TRACE( "CharacterMovement#ApplyBraking", this ); }

                var vel = this.rb.linearVelocity.$clone();
                var braking = vel.$clone().scale( -1 );
                braking.y = 0.0;
                if (braking.lengthSq() > 0.0001) {
                    this.rb.AddForce$1(braking, UnityEngine.ForceMode.VelocityChange);
                }
            },
            /*CharacterMovement.ApplyBraking end.*/


        }
    });
    /*CharacterMovement end.*/

    /*DoctorCounterManager start.*/
    Bridge.define("DoctorCounterManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                HasActiveMedicineRequirement: false
            }
        },
        fields: {
            serveTime: 0,
            player: null,
            doctorTrigger: null,
            greenCircle: null,
            whiteCircle: null,
            progressFillImage: null,
            doctorCashBundle: null,
            checkupChair: null,
            treatmentChairPoint: null,
            wardUnlockObject: null,
            emergencyBuilding: null,
            doctorRoomCashBundleTarget: null,
            _checkupChairOccupied: false,
            _patientAtCheckup: null,
            _currentPatient: null,
            _serveCoroutine: null,
            _treatmentChairOccupied: false,
            _treatmentPatient: null,
            _playerInTrigger: false,
            _isServing: false,
            _isPaused: false,
            _currentServeTimer: 0,
            patientTreated: 0,
            _wardUnlocked: false,
            _treatmentDeliveriesCompleted: 0
        },
        props: {
            IsCheckupChairOccupied: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#IsCheckupChairOccupied#get", this ); }

                    return this._checkupChairOccupied;
                }
            },
            ArrowFlow: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#ArrowFlow#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.arrowFlow : null;
                }
            },
            Audio: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#Audio#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.audioManager : null;
                }
            },
            Wallet: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#Wallet#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.wallet : null;
                }
            },
            PlayerAnim: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#PlayerAnim#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.playerAnimation : null;
                }
            },
            PreDoctorWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#PreDoctorWaiting#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.preDoctorWaiting : null;
                }
            },
            TutorialPanel: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#TutorialPanel#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.tutorialPanel : null;
                }
            },
            MedicineDelivery: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#MedicineDelivery#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.medicineDelivery : null;
                }
            },
            PreEmergencyWaiting: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#PreEmergencyWaiting#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.preEmergencyWaiting : null;
                }
            },
            TreatmentArea: {
                get: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#TreatmentArea#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.treatmentArea : null;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#init", this ); }

                this.serveTime = 2.0;
            }
        },
        methods: {
            /*DoctorCounterManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#Awake", this ); }

                DoctorCounterManager.HasActiveMedicineRequirement = false;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                    this.progressFillImage.fillAmount = 0.0;
                }
            },
            /*DoctorCounterManager.Awake end.*/

            /*DoctorCounterManager.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "DoctorCounterManager#OnTriggerEnter", this ); }

                var $t;
                if (UnityEngine.Component.op_Equality(other, null) || UnityEngine.GameObject.op_Inequality(other.gameObject, this.player)) {
                    return;
                }

                this._playerInTrigger = true;
                this.ShowGreenCircle();
                UnityEngine.MonoBehaviour.op_Inequality(($t = this.PlayerAnim), null) ? $t.SetAtDoctor(true) : null;

                if (this._isPaused && UnityEngine.MonoBehaviour.op_Inequality(this._currentPatient, null)) {
                    this.ResumeServe();
                } else {
                    if (!this._isServing) {
                        this.TryServeNext();
                    }
                }
            },
            /*DoctorCounterManager.OnTriggerEnter end.*/

            /*DoctorCounterManager.OnTriggerExit start.*/
            OnTriggerExit: function (other) {
if ( TRACE ) { TRACE( "DoctorCounterManager#OnTriggerExit", this ); }

                var $t;
                if (UnityEngine.Component.op_Equality(other, null) || UnityEngine.GameObject.op_Inequality(other.gameObject, this.player)) {
                    return;
                }

                this._playerInTrigger = false;
                this.ShowWhiteCircle();
                UnityEngine.MonoBehaviour.op_Inequality(($t = this.PlayerAnim), null) ? $t.SetAtDoctor(false) : null;

                if (this._isServing) {
                    this.PauseServe();
                }
            },
            /*DoctorCounterManager.OnTriggerExit end.*/

            /*DoctorCounterManager.ReserveCheckupChair start.*/
            ReserveCheckupChair: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#ReserveCheckupChair", this ); }

                this._checkupChairOccupied = true;
            },
            /*DoctorCounterManager.ReserveCheckupChair end.*/

            /*DoctorCounterManager.GetCheckupChairTransform start.*/
            GetCheckupChairTransform: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#GetCheckupChairTransform", this ); }

                return this.checkupChair;
            },
            /*DoctorCounterManager.GetCheckupChairTransform end.*/

            /*DoctorCounterManager.PatientReadyAtCheckup start.*/
            PatientReadyAtCheckup: function (patient) {
if ( TRACE ) { TRACE( "DoctorCounterManager#PatientReadyAtCheckup", this ); }

                this._patientAtCheckup = patient;
                if (UnityEngine.MonoBehaviour.op_Inequality(patient, null) && UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                    patient.AnimationController.SitOnChair();
                }

                var af = this.ArrowFlow;
                if (UnityEngine.MonoBehaviour.op_Inequality(af, null)) {
                    var s = af.currentState;
                    var inLaterFlow = s === ArrowFlowManager.FlowState.PointToCapsuleCounter || s === ArrowFlowManager.FlowState.PointToTreatmentChair || s === ArrowFlowManager.FlowState.Done;

                    if (!inLaterFlow) {
                        af.GoToDoctorRoomState();
                    }
                }

                if (this._playerInTrigger && !this._isServing && !this._isPaused) {
                    this.TryServeNext();
                }
            },
            /*DoctorCounterManager.PatientReadyAtCheckup end.*/

            /*DoctorCounterManager.TryServeNext start.*/
            TryServeNext: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#TryServeNext", this ); }

                if (this._isServing || !this._playerInTrigger || UnityEngine.MonoBehaviour.op_Equality(this._patientAtCheckup, null)) {
                    return;
                }
                var next = this._patientAtCheckup;
                this._patientAtCheckup = null;
                this._isPaused = false;
                this.BeginServe(next);
            },
            /*DoctorCounterManager.TryServeNext end.*/

            /*DoctorCounterManager.BeginServe start.*/
            BeginServe: function (patient) {
if ( TRACE ) { TRACE( "DoctorCounterManager#BeginServe", this ); }

                this._currentPatient = patient;
                this._isServing = true;
                this._isPaused = false;
                this._currentServeTimer = 0.0;
                if (UnityEngine.MonoBehaviour.op_Inequality(patient, null) && UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                    patient.AnimationController.SitOnChair();
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                    this.progressFillImage.fillAmount = 0.0;
                }
                this._serveCoroutine = this.StartCoroutine$1(this.ServeCoroutine());
            },
            /*DoctorCounterManager.BeginServe end.*/

            /*DoctorCounterManager.PauseServe start.*/
            PauseServe: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#PauseServe", this ); }

                if (this._serveCoroutine != null) {
                    this.StopCoroutine$2(this._serveCoroutine);
                    this._serveCoroutine = null;
                }
                this._isServing = false;
                this._isPaused = true;
                this._currentServeTimer = 0.0;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                    this.progressFillImage.fillAmount = 0.0;
                }
            },
            /*DoctorCounterManager.PauseServe end.*/

            /*DoctorCounterManager.ResumeServe start.*/
            ResumeServe: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#ResumeServe", this ); }

                if (!this._isPaused || UnityEngine.MonoBehaviour.op_Equality(this._currentPatient, null)) {
                    return;
                }
                this._isPaused = false;
                this._isServing = true;
                this._serveCoroutine = this.StartCoroutine$1(this.ServeCoroutine());
            },
            /*DoctorCounterManager.ResumeServe end.*/

            /*DoctorCounterManager.ServeCoroutine start.*/
            ServeCoroutine: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#ServeCoroutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    invServeTime,
                    $t,
                    served,
                    $t1,
                    $t2,
                    $t3,
                    $t4,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (!this._playerInTrigger) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    this.PauseServe();
                                        return false;
                                    $step = 2;
                                    continue;
                                }
                                case 2: {
                                    invServeTime = this.serveTime > 0.0 ? 1.0 / this.serveTime : 1.0;
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( this._currentServeTimer < this.serveTime ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 4: {
                                    if (!this._playerInTrigger) {
                                            $step = 5;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 5: {
                                    this.PauseServe();
                                        return false;
                                    $step = 6;
                                    continue;
                                }
                                case 6: {
                                    this._currentServeTimer += UnityEngine.Time.deltaTime;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                                            this.progressFillImage.fillAmount = this._currentServeTimer * invServeTime;
                                        }
                                        $enumerator.current = null;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 8: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                                            this.progressFillImage.fillAmount = 0.0;
                                        }
                                        UnityEngine.MonoBehaviour.op_Inequality(($t = this.Audio), null) ? $t.PlayServingSound() : null;

                                        served = this._currentPatient;
                                        this.patientTreated = (this.patientTreated + 1) | 0;
                                        this._currentPatient = null;
                                        this._isServing = false;
                                        this._isPaused = false;
                                        this._currentServeTimer = 0.0;
                                        this._serveCoroutine = null;

                                        if (UnityEngine.MonoBehaviour.op_Inequality(served, null)) {
                                            served.transform.rotation = pc.Quat.IDENTITY.clone();
                                        }

                                        UnityEngine.MonoBehaviour.op_Inequality(this.doctorCashBundle, null) ? this.doctorCashBundle.AddCashRow() : null;
                                        UnityEngine.MonoBehaviour.op_Inequality(($t1 = this.Wallet), null) ? $t1.AddXP(WalletManager.XP_DOCTOR_SERVE) : null;

                                        this._checkupChairOccupied = false;
                                        UnityEngine.MonoBehaviour.op_Inequality(($t2 = this.PreDoctorWaiting), null) ? $t2.OnCheckupChairFreed() : null;

                                        if (UnityEngine.MonoBehaviour.op_Inequality(served, null)) {
                                            if (served.IsEmergencyPatient) {
                                                UnityEngine.MonoBehaviour.op_Inequality(($t3 = this.PreEmergencyWaiting), null) ? $t3.EnqueuePatient(served) : null;
                                            } else {
                                                this.SendPatientToNormalTreatment(served);
                                            }
                                        }

                                        UnityEngine.MonoBehaviour.op_Inequality(($t4 = this.TutorialPanel), null) ? $t4.ShowStep() : null;

                                        if (!this._wardUnlocked) {
                                            this.UpdateArrowAfterServe();
                                        }

                                        this.TryUnlockWard();

                                        if (this._playerInTrigger) {
                                            this.ShowGreenCircle();
                                            this.TryServeNext();
                                        } else {
                                            this.ShowWhiteCircle();
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*DoctorCounterManager.ServeCoroutine end.*/

            /*DoctorCounterManager.UpdateArrowAfterServe start.*/
            UpdateArrowAfterServe: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#UpdateArrowAfterServe", this ); }

                var $t;
                var af = this.ArrowFlow;
                if (UnityEngine.MonoBehaviour.op_Equality(af, null)) {
                    return;
                }

                if (CapsuleManager.Count < 1) {
                    af.GoToCapsuleCounterState();
                    af.ForceRestore();
                    af.ShowCapsuleCounterMessage();
                } else {
                    var targetChair = UnityEngine.MonoBehaviour.op_Inequality(($t = this.TreatmentArea), null) ? $t.GetNextOccupiedChairTarget() : null;
                    if (UnityEngine.Component.op_Inequality(targetChair, null)) {
                        af.activeTreatmentChairTarget = targetChair;
                        af.GoToTreatmentChairState();
                        af.ForceRestore();
                        af.ShowTreatmentChairMessage();
                    }
                }
            },
            /*DoctorCounterManager.UpdateArrowAfterServe end.*/

            /*DoctorCounterManager.SendPatientToNormalTreatment start.*/
            SendPatientToNormalTreatment: function (patient) {
if ( TRACE ) { TRACE( "DoctorCounterManager#SendPatientToNormalTreatment", this ); }

                var $t;
                if (this._treatmentChairOccupied || UnityEngine.Component.op_Equality(this.treatmentChairPoint, null) || UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                this._treatmentChairOccupied = true;
                this._treatmentPatient = patient;
                patient.GoToTreatmentChair(this.treatmentChairPoint);
                UnityEngine.MonoBehaviour.op_Inequality(($t = this.MedicineDelivery), null) ? $t.RegisterTreatmentTarget(patient, 0) : null;
                DoctorCounterManager.HasActiveMedicineRequirement = true;
            },
            /*DoctorCounterManager.SendPatientToNormalTreatment end.*/

            /*DoctorCounterManager.FreeTreatmentChair start.*/
            FreeTreatmentChair: function (patient) {
if ( TRACE ) { TRACE( "DoctorCounterManager#FreeTreatmentChair", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this._treatmentPatient, patient)) {
                    return;
                }
                this._treatmentPatient = null;
                this._treatmentChairOccupied = false;
                DoctorCounterManager.HasActiveMedicineRequirement = false;
            },
            /*DoctorCounterManager.FreeTreatmentChair end.*/

            /*DoctorCounterManager.OnTreatmentDeliveryCompleted start.*/
            OnTreatmentDeliveryCompleted: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#OnTreatmentDeliveryCompleted", this ); }

                this._treatmentDeliveriesCompleted = (this._treatmentDeliveriesCompleted + 1) | 0;
                this.TryUnlockWard();
            },
            /*DoctorCounterManager.OnTreatmentDeliveryCompleted end.*/

            /*DoctorCounterManager.OnTreatmentComplete start.*/
            OnTreatmentComplete: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#OnTreatmentComplete", this ); }

                var af = this.ArrowFlow;
                if (this._wardUnlocked || UnityEngine.MonoBehaviour.op_Equality(af, null)) {
                    return;
                }

                if (this.patientTreated < 2) {
                    af.GoToDoctorRoomState();
                    af.ForceRestore();
                    af.ShowDoctorRoomMessage();
                } else {
                    this.TryUnlockWard();
                }
            },
            /*DoctorCounterManager.OnTreatmentComplete end.*/

            /*DoctorCounterManager.TryUnlockWard start.*/
            TryUnlockWard: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#TryUnlockWard", this ); }

                if (this._wardUnlocked) {
                    return;
                }
                if (this._treatmentDeliveriesCompleted < 1 || this.patientTreated < 2) {
                    return;
                }

                this._wardUnlocked = true;
                if (UnityEngine.GameObject.op_Inequality(this.wardUnlockObject, null)) {
                    this.wardUnlockObject.SetActive(true);
                }
                var af = this.ArrowFlow;
                if (UnityEngine.MonoBehaviour.op_Equality(af, null)) {
                    return;
                }
                var required = UnityEngine.MonoBehaviour.op_Inequality(this.emergencyBuilding, null) ? this.emergencyBuilding.UnlockCost : 200.0;
                var money = UnityEngine.MonoBehaviour.op_Inequality(this.Wallet, null) ? this.Wallet.GetMoney() : 0.0;

                if (money >= required) {
                    af.GoToEmergencyUnlockPointState();
                    af.ForceRestore();
                    af.ShowEmergencyUnlockPointMessage();
                } else {
                    af.SetDoctorCashBundleTarget(this.doctorRoomCashBundleTarget);
                    af.ForceRestore();
                }
            },
            /*DoctorCounterManager.TryUnlockWard end.*/

            /*DoctorCounterManager.ShowGreenCircle start.*/
            ShowGreenCircle: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#ShowGreenCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(false);
                }
            },
            /*DoctorCounterManager.ShowGreenCircle end.*/

            /*DoctorCounterManager.ShowWhiteCircle start.*/
            ShowWhiteCircle: function () {
if ( TRACE ) { TRACE( "DoctorCounterManager#ShowWhiteCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(true);
                }
            },
            /*DoctorCounterManager.ShowWhiteCircle end.*/


        }
    });
    /*DoctorCounterManager end.*/

    /*DoorOpen start.*/
    Bridge.define("DoorOpen", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            doorObject: null,
            rotationAngle: 0,
            _closedLocalRotation: null,
            _openLocalRotation: null,
            _peopleInZone: 0,
            _doorTransform: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "DoorOpen#init", this ); }

                this._closedLocalRotation = new UnityEngine.Quaternion();
                this._openLocalRotation = new UnityEngine.Quaternion();
                this.rotationAngle = -90.0;
            }
        },
        methods: {
            /*DoorOpen.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "DoorOpen#Awake", this ); }

                if (UnityEngine.GameObject.op_Equality(this.doorObject, null)) {
                    return;
                }
                this._doorTransform = this.doorObject.transform;
                this._closedLocalRotation = this._doorTransform.localRotation.$clone();
                this._openLocalRotation = this._closedLocalRotation.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0.0, this.rotationAngle, 0.0 ) );
            },
            /*DoorOpen.Awake end.*/

            /*DoorOpen.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "DoorOpen#OnTriggerEnter", this ); }

                this._peopleInZone = (this._peopleInZone + 1) | 0;
                if (this._peopleInZone === 1 && UnityEngine.Component.op_Inequality(this._doorTransform, null)) {
                    this._doorTransform.localRotation = this._openLocalRotation.$clone();
                }
            },
            /*DoorOpen.OnTriggerEnter end.*/

            /*DoorOpen.OnTriggerExit start.*/
            OnTriggerExit: function (other) {
if ( TRACE ) { TRACE( "DoorOpen#OnTriggerExit", this ); }

                this._peopleInZone = UnityEngine.Mathf.Max(0, ((this._peopleInZone - 1) | 0));
                if (this._peopleInZone === 0 && UnityEngine.Component.op_Inequality(this._doorTransform, null)) {
                    this._doorTransform.localRotation = this._closedLocalRotation.$clone();
                }
            },
            /*DoorOpen.OnTriggerExit end.*/


        }
    });
    /*DoorOpen end.*/

    /*EmergencyRoomManager start.*/
    Bridge.define("EmergencyRoomManager", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            bed0Point1_DoctorRoom: null,
            bed0Point2_EREntry: null,
            bed0Point3: null,
            bed0Point4_LayTarget: null,
            bed0Point5_Abnormal: null,
            bed0Point6_GetUp: null,
            bed0Point7_EREntry: null,
            bedTreatmentArea: null,
            bedSlotIndex: 0,
            _bedState: 0,
            _bedPatient: null,
            _waitOneFrame: null
        },
        props: {
            ArrowFlow: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#ArrowFlow#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.arrowFlow : null;
                }
            },
            MedicineDelivery: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#MedicineDelivery#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.medicineDelivery : null;
                }
            },
            TutorialPanel: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#TutorialPanel#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.tutorialPanel : null;
                }
            },
            GameCompletion: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#GameCompletion#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.gameCompletion : null;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#init", this ); }

                this.bedSlotIndex = 2;
                this._bedState = EmergencyRoomManager.BedState.Free;
            }
        },
        methods: {
            /*EmergencyRoomManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#Awake", this ); }

                this._waitOneFrame = new UnityEngine.WaitForSeconds(0.05);
            },
            /*EmergencyRoomManager.Awake end.*/

            /*EmergencyRoomManager.HasFreeBed start.*/
            HasFreeBed: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#HasFreeBed", this ); }

                return this._bedState === EmergencyRoomManager.BedState.Free;
            },
            /*EmergencyRoomManager.HasFreeBed end.*/

            /*EmergencyRoomManager.SendPatientToBed start.*/
            SendPatientToBed: function (patient) {
if ( TRACE ) { TRACE( "EmergencyRoomManager#SendPatientToBed", this ); }

                var $t;
                if (this._bedState !== EmergencyRoomManager.BedState.Free || UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }

                this._bedState = EmergencyRoomManager.BedState.PatientWalking;
                this._bedPatient = patient;

                UnityEngine.MonoBehaviour.op_Inequality(this.bedTreatmentArea, null) ? this.bedTreatmentArea.RegisterDelivery(patient) : null;
                UnityEngine.MonoBehaviour.op_Inequality(($t = this.MedicineDelivery), null) ? $t.RegisterTreatmentTarget(patient, this.bedSlotIndex) : null;

                this.StartCoroutine$1(this.BedSequence(patient));
            },
            /*EmergencyRoomManager.SendPatientToBed end.*/

            /*EmergencyRoomManager.OnCapsuleDelivered start.*/
            OnCapsuleDelivered: function (patient) {
if ( TRACE ) { TRACE( "EmergencyRoomManager#OnCapsuleDelivered", this ); }

                var $t;
                if (UnityEngine.MonoBehaviour.op_Inequality(this._bedPatient, patient) || this._bedState !== EmergencyRoomManager.BedState.WaitingForCapsule) {
                    return;
                }
                this._bedState = EmergencyRoomManager.BedState.CapsuleDelivered;
                UnityEngine.MonoBehaviour.op_Inequality(($t = this.TutorialPanel), null) ? $t.ShowStep() : null;
                this.StartCoroutine$1(this.AfterCapsuleSequence(patient));
            },
            /*EmergencyRoomManager.OnCapsuleDelivered end.*/

            /*EmergencyRoomManager.BedSequence start.*/
            BedSequence: function (patient) {
if ( TRACE ) { TRACE( "EmergencyRoomManager#BedSequence", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    $enumerator.current = this.WalkTo(patient, this.bed0Point1_DoctorRoom);
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    $enumerator.current = this.WalkTo(patient, this.bed0Point2_EREntry);
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    $enumerator.current = this.WalkTo(patient, this.bed0Point3);
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    $enumerator.current = this.WalkTo(patient, this.bed0Point4_LayTarget);
                                        $step = 6;
                                        return true;
                                }
                                case 6: {
                                    $enumerator.current = this._waitOneFrame;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                                            $step = 8;
                                            continue;
                                        } 
                                        $step = 9;
                                        continue;
                                }
                                case 8: {
                                    return false;
                                }
                                case 9: {
                                    patient.LockRotation = true;
                                        if (UnityEngine.Component.op_Inequality(this.bed0Point5_Abnormal, null)) {
                                            patient.transform.position = this.bed0Point5_Abnormal.position.$clone();
                                        }
                                        patient.ForceRotation(new pc.Vec3( 0.0, -90.0, 0.0 ));
                                        if (UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                                            patient.AnimationController.PlayAbnormal();
                                        }

                                        UnityEngine.MonoBehaviour.op_Inequality(this.bedTreatmentArea, null) ? this.bedTreatmentArea.ArmDelivery() : null;
                                        this._bedState = EmergencyRoomManager.BedState.WaitingForCapsule;

                                        this.SetArrowForBed();

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*EmergencyRoomManager.BedSequence end.*/

            /*EmergencyRoomManager.AfterCapsuleSequence start.*/
            AfterCapsuleSequence: function (patient) {
if ( TRACE ) { TRACE( "EmergencyRoomManager#AfterCapsuleSequence", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $t,
                    $t1,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    patient.LockRotation = true;
                                        if (UnityEngine.Component.op_Inequality(this.bed0Point6_GetUp, null)) {
                                            patient.transform.position = this.bed0Point6_GetUp.position.$clone();
                                        }
                                        patient.ForceRotation(new pc.Vec3( 0.0, 270.0, 0.0 ));

                                        $enumerator.current = this._waitOneFrame;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 4: {
                                    return false;
                                }
                                case 5: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                                            patient.AnimationController.PlayWalkAfterTreatment();
                                        }
                                        patient.LockRotation = false;

                                        $enumerator.current = this._waitOneFrame;
                                        $step = 6;
                                        return true;
                                }
                                case 6: {
                                    if (UnityEngine.Component.op_Inequality(this.bed0Point7_EREntry, null) && UnityEngine.MonoBehaviour.op_Inequality(patient, null)) {
                                            $step = 7;
                                            continue;
                                        } 
                                        $step = 9;
                                        continue;
                                }
                                case 7: {
                                    $enumerator.current = this.WalkToNoAnim(patient, this.bed0Point7_EREntry);
                                        $step = 8;
                                        return true;
                                }
                                case 8: {
                                    $step = 9;
                                    continue;
                                }
                                case 9: {
                                    UnityEngine.MonoBehaviour.op_Inequality(($t = this.ArrowFlow), null) ? $t.GoToDoneState() : null;
                                        UnityEngine.MonoBehaviour.op_Inequality(($t1 = this.GameCompletion), null) ? $t1.TriggerCompletion() : null;

                                        if (UnityEngine.MonoBehaviour.op_Inequality(CharacterMovement.instance, null) && UnityEngine.MonoBehaviour.op_Inequality(CharacterMovement.instance.joystick, null)) {
                                            CharacterMovement.instance.joystick.OnGameEnd();
                                        }

                                        this._bedState = EmergencyRoomManager.BedState.Free;
                                        this._bedPatient = null;

                                        if (UnityEngine.MonoBehaviour.op_Inequality(patient, null)) {
                                            patient.gameObject.SetActive(false);
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*EmergencyRoomManager.AfterCapsuleSequence end.*/

            /*EmergencyRoomManager.SetArrowForBed start.*/
            SetArrowForBed: function () {
if ( TRACE ) { TRACE( "EmergencyRoomManager#SetArrowForBed", this ); }

                var af = this.ArrowFlow;
                if (UnityEngine.MonoBehaviour.op_Equality(af, null)) {
                    return;
                }

                if (CapsuleManager.Count > 0) {
                    af.GoToEmergencyBedState();
                    af.ForceRestore();
                    af.ShowEmergencyBedMessage();
                } else {
                    af.GoToEmergencyCapsuleState();
                    af.ForceRestore();
                    af.ShowEmergencyCapsuleMessage();
                }
            },
            /*EmergencyRoomManager.SetArrowForBed end.*/

            /*EmergencyRoomManager.WalkTo start.*/
            WalkTo: function (patient, point) {
if ( TRACE ) { TRACE( "EmergencyRoomManager#WalkTo", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(patient, null) || UnityEngine.Component.op_Equality(point, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    patient.WalkToPointDirect(point);
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( UnityEngine.MonoBehaviour.op_Inequality(patient, null) && patient.IsMoving ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 6: {

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*EmergencyRoomManager.WalkTo end.*/

            /*EmergencyRoomManager.WalkToNoAnim start.*/
            WalkToNoAnim: function (patient, point) {
if ( TRACE ) { TRACE( "EmergencyRoomManager#WalkToNoAnim", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(patient, null) || UnityEngine.Component.op_Equality(point, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    patient.WalkToPointDirectNoAnim(point);
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( UnityEngine.MonoBehaviour.op_Inequality(patient, null) && patient.IsMoving ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 6: {

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*EmergencyRoomManager.WalkToNoAnim end.*/


        }
    });
    /*EmergencyRoomManager end.*/

    /*EmergencyRoomManager+BedState start.*/
    Bridge.define("EmergencyRoomManager.BedState", {
        $kind: 1006,
        statics: {
            fields: {
                Free: 0,
                PatientWalking: 1,
                WaitingForCapsule: 2,
                CapsuleDelivered: 3
            }
        }
    });
    /*EmergencyRoomManager+BedState end.*/

    /*EmergencyTreatmentAreaManager start.*/
    Bridge.define("EmergencyTreatmentAreaManager", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            player: null,
            areaTrigger: null,
            capsulePanel: null,
            armProximityRadius: 0,
            treatmentVFX: null,
            bedTarget: null,
            vfxYOffset: 0,
            deliveryAcceptDelay: 0,
            _assignedPatient: null,
            IsOccupied: false,
            playerInsideTrigger: false,
            _didSuppressArrow: false,
            _patientReachedBed: false,
            _isReady: false,
            _armProximitySqr: 0,
            _playerGO: null,
            _waitDeliveryAccept: null
        },
        props: {
            ArrowFlow: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#ArrowFlow#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.arrowFlow : null;
                }
            },
            EmergencyRoom: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#EmergencyRoom#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.emergencyRoom : null;
                }
            },
            MedicineDelivery: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#MedicineDelivery#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.medicineDelivery : null;
                }
            },
            MedicinePanel: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#MedicinePanel#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.playerMedicinePanel : null;
                }
            },
            Audio: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#Audio#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.audioManager : null;
                }
            },
            TutorialPanel: {
                get: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#TutorialPanel#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.tutorialPanel : null;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#init", this ); }

                this.armProximityRadius = 2.0;
                this.vfxYOffset = 1.0;
                this.deliveryAcceptDelay = 1.5;
            }
        },
        methods: {
            /*EmergencyTreatmentAreaManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#Awake", this ); }

                this._armProximitySqr = this.armProximityRadius * this.armProximityRadius;
                this._waitDeliveryAccept = new UnityEngine.WaitForSeconds(this.deliveryAcceptDelay);

                if (UnityEngine.Component.op_Inequality(this.player, null)) {
                    this._playerGO = this.player.gameObject;
                }

                if (UnityEngine.Component.op_Inequality(this.areaTrigger, null)) {
                    this.areaTrigger.enabled = false;
                }
                if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                    this.capsulePanel.SetActive(false);
                }

                if (UnityEngine.Component.op_Inequality(this.treatmentVFX, null)) {
                    this.treatmentVFX.Stop();
                    this.treatmentVFX.gameObject.SetActive(false);
                }
            },
            /*EmergencyTreatmentAreaManager.Awake end.*/

            /*EmergencyTreatmentAreaManager.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#OnTriggerEnter", this ); }

                if (!this.IsPlayer(other) || !this.IsOccupied || !this._patientReachedBed || !this._isReady || CapsuleManager.Count <= 0) {
                    return;
                }
                this.playerInsideTrigger = true;
                this.SuppressArrow();
                this.CompleteDelivery();
            },
            /*EmergencyTreatmentAreaManager.OnTriggerEnter end.*/

            /*EmergencyTreatmentAreaManager.OnTriggerExit start.*/
            OnTriggerExit: function (other) {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#OnTriggerExit", this ); }

                if (!this.IsPlayer(other)) {
                    return;
                }
                this.playerInsideTrigger = false;
                this.RestoreArrow();
            },
            /*EmergencyTreatmentAreaManager.OnTriggerExit end.*/

            /*EmergencyTreatmentAreaManager.CompleteDelivery start.*/
            CompleteDelivery: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#CompleteDelivery", this ); }

                if (!this.IsOccupied) {
                    return;
                }
                this.playerInsideTrigger = false;
                this.StartCoroutine$1(this.FinishAfterFrame());
            },
            /*EmergencyTreatmentAreaManager.CompleteDelivery end.*/

            /*EmergencyTreatmentAreaManager.FinishAfterFrame start.*/
            FinishAfterFrame: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#FinishAfterFrame", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $t,
                    $t1,
                    $t2,
                    $t3,
                    $t4,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = null;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                                            this.capsulePanel.SetActive(false);
                                        }

                                        if (UnityEngine.Component.op_Inequality(this.treatmentVFX, null) && UnityEngine.Component.op_Inequality(this.bedTarget, null)) {
                                            this.treatmentVFX.transform.position = new pc.Vec3( this.bedTarget.position.x, this.bedTarget.position.y + this.vfxYOffset, this.bedTarget.position.z );
                                            this.treatmentVFX.gameObject.SetActive(true);
                                            this.treatmentVFX.Clear();
                                            this.treatmentVFX.Play();
                                        }

                                        UnityEngine.MonoBehaviour.op_Inequality(($t = this.Audio), null) ? $t.PlayTreatmentCompleteSound() : null;
                                        CapsuleManager.RemoveMedicine();
                                        UnityEngine.MonoBehaviour.op_Inequality(($t1 = this.MedicinePanel), null) ? $t1.HideAfterDelivery() : null;

                                        UnityEngine.MonoBehaviour.op_Inequality(($t2 = this.EmergencyRoom), null) ? $t2.OnCapsuleDelivered(this._assignedPatient) : null;
                                        UnityEngine.MonoBehaviour.op_Inequality(($t3 = this.MedicineDelivery), null) ? $t3.OnDeliveryComplete(this._assignedPatient) : null;

                                        this.IsOccupied = false;
                                        this._patientReachedBed = false;
                                        this._isReady = false;
                                        this._assignedPatient = null;
                                        if (UnityEngine.Component.op_Inequality(this.areaTrigger, null)) {
                                            this.areaTrigger.enabled = false;
                                        }

                                        UnityEngine.MonoBehaviour.op_Inequality(($t4 = this.TutorialPanel), null) ? $t4.ShowStep() : null;

                                        this.RestoreArrow();

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*EmergencyTreatmentAreaManager.FinishAfterFrame end.*/

            /*EmergencyTreatmentAreaManager.RegisterDelivery start.*/
            RegisterDelivery: function (patient) {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#RegisterDelivery", this ); }

                this._assignedPatient = patient;
                this.IsOccupied = true;
                this._patientReachedBed = false;
                this._isReady = false;
                this._didSuppressArrow = false;
                if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                    this.capsulePanel.SetActive(false);
                }
            },
            /*EmergencyTreatmentAreaManager.RegisterDelivery end.*/

            /*EmergencyTreatmentAreaManager.ArmDelivery start.*/
            ArmDelivery: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#ArmDelivery", this ); }

                this._patientReachedBed = true;
                if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                    this.capsulePanel.SetActive(true);
                }
                if (UnityEngine.Component.op_Inequality(this.areaTrigger, null)) {
                    this.areaTrigger.enabled = true;
                }
                this.StartCoroutine$1(this.ReadyAfterDelay());
            },
            /*EmergencyTreatmentAreaManager.ArmDelivery end.*/

            /*EmergencyTreatmentAreaManager.ReadyAfterDelay start.*/
            ReadyAfterDelay: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#ReadyAfterDelay", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    triggerPos,
                    diff,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = this._waitDeliveryAccept;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (!this.IsOccupied || !this._patientReachedBed) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 2: {
                                    return false;
                                }
                                case 3: {
                                    this._isReady = true;

                                        if (CapsuleManager.Count <= 0) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 4: {
                                    return false;
                                }
                                case 5: {
                                    if (UnityEngine.Component.op_Inequality(this.areaTrigger, null) && UnityEngine.Component.op_Inequality(this.player, null)) {
                                            triggerPos = this.areaTrigger.transform.position.$clone();
                                            diff = this.player.position.$clone().sub( triggerPos );
                                            if (!this.playerInsideTrigger && diff.lengthSq() <= this._armProximitySqr) {
                                                this.playerInsideTrigger = true;
                                                this.SuppressArrow();
                                                this.CompleteDelivery();
                                            }
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*EmergencyTreatmentAreaManager.ReadyAfterDelay end.*/

            /*EmergencyTreatmentAreaManager.SuppressArrow start.*/
            SuppressArrow: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#SuppressArrow", this ); }

                if (this._didSuppressArrow || !this.IsOccupied) {
                    return;
                }
                this._didSuppressArrow = true;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.ArrowFlow, null)) {
                    this.ArrowFlow.HideTemporarily();
                }
            },
            /*EmergencyTreatmentAreaManager.SuppressArrow end.*/

            /*EmergencyTreatmentAreaManager.RestoreArrow start.*/
            RestoreArrow: function () {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#RestoreArrow", this ); }

                if (!this._didSuppressArrow) {
                    return;
                }
                this._didSuppressArrow = false;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.ArrowFlow, null)) {
                    this.ArrowFlow.Restore();
                }
            },
            /*EmergencyTreatmentAreaManager.RestoreArrow end.*/

            /*EmergencyTreatmentAreaManager.IsPlayer start.*/
            IsPlayer: function (other) {
if ( TRACE ) { TRACE( "EmergencyTreatmentAreaManager#IsPlayer", this ); }

                if (UnityEngine.Component.op_Equality(other, null) || UnityEngine.GameObject.op_Equality(this._playerGO, null)) {
                    return false;
                }
                return UnityEngine.GameObject.op_Equality(other.gameObject, this._playerGO) || UnityEngine.GameObject.op_Equality(other.transform.root.gameObject, this._playerGO);
            },
            /*EmergencyTreatmentAreaManager.IsPlayer end.*/


        }
    });
    /*EmergencyTreatmentAreaManager end.*/

    /*FootstepParticleController start.*/
    Bridge.define("FootstepParticleController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            footstepParticle: null,
            _movement: null,
            footstepInterval: 0,
            footstepEmitCount: 0,
            _footstepTimer: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "FootstepParticleController#init", this ); }

                this.footstepInterval = 0.5;
                this.footstepEmitCount = 5;
            }
        },
        methods: {
            /*FootstepParticleController.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "FootstepParticleController#OnDisable", this ); }

                this._footstepTimer = 0.0;
            },
            /*FootstepParticleController.OnDisable end.*/

            /*FootstepParticleController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "FootstepParticleController#Update", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this._movement, null) || UnityEngine.Component.op_Equality(this.footstepParticle, null) || !this._movement.IsMoving) {
                    this._footstepTimer = 0.0;
                    return;
                }

                this._footstepTimer += UnityEngine.Time.deltaTime;
                if (this._footstepTimer >= this.footstepInterval) {
                    this._footstepTimer = 0.0;
                    this.footstepParticle.Emit(this.footstepEmitCount);
                }
            },
            /*FootstepParticleController.Update end.*/


        }
    });
    /*FootstepParticleController end.*/

    /*GameCompletionManager start.*/
    Bridge.define("GameCompletionManager", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            completionPanel: null,
            installButton: null,
            eventSystem: null
        },
        methods: {
            /*GameCompletionManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "GameCompletionManager#Awake", this ); }

                this.eventSystem.enabled = false;
            },
            /*GameCompletionManager.Awake end.*/

            /*GameCompletionManager.TriggerCompletion start.*/
            TriggerCompletion: function () {
if ( TRACE ) { TRACE( "GameCompletionManager#TriggerCompletion", this ); }

                this.completionPanel.SetActive(true);
                this.eventSystem.enabled = true;
                this.installButton.onClick.RemoveAllListeners();
                this.installButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnInstallClicked));
                Luna.Unity.LifeCycle.GameEnded();
                UnityEngine.Time.timeScale = 0.0;
            },
            /*GameCompletionManager.TriggerCompletion end.*/

            /*GameCompletionManager.OnInstallClicked start.*/
            OnInstallClicked: function () {
if ( TRACE ) { TRACE( "GameCompletionManager#OnInstallClicked", this ); }

                Luna.Unity.Playable.InstallFullGame();
            },
            /*GameCompletionManager.OnInstallClicked end.*/


        }
    });
    /*GameCompletionManager end.*/

    /*GameManager start.*/
    Bridge.define("GameManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            }
        },
        fields: {
            wallet: null,
            arrowFlow: null,
            audioManager: null,
            reception: null,
            doctor: null,
            medicineDelivery: null,
            treatmentArea: null,
            emergencyRoom: null,
            preDoctorWaiting: null,
            preEmergencyWaiting: null,
            playerMedicinePanel: null,
            playerAnimation: null,
            tutorialPanel: null,
            gameCompletion: null,
            patient1: null,
            patient2: null,
            doctorUnlockManager: null,
            emergencyUnlockManager: null,
            normalCapsuleCounter: null,
            emergencyCapsuleCounter: null,
            patientAnimation1: null,
            patientAnimation2: null
        },
        methods: {
            /*GameManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "GameManager#Awake", this ); }

                GameManager.Instance = this;
            },
            /*GameManager.Awake end.*/

            /*GameManager.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "GameManager#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(GameManager.Instance, this)) {
                    GameManager.Instance = null;
                }
            },
            /*GameManager.OnDestroy end.*/


        }
    });
    /*GameManager end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*MedicineDeliveryManager start.*/
    Bridge.define("MedicineDeliveryManager", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            treatmentArea: null,
            emergencyBed: null,
            _pendingNormal: null,
            _pendingEmergency: null
        },
        methods: {
            /*MedicineDeliveryManager.RegisterTreatmentTarget start.*/
            RegisterTreatmentTarget: function (patient, slotIndex) {
if ( TRACE ) { TRACE( "MedicineDeliveryManager#RegisterTreatmentTarget", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                if (slotIndex === 0) {
                    this._pendingNormal = patient;
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.treatmentArea, null)) {
                        this.treatmentArea.RegisterDelivery(patient);
                    }
                } else {
                    this._pendingEmergency = patient;
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.emergencyBed, null)) {
                        this.emergencyBed.RegisterDelivery(patient);
                    }
                }
            },
            /*MedicineDeliveryManager.RegisterTreatmentTarget end.*/

            /*MedicineDeliveryManager.OnDeliveryComplete start.*/
            OnDeliveryComplete: function (patient) {
if ( TRACE ) { TRACE( "MedicineDeliveryManager#OnDeliveryComplete", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Equality(this._pendingNormal, patient)) {
                    this._pendingNormal = null;
                } else {
                    if (UnityEngine.MonoBehaviour.op_Equality(this._pendingEmergency, patient)) {
                        this._pendingEmergency = null;
                    }
                }
            },
            /*MedicineDeliveryManager.OnDeliveryComplete end.*/


        }
    });
    /*MedicineDeliveryManager end.*/

    /*PatientAnimationController start.*/
    Bridge.define("PatientAnimationController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                STATE_IDLE: 0,
                STATE_WALK: 0,
                STATE_SIT: 0,
                STATE_WALK_AFTER_TREAT: 0,
                STATE_ABNORMAL: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#init", this ); }

                    this.STATE_IDLE = 0;
                    this.STATE_WALK = 1;
                    this.STATE_SIT = 2;
                    this.STATE_WALK_AFTER_TREAT = 4;
                    this.STATE_ABNORMAL = 3;
                }
            }
        },
        fields: {
            animator: null,
            animStateParam: null,
            _animStateHash: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#init", this ); }

                this.animStateParam = "AnimStat";
            }
        },
        methods: {
            /*PatientAnimationController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#Awake", this ); }

                this._animStateHash = UnityEngine.Animator.StringToHash(this.animStateParam);
            },
            /*PatientAnimationController.Awake end.*/

            /*PatientAnimationController.SetState start.*/
            SetState: function (state) {
if ( TRACE ) { TRACE( "PatientAnimationController#SetState", this ); }

                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetInteger(this._animStateHash, state);
                }
            },
            /*PatientAnimationController.SetState end.*/

            /*PatientAnimationController.PlayIdle start.*/
            PlayIdle: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#PlayIdle", this ); }

                this.SetState(PatientAnimationController.STATE_IDLE);
            },
            /*PatientAnimationController.PlayIdle end.*/

            /*PatientAnimationController.PlayWalk start.*/
            PlayWalk: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#PlayWalk", this ); }

                this.SetState(PatientAnimationController.STATE_WALK);
            },
            /*PatientAnimationController.PlayWalk end.*/

            /*PatientAnimationController.SitOnChair start.*/
            SitOnChair: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#SitOnChair", this ); }

                this.SetState(PatientAnimationController.STATE_SIT);
            },
            /*PatientAnimationController.SitOnChair end.*/

            /*PatientAnimationController.PlayWalkAfterTreatment start.*/
            PlayWalkAfterTreatment: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#PlayWalkAfterTreatment", this ); }

                this.SetState(PatientAnimationController.STATE_WALK_AFTER_TREAT);
            },
            /*PatientAnimationController.PlayWalkAfterTreatment end.*/

            /*PatientAnimationController.PlayAbnormal start.*/
            PlayAbnormal: function () {
if ( TRACE ) { TRACE( "PatientAnimationController#PlayAbnormal", this ); }

                this.SetState(PatientAnimationController.STATE_ABNORMAL);
            },
            /*PatientAnimationController.PlayAbnormal end.*/


        }
    });
    /*PatientAnimationController end.*/

    /*PatientController start.*/
    Bridge.define("PatientController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            isEmergencyPatient: false,
            moveSpeed: 0,
            exitMoveSpeed: 0,
            rotationSpeed: 0,
            animationController: null,
            waitingChairYRotation: 0,
            checkupChairYRotation: 0,
            treatmentChairYRotation: 0,
            preDoctorQueueYRotation: 0,
            emergencyQueueYRotation: 0,
            LockRotation: false,
            _state: 0,
            _targetPoint: null,
            _isMoving: false,
            _currentMoveSpeed: 0,
            _pathPoints: null,
            _pathIndex: 0,
            _isOnPath: false,
            _pendingFinalState: 0,
            _exitWaypoints: null,
            _exitWaypointIndex: 0,
            _onExitComplete: null,
            _waitSpotPosition: null,
            _usingWaitSpotVector: false,
            _waitingChairRot: null,
            _checkupChairRot: null,
            _treatmentChairRot: null,
            _preDoctorQueueRot: null,
            _emergencyQueueRot: null,
            _transform: null,
            _assignedTreatmentArea: null
        },
        props: {
            IsEmergencyPatient: {
                get: function () {
if ( TRACE ) { TRACE( "PatientController#IsEmergencyPatient#get", this ); }

                    return this.isEmergencyPatient;
                }
            },
            AnimationController: {
                get: function () {
if ( TRACE ) { TRACE( "PatientController#AnimationController#get", this ); }

                    return this.animationController;
                }
            },
            IsMoving: {
                get: function () {
if ( TRACE ) { TRACE( "PatientController#IsMoving#get", this ); }

                    return this._isMoving;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PatientController#init", this ); }

                this._waitSpotPosition = new UnityEngine.Vector3();
                this._waitingChairRot = new UnityEngine.Quaternion();
                this._checkupChairRot = new UnityEngine.Quaternion();
                this._treatmentChairRot = new UnityEngine.Quaternion();
                this._preDoctorQueueRot = new UnityEngine.Quaternion();
                this._emergencyQueueRot = new UnityEngine.Quaternion();
                this.moveSpeed = 2.5;
                this.exitMoveSpeed = 4.0;
                this.rotationSpeed = 10.0;
                this.waitingChairYRotation = 180.0;
                this.checkupChairYRotation = 90.0;
                this.treatmentChairYRotation = 0.0;
                this.preDoctorQueueYRotation = 90.0;
                this.emergencyQueueYRotation = 90.0;
            }
        },
        methods: {
            /*PatientController.SetAssignedTreatmentArea start.*/
            SetAssignedTreatmentArea: function (area) {
if ( TRACE ) { TRACE( "PatientController#SetAssignedTreatmentArea", this ); }

                this._assignedTreatmentArea = area;
            },
            /*PatientController.SetAssignedTreatmentArea end.*/

            /*PatientController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PatientController#Awake", this ); }

                this._transform = this.transform;
                this._currentMoveSpeed = this.moveSpeed;

                // Pre-bake all rotation targets once
                this._waitingChairRot = new pc.Quat().setFromEulerAngles_Unity( 0.0, this.waitingChairYRotation, 0.0 );
                this._checkupChairRot = new pc.Quat().setFromEulerAngles_Unity( 0.0, this.checkupChairYRotation, 0.0 );
                this._treatmentChairRot = new pc.Quat().setFromEulerAngles_Unity( 0.0, this.treatmentChairYRotation, 0.0 );
                this._preDoctorQueueRot = new pc.Quat().setFromEulerAngles_Unity( 0.0, this.preDoctorQueueYRotation, 0.0 );
                this._emergencyQueueRot = new pc.Quat().setFromEulerAngles_Unity( 0.0, this.emergencyQueueYRotation, 0.0 );
            },
            /*PatientController.Awake end.*/

            /*PatientController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PatientController#Update", this ); }

                if (!this._isMoving) {
                    return;
                }
                if (this._usingWaitSpotVector) {
                    this.MoveToVector3();
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this._targetPoint, null)) {
                    this.MoveToTarget();
                }
            },
            /*PatientController.Update end.*/

            /*PatientController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "PatientController#LateUpdate", this ); }

                var $t;
                if (this.LockRotation || this._isMoving) {
                    return;
                }

                var targetRot = this._transform.rotation.$clone();
                switch (this._state) {
                    case PatientController.PatientState.CheckupChair: 
                        targetRot = this._checkupChairRot.$clone();
                        break;
                    case PatientController.PatientState.WaitingChair: 
                        targetRot = this._waitingChairRot.$clone();
                        break;
                    case PatientController.PatientState.TreatmentChair: 
                        targetRot = this._treatmentChairRot.$clone();
                        break;
                    case PatientController.PatientState.PreDoctorQueue: 
                        targetRot = this._preDoctorQueueRot.$clone();
                        break;
                    case PatientController.PatientState.EmergencyQueue: 
                        targetRot = this._emergencyQueueRot.$clone();
                        break;
                    default: 
                        return;
                }

                if (($t = this._transform.rotation, ( $t == null && targetRot != null ) || ( $t != null && targetRot == null ) || ( $t != null && !$t.equals( targetRot ) ))) {
                    this._transform.rotation = targetRot.$clone();
                }
            },
            /*PatientController.LateUpdate end.*/

            /*PatientController.ForceRotation start.*/
            ForceRotation: function (eulerAngles) {
if ( TRACE ) { TRACE( "PatientController#ForceRotation", this ); }

                this._transform.rotation = new pc.Quat().setFromEulerAngles_Unity( eulerAngles.x, eulerAngles.y, eulerAngles.z );
            },
            /*PatientController.ForceRotation end.*/

            /*PatientController.MoveToTarget start.*/
            MoveToTarget: function () {
if ( TRACE ) { TRACE( "PatientController#MoveToTarget", this ); }

                var pos = this._transform.position.$clone();
                var targetXZ = new pc.Vec3( this._targetPoint.position.x, pos.y, this._targetPoint.position.z );
                var dir = targetXZ.$clone().sub( pos );
                var sqrDist = dir.lengthSq();
                var step = this._currentMoveSpeed * UnityEngine.Time.deltaTime;

                if (sqrDist <= step * step || sqrDist < 0.0025) {
                    this._transform.position = targetXZ.$clone();
                    this.PrepareToArrive();
                    return;
                }

                if (!this.LockRotation && sqrDist > 0.0001) {
                    var targetRot = new pc.Quat().lookRotation( dir, pc.Vec3.UP );
                    this._transform.rotation = pc.Quat.rotateTowards( this._transform.rotation.$clone(), targetRot.$clone(), this.rotationSpeed * 60.0 * UnityEngine.Time.deltaTime );
                }

                this._transform.position = pc.Vec3.moveTowards( pos, targetXZ, step );
            },
            /*PatientController.MoveToTarget end.*/

            /*PatientController.MoveToVector3 start.*/
            MoveToVector3: function () {
if ( TRACE ) { TRACE( "PatientController#MoveToVector3", this ); }

                var pos = this._transform.position.$clone();
                var target = new pc.Vec3( this._waitSpotPosition.x, pos.y, this._waitSpotPosition.z );
                var dir = target.$clone().sub( pos );
                var sqrDist = dir.lengthSq();
                var step = this._currentMoveSpeed * UnityEngine.Time.deltaTime;

                if (sqrDist <= step * step || sqrDist < 0.0025) {
                    this._transform.position = target.$clone();
                    this._usingWaitSpotVector = false;
                    this._isMoving = false;
                    this.Arrived();
                    return;
                }

                if (!this.LockRotation && sqrDist > 0.0001) {
                    var targetRot = new pc.Quat().lookRotation( dir, pc.Vec3.UP );
                    this._transform.rotation = pc.Quat.rotateTowards( this._transform.rotation.$clone(), targetRot.$clone(), this.rotationSpeed * 60.0 * UnityEngine.Time.deltaTime );
                }

                this._transform.position = pc.Vec3.moveTowards( pos, target, step );
            },
            /*PatientController.MoveToVector3 end.*/

            /*PatientController.PrepareToArrive start.*/
            PrepareToArrive: function () {
if ( TRACE ) { TRACE( "PatientController#PrepareToArrive", this ); }

                this._isMoving = false;

                if (this._isOnPath && this._pathIndex < ((this._pathPoints.length - 1) | 0)) {
                    this._pathIndex = (this._pathIndex + 1) | 0;
                    this._targetPoint = this._pathPoints[this._pathIndex];
                    this._isMoving = true;
                    return;
                }

                this._targetPoint = null;
                if (this._isOnPath) {
                    this._isOnPath = false;
                    this._state = this._pendingFinalState;
                }
                this.Arrived();
            },
            /*PatientController.PrepareToArrive end.*/

            /*PatientController.Arrived start.*/
            Arrived: function () {
if ( TRACE ) { TRACE( "PatientController#Arrived", this ); }

                var $t, $t1, $t2, $t3;
                if (UnityEngine.MonoBehaviour.op_Equality(this.animationController, null)) {
                    return;
                }

                switch (this._state) {
                    case PatientController.PatientState.None: 
                        this.animationController.PlayIdle();
                        break;
                    case PatientController.PatientState.Reception: 
                        UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance.reception), null) ? $t.PatientReachedReception(this) : null;
                        break;
                    case PatientController.PatientState.PreDoctorQueue: 
                        this._transform.rotation = this._preDoctorQueueRot.$clone();
                        this.animationController.PlayIdle();
                        UnityEngine.MonoBehaviour.op_Inequality(($t1 = GameManager.Instance.preDoctorWaiting), null) ? $t1.PatientArrived(this) : null;
                        break;
                    case PatientController.PatientState.CheckupChair: 
                        this._transform.rotation = this._checkupChairRot.$clone();
                        this.animationController.SitOnChair();
                        UnityEngine.MonoBehaviour.op_Inequality(($t2 = GameManager.Instance.doctor), null) ? $t2.PatientReadyAtCheckup(this) : null;
                        break;
                    case PatientController.PatientState.WaitingChair: 
                        this._transform.rotation = this._waitingChairRot.$clone();
                        this.animationController.SitOnChair();
                        break;
                    case PatientController.PatientState.TreatmentChair: 
                        this._transform.rotation = this._treatmentChairRot.$clone();
                        this.animationController.SitOnChair();
                        UnityEngine.MonoBehaviour.op_Inequality(this._assignedTreatmentArea, null) ? this._assignedTreatmentArea.PatientReachedTreatmentChair() : null;
                        break;
                    case PatientController.PatientState.EmergencyQueue: 
                        this._transform.rotation = this._emergencyQueueRot.$clone();
                        this.animationController.PlayIdle();
                        UnityEngine.MonoBehaviour.op_Inequality(($t3 = GameManager.Instance.preEmergencyWaiting), null) ? $t3.PatientArrived(this) : null;
                        break;
                    case PatientController.PatientState.EmergencyBed: 
                        break;
                    case PatientController.PatientState.Exit: 
                        this.HandleExitArrival();
                        break;
                }
            },
            /*PatientController.Arrived end.*/

            /*PatientController.HandleExitArrival start.*/
            HandleExitArrival: function () {
if ( TRACE ) { TRACE( "PatientController#HandleExitArrival", this ); }

                if (UnityEngine.Time.timeScale === 0.0) {
                    return;
                }

                if (this._exitWaypoints != null && this._exitWaypointIndex < ((this._exitWaypoints.length - 1) | 0)) {
                    this._exitWaypointIndex = (this._exitWaypointIndex + 1) | 0;
                    this._targetPoint = this._exitWaypoints[this._exitWaypointIndex];
                    this._isMoving = true;
                } else {
                    !Bridge.staticEquals(this._onExitComplete, null) ? this._onExitComplete(this) : null;
                    this.gameObject.SetActive(false);
                }
            },
            /*PatientController.HandleExitArrival end.*/

            /*PatientController.GoToReceptionCounter start.*/
            GoToReceptionCounter: function (point) {
if ( TRACE ) { TRACE( "PatientController#GoToReceptionCounter", this ); }

                this.StartMove(PatientController.PatientState.Reception, point);
                this.animationController.PlayWalk();
            },
            /*PatientController.GoToReceptionCounter end.*/

            /*PatientController.GoToQueueSpot start.*/
            GoToQueueSpot: function (point) {
if ( TRACE ) { TRACE( "PatientController#GoToQueueSpot", this ); }

                this.StartMove(PatientController.PatientState.None, point);
                this.animationController.PlayWalk();
            },
            /*PatientController.GoToQueueSpot end.*/

            /*PatientController.GoToCheckupChair start.*/
            GoToCheckupChair: function (point) {
if ( TRACE ) { TRACE( "PatientController#GoToCheckupChair", this ); }

                this.StartMove(PatientController.PatientState.CheckupChair, point);
                this.animationController.PlayWalk();
            },
            /*PatientController.GoToCheckupChair end.*/

            /*PatientController.GoToWaitingChair start.*/
            GoToWaitingChair: function (point) {
if ( TRACE ) { TRACE( "PatientController#GoToWaitingChair", this ); }

                this.StartMove(PatientController.PatientState.WaitingChair, point);
                this.animationController.PlayWalk();
            },
            /*PatientController.GoToWaitingChair end.*/

            /*PatientController.GoToTreatmentChair start.*/
            GoToTreatmentChair: function (point) {
if ( TRACE ) { TRACE( "PatientController#GoToTreatmentChair", this ); }

                this.StartMove(PatientController.PatientState.TreatmentChair, point);
                this.animationController.PlayWalk();
            },
            /*PatientController.GoToTreatmentChair end.*/

            /*PatientController.GoToEmergencyQueue start.*/
            GoToEmergencyQueue: function (point) {
if ( TRACE ) { TRACE( "PatientController#GoToEmergencyQueue", this ); }

                this.StartMove(PatientController.PatientState.EmergencyQueue, point);
                this.animationController.PlayWalk();
            },
            /*PatientController.GoToEmergencyQueue end.*/

            /*PatientController.GoToWaitSpot start.*/
            GoToWaitSpot: function (position, rotation, isEmergencyLobby) {
if ( TRACE ) { TRACE( "PatientController#GoToWaitSpot", this ); }

                if (isEmergencyLobby === void 0) { isEmergencyLobby = false; }
                if (!this._isMoving) {
                    var dx = this._transform.position.x - position.x;
                    var dz = this._transform.position.z - position.z;
                    if (dx * dx + dz * dz < 0.0025) {
                        return;
                    }
                }
                this._isOnPath = false;
                this._usingWaitSpotVector = true;
                this._state = isEmergencyLobby ? PatientController.PatientState.EmergencyQueue : PatientController.PatientState.PreDoctorQueue;
                this._currentMoveSpeed = this.moveSpeed;
                this._waitSpotPosition = position.$clone();
                this._isMoving = true;
                this.animationController.PlayWalk();
            },
            /*PatientController.GoToWaitSpot end.*/

            /*PatientController.SendToChairViaWaypoint start.*/
            SendToChairViaWaypoint: function (waypoint, chair, isCheckup) {
if ( TRACE ) { TRACE( "PatientController#SendToChairViaWaypoint", this ); }

                this._currentMoveSpeed = this.moveSpeed;
                this._pendingFinalState = isCheckup ? PatientController.PatientState.CheckupChair : PatientController.PatientState.WaitingChair;
                this._usingWaitSpotVector = false;

                if (UnityEngine.Component.op_Inequality(waypoint, null)) {
                    this._pathPoints = System.Array.init([waypoint, chair], UnityEngine.Transform);
                    this._pathIndex = 0;
                    this._isOnPath = true;
                    this._state = PatientController.PatientState.None;
                    this._targetPoint = this._pathPoints[0];
                } else {
                    this._isOnPath = false;
                    this._state = this._pendingFinalState;
                    this._targetPoint = chair;
                }
                this._isMoving = true;
                this.animationController.PlayWalk();
            },
            /*PatientController.SendToChairViaWaypoint end.*/

            /*PatientController.SendToSeatViaPath start.*/
            SendToSeatViaPath: function (doorWaypoint, midWaypoint, finalSeat, isCheckupChair) {
if ( TRACE ) { TRACE( "PatientController#SendToSeatViaPath", this ); }

                this._pathPoints = System.Array.init([doorWaypoint, midWaypoint, finalSeat], UnityEngine.Transform);
                this._pathIndex = 0;
                this._isOnPath = true;
                this._usingWaitSpotVector = false;
                this._currentMoveSpeed = this.moveSpeed;
                this._pendingFinalState = isCheckupChair ? PatientController.PatientState.CheckupChair : PatientController.PatientState.WaitingChair;
                this._state = PatientController.PatientState.None;
                this._targetPoint = this._pathPoints[0];
                this._isMoving = true;
                this.animationController.PlayWalk();
            },
            /*PatientController.SendToSeatViaPath end.*/

            /*PatientController.LeaveViaWaypoints start.*/
            LeaveViaWaypoints: function (waypoints, onComplete) {
if ( TRACE ) { TRACE( "PatientController#LeaveViaWaypoints", this ); }

                if (waypoints == null || waypoints.length === 0) {
                    return;
                }

                this._exitWaypoints = waypoints;
                this._exitWaypointIndex = 0;
                this._onExitComplete = onComplete;
                this._isOnPath = false;
                this._usingWaitSpotVector = false;
                this._state = PatientController.PatientState.Exit;
                this._currentMoveSpeed = this.exitMoveSpeed;
                this._targetPoint = this._exitWaypoints[0];
                this._isMoving = true;
                UnityEngine.MonoBehaviour.op_Inequality(this.animationController, null) ? this.animationController.PlayWalkAfterTreatment() : null;
            },
            /*PatientController.LeaveViaWaypoints end.*/

            /*PatientController.WalkToPointDirect start.*/
            WalkToPointDirect: function (point) {
if ( TRACE ) { TRACE( "PatientController#WalkToPointDirect", this ); }

                if (UnityEngine.Component.op_Equality(point, null)) {
                    return;
                }
                this._isOnPath = false;
                this._usingWaitSpotVector = false;
                this._state = PatientController.PatientState.EmergencyBed;
                this._currentMoveSpeed = this.moveSpeed;
                this._targetPoint = point;
                this._isMoving = true;
                UnityEngine.MonoBehaviour.op_Inequality(this.animationController, null) ? this.animationController.PlayWalk() : null;
            },
            /*PatientController.WalkToPointDirect end.*/

            /*PatientController.WalkToPointDirectNoAnim start.*/
            WalkToPointDirectNoAnim: function (point) {
if ( TRACE ) { TRACE( "PatientController#WalkToPointDirectNoAnim", this ); }

                if (UnityEngine.Component.op_Equality(point, null)) {
                    return;
                }
                this._isOnPath = false;
                this._usingWaitSpotVector = false;
                this._state = PatientController.PatientState.EmergencyBed;
                this._currentMoveSpeed = this.moveSpeed;
                this._targetPoint = point;
                this._isMoving = true;
            },
            /*PatientController.WalkToPointDirectNoAnim end.*/

            /*PatientController.StartMove start.*/
            StartMove: function (state, point) {
if ( TRACE ) { TRACE( "PatientController#StartMove", this ); }

                this._isOnPath = false;
                this._usingWaitSpotVector = false;
                this._state = state;
                this._currentMoveSpeed = this.moveSpeed;
                this._targetPoint = point;
                this._isMoving = true;
            },
            /*PatientController.StartMove end.*/


        }
    });
    /*PatientController end.*/

    /*PatientController+PatientState start.*/
    Bridge.define("PatientController.PatientState", {
        $kind: 1006,
        statics: {
            fields: {
                None: 0,
                Reception: 1,
                PreDoctorQueue: 2,
                CheckupChair: 3,
                WaitingChair: 4,
                TreatmentChair: 5,
                EmergencyQueue: 6,
                EmergencyBed: 7,
                Exit: 8
            }
        }
    });
    /*PatientController+PatientState end.*/

    /*PlayableDynamicJoystick start.*/
    Bridge.define("PlayableDynamicJoystick", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                AlphaUp: 0,
                AlphaDown: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#init", this ); }

                    this.AlphaUp = 0.5;
                    this.AlphaDown = 1.0;
                }
            }
        },
        fields: {
            deadZone: 0,
            handleRange: 0,
            background: null,
            joystickHandle: null,
            axisOptions: 0,
            maxRadius: 0,
            invertHorizontal: false,
            invertVertical: false,
            _input: null,
            _fixedPosition: null,
            _cam: null,
            _baseRect: null,
            _canvas: null,
            _backgroundImage: null,
            _handleImage: null,
            _cachedPointerData: null,
            _cachedRaycastResults: null,
            _isPointerDown: false,
            _checkUIOverlap: false,
            _bgScreenPos: null
        },
        props: {
            Horizontal: {
                get: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#Horizontal#get", this ); }

                    return this.invertHorizontal ? -this._input.x : this._input.x;
                }
            },
            Vertical: {
                get: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#Vertical#get", this ); }

                    return this.invertVertical ? -this._input.y : this._input.y;
                }
            },
            Direction: {
                get: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#Direction#get", this ); }

                    return new pc.Vec2( this.Horizontal, this.Vertical );
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#init", this ); }

                this._input = new UnityEngine.Vector2();
                this._fixedPosition = new UnityEngine.Vector2();
                this._bgScreenPos = new UnityEngine.Vector2();
                this.deadZone = 0.0;
                this.handleRange = 1.0;
                this.maxRadius = 10.0;
                this.invertHorizontal = false;
                this.invertVertical = false;
                this._cachedRaycastResults = new (System.Collections.Generic.List$1(UnityEngine.EventSystems.RaycastResult)).ctor();
                this._checkUIOverlap = false;
            }
        },
        methods: {
            /*PlayableDynamicJoystick.OnGameEnd start.*/
            OnGameEnd: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#OnGameEnd", this ); }

                this._checkUIOverlap = true;
            },
            /*PlayableDynamicJoystick.OnGameEnd end.*/

            /*PlayableDynamicJoystick.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#Start", this ); }

                this._baseRect = this.GetComponent(UnityEngine.RectTransform);
                this._canvas = this.GetComponentInParent(UnityEngine.Canvas);

                var center = new pc.Vec2( 0.5, 0.5 );
                this.background.pivot = center.$clone();
                this.joystickHandle.anchorMin = center.$clone();
                this.joystickHandle.anchorMax = center.$clone();
                this.joystickHandle.pivot = center.$clone();
                this.joystickHandle.anchoredPosition = pc.Vec2.ZERO.clone();

                this._cam = this._canvas.renderMode === UnityEngine.RenderMode.ScreenSpaceCamera ? (UnityEngine.Component.op_Inequality(this._canvas.worldCamera, null) ? this._canvas.worldCamera : UnityEngine.Camera.main) : null;

                this._backgroundImage = this.background.GetComponent(UnityEngine.UI.Image);
                this._handleImage = this.background.childCount > 0 ? this.background.GetChild(0).GetComponent(UnityEngine.UI.Image) : null;

                this._cachedPointerData = new UnityEngine.EventSystems.PointerEventData(UnityEngine.EventSystems.EventSystem.current);
                this._fixedPosition = this.background.anchoredPosition.$clone();
                this.SetBackgroundAlpha(PlayableDynamicJoystick.AlphaUp);
            },
            /*PlayableDynamicJoystick.Start end.*/

            /*PlayableDynamicJoystick.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#Update", this ); }

                if (!this._isPointerDown && this._checkUIOverlap && this.IsPointerOverUI()) {
                    return;
                }

                if (UnityEngine.Input.GetMouseButtonDown(0)) {
                    this.OnMouseDown(UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition));
                } else {
                    if (UnityEngine.Input.GetMouseButton(0) && this._isPointerDown) {
                        this.OnDrag(UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition));
                    } else {
                        if (UnityEngine.Input.GetMouseButtonUp(0) && this._isPointerDown) {
                            this.OnMouseUp(UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition));
                        }
                    }
                }
            },
            /*PlayableDynamicJoystick.Update end.*/

            /*PlayableDynamicJoystick.IsPointerOverUI start.*/
            IsPointerOverUI: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#IsPointerOverUI", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(UnityEngine.EventSystems.EventSystem.current, null)) {
                    return false;
                }
                this._cachedPointerData.position = UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition.$clone());
                this._cachedRaycastResults.clear();
                UnityEngine.EventSystems.EventSystem.current.RaycastAll(this._cachedPointerData, this._cachedRaycastResults);
                var count = this._cachedRaycastResults.Count;
                for (var i = 0; i < count; i = (i + 1) | 0) {
                    if (UnityEngine.GameObject.op_Equality(this._cachedRaycastResults.getItem(i).$clone().gameObject, this.gameObject)) {
                        return false;
                    }
                }
                return count > 0;
            },
            /*PlayableDynamicJoystick.IsPointerOverUI end.*/

            /*PlayableDynamicJoystick.OnDrag start.*/
            OnDrag: function (mousePosition) {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#OnDrag", this ); }

                var radius = this.background.sizeDelta.$clone().scale( 0.5 );
                this._input = (mousePosition.$clone().sub( this._bgScreenPos )).div( (radius.$clone().scale( this._canvas.scaleFactor )) );
                this.FormatInput();
                this.HandleInput(this._input.length(), this._input.clone().normalize());
                this.joystickHandle.anchoredPosition = this._input.$clone().mul( radius ).scale( this.handleRange );
            },
            /*PlayableDynamicJoystick.OnDrag end.*/

            /*PlayableDynamicJoystick.OnMouseDown start.*/
            OnMouseDown: function (mousePosition) {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#OnMouseDown", this ); }

                this._isPointerDown = true;
                this._input = pc.Vec2.ZERO.clone();
                this.background.anchoredPosition = this.ScreenPointToAnchoredPosition(mousePosition);
                this._bgScreenPos = UnityEngine.RectTransformUtility.WorldToScreenPoint(this._cam, this.background.position);
                this.SetBackgroundAlpha(PlayableDynamicJoystick.AlphaDown);
                this.OnDrag(mousePosition);
            },
            /*PlayableDynamicJoystick.OnMouseDown end.*/

            /*PlayableDynamicJoystick.OnMouseUp start.*/
            OnMouseUp: function (mousePosition) {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#OnMouseUp", this ); }

                this._isPointerDown = false;
                this.background.anchoredPosition = this._fixedPosition.$clone();
                this.joystickHandle.anchoredPosition = pc.Vec2.ZERO.clone();
                this._input = pc.Vec2.ZERO.clone();
                this.SetBackgroundAlpha(PlayableDynamicJoystick.AlphaUp);
            },
            /*PlayableDynamicJoystick.OnMouseUp end.*/

            /*PlayableDynamicJoystick.SetBackgroundAlpha start.*/
            SetBackgroundAlpha: function (a) {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#SetBackgroundAlpha", this ); }

                a = Math.max(0, Math.min(1, a));
                if (UnityEngine.MonoBehaviour.op_Inequality(this._backgroundImage, null)) {
                    var c = this._backgroundImage.color.$clone();
                    c.a = a;
                    this._backgroundImage.color = c.$clone();
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this._handleImage, null)) {
                    var c1 = this._handleImage.color.$clone();
                    c1.a = a;
                    this._handleImage.color = c1.$clone();
                }
            },
            /*PlayableDynamicJoystick.SetBackgroundAlpha end.*/

            /*PlayableDynamicJoystick.ScreenPointToAnchoredPosition start.*/
            ScreenPointToAnchoredPosition: function (screenPos) {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#ScreenPointToAnchoredPosition", this ); }

                var local = { v : new UnityEngine.Vector2() };
                return UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(this._baseRect, screenPos, this._cam, local) ? local.v.$clone() : pc.Vec2.ZERO.clone();
            },
            /*PlayableDynamicJoystick.ScreenPointToAnchoredPosition end.*/

            /*PlayableDynamicJoystick.HandleInput start.*/
            HandleInput: function (magnitude, normalised) {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#HandleInput", this ); }

                this._input = magnitude > this.deadZone ? (magnitude > 1.0 ? normalised.$clone() : this._input.$clone()) : pc.Vec2.ZERO.clone();
            },
            /*PlayableDynamicJoystick.HandleInput end.*/

            /*PlayableDynamicJoystick.FormatInput start.*/
            FormatInput: function () {
if ( TRACE ) { TRACE( "PlayableDynamicJoystick#FormatInput", this ); }

                if (this.axisOptions === PlayableDynamicJoystick.AxisOptions.Horizontal) {
                    this._input.y = 0.0;
                } else {
                    if (this.axisOptions === PlayableDynamicJoystick.AxisOptions.Vertical) {
                        this._input.x = 0.0;
                    }
                }
            },
            /*PlayableDynamicJoystick.FormatInput end.*/


        }
    });
    /*PlayableDynamicJoystick end.*/

    /*PlayableDynamicJoystick+AxisOptions start.*/
    Bridge.define("PlayableDynamicJoystick.AxisOptions", {
        $kind: 1006,
        statics: {
            fields: {
                Both: 0,
                Horizontal: 1,
                Vertical: 2
            }
        }
    });
    /*PlayableDynamicJoystick+AxisOptions end.*/

    /*PlayerAnimationController start.*/
    Bridge.define("PlayerAnimationController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            animator: null,
            _movement: null,
            idleTrigger: null,
            walkingTrigger: null,
            idleWithHoldingTrigger: null,
            runWithHoldingTrigger: null,
            _idleHash: 0,
            _walkingHash: 0,
            _idleWithHoldingHash: 0,
            _runWithHoldingHash: 0,
            _currentHash: 0,
            _atReception: false,
            _atDoctor: false,
            _lastMoving: false,
            _lastAtService: false,
            _lastHasItem: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PlayerAnimationController#init", this ); }

                this.idleTrigger = "isIdle";
                this.walkingTrigger = "isWalking";
                this.idleWithHoldingTrigger = "isIdleWithHolding";
                this.runWithHoldingTrigger = "isRunWithHolding";
                this._currentHash = -1;
            }
        },
        methods: {
            /*PlayerAnimationController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PlayerAnimationController#Awake", this ); }

                this._idleHash = UnityEngine.Animator.StringToHash(this.idleTrigger);
                this._walkingHash = UnityEngine.Animator.StringToHash(this.walkingTrigger);
                this._idleWithHoldingHash = UnityEngine.Animator.StringToHash(this.idleWithHoldingTrigger);
                this._runWithHoldingHash = UnityEngine.Animator.StringToHash(this.runWithHoldingTrigger);
            },
            /*PlayerAnimationController.Awake end.*/

            /*PlayerAnimationController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PlayerAnimationController#Update", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this._movement, null)) {
                    return;
                }

                var isMoving = this._movement.IsMoving;
                var atService = this._atReception || this._atDoctor;
                var hasItem = CapsuleManager.Count >= 1;

                if (isMoving === this._lastMoving && atService === this._lastAtService && hasItem === this._lastHasItem) {
                    return;
                }

                this._lastMoving = isMoving;
                this._lastAtService = atService;
                this._lastHasItem = hasItem;

                this.RefreshAnimation(isMoving, atService, hasItem);
            },
            /*PlayerAnimationController.Update end.*/

            /*PlayerAnimationController.SetAtReception start.*/
            SetAtReception: function (state) {
if ( TRACE ) { TRACE( "PlayerAnimationController#SetAtReception", this ); }

                this._atReception = state;
                this.ForceRefresh();
            },
            /*PlayerAnimationController.SetAtReception end.*/

            /*PlayerAnimationController.SetAtDoctor start.*/
            SetAtDoctor: function (state) {
if ( TRACE ) { TRACE( "PlayerAnimationController#SetAtDoctor", this ); }

                this._atDoctor = state;
                this.ForceRefresh();
            },
            /*PlayerAnimationController.SetAtDoctor end.*/

            /*PlayerAnimationController.OnMedicinePickedUp start.*/
            OnMedicinePickedUp: function () {
if ( TRACE ) { TRACE( "PlayerAnimationController#OnMedicinePickedUp", this ); }

                this.ForceRefresh();
            },
            /*PlayerAnimationController.OnMedicinePickedUp end.*/

            /*PlayerAnimationController.OnMedicineDelivered start.*/
            OnMedicineDelivered: function () {
if ( TRACE ) { TRACE( "PlayerAnimationController#OnMedicineDelivered", this ); }

                this.ForceRefresh();
            },
            /*PlayerAnimationController.OnMedicineDelivered end.*/

            /*PlayerAnimationController.ForceRefresh start.*/
            ForceRefresh: function () {
if ( TRACE ) { TRACE( "PlayerAnimationController#ForceRefresh", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this._movement, null)) {
                    this._lastMoving = !this._movement.IsMoving;
                } else {
                    this._lastMoving = !this._lastMoving;
                }
            },
            /*PlayerAnimationController.ForceRefresh end.*/

            /*PlayerAnimationController.RefreshAnimation start.*/
            RefreshAnimation: function (isMoving, atService, hasItem) {
if ( TRACE ) { TRACE( "PlayerAnimationController#RefreshAnimation", this ); }

                if (UnityEngine.Component.op_Equality(this.animator, null)) {
                    return;
                }

                var targetHash = atService ? (hasItem ? this._idleWithHoldingHash : this._idleHash) : (hasItem ? (isMoving ? this._runWithHoldingHash : this._idleWithHoldingHash) : (isMoving ? this._walkingHash : this._idleHash));

                if (targetHash === this._currentHash) {
                    return;
                }

                if (this._currentHash !== -1) {
                    this.animator.ResetTrigger(this._currentHash);
                }
                this._currentHash = targetHash;
                this.animator.SetTrigger(targetHash);
            },
            /*PlayerAnimationController.RefreshAnimation end.*/


        }
    });
    /*PlayerAnimationController end.*/

    /*PlayerMedicinePanel start.*/
    Bridge.define("PlayerMedicinePanel", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                CAPACITY: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#init", this ); }

                    this.CAPACITY = 2;
                }
            }
        },
        fields: {
            panelRoot: null,
            canvasGroup: null,
            fillImage: null,
            counterText: null,
            headAnchor: null,
            enableBillboard: false,
            billboardTiltX: 0,
            postDeliveryLingerTime: 0,
            _insideTrigger: false,
            _camTransform: null,
            _tiltOffset: null,
            _sb: null,
            _displayedCount: 0,
            _isLingering: false,
            _lingerTimer: 0,
            _isVisible: false,
            _panelTransform: null,
            _lastDir: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#init", this ); }

                this._tiltOffset = new UnityEngine.Quaternion();
                this._lastDir = new UnityEngine.Vector3();
                this.enableBillboard = true;
                this.billboardTiltX = -30.0;
                this.postDeliveryLingerTime = 1.0;
                this._sb = new System.Text.StringBuilder("", 8);
                this._displayedCount = -1;
            }
        },
        methods: {
            /*PlayerMedicinePanel.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#Awake", this ); }

                if (UnityEngine.Component.op_Inequality(UnityEngine.Camera.main, null)) {
                    this._camTransform = UnityEngine.Camera.main.transform;
                }
                this._panelTransform = this.panelRoot.transform;
                this._tiltOffset = new pc.Quat().setFromEulerAngles_Unity( this.billboardTiltX, 0.0, 0.0 );
                this.HideVisual();
            },
            /*PlayerMedicinePanel.Awake end.*/

            /*PlayerMedicinePanel.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#LateUpdate", this ); }

                if (!this._isVisible) {
                    return;
                }

                if (UnityEngine.Component.op_Equality(this._camTransform, null) && UnityEngine.Component.op_Inequality(UnityEngine.Camera.main, null)) {
                    this._camTransform = UnityEngine.Camera.main.transform;
                }

                if (UnityEngine.Component.op_Inequality(this.headAnchor, null)) {
                    this._panelTransform.position = this.headAnchor.position.$clone();
                }

                if (this.enableBillboard && UnityEngine.Component.op_Inequality(this._camTransform, null)) {
                    var dir = this._camTransform.position.$clone().sub( this._panelTransform.position );
                    var sqrMag = dir.lengthSq();
                    if (sqrMag > 0.0001) {
                        var normDir = dir.$clone().scale( 1.0 / ( Math.sqrt(sqrMag) ) );
                        if ((normDir.$clone().sub( this._lastDir )).lengthSq() > 0.0001) {
                            this._lastDir = normDir.$clone();
                            this._panelTransform.rotation = new pc.Quat().lookRotation( normDir.$clone().scale( -1 ), pc.Vec3.UP ).clone().mul( this._tiltOffset );
                        }
                    }
                }

                if (this._isLingering) {
                    this._lingerTimer -= UnityEngine.Time.deltaTime;
                    if (this._lingerTimer <= 0.0) {
                        this._isLingering = false;
                        if (!this._insideTrigger) {
                            this.HideVisual();
                        }
                    }
                }
            },
            /*PlayerMedicinePanel.LateUpdate end.*/

            /*PlayerMedicinePanel.ShowPanel start.*/
            ShowPanel: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#ShowPanel", this ); }

                this._insideTrigger = true;
                this.CancelLinger();
                this.ShowVisual();
                this.UpdateUI(CapsuleManager.Count);
            },
            /*PlayerMedicinePanel.ShowPanel end.*/

            /*PlayerMedicinePanel.HidePanel start.*/
            HidePanel: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#HidePanel", this ); }

                this._insideTrigger = false;
                if (!this._isLingering) {
                    this.HideVisual();
                }
            },
            /*PlayerMedicinePanel.HidePanel end.*/

            /*PlayerMedicinePanel.HideAfterDelivery start.*/
            HideAfterDelivery: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#HideAfterDelivery", this ); }

                if (this._insideTrigger) {
                    this.UpdateUI(CapsuleManager.Count);
                    return;
                }
                this.ShowVisual();
                this.UpdateUI(CapsuleManager.Count);
                this.CancelLinger();
                this._isLingering = true;
                this._lingerTimer = this.postDeliveryLingerTime;
            },
            /*PlayerMedicinePanel.HideAfterDelivery end.*/

            /*PlayerMedicinePanel.UpdateUI start.*/
            UpdateUI: function (currentCount) {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#UpdateUI", this ); }

                if (!this._isVisible) {
                    return;
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.fillImage, null)) {
                    this.fillImage.fillAmount = currentCount / PlayerMedicinePanel.CAPACITY;
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.counterText, null) && currentCount !== this._displayedCount) {
                    this._displayedCount = currentCount;
                    this._sb.clear();
                    this._sb.append(currentCount);
                    this._sb.append(String.fromCharCode(47));
                    this._sb.append(PlayerMedicinePanel.CAPACITY);
                    this.counterText.text = this._sb.toString();
                }
            },
            /*PlayerMedicinePanel.UpdateUI end.*/

            /*PlayerMedicinePanel.ShowVisual start.*/
            ShowVisual: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#ShowVisual", this ); }

                this._isVisible = true;
                this.canvasGroup.alpha = 1.0;
                this.canvasGroup.blocksRaycasts = true;
            },
            /*PlayerMedicinePanel.ShowVisual end.*/

            /*PlayerMedicinePanel.HideVisual start.*/
            HideVisual: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#HideVisual", this ); }

                this._isVisible = false;
                this.canvasGroup.alpha = 0.0;
                this.canvasGroup.blocksRaycasts = false;
            },
            /*PlayerMedicinePanel.HideVisual end.*/

            /*PlayerMedicinePanel.CancelLinger start.*/
            CancelLinger: function () {
if ( TRACE ) { TRACE( "PlayerMedicinePanel#CancelLinger", this ); }

                this._isLingering = false;
                this._lingerTimer = 0.0;
            },
            /*PlayerMedicinePanel.CancelLinger end.*/


        }
    });
    /*PlayerMedicinePanel end.*/

    /*PreDoctorWaitingManager start.*/
    Bridge.define("PreDoctorWaitingManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                StandSpotRotation: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#init", this ); }

                    this.StandSpotRotation = new UnityEngine.Quaternion();
                    this.StandSpotRotation = new pc.Quat().setFromEulerAngles_Unity( 0.0, 90.0, 0.0 );
                }
            }
        },
        fields: {
            lobbyStandPoint: null,
            preDoctorWaypoint: null,
            waitingChair: null,
            _roomUnlocked: false,
            _waitingPatient: null,
            _waitingChairOccupied: false,
            _standingPatient0: null,
            _standingPatient1: null,
            _standingCount: 0
        },
        methods: {
            /*PreDoctorWaitingManager.EnqueuePatient start.*/
            EnqueuePatient: function (patient) {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#EnqueuePatient", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }

                if (this._roomUnlocked) {
                    this.RouteUnlockedPatient(patient);
                    return;
                }

                if (this._standingCount === 0) {
                    this._standingPatient0 = patient;
                } else {
                    this._standingPatient1 = patient;
                }

                this.MoveToStandSpot(patient, this._standingCount);
                this._standingCount = (this._standingCount + 1) | 0;
            },
            /*PreDoctorWaitingManager.EnqueuePatient end.*/

            /*PreDoctorWaitingManager.PatientArrived start.*/
            PatientArrived: function (patient) {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#PatientArrived", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(patient, null) && UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                    patient.AnimationController.PlayIdle();
                }
            },
            /*PreDoctorWaitingManager.PatientArrived end.*/

            /*PreDoctorWaitingManager.OnBuildingUnlocked start.*/
            OnBuildingUnlocked: function () {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#OnBuildingUnlocked", this ); }

                this._roomUnlocked = true;

                var p0 = this._standingPatient0;
                var p1 = this._standingPatient1;
                this._standingPatient0 = null;
                this._standingPatient1 = null;
                this._standingCount = 0;

                if (UnityEngine.MonoBehaviour.op_Inequality(p0, null)) {
                    this.RouteUnlockedPatient(p0);
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(p1, null)) {
                    this.RouteUnlockedPatient(p1);
                }
            },
            /*PreDoctorWaitingManager.OnBuildingUnlocked end.*/

            /*PreDoctorWaitingManager.OnCheckupChairFreed start.*/
            OnCheckupChairFreed: function () {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#OnCheckupChairFreed", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this._waitingPatient, null)) {
                    return;
                }

                var next = this._waitingPatient;
                this._waitingPatient = null;
                this._waitingChairOccupied = false;

                var doc = UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance, null) ? GameManager.Instance.doctor : null;
                if (UnityEngine.MonoBehaviour.op_Equality(doc, null)) {
                    return;
                }

                var seat = doc.GetCheckupChairTransform();
                doc.ReserveCheckupChair();
                next.GoToCheckupChair(seat);
            },
            /*PreDoctorWaitingManager.OnCheckupChairFreed end.*/

            /*PreDoctorWaitingManager.RouteUnlockedPatient start.*/
            RouteUnlockedPatient: function (patient) {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#RouteUnlockedPatient", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                var doc = UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance, null) ? GameManager.Instance.doctor : null;
                if (UnityEngine.MonoBehaviour.op_Equality(doc, null)) {
                    return;
                }

                if (!doc.IsCheckupChairOccupied) {
                    this.SendToCheckupChair(patient, doc);
                } else {
                    if (!this._waitingChairOccupied) {
                        this._waitingChairOccupied = true;
                        this._waitingPatient = patient;
                        this.SendToWaitingChair(patient);
                    } else {
                        this.MoveToStandSpot(patient, this._standingCount);
                        this._standingCount = (this._standingCount + 1) | 0;
                    }
                }
            },
            /*PreDoctorWaitingManager.RouteUnlockedPatient end.*/

            /*PreDoctorWaitingManager.SendToCheckupChair start.*/
            SendToCheckupChair: function (patient, doc) {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#SendToCheckupChair", this ); }

                var seat = doc.GetCheckupChairTransform();
                doc.ReserveCheckupChair();

                if (UnityEngine.Component.op_Inequality(this.lobbyStandPoint, null) && UnityEngine.Component.op_Inequality(this.preDoctorWaypoint, null) && UnityEngine.Component.op_Inequality(seat, null)) {
                    patient.SendToSeatViaPath(this.lobbyStandPoint, this.preDoctorWaypoint, seat, true);
                } else {
                    if (UnityEngine.Component.op_Inequality(this.preDoctorWaypoint, null) && UnityEngine.Component.op_Inequality(seat, null)) {
                        patient.SendToChairViaWaypoint(this.preDoctorWaypoint, seat, true);
                    } else {
                        if (UnityEngine.Component.op_Inequality(seat, null)) {
                            patient.GoToCheckupChair(seat);
                        }
                    }
                }
            },
            /*PreDoctorWaitingManager.SendToCheckupChair end.*/

            /*PreDoctorWaitingManager.SendToWaitingChair start.*/
            SendToWaitingChair: function (patient) {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#SendToWaitingChair", this ); }

                if (UnityEngine.Component.op_Inequality(this.lobbyStandPoint, null) && UnityEngine.Component.op_Inequality(this.preDoctorWaypoint, null) && UnityEngine.Component.op_Inequality(this.waitingChair, null)) {
                    patient.SendToSeatViaPath(this.lobbyStandPoint, this.preDoctorWaypoint, this.waitingChair, false);
                } else {
                    if (UnityEngine.Component.op_Inequality(this.preDoctorWaypoint, null) && UnityEngine.Component.op_Inequality(this.waitingChair, null)) {
                        patient.SendToChairViaWaypoint(this.preDoctorWaypoint, this.waitingChair, false);
                    } else {
                        if (UnityEngine.Component.op_Inequality(this.waitingChair, null)) {
                            patient.GoToWaitingChair(this.waitingChair);
                        }
                    }
                }
            },
            /*PreDoctorWaitingManager.SendToWaitingChair end.*/

            /*PreDoctorWaitingManager.MoveToStandSpot start.*/
            MoveToStandSpot: function (patient, index) {
if ( TRACE ) { TRACE( "PreDoctorWaitingManager#MoveToStandSpot", this ); }

                if (UnityEngine.Component.op_Equality(this.lobbyStandPoint, null) || UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                var pos = this.lobbyStandPoint.position.$clone();
                pos.x -= index * 1.2;
                patient.GoToWaitSpot(pos, PreDoctorWaitingManager.StandSpotRotation);
            },
            /*PreDoctorWaitingManager.MoveToStandSpot end.*/


        }
    });
    /*PreDoctorWaitingManager end.*/

    /*PreEmergencyWaitingManager start.*/
    Bridge.define("PreEmergencyWaitingManager", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            lobbyStandPoint: null,
            preEmergencyWaitingPoint: null,
            _wardUnlocked: false,
            _lobbyQueue: null,
            _waitingForBed: null
        },
        props: {
            ArrowFlow: {
                get: function () {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#ArrowFlow#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.arrowFlow : null;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#init", this ); }

                this._lobbyQueue = new (System.Collections.Generic.List$1(PatientController)).ctor();
                this._waitingForBed = new (System.Collections.Generic.List$1(PatientController)).ctor();
            }
        },
        methods: {
            /*PreEmergencyWaitingManager.EnqueuePatient start.*/
            EnqueuePatient: function (patient) {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#EnqueuePatient", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                if (this._wardUnlocked) {
                    this.RouteToWaitingPoint(patient);
                } else {
                    var index = this._lobbyQueue.Count;
                    this._lobbyQueue.add(patient);
                    this.MoveToLobbySpot(patient, index);
                }
            },
            /*PreEmergencyWaitingManager.EnqueuePatient end.*/

            /*PreEmergencyWaitingManager.PatientArrived start.*/
            PatientArrived: function (patient) {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#PatientArrived", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                if (!this._wardUnlocked) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                        patient.AnimationController.PlayIdle();
                    }
                    return;
                }
                this.TrySendToBed(patient);
            },
            /*PreEmergencyWaitingManager.PatientArrived end.*/

            /*PreEmergencyWaitingManager.OnBuildingUnlocked start.*/
            OnBuildingUnlocked: function () {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#OnBuildingUnlocked", this ); }

                this._wardUnlocked = true;

                var count = this._lobbyQueue.Count;
                for (var i = 0; i < count; i = (i + 1) | 0) {
                    var p = this._lobbyQueue.getItem(i);
                    if (UnityEngine.MonoBehaviour.op_Inequality(p, null)) {
                        this.RouteToWaitingPoint(p);
                    }
                }
                this._lobbyQueue.clear();

                var af = this.ArrowFlow;
                if (UnityEngine.MonoBehaviour.op_Inequality(af, null)) {
                    if (CapsuleManager.Count > 0) {
                        af.GoToEmergencyBedState();
                        af.ForceRestore();
                        af.ShowEmergencyBedMessage();
                    } else {
                        af.GoToEmergencyCapsuleState();
                        af.ForceRestore();
                        af.ShowEmergencyCapsuleMessage();
                    }
                }
            },
            /*PreEmergencyWaitingManager.OnBuildingUnlocked end.*/

            /*PreEmergencyWaitingManager.RouteToWaitingPoint start.*/
            RouteToWaitingPoint: function (patient) {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#RouteToWaitingPoint", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.preEmergencyWaitingPoint, null)) {
                    patient.GoToEmergencyQueue(this.preEmergencyWaitingPoint);
                } else {
                    this.TrySendToBed(patient);
                }
            },
            /*PreEmergencyWaitingManager.RouteToWaitingPoint end.*/

            /*PreEmergencyWaitingManager.TrySendToBed start.*/
            TrySendToBed: function (patient) {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#TrySendToBed", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                var er = UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance, null) ? GameManager.Instance.emergencyRoom : null;
                if (UnityEngine.MonoBehaviour.op_Inequality(er, null) && er.HasFreeBed()) {
                    er.SendPatientToBed(patient);
                } else {
                    this._waitingForBed.add(patient);
                    if (UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                        patient.AnimationController.PlayIdle();
                    }
                }
            },
            /*PreEmergencyWaitingManager.TrySendToBed end.*/

            /*PreEmergencyWaitingManager.MoveToLobbySpot start.*/
            MoveToLobbySpot: function (patient, index) {
if ( TRACE ) { TRACE( "PreEmergencyWaitingManager#MoveToLobbySpot", this ); }

                if (UnityEngine.Component.op_Equality(this.lobbyStandPoint, null) || UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                var pos = this.lobbyStandPoint.position.$clone().add( new pc.Vec3( ((-index) | 0) * 1.0, 0.0, 0.0 ) );
                patient.GoToWaitSpot(pos, new pc.Quat().setFromEulerAngles_Unity( 0.0, 90.0, 0.0 ), true);
            },
            /*PreEmergencyWaitingManager.MoveToLobbySpot end.*/


        }
    });
    /*PreEmergencyWaitingManager end.*/

    /*ReceptionManager start.*/
    Bridge.define("ReceptionManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            props: {
                GM: {
                    get: function () {
if ( TRACE ) { TRACE( "ReceptionManager#GM#get", this ); }

                        return GameManager.Instance;
                    }
                }
            }
        },
        fields: {
            greenCircle: null,
            whiteCircle: null,
            counterSpot: null,
            patient1: null,
            patient2: null,
            progressFillImage: null,
            serveTime: 0,
            receptionCashBundle: null,
            treatmentPanelController: null,
            _patientAtCounter: null,
            _currentPatient: null,
            _serveCoroutine: null,
            _playerInTrigger: false,
            _isServing: false,
            _currentServeTimer: 0,
            _patientsServed: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ReceptionManager#init", this ); }

                this.serveTime = 1.2;
            }
        },
        methods: {
            /*ReceptionManager.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "ReceptionManager#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                    this.progressFillImage.fillAmount = 0.0;
                }
                this._patientAtCounter = this.patient1;
                if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.arrowFlow, null)) {
                    ReceptionManager.GM.arrowFlow.GoToReceptionState();
                }
            },
            /*ReceptionManager.Start end.*/

            /*ReceptionManager.PatientReachedReception start.*/
            PatientReachedReception: function (patient) {
if ( TRACE ) { TRACE( "ReceptionManager#PatientReachedReception", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(patient, null) && UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                    patient.AnimationController.PlayIdle();
                }
                this._patientAtCounter = patient;
                if (this._playerInTrigger) {
                    this.TryServeNext();
                }
            },
            /*ReceptionManager.PatientReachedReception end.*/

            /*ReceptionManager.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "ReceptionManager#OnTriggerEnter", this ); }

                this._playerInTrigger = true;
                this.ShowGreenCircle();

                if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM, null)) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.playerAnimation, null)) {
                        ReceptionManager.GM.playerAnimation.SetAtReception(true);
                    }

                    if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.arrowFlow, null)) {
                        if (this._patientsServed < 2) {
                            ReceptionManager.GM.arrowFlow.HideTemporarily();
                        } else {
                            ReceptionManager.GM.arrowFlow.Restore();
                        }
                    }
                }

                if (UnityEngine.MonoBehaviour.op_Inequality(this._currentPatient, null) && !this._isServing) {
                    this.ResumeServe();
                } else {
                    this.TryServeNext();
                }
            },
            /*ReceptionManager.OnTriggerEnter end.*/

            /*ReceptionManager.OnTriggerExit start.*/
            OnTriggerExit: function (other) {
if ( TRACE ) { TRACE( "ReceptionManager#OnTriggerExit", this ); }

                this._playerInTrigger = false;
                this.ShowWhiteCircle();
                if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM, null)) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.playerAnimation, null)) {
                        ReceptionManager.GM.playerAnimation.SetAtReception(false);
                    }
                    if (this._patientsServed < 2 && UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.arrowFlow, null)) {
                        ReceptionManager.GM.arrowFlow.Restore();
                    }
                }

                this.PauseServing();
            },
            /*ReceptionManager.OnTriggerExit end.*/

            /*ReceptionManager.TryServeNext start.*/
            TryServeNext: function () {
if ( TRACE ) { TRACE( "ReceptionManager#TryServeNext", this ); }

                if (this._isServing || UnityEngine.MonoBehaviour.op_Equality(this._patientAtCounter, null)) {
                    return;
                }
                var next = this._patientAtCounter;
                this._patientAtCounter = null;
                this.BeginServe(next);
            },
            /*ReceptionManager.TryServeNext end.*/

            /*ReceptionManager.BeginServe start.*/
            BeginServe: function (patient) {
if ( TRACE ) { TRACE( "ReceptionManager#BeginServe", this ); }

                this._currentPatient = patient;
                this._isServing = true;
                this._currentServeTimer = 0.0;
                if (UnityEngine.MonoBehaviour.op_Inequality(patient, null) && UnityEngine.MonoBehaviour.op_Inequality(patient.AnimationController, null)) {
                    patient.AnimationController.PlayIdle();
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                    this.progressFillImage.fillAmount = 0.0;
                }
                this._serveCoroutine = this.StartCoroutine$1(this.ServeCoroutine());
            },
            /*ReceptionManager.BeginServe end.*/

            /*ReceptionManager.ResumeServe start.*/
            ResumeServe: function () {
if ( TRACE ) { TRACE( "ReceptionManager#ResumeServe", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this._currentPatient, null)) {
                    return;
                }
                this._isServing = true;
                var inv = this.serveTime > 0.0 ? 1.0 / this.serveTime : 1.0;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                    this.progressFillImage.fillAmount = this._currentServeTimer * inv;
                }
                this._serveCoroutine = this.StartCoroutine$1(this.ServeCoroutine());
            },
            /*ReceptionManager.ResumeServe end.*/

            /*ReceptionManager.PauseServing start.*/
            PauseServing: function () {
if ( TRACE ) { TRACE( "ReceptionManager#PauseServing", this ); }

                if (this._serveCoroutine != null) {
                    this.StopCoroutine$2(this._serveCoroutine);
                    this._serveCoroutine = null;
                }
                this._isServing = false;
            },
            /*ReceptionManager.PauseServing end.*/

            /*ReceptionManager.ServeCoroutine start.*/
            ServeCoroutine: function () {
if ( TRACE ) { TRACE( "ReceptionManager#ServeCoroutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    inv,
                    served,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    inv = this.serveTime > 0.0 ? 1.0 / this.serveTime : 1.0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( this._currentServeTimer < this.serveTime ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    this._currentServeTimer += UnityEngine.Time.deltaTime;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                                            this.progressFillImage.fillAmount = UnityEngine.Mathf.Min(this._currentServeTimer * inv, 1.0);
                                        }
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    if (UnityEngine.MonoBehaviour.op_Inequality(this.progressFillImage, null)) {
                                            this.progressFillImage.fillAmount = 0.0;
                                        }

                                        if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.audioManager, null)) {
                                            ReceptionManager.GM.audioManager.PlayServingSound();
                                        }

                                        served = this._currentPatient;
                                        this._currentPatient = null;
                                        this._isServing = false;
                                        this._currentServeTimer = 0.0;
                                        this._serveCoroutine = null;

                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.receptionCashBundle, null)) {
                                            this.receptionCashBundle.AddCashRow();
                                        }
                                        if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM, null)) {
                                            if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.wallet, null)) {
                                                ReceptionManager.GM.wallet.AddXP(WalletManager.XP_RECEPTION_SERVE);
                                            }
                                            if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.preDoctorWaiting, null) && UnityEngine.MonoBehaviour.op_Inequality(served, null)) {
                                                ReceptionManager.GM.preDoctorWaiting.EnqueuePatient(served);
                                            }
                                        }

                                        this._patientsServed = (this._patientsServed + 1) | 0;

                                        if (this._patientsServed === 1) {
                                            if (UnityEngine.MonoBehaviour.op_Inequality(this.patient2, null)) {
                                                this.patient2.GoToReceptionCounter(this.counterSpot);
                                            }
                                            if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.arrowFlow, null)) {
                                                ReceptionManager.GM.arrowFlow.GoToReceptionState();
                                                if (!this._playerInTrigger) {
                                                    ReceptionManager.GM.arrowFlow.Restore();
                                                }
                                            }
                                        } else if (this._patientsServed >= 2) {
                                            if (UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM, null) && UnityEngine.MonoBehaviour.op_Inequality(ReceptionManager.GM.arrowFlow, null)) {
                                                ReceptionManager.GM.arrowFlow.GoToCashBundleState();
                                                ReceptionManager.GM.arrowFlow.Restore();
                                            }
                                            if (UnityEngine.MonoBehaviour.op_Inequality(this.treatmentPanelController, null)) {
                                                this.treatmentPanelController.ShowStep();
                                            }
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*ReceptionManager.ServeCoroutine end.*/

            /*ReceptionManager.ShowGreenCircle start.*/
            ShowGreenCircle: function () {
if ( TRACE ) { TRACE( "ReceptionManager#ShowGreenCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(false);
                }
            },
            /*ReceptionManager.ShowGreenCircle end.*/

            /*ReceptionManager.ShowWhiteCircle start.*/
            ShowWhiteCircle: function () {
if ( TRACE ) { TRACE( "ReceptionManager#ShowWhiteCircle", this ); }

                if (UnityEngine.Object.op_Implicit(this.greenCircle)) {
                    this.greenCircle.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.whiteCircle)) {
                    this.whiteCircle.SetActive(true);
                }
            },
            /*ReceptionManager.ShowWhiteCircle end.*/


        }
    });
    /*ReceptionManager end.*/

    /*RoomManager start.*/
    Bridge.define("RoomManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                _allRooms: null,
                _activeRoom: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "RoomManager#init", this ); }

                    this._allRooms = new (System.Collections.Generic.List$1(RoomManager)).ctor();
                }
            }
        },
        fields: {
            roomName: null,
            playerCollider: null,
            startActive: false,
            roomScripts: null,
            roomColliders: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "RoomManager#init", this ); }

                this.roomName = "Room";
                this.startActive = false;
                this.roomScripts = new (System.Collections.Generic.List$1(UnityEngine.MonoBehaviour)).ctor();
                this.roomColliders = new (System.Collections.Generic.List$1(UnityEngine.Collider)).ctor();
            }
        },
        methods: {
            /*RoomManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "RoomManager#Awake", this ); }

                if (!RoomManager._allRooms.contains(this)) {
                    RoomManager._allRooms.add(this);
                }
            },
            /*RoomManager.Awake end.*/

            /*RoomManager.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "RoomManager#Start", this ); }

                if (this.startActive) {
                    var count = RoomManager._allRooms.Count;
                    for (var i = 0; i < count; i = (i + 1) | 0) {
                        if (UnityEngine.MonoBehaviour.op_Inequality(RoomManager._allRooms.getItem(i), null) && UnityEngine.MonoBehaviour.op_Inequality(RoomManager._allRooms.getItem(i), this)) {
                            RoomManager._allRooms.getItem(i).SetRoomActive(false);
                        }
                    }

                    this.SetRoomActive(true);
                    RoomManager._activeRoom = this;
                } else {
                    this.SetRoomActive(false);
                }
            },
            /*RoomManager.Start end.*/

            /*RoomManager.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "RoomManager#OnDestroy", this ); }

                RoomManager._allRooms.remove(this);
                if (UnityEngine.MonoBehaviour.op_Equality(RoomManager._activeRoom, this)) {
                    RoomManager._activeRoom = null;
                }
            },
            /*RoomManager.OnDestroy end.*/

            /*RoomManager.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "RoomManager#OnTriggerEnter", this ); }

                if (UnityEngine.Component.op_Equality(other, null) || UnityEngine.Component.op_Equality(this.playerCollider, null) || UnityEngine.Component.op_Inequality(other, this.playerCollider)) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Equality(RoomManager._activeRoom, this)) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(RoomManager._activeRoom, null)) {
                    RoomManager._activeRoom.SetRoomActive(false);
                }
                this.SetRoomActive(true);
                RoomManager._activeRoom = this;
            },
            /*RoomManager.OnTriggerEnter end.*/

            /*RoomManager.SetRoomActive start.*/
            SetRoomActive: function (active) {
if ( TRACE ) { TRACE( "RoomManager#SetRoomActive", this ); }

                if (this.roomScripts != null) {
                    var count = this.roomScripts.Count;
                    for (var i = 0; i < count; i = (i + 1) | 0) {
                        if (UnityEngine.MonoBehaviour.op_Inequality(this.roomScripts.getItem(i), null)) {
                            this.roomScripts.getItem(i).enabled = active;
                        }
                    }
                }

                if (this.roomColliders != null) {
                    var count1 = this.roomColliders.Count;
                    for (var i1 = 0; i1 < count1; i1 = (i1 + 1) | 0) {
                        if (UnityEngine.Component.op_Inequality(this.roomColliders.getItem(i1), null)) {
                            this.roomColliders.getItem(i1).enabled = active;
                        }
                    }
                }
            },
            /*RoomManager.SetRoomActive end.*/


        }
    });
    /*RoomManager end.*/

    /*TreatmentAreaManager start.*/
    Bridge.define("TreatmentAreaManager", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            chairTarget: null,
            areaTrigger: null,
            armProximityRadius: 0,
            capsulePanel: null,
            treatmentVFX: null,
            vfxYOffset: 0,
            exitWaypoint0: null,
            exitWaypoint1: null,
            exitWaypoint2: null,
            _assignedPatient: null,
            _armProximitySqr: 0,
            IsOccupied: false,
            playerInsideTrigger: false,
            _patientReachedChair: false,
            _deliveryInProgress: false,
            _exitPath: null,
            _vfxTransform: null,
            _onPatientExitComplete: null
        },
        props: {
            ChairTarget: {
                get: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#ChairTarget#get", this ); }

                    return this.chairTarget;
                }
            },
            DoctorCounter: {
                get: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#DoctorCounter#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.doctor : null;
                }
            },
            MedicineDelivery: {
                get: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#MedicineDelivery#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.medicineDelivery : null;
                }
            },
            MedicinePanel: {
                get: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#MedicinePanel#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.playerMedicinePanel : null;
                }
            },
            Audio: {
                get: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#Audio#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.audioManager : null;
                }
            },
            TutorialPanel: {
                get: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#TutorialPanel#get", this ); }

                    var $t;
                    return UnityEngine.MonoBehaviour.op_Inequality(($t = GameManager.Instance), null) ? $t.tutorialPanel : null;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#init", this ); }

                this.armProximityRadius = 2.0;
                this.vfxYOffset = 1.0;
                this._onPatientExitComplete = function (p) {
                    if (UnityEngine.MonoBehaviour.op_Inequality(p, null)) {
                        p.gameObject.SetActive(false);
                    }
                };
            }
        },
        methods: {
            /*TreatmentAreaManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#Awake", this ); }

                this._armProximitySqr = this.armProximityRadius * this.armProximityRadius;
                this._vfxTransform = UnityEngine.Component.op_Inequality(this.treatmentVFX, null) ? this.treatmentVFX.transform : null;

                var count = ((((UnityEngine.Component.op_Inequality(this.exitWaypoint0, null) ? 1 : 0) + (UnityEngine.Component.op_Inequality(this.exitWaypoint1, null) ? 1 : 0)) | 0) + (UnityEngine.Component.op_Inequality(this.exitWaypoint2, null) ? 1 : 0)) | 0;
                if (count > 0) {
                    this._exitPath = System.Array.init(count, null, UnityEngine.Transform);
                    var i = 0;
                    if (UnityEngine.Component.op_Inequality(this.exitWaypoint0, null)) {
                        this._exitPath[Bridge.identity(i, ((i = (i + 1) | 0)))] = this.exitWaypoint0;
                    }
                    if (UnityEngine.Component.op_Inequality(this.exitWaypoint1, null)) {
                        this._exitPath[Bridge.identity(i, ((i = (i + 1) | 0)))] = this.exitWaypoint1;
                    }
                    if (UnityEngine.Component.op_Inequality(this.exitWaypoint2, null)) {
                        this._exitPath[i] = this.exitWaypoint2;
                    }
                }

                if (UnityEngine.Component.op_Inequality(this.areaTrigger, null)) {
                    this.areaTrigger.enabled = false;
                }
                if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                    this.capsulePanel.SetActive(false);
                }
                if (UnityEngine.Component.op_Inequality(this.treatmentVFX, null)) {
                    this.treatmentVFX.Stop();
                    this.treatmentVFX.gameObject.SetActive(false);
                }
            },
            /*TreatmentAreaManager.Awake end.*/

            /*TreatmentAreaManager.OnTriggerEnter start.*/
            OnTriggerEnter: function (other) {
if ( TRACE ) { TRACE( "TreatmentAreaManager#OnTriggerEnter", this ); }

                if (!this.IsOccupied || !this._patientReachedChair || this._deliveryInProgress || CapsuleManager.Count <= 0) {
                    return;
                }

                this.playerInsideTrigger = true;
                this.CompleteDelivery();
            },
            /*TreatmentAreaManager.OnTriggerEnter end.*/

            /*TreatmentAreaManager.OnTriggerExit start.*/
            OnTriggerExit: function (other) {
if ( TRACE ) { TRACE( "TreatmentAreaManager#OnTriggerExit", this ); }

                this.playerInsideTrigger = false;
            },
            /*TreatmentAreaManager.OnTriggerExit end.*/

            /*TreatmentAreaManager.RegisterDelivery start.*/
            RegisterDelivery: function (patient) {
if ( TRACE ) { TRACE( "TreatmentAreaManager#RegisterDelivery", this ); }

                this._assignedPatient = patient;
                this.IsOccupied = true;
                this._patientReachedChair = false;
                this._deliveryInProgress = false;
                this.playerInsideTrigger = false;
                if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                    this.capsulePanel.SetActive(false);
                }
                if (UnityEngine.Component.op_Inequality(this.areaTrigger, null)) {
                    this.areaTrigger.enabled = false;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(patient, null)) {
                    patient.SetAssignedTreatmentArea(this);
                }
            },
            /*TreatmentAreaManager.RegisterDelivery end.*/

            /*TreatmentAreaManager.PatientReachedTreatmentChair start.*/
            PatientReachedTreatmentChair: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#PatientReachedTreatmentChair", this ); }

                if (!this.IsOccupied || UnityEngine.MonoBehaviour.op_Equality(this._assignedPatient, null) || this._patientReachedChair) {
                    return;
                }
                this._patientReachedChair = true;
                this.ArmDelivery();
            },
            /*TreatmentAreaManager.PatientReachedTreatmentChair end.*/

            /*TreatmentAreaManager.ArmDelivery start.*/
            ArmDelivery: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#ArmDelivery", this ); }

                if (!this.IsOccupied || UnityEngine.MonoBehaviour.op_Equality(this._assignedPatient, null) || !this._patientReachedChair) {
                    return;
                }

                if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                    this.capsulePanel.SetActive(true);
                }
                if (UnityEngine.Component.op_Inequality(this.areaTrigger, null)) {
                    this.areaTrigger.enabled = true;
                }

                if (CapsuleManager.Count > 0 && this.playerInsideTrigger) {
                    this.CompleteDelivery();
                }
            },
            /*TreatmentAreaManager.ArmDelivery end.*/

            /*TreatmentAreaManager.CompleteDelivery start.*/
            CompleteDelivery: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#CompleteDelivery", this ); }

                if (!this.IsOccupied || this._deliveryInProgress) {
                    return;
                }
                this._deliveryInProgress = true;
                this.playerInsideTrigger = false;
                this.StartCoroutine$1(this.FinishAfterFrame());
            },
            /*TreatmentAreaManager.CompleteDelivery end.*/

            /*TreatmentAreaManager.FinishAfterFrame start.*/
            FinishAfterFrame: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#FinishAfterFrame", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $t,
                    $t1,
                    completed,
                    $t2,
                    $t3,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = null;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (UnityEngine.GameObject.op_Inequality(this.capsulePanel, null)) {
                                            this.capsulePanel.SetActive(false);
                                        }

                                        if (UnityEngine.Component.op_Inequality(this._vfxTransform, null) && UnityEngine.Component.op_Inequality(this.chairTarget, null) && UnityEngine.Component.op_Inequality(this.treatmentVFX, null)) {
                                            this._vfxTransform.position = new pc.Vec3( this.chairTarget.position.x, this.chairTarget.position.y + this.vfxYOffset, this.chairTarget.position.z );
                                            this.treatmentVFX.gameObject.SetActive(true);
                                            this.treatmentVFX.Play();
                                        }

                                        UnityEngine.MonoBehaviour.op_Inequality(($t = this.Audio), null) ? $t.PlayTreatmentCompleteSound() : null;

                                        CapsuleManager.RemoveMedicine();
                                        UnityEngine.MonoBehaviour.op_Inequality(($t1 = this.MedicinePanel), null) ? $t1.HideAfterDelivery() : null;

                                        completed = this._assignedPatient;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.DoctorCounter, null)) {
                                            this.DoctorCounter.FreeTreatmentChair(completed);
                                            this.DoctorCounter.OnTreatmentDeliveryCompleted();
                                        }
                                        this.SendPatientOut(completed);
                                        UnityEngine.MonoBehaviour.op_Inequality(($t2 = this.MedicineDelivery), null) ? $t2.OnDeliveryComplete(completed) : null;

                                        this.IsOccupied = false;
                                        this._patientReachedChair = false;
                                        this._deliveryInProgress = false;
                                        this._assignedPatient = null;
                                        this.playerInsideTrigger = false;
                                        if (UnityEngine.Component.op_Inequality(this.areaTrigger, null)) {
                                            this.areaTrigger.enabled = false;
                                        }

                                        UnityEngine.MonoBehaviour.op_Inequality(($t3 = this.TutorialPanel), null) ? $t3.ShowStep() : null;
                                        if (UnityEngine.MonoBehaviour.op_Inequality(this.DoctorCounter, null)) {
                                            this.DoctorCounter.OnTreatmentComplete();
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*TreatmentAreaManager.FinishAfterFrame end.*/

            /*TreatmentAreaManager.SendPatientOut start.*/
            SendPatientOut: function (patient) {
if ( TRACE ) { TRACE( "TreatmentAreaManager#SendPatientOut", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(patient, null)) {
                    return;
                }
                if (this._exitPath != null) {
                    patient.LeaveViaWaypoints(this._exitPath, this._onPatientExitComplete);
                } else {
                    patient.gameObject.SetActive(false);
                }
            },
            /*TreatmentAreaManager.SendPatientOut end.*/

            /*TreatmentAreaManager.GetNextOccupiedChairTarget start.*/
            GetNextOccupiedChairTarget: function () {
if ( TRACE ) { TRACE( "TreatmentAreaManager#GetNextOccupiedChairTarget", this ); }

                return this.IsOccupied ? this.chairTarget : null;
            },
            /*TreatmentAreaManager.GetNextOccupiedChairTarget end.*/


        }
    });
    /*TreatmentAreaManager end.*/

    /*TutorialPanelController start.*/
    Bridge.define("TutorialPanelController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            panelRect: null,
            canvasGroup: null,
            holdDuration: 0,
            shiversDuration: 0,
            shiverStrength: 0,
            showOnFlowStateChange: false,
            _activeRoutine: null,
            _ownStartPos: null,
            _shiverOffset: null,
            _waitHold: null,
            _subscribedFlow: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "TutorialPanelController#init", this ); }

                this._ownStartPos = new UnityEngine.Vector2();
                this._shiverOffset = new UnityEngine.Vector2();
                this.holdDuration = 0.8;
                this.shiversDuration = 0.3;
                this.shiverStrength = 10.0;
                this.showOnFlowStateChange = true;
            }
        },
        methods: {
            /*TutorialPanelController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "TutorialPanelController#Awake", this ); }

                if (UnityEngine.Component.op_Inequality(this.panelRect, null)) {
                    this._ownStartPos = this.panelRect.anchoredPosition.$clone();
                }
                this._waitHold = new UnityEngine.WaitForSeconds(this.holdDuration);
                this.HideVisual();
            },
            /*TutorialPanelController.Awake end.*/

            /*TutorialPanelController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "TutorialPanelController#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance, null) && UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance.arrowFlow, null)) {
                    this._subscribedFlow = GameManager.Instance.arrowFlow;
                    this._subscribedFlow.addOnFlowStateChanged(Bridge.fn.cacheBind(this, this.HandleFlowStateChanged));
                }
            },
            /*TutorialPanelController.Start end.*/

            /*TutorialPanelController.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "TutorialPanelController#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this._subscribedFlow, null)) {
                    this._subscribedFlow.removeOnFlowStateChanged(Bridge.fn.cacheBind(this, this.HandleFlowStateChanged));
                    this._subscribedFlow = null;
                }

                if (this._activeRoutine != null) {
                    this.StopCoroutine$2(this._activeRoutine);
                    this._activeRoutine = null;
                }
            },
            /*TutorialPanelController.OnDestroy end.*/

            /*TutorialPanelController.HandleFlowStateChanged start.*/
            HandleFlowStateChanged: function (newState) {
if ( TRACE ) { TRACE( "TutorialPanelController#HandleFlowStateChanged", this ); }

                if (!this.showOnFlowStateChange) {
                    return;
                }
                if (newState === ArrowFlowManager.FlowState.PointToReception) {
                    return;
                }
                if (newState === ArrowFlowManager.FlowState.Done) {
                    return;
                }
                this.ShowStep();
            },
            /*TutorialPanelController.HandleFlowStateChanged end.*/

            /*TutorialPanelController.ShowStep start.*/
            ShowStep: function (onComplete) {
if ( TRACE ) { TRACE( "TutorialPanelController#ShowStep", this ); }

                if (onComplete === void 0) { onComplete = null; }
                if (UnityEngine.Component.op_Equality(this.panelRect, null)) {
                    return;
                }
                if (this._activeRoutine != null) {
                    this.StopCoroutine$2(this._activeRoutine);
                }
                this._activeRoutine = this.StartCoroutine$1(this.RunStep(onComplete));
            },
            /*TutorialPanelController.ShowStep end.*/

            /*TutorialPanelController.ShowVisual start.*/
            ShowVisual: function () {
if ( TRACE ) { TRACE( "TutorialPanelController#ShowVisual", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.canvasGroup, null)) {
                    this.canvasGroup.alpha = 1.0;
                    this.canvasGroup.blocksRaycasts = true;
                }
            },
            /*TutorialPanelController.ShowVisual end.*/

            /*TutorialPanelController.HideVisual start.*/
            HideVisual: function () {
if ( TRACE ) { TRACE( "TutorialPanelController#HideVisual", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.canvasGroup, null)) {
                    this.canvasGroup.alpha = 0.0;
                    this.canvasGroup.blocksRaycasts = false;
                }
                if (UnityEngine.Component.op_Inequality(this.panelRect, null)) {
                    this.panelRect.anchoredPosition = this._ownStartPos.$clone();
                }
            },
            /*TutorialPanelController.HideVisual end.*/

            /*TutorialPanelController.RunStep start.*/
            RunStep: function (onComplete) {
if ( TRACE ) { TRACE( "TutorialPanelController#RunStep", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    skip,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.Component.op_Inequality(this.panelRect, null)) {
                                            this.panelRect.anchoredPosition = this._ownStartPos.$clone();
                                        }
                                        this.ShowVisual();

                                        $enumerator.current = this._waitHold;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    !Bridge.staticEquals(onComplete, null) ? onComplete() : null;

                                        t = 0.0;
                                        skip = false;
                                    $step = 2;
                                    continue;
                                }
                                case 2: {
                                    if ( t < this.shiversDuration ) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 3: {
                                    t += UnityEngine.Time.deltaTime;
                                        if (!skip && UnityEngine.Component.op_Inequality(this.panelRect, null)) {
                                            this._shiverOffset.x = UnityEngine.Random.Range$1(-this.shiverStrength, this.shiverStrength);
                                            this._shiverOffset.y = UnityEngine.Random.Range$1(-this.shiverStrength, this.shiverStrength);
                                            this.panelRect.anchoredPosition = this._ownStartPos.$clone().add( this._shiverOffset );
                                        }
                                        skip = !skip;
                                        $enumerator.current = null;
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    
                                        $step = 2;
                                        continue;
                                }
                                case 5: {
                                    this.HideVisual();
                                        this._activeRoutine = null;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*TutorialPanelController.RunStep end.*/


        }
    });
    /*TutorialPanelController end.*/

    /*WalletManager start.*/
    Bridge.define("WalletManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                XP_RECEPTION_SERVE: 0,
                XP_DOCTOR_SERVE: 0,
                MaxXP: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "WalletManager#init", this ); }

                    this.XP_RECEPTION_SERVE = 1;
                    this.XP_DOCTOR_SERVE = 1;
                    this.MaxXP = 20;
                }
            }
        },
        fields: {
            xpText: null,
            moneyText: null,
            _currentXP: 0,
            _currentMoney: 0,
            _displayedXP: 0,
            _displayedMoney: 0,
            _sb: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "WalletManager#init", this ); }

                this._displayedXP = -1;
                this._displayedMoney = -1;
                this._sb = new System.Text.StringBuilder("", 16);
            }
        },
        methods: {
            /*WalletManager.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "WalletManager#Start", this ); }

                this.UpdateXPUI();
                this.UpdateMoneyUI();
            },
            /*WalletManager.Start end.*/

            /*WalletManager.AddXP start.*/
            AddXP: function (amount) {
if ( TRACE ) { TRACE( "WalletManager#AddXP", this ); }

                this._currentXP = UnityEngine.Mathf.Min(((this._currentXP + amount) | 0), WalletManager.MaxXP);
                this.UpdateXPUI();
            },
            /*WalletManager.AddXP end.*/

            /*WalletManager.AddMoney start.*/
            AddMoney: function (amount) {
if ( TRACE ) { TRACE( "WalletManager#AddMoney", this ); }

                this._currentMoney += amount;
                this.UpdateMoneyUI();

                if (UnityEngine.MonoBehaviour.op_Inequality(GameManager.Instance, null)) {
                    var af = GameManager.Instance.arrowFlow;
                    if (UnityEngine.MonoBehaviour.op_Inequality(af, null) && af.currentState === ArrowFlowManager.FlowState.PointToCashBundle) {
                        af.OnCashCollected();
                    }
                }
            },
            /*WalletManager.AddMoney end.*/

            /*WalletManager.SpendMoney start.*/
            SpendMoney: function (amount) {
if ( TRACE ) { TRACE( "WalletManager#SpendMoney", this ); }

                if (amount < 0.01) {
                    return true;
                }
                if (this._currentMoney + 0.01 < amount) {
                    return false;
                }
                this._currentMoney = UnityEngine.Mathf.Max(0.0, this._currentMoney - amount);
                this.UpdateMoneyUI();
                return true;
            },
            /*WalletManager.SpendMoney end.*/

            /*WalletManager.GetMoney start.*/
            GetMoney: function () {
if ( TRACE ) { TRACE( "WalletManager#GetMoney", this ); }

                return this._currentMoney;
            },
            /*WalletManager.GetMoney end.*/

            /*WalletManager.UpdateXPUI start.*/
            UpdateXPUI: function () {
if ( TRACE ) { TRACE( "WalletManager#UpdateXPUI", this ); }

                if (this._currentXP === this._displayedXP || UnityEngine.MonoBehaviour.op_Equality(this.xpText, null)) {
                    return;
                }
                this._displayedXP = this._currentXP;

                this._sb.clear();
                this._sb.append(this._currentXP);
                this._sb.append(String.fromCharCode(47));
                this._sb.append(WalletManager.MaxXP);
                this.xpText.text = this._sb.toString();
            },
            /*WalletManager.UpdateXPUI end.*/

            /*WalletManager.UpdateMoneyUI start.*/
            UpdateMoneyUI: function () {
if ( TRACE ) { TRACE( "WalletManager#UpdateMoneyUI", this ); }

                var rounded = Math.round(this._currentMoney);
                if (rounded === this._displayedMoney || UnityEngine.MonoBehaviour.op_Equality(this.moneyText, null)) {
                    return;
                }
                this._displayedMoney = rounded;

                this._sb.clear();
                this._sb.append(String.fromCharCode(36));
                this._sb.append(rounded);
                this.moneyText.text = this._sb.toString();
            },
            /*WalletManager.UpdateMoneyUI end.*/


        }
    });
    /*WalletManager end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","UnityEngine.UI","System.Collections","System.Collections.Generic","UnityEngine.EventSystems","System.Text"];

    /*ArrowFlowManager start.*/
    $m("ArrowFlowManager", function () { return {"nested":[ArrowFlowManager.FlowState],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ForceRestore","t":8,"sn":"ForceRestore","rt":$n[0].Void},{"a":2,"n":"GoToCapsuleCounterState","t":8,"sn":"GoToCapsuleCounterState","rt":$n[0].Void},{"a":2,"n":"GoToCashBundleState","t":8,"sn":"GoToCashBundleState","rt":$n[0].Void},{"a":2,"n":"GoToDoctorRoomState","t":8,"sn":"GoToDoctorRoomState","rt":$n[0].Void},{"a":2,"n":"GoToDoneState","t":8,"sn":"GoToDoneState","rt":$n[0].Void},{"a":2,"n":"GoToEmergencyBedState","t":8,"sn":"GoToEmergencyBedState","rt":$n[0].Void},{"a":2,"n":"GoToEmergencyCapsuleState","t":8,"sn":"GoToEmergencyCapsuleState","rt":$n[0].Void},{"a":2,"n":"GoToEmergencyUnlockPointState","t":8,"sn":"GoToEmergencyUnlockPointState","rt":$n[0].Void},{"a":2,"n":"GoToReceptionState","t":8,"sn":"GoToReceptionState","rt":$n[0].Void},{"a":2,"n":"GoToTreatmentChairState","t":8,"sn":"GoToTreatmentChairState","rt":$n[0].Void},{"a":1,"n":"HideArrowVisual","t":8,"sn":"HideArrowVisual","rt":$n[0].Void},{"a":2,"n":"HideTemporarily","t":8,"sn":"HideTemporarily","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"OnCashCollected","t":8,"sn":"OnCashCollected","rt":$n[0].Void},{"a":2,"n":"OnDoctorRoomUnlocked","t":8,"sn":"OnDoctorRoomUnlocked","rt":$n[0].Void},{"a":1,"n":"RefreshArrow","t":8,"sn":"RefreshArrow","rt":$n[0].Void},{"a":2,"n":"Restore","t":8,"sn":"Restore","rt":$n[0].Void},{"a":2,"n":"SetDoctorCashBundleTarget","t":8,"pi":[{"n":"doctorCashTarget","pt":$n[1].Transform,"ps":0}],"sn":"SetDoctorCashBundleTarget","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":1,"n":"ShowArrowVisual","t":8,"sn":"ShowArrowVisual","rt":$n[0].Void},{"a":2,"n":"ShowCapsuleCounterMessage","t":8,"sn":"ShowCapsuleCounterMessage","rt":$n[0].Void},{"a":2,"n":"ShowCashBundleMessage","t":8,"sn":"ShowCashBundleMessage","rt":$n[0].Void},{"a":2,"n":"ShowDoctorRoomMessage","t":8,"sn":"ShowDoctorRoomMessage","rt":$n[0].Void},{"a":2,"n":"ShowEmergencyBedMessage","t":8,"sn":"ShowEmergencyBedMessage","rt":$n[0].Void},{"a":2,"n":"ShowEmergencyCapsuleMessage","t":8,"sn":"ShowEmergencyCapsuleMessage","rt":$n[0].Void},{"a":2,"n":"ShowEmergencyUnlockPointMessage","t":8,"sn":"ShowEmergencyUnlockPointMessage","rt":$n[0].Void},{"a":2,"n":"ShowMessage","t":8,"pi":[{"n":"state","pt":ArrowFlowManager.FlowState,"ps":0}],"sn":"ShowMessage","rt":$n[0].Void,"p":[ArrowFlowManager.FlowState]},{"a":2,"n":"ShowMessage","t":8,"pi":[{"n":"text","pt":$n[0].String,"ps":0}],"sn":"ShowMessage$1","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"ShowTreatmentChairMessage","t":8,"sn":"ShowTreatmentChairMessage","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"TargetForState","t":8,"pi":[{"n":"state","pt":ArrowFlowManager.FlowState,"ps":0}],"sn":"TargetForState","rt":$n[1].Transform,"p":[ArrowFlowManager.FlowState]},{"a":1,"n":"TransitionTo","t":8,"pi":[{"n":"newState","pt":ArrowFlowManager.FlowState,"ps":0}],"sn":"TransitionTo","rt":$n[0].Void,"p":[ArrowFlowManager.FlowState]},{"a":1,"n":"UpdateTrackedTarget","t":8,"sn":"UpdateTrackedTarget","rt":$n[0].Void},{"a":1,"n":"Messages","is":true,"t":4,"rt":$n[0].Array.type(System.String),"sn":"Messages","ro":true},{"a":1,"n":"Up","is":true,"t":4,"rt":$n[1].Vector3,"sn":"Up","ro":true},{"a":1,"n":"_arrowTransform","t":4,"rt":$n[1].Transform,"sn":"_arrowTransform"},{"a":1,"n":"_arrowVisible","t":4,"rt":$n[0].Boolean,"sn":"_arrowVisible","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_currentMessage","t":4,"rt":$n[0].String,"sn":"_currentMessage"},{"a":1,"n":"_doctorRoomUnlocked","t":4,"rt":$n[0].Boolean,"sn":"_doctorRoomUnlocked","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_hasCustomCashTarget","t":4,"rt":$n[0].Boolean,"sn":"_hasCustomCashTarget","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_suppressCount","t":4,"rt":$n[0].Int32,"sn":"_suppressCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_trackedTarget","t":4,"rt":$n[1].Transform,"sn":"_trackedTarget"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"activeTreatmentChairTarget","t":4,"rt":$n[1].Transform,"sn":"activeTreatmentChairTarget"},{"at":[new UnityEngine.HeaderAttribute("Arrow")],"a":2,"n":"arrowObject","t":4,"rt":$n[1].GameObject,"sn":"arrowObject"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrowRenderer","t":4,"rt":$n[1].Renderer,"sn":"arrowRenderer"},{"a":2,"n":"capsuleCounterTarget","t":4,"rt":$n[1].Transform,"sn":"capsuleCounterTarget"},{"a":2,"n":"cashBundleTarget","t":4,"rt":$n[1].Transform,"sn":"cashBundleTarget"},{"a":2,"n":"currentState","t":4,"rt":ArrowFlowManager.FlowState,"sn":"currentState","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"distanceFromPlayer","t":4,"rt":$n[0].Single,"sn":"distanceFromPlayer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"doctorRoomTarget","t":4,"rt":$n[1].Transform,"sn":"doctorRoomTarget"},{"a":2,"n":"emergencyBedTarget","t":4,"rt":$n[1].Transform,"sn":"emergencyBedTarget"},{"a":2,"n":"emergencyCapsuleTarget","t":4,"rt":$n[1].Transform,"sn":"emergencyCapsuleTarget"},{"a":2,"n":"emergencyUnlockPointTarget","t":4,"rt":$n[1].Transform,"sn":"emergencyUnlockPointTarget"},{"a":2,"n":"heightOffset","t":4,"rt":$n[0].Single,"sn":"heightOffset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"messageText","t":4,"rt":$n[2].Text,"sn":"messageText"},{"a":2,"n":"modelRotationOffsetY","t":4,"rt":$n[0].Single,"sn":"modelRotationOffsetY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"playerTransform","t":4,"rt":$n[1].Transform,"sn":"playerTransform"},{"at":[new UnityEngine.HeaderAttribute("Targets")],"a":2,"n":"receptionTarget","t":4,"rt":$n[1].Transform,"sn":"receptionTarget"},{"a":2,"n":"unlockPointTarget","t":4,"rt":$n[1].Transform,"sn":"unlockPointTarget"},{"a":2,"n":"OnFlowStateChanged","t":2,"ad":{"a":2,"n":"add_OnFlowStateChanged","t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addOnFlowStateChanged","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_OnFlowStateChanged","t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeOnFlowStateChanged","rt":$n[0].Void,"p":[Function]}}]}; }, $n);
    /*ArrowFlowManager end.*/

    /*ArrowFlowManager+FlowState start.*/
    $m("ArrowFlowManager.FlowState", function () { return {"td":ArrowFlowManager,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Done","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"Done","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToCapsuleCounter","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToCapsuleCounter","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToCashBundle","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToCashBundle","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToDoctorRoom","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToDoctorRoom","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToEmergencyBed","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToEmergencyBed","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToEmergencyCapsule","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToEmergencyCapsule","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToEmergencyUnlockPoint","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToEmergencyUnlockPoint","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToReception","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToReception","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToTreatmentChair","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToTreatmentChair","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}},{"a":2,"n":"PointToUnlockPoint","is":true,"t":4,"rt":ArrowFlowManager.FlowState,"sn":"PointToUnlockPoint","box":function ($v) { return Bridge.box($v, ArrowFlowManager.FlowState, System.Enum.toStringFn(ArrowFlowManager.FlowState));}}]}; }, $n);
    /*ArrowFlowManager+FlowState end.*/

    /*AudioManager start.*/
    $m("AudioManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"PlayCashCollectSound","t":8,"sn":"PlayCashCollectSound","rt":$n[0].Void},{"a":2,"n":"PlayServingSound","t":8,"sn":"PlayServingSound","rt":$n[0].Void},{"a":2,"n":"PlayTreatmentCompleteSound","t":8,"sn":"PlayTreatmentCompleteSound","rt":$n[0].Void},{"a":2,"n":"PlayUnlockSound","t":8,"sn":"PlayUnlockSound","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_cashSource","t":4,"rt":$n[1].AudioSource,"sn":"_cashSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_servingSource","t":4,"rt":$n[1].AudioSource,"sn":"_servingSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_treatmentSource","t":4,"rt":$n[1].AudioSource,"sn":"_treatmentSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_unlockSource","t":4,"rt":$n[1].AudioSource,"sn":"_unlockSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bgmClip","t":4,"rt":$n[1].AudioClip,"sn":"bgmClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bgmSource","t":4,"rt":$n[1].AudioSource,"sn":"bgmSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cashCollectClip","t":4,"rt":$n[1].AudioClip,"sn":"cashCollectClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"servingClip","t":4,"rt":$n[1].AudioClip,"sn":"servingClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"treatmentCompleteClip","t":4,"rt":$n[1].AudioClip,"sn":"treatmentCompleteClip"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockClip","t":4,"rt":$n[1].AudioClip,"sn":"unlockClip"}]}; }, $n);
    /*AudioManager end.*/

    /*BuildingAppearEffect start.*/
    $m("BuildingAppearEffect", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Show","t":8,"sn":"Show","rt":$n[0].Void},{"a":1,"n":"ShowRoutine","t":8,"sn":"ShowRoutine","rt":$n[3].IEnumerator},{"a":1,"n":"_buildingTransform","t":4,"rt":$n[1].Transform,"sn":"_buildingTransform"},{"a":1,"n":"_targetScale","t":4,"rt":$n[1].Vector3,"sn":"_targetScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"building","t":4,"rt":$n[1].GameObject,"sn":"building"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"duration","t":4,"rt":$n[0].Single,"sn":"duration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*BuildingAppearEffect end.*/

    /*BuildingUnlockManager start.*/
    $m("BuildingUnlockManager", function () { return {"nested":[BuildingUnlockManager.ActiveCash],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"CashDropCoroutine","t":8,"sn":"CashDropCoroutine","rt":$n[3].IEnumerator},{"a":1,"n":"DrainCoroutine","t":8,"sn":"DrainCoroutine","rt":$n[3].IEnumerator},{"a":1,"n":"GetPooledCash","t":8,"sn":"GetPooledCash","rt":$n[1].GameObject},{"a":1,"n":"HideAllPooledCash","t":8,"sn":"HideAllPooledCash","rt":$n[0].Void},{"a":1,"n":"InitCashPool","t":8,"sn":"InitCashPool","rt":$n[0].Void},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"OnTriggerExit","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerExit","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"PauseDrain","t":8,"sn":"PauseDrain","rt":$n[0].Void},{"a":1,"n":"ShowGreenCircle","t":8,"sn":"ShowGreenCircle","rt":$n[0].Void},{"a":1,"n":"ShowWhiteCircle","t":8,"sn":"ShowWhiteCircle","rt":$n[0].Void},{"a":1,"n":"StartDrain","t":8,"sn":"StartDrain","rt":$n[0].Void},{"a":1,"n":"UnlockBuilding","t":8,"sn":"UnlockBuilding","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateCostText","t":8,"pi":[{"n":"drained","pt":$n[0].Single,"ps":0}],"sn":"UpdateCostText","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"GM","is":true,"t":16,"rt":GameManager,"g":{"a":1,"n":"get_GM","t":8,"rt":GameManager,"fg":"GM","is":true},"fn":"GM"},{"a":2,"n":"UnlockCost","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_UnlockCost","t":8,"rt":$n[0].Single,"fg":"UnlockCost","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"UnlockCost"},{"a":1,"n":"DRAIN_TICK","is":true,"t":4,"rt":$n[0].Single,"sn":"DRAIN_TICK","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_activeCashList","t":4,"rt":$n[4].List$1(BuildingUnlockManager.ActiveCash),"sn":"_activeCashList","ro":true},{"a":1,"n":"_cashDropCoroutine","t":4,"rt":$n[1].Coroutine,"sn":"_cashDropCoroutine"},{"a":1,"n":"_cashPool","is":true,"t":4,"rt":$n[4].List$1(UnityEngine.GameObject),"sn":"_cashPool","ro":true},{"a":1,"n":"_drainCoroutine","t":4,"rt":$n[1].Coroutine,"sn":"_drainCoroutine"},{"a":1,"n":"_isDraining","t":4,"rt":$n[0].Boolean,"sn":"_isDraining","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_isUnlocked","t":4,"rt":$n[0].Boolean,"sn":"_isUnlocked","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_lastDisplayedCost","t":4,"rt":$n[0].Int32,"sn":"_lastDisplayedCost","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_totalDrained","t":4,"rt":$n[0].Single,"sn":"_totalDrained","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_waitCashInterval","t":4,"rt":$n[1].WaitForSeconds,"sn":"_waitCashInterval"},{"a":1,"n":"_waitDrainTick","t":4,"rt":$n[1].WaitForSeconds,"sn":"_waitDrainTick"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"buildingAppearEffect","t":4,"rt":BuildingAppearEffect,"sn":"buildingAppearEffect"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cameraFocusPoint","t":4,"rt":$n[1].Transform,"sn":"cameraFocusPoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cameraFollower","t":4,"rt":CameraFollower,"sn":"cameraFollower"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cashDropPrefab","t":4,"rt":$n[1].GameObject,"sn":"cashDropPrefab"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cashDropSpeed","t":4,"rt":$n[0].Single,"sn":"cashDropSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cashPoolSize","t":4,"rt":$n[0].Int32,"sn":"cashPoolSize","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cashSpawnInterval","t":4,"rt":$n[0].Single,"sn":"cashSpawnInterval","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cashSpawnPoint","t":4,"rt":$n[1].Transform,"sn":"cashSpawnPoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"drainRatePerSecond","t":4,"rt":$n[0].Single,"sn":"drainRatePerSecond","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fillImage","t":4,"rt":$n[2].Image,"sn":"fillImage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"greenCircle","t":4,"rt":$n[1].GameObject,"sn":"greenCircle"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"notifyPreDoctorWaiting","t":4,"rt":$n[0].Boolean,"sn":"notifyPreDoctorWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"notifyPreEmergencyWaiting","t":4,"rt":$n[0].Boolean,"sn":"notifyPreEmergencyWaiting","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"objectsToHideOnUnlock","t":4,"rt":$n[4].List$1(UnityEngine.GameObject),"sn":"objectsToHideOnUnlock"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockCost","t":4,"rt":$n[0].Single,"sn":"unlockCost","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockCostText","t":4,"rt":$n[2].Text,"sn":"unlockCostText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockPanel","t":4,"rt":$n[1].GameObject,"sn":"unlockPanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"whiteCircle","t":4,"rt":$n[1].GameObject,"sn":"whiteCircle"}]}; }, $n);
    /*BuildingUnlockManager end.*/

    /*BuildingUnlockManager+ActiveCash start.*/
    $m("BuildingUnlockManager.ActiveCash", function () { return {"td":BuildingUnlockManager,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"go","t":4,"rt":$n[1].GameObject,"sn":"go"},{"a":2,"n":"spawnX","t":4,"rt":$n[0].Single,"sn":"spawnX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spawnZ","t":4,"rt":$n[0].Single,"sn":"spawnZ","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"tx","t":4,"rt":$n[1].Transform,"sn":"tx"}]}; }, $n);
    /*BuildingUnlockManager+ActiveCash end.*/

    /*CameraFollower start.*/
    $m("CameraFollower", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"FocusOnBuilding","t":8,"pi":[{"n":"focusPoint","pt":$n[1].Transform,"ps":0}],"sn":"FocusOnBuilding","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":1,"n":"FocusRoutine","t":8,"pi":[{"n":"focusPoint","pt":$n[1].Transform,"ps":0}],"sn":"FocusRoutine","rt":$n[3].IEnumerator,"p":[$n[1].Transform]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"MoveCamera","t":8,"pi":[{"n":"from","pt":$n[1].Vector3,"ps":0},{"n":"to","pt":$n[1].Vector3,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"MoveCamera","rt":$n[3].IEnumerator,"p":[$n[1].Vector3,$n[1].Vector3,$n[0].Single]},{"a":1,"n":"_focusCoroutine","t":4,"rt":$n[1].Coroutine,"sn":"_focusCoroutine"},{"a":1,"n":"_isFocusing","t":4,"rt":$n[0].Boolean,"sn":"_isFocusing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_transform","t":4,"rt":$n[1].Transform,"sn":"_transform"},{"a":1,"n":"_waitFocus","t":4,"rt":$n[1].WaitForSeconds,"sn":"_waitFocus"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"character","t":4,"rt":$n[1].Transform,"sn":"character"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"focusMoveDuration","t":4,"rt":$n[0].Single,"sn":"focusMoveDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"focusWaitDuration","t":4,"rt":$n[0].Single,"sn":"focusWaitDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"followSpeed","t":4,"rt":$n[0].Single,"sn":"followSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"positionOffset","t":4,"rt":$n[1].Vector3,"sn":"positionOffset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"returnMoveDuration","t":4,"rt":$n[0].Single,"sn":"returnMoveDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CameraFollower end.*/

    /*CapsuleManager start.*/
    $m("CapsuleManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplyHandSlot","is":true,"t":8,"pi":[{"n":"slot","pt":$n[1].GameObject,"ps":0},{"n":"child","pt":$n[1].GameObject,"ps":1},{"n":"index","pt":$n[0].Int32,"ps":2}],"sn":"ApplyHandSlot","rt":$n[0].Void,"p":[$n[1].GameObject,$n[1].GameObject,$n[0].Int32]},{"a":1,"n":"ApplyRack","t":8,"sn":"ApplyRack","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"CancelPickup","t":8,"sn":"CancelPickup","rt":$n[0].Void},{"a":1,"n":"OnCapsulePickedUp","t":8,"sn":"OnCapsulePickedUp","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"OnTriggerExit","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerExit","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"PickupRoutine","t":8,"sn":"PickupRoutine","rt":$n[3].IEnumerator},{"a":2,"n":"RefreshAll","is":true,"t":8,"sn":"RefreshAll","rt":$n[0].Void},{"a":1,"n":"RefreshHand","t":8,"sn":"RefreshHand","rt":$n[0].Void},{"a":2,"n":"RemoveMedicine","is":true,"t":8,"sn":"RemoveMedicine","rt":$n[0].Void},{"a":1,"n":"ShowGreenCircle","t":8,"sn":"ShowGreenCircle","rt":$n[0].Void},{"a":1,"n":"ShowWhiteCircle","t":8,"sn":"ShowWhiteCircle","rt":$n[0].Void},{"a":1,"n":"GM","is":true,"t":16,"rt":GameManager,"g":{"a":1,"n":"get_GM","t":8,"rt":GameManager,"fg":"GM","is":true},"fn":"GM"},{"a":1,"n":"CAPACITY","is":true,"t":4,"rt":$n[0].Int32,"sn":"CAPACITY","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Count","is":true,"t":4,"rt":$n[0].Int32,"sn":"Count","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_handChild0","t":4,"rt":$n[1].GameObject,"sn":"_handChild0"},{"a":1,"n":"_handChild1","t":4,"rt":$n[1].GameObject,"sn":"_handChild1"},{"a":1,"n":"_isPickingUp","t":4,"rt":$n[0].Boolean,"sn":"_isPickingUp","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_pickupCoroutine","t":4,"rt":$n[1].Coroutine,"sn":"_pickupCoroutine"},{"a":1,"n":"_playerInside","t":4,"rt":$n[0].Boolean,"sn":"_playerInside","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_slots","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"_slots"},{"a":2,"n":"capsuleInstances","is":true,"t":4,"rt":$n[4].List$1(CapsuleManager),"sn":"capsuleInstances","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"greenCircle","t":4,"rt":$n[1].GameObject,"sn":"greenCircle"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handSlot0","t":4,"rt":$n[1].GameObject,"sn":"handSlot0"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handSlot1","t":4,"rt":$n[1].GameObject,"sn":"handSlot1"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pickupFill","t":4,"rt":$n[2].Image,"sn":"pickupFill"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pickupPanel","t":4,"rt":$n[1].GameObject,"sn":"pickupPanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pickupTime","t":4,"rt":$n[0].Single,"sn":"pickupTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rackSlot0","t":4,"rt":$n[1].GameObject,"sn":"rackSlot0"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rackSlot1","t":4,"rt":$n[1].GameObject,"sn":"rackSlot1"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"whiteCircle","t":4,"rt":$n[1].GameObject,"sn":"whiteCircle"}]}; }, $n);
    /*CapsuleManager end.*/

    /*CashBundle start.*/
    $m("CashBundle", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AddCashRow","t":8,"sn":"AddCashRow","rt":$n[0].Void},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"GM","is":true,"t":16,"rt":GameManager,"g":{"a":1,"n":"get_GM","t":8,"rt":GameManager,"fg":"GM","is":true},"fn":"GM"},{"a":1,"n":"_activeRows","t":4,"rt":$n[0].Int32,"sn":"_activeRows","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_collected","t":4,"rt":$n[0].Boolean,"sn":"_collected","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cashValuePerRow","t":4,"rt":$n[0].Single,"sn":"cashValuePerRow","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":$n[1].GameObject,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"row1","t":4,"rt":$n[1].GameObject,"sn":"row1"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"row2","t":4,"rt":$n[1].GameObject,"sn":"row2"}]}; }, $n);
    /*CashBundle end.*/

    /*CharacterMovement start.*/
    $m("CharacterMovement", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplyBraking","t":8,"sn":"ApplyBraking","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"FixedUpdate","t":8,"sn":"FixedUpdate","rt":$n[0].Void},{"a":1,"n":"Move","t":8,"pi":[{"n":"h","pt":$n[0].Single,"ps":0},{"n":"v","pt":$n[0].Single,"ps":1},{"n":"sqrMag","pt":$n[0].Single,"ps":2}],"sn":"Move","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single,$n[0].Single]},{"a":2,"n":"IsMoving","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsMoving","t":8,"rt":$n[0].Boolean,"fg":"IsMoving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_IsMoving","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"IsMoving"},"fn":"IsMoving"},{"a":1,"n":"Zero3","is":true,"t":4,"rt":$n[1].Vector3,"sn":"Zero3","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_footstep","t":4,"rt":FootstepParticleController,"sn":"_footstep"},{"a":1,"n":"_movementThresholdSqr","t":4,"rt":$n[0].Single,"sn":"_movementThresholdSqr","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"canMove","t":4,"rt":$n[0].Boolean,"sn":"canMove","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"instance","is":true,"t":4,"rt":CharacterMovement,"sn":"instance"},{"a":2,"n":"joystick","t":4,"rt":PlayableDynamicJoystick,"sn":"joystick"},{"a":2,"n":"moveSpeed","t":4,"rt":$n[0].Single,"sn":"moveSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"movementThreshold","t":4,"rt":$n[0].Single,"sn":"movementThreshold","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"playerCamera","t":4,"rt":CameraFollower,"sn":"playerCamera"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rb","t":4,"rt":$n[1].Rigidbody,"sn":"rb"},{"a":2,"n":"rotationSpeed","t":4,"rt":$n[0].Single,"sn":"rotationSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<IsMoving>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"IsMoving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*CharacterMovement end.*/

    /*DoctorCounterManager start.*/
    $m("DoctorCounterManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BeginServe","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"BeginServe","rt":$n[0].Void,"p":[PatientController]},{"a":2,"n":"FreeTreatmentChair","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"FreeTreatmentChair","rt":$n[0].Void,"p":[PatientController]},{"a":2,"n":"GetCheckupChairTransform","t":8,"sn":"GetCheckupChairTransform","rt":$n[1].Transform},{"a":2,"n":"OnTreatmentComplete","t":8,"sn":"OnTreatmentComplete","rt":$n[0].Void},{"a":2,"n":"OnTreatmentDeliveryCompleted","t":8,"sn":"OnTreatmentDeliveryCompleted","rt":$n[0].Void},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"OnTriggerExit","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerExit","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":2,"n":"PatientReadyAtCheckup","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"PatientReadyAtCheckup","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"PauseServe","t":8,"sn":"PauseServe","rt":$n[0].Void},{"a":2,"n":"ReserveCheckupChair","t":8,"sn":"ReserveCheckupChair","rt":$n[0].Void},{"a":1,"n":"ResumeServe","t":8,"sn":"ResumeServe","rt":$n[0].Void},{"a":1,"n":"SendPatientToNormalTreatment","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"SendPatientToNormalTreatment","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"ServeCoroutine","t":8,"sn":"ServeCoroutine","rt":$n[3].IEnumerator},{"a":1,"n":"ShowGreenCircle","t":8,"sn":"ShowGreenCircle","rt":$n[0].Void},{"a":1,"n":"ShowWhiteCircle","t":8,"sn":"ShowWhiteCircle","rt":$n[0].Void},{"a":1,"n":"TryServeNext","t":8,"sn":"TryServeNext","rt":$n[0].Void},{"a":1,"n":"TryUnlockWard","t":8,"sn":"TryUnlockWard","rt":$n[0].Void},{"a":1,"n":"UpdateArrowAfterServe","t":8,"sn":"UpdateArrowAfterServe","rt":$n[0].Void},{"a":1,"n":"ArrowFlow","t":16,"rt":ArrowFlowManager,"g":{"a":1,"n":"get_ArrowFlow","t":8,"rt":ArrowFlowManager,"fg":"ArrowFlow"},"fn":"ArrowFlow"},{"a":1,"n":"Audio","t":16,"rt":AudioManager,"g":{"a":1,"n":"get_Audio","t":8,"rt":AudioManager,"fg":"Audio"},"fn":"Audio"},{"a":2,"n":"HasActiveMedicineRequirement","is":true,"t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_HasActiveMedicineRequirement","t":8,"rt":$n[0].Boolean,"fg":"HasActiveMedicineRequirement","is":true,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_HasActiveMedicineRequirement","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"HasActiveMedicineRequirement","is":true},"fn":"HasActiveMedicineRequirement"},{"a":2,"n":"IsCheckupChairOccupied","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsCheckupChairOccupied","t":8,"rt":$n[0].Boolean,"fg":"IsCheckupChairOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsCheckupChairOccupied"},{"a":1,"n":"MedicineDelivery","t":16,"rt":MedicineDeliveryManager,"g":{"a":1,"n":"get_MedicineDelivery","t":8,"rt":MedicineDeliveryManager,"fg":"MedicineDelivery"},"fn":"MedicineDelivery"},{"a":1,"n":"PlayerAnim","t":16,"rt":PlayerAnimationController,"g":{"a":1,"n":"get_PlayerAnim","t":8,"rt":PlayerAnimationController,"fg":"PlayerAnim"},"fn":"PlayerAnim"},{"a":1,"n":"PreDoctorWaiting","t":16,"rt":PreDoctorWaitingManager,"g":{"a":1,"n":"get_PreDoctorWaiting","t":8,"rt":PreDoctorWaitingManager,"fg":"PreDoctorWaiting"},"fn":"PreDoctorWaiting"},{"a":1,"n":"PreEmergencyWaiting","t":16,"rt":PreEmergencyWaitingManager,"g":{"a":1,"n":"get_PreEmergencyWaiting","t":8,"rt":PreEmergencyWaitingManager,"fg":"PreEmergencyWaiting"},"fn":"PreEmergencyWaiting"},{"a":1,"n":"TreatmentArea","t":16,"rt":TreatmentAreaManager,"g":{"a":1,"n":"get_TreatmentArea","t":8,"rt":TreatmentAreaManager,"fg":"TreatmentArea"},"fn":"TreatmentArea"},{"a":1,"n":"TutorialPanel","t":16,"rt":TutorialPanelController,"g":{"a":1,"n":"get_TutorialPanel","t":8,"rt":TutorialPanelController,"fg":"TutorialPanel"},"fn":"TutorialPanel"},{"a":1,"n":"Wallet","t":16,"rt":WalletManager,"g":{"a":1,"n":"get_Wallet","t":8,"rt":WalletManager,"fg":"Wallet"},"fn":"Wallet"},{"a":1,"n":"_checkupChairOccupied","t":4,"rt":$n[0].Boolean,"sn":"_checkupChairOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_currentPatient","t":4,"rt":PatientController,"sn":"_currentPatient"},{"a":1,"n":"_currentServeTimer","t":4,"rt":$n[0].Single,"sn":"_currentServeTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_isPaused","t":4,"rt":$n[0].Boolean,"sn":"_isPaused","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_isServing","t":4,"rt":$n[0].Boolean,"sn":"_isServing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_patientAtCheckup","t":4,"rt":PatientController,"sn":"_patientAtCheckup"},{"a":1,"n":"_playerInTrigger","t":4,"rt":$n[0].Boolean,"sn":"_playerInTrigger","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_serveCoroutine","t":4,"rt":$n[1].Coroutine,"sn":"_serveCoroutine"},{"a":1,"n":"_treatmentChairOccupied","t":4,"rt":$n[0].Boolean,"sn":"_treatmentChairOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_treatmentDeliveriesCompleted","t":4,"rt":$n[0].Int32,"sn":"_treatmentDeliveriesCompleted","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_treatmentPatient","t":4,"rt":PatientController,"sn":"_treatmentPatient"},{"a":1,"n":"_wardUnlocked","t":4,"rt":$n[0].Boolean,"sn":"_wardUnlocked","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"checkupChair","t":4,"rt":$n[1].Transform,"sn":"checkupChair"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"doctorCashBundle","t":4,"rt":CashBundle,"sn":"doctorCashBundle"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"doctorRoomCashBundleTarget","t":4,"rt":$n[1].Transform,"sn":"doctorRoomCashBundleTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"doctorTrigger","t":4,"rt":$n[1].Collider,"sn":"doctorTrigger"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"emergencyBuilding","t":4,"rt":BuildingUnlockManager,"sn":"emergencyBuilding"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"greenCircle","t":4,"rt":$n[1].GameObject,"sn":"greenCircle"},{"a":2,"n":"patientTreated","t":4,"rt":$n[0].Int32,"sn":"patientTreated","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"player","t":4,"rt":$n[1].GameObject,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"progressFillImage","t":4,"rt":$n[2].Image,"sn":"progressFillImage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"serveTime","t":4,"rt":$n[0].Single,"sn":"serveTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"treatmentChairPoint","t":4,"rt":$n[1].Transform,"sn":"treatmentChairPoint"},{"a":2,"n":"wardUnlockObject","t":4,"rt":$n[1].GameObject,"sn":"wardUnlockObject"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"whiteCircle","t":4,"rt":$n[1].GameObject,"sn":"whiteCircle"},{"a":1,"backing":true,"n":"<HasActiveMedicineRequirement>k__BackingField","is":true,"t":4,"rt":$n[0].Boolean,"sn":"HasActiveMedicineRequirement","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*DoctorCounterManager end.*/

    /*DoorOpen start.*/
    $m("DoorOpen", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"OnTriggerExit","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerExit","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"_closedLocalRotation","t":4,"rt":$n[1].Quaternion,"sn":"_closedLocalRotation"},{"a":1,"n":"_doorTransform","t":4,"rt":$n[1].Transform,"sn":"_doorTransform"},{"a":1,"n":"_openLocalRotation","t":4,"rt":$n[1].Quaternion,"sn":"_openLocalRotation"},{"a":1,"n":"_peopleInZone","t":4,"rt":$n[0].Int32,"sn":"_peopleInZone","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"doorObject","t":4,"rt":$n[1].GameObject,"sn":"doorObject"},{"a":2,"n":"rotationAngle","t":4,"rt":$n[0].Single,"sn":"rotationAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*DoorOpen end.*/

    /*EmergencyRoomManager start.*/
    $m("EmergencyRoomManager", function () { return {"nested":[EmergencyRoomManager.BedState],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AfterCapsuleSequence","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"AfterCapsuleSequence","rt":$n[3].IEnumerator,"p":[PatientController]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BedSequence","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"BedSequence","rt":$n[3].IEnumerator,"p":[PatientController]},{"a":2,"n":"HasFreeBed","t":8,"sn":"HasFreeBed","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"OnCapsuleDelivered","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"OnCapsuleDelivered","rt":$n[0].Void,"p":[PatientController]},{"a":2,"n":"SendPatientToBed","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"SendPatientToBed","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"SetArrowForBed","t":8,"sn":"SetArrowForBed","rt":$n[0].Void},{"a":1,"n":"WalkTo","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0},{"n":"point","pt":$n[1].Transform,"ps":1}],"sn":"WalkTo","rt":$n[3].IEnumerator,"p":[PatientController,$n[1].Transform]},{"a":1,"n":"WalkToNoAnim","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0},{"n":"point","pt":$n[1].Transform,"ps":1}],"sn":"WalkToNoAnim","rt":$n[3].IEnumerator,"p":[PatientController,$n[1].Transform]},{"a":1,"n":"ArrowFlow","t":16,"rt":ArrowFlowManager,"g":{"a":1,"n":"get_ArrowFlow","t":8,"rt":ArrowFlowManager,"fg":"ArrowFlow"},"fn":"ArrowFlow"},{"a":1,"n":"GameCompletion","t":16,"rt":GameCompletionManager,"g":{"a":1,"n":"get_GameCompletion","t":8,"rt":GameCompletionManager,"fg":"GameCompletion"},"fn":"GameCompletion"},{"a":1,"n":"MedicineDelivery","t":16,"rt":MedicineDeliveryManager,"g":{"a":1,"n":"get_MedicineDelivery","t":8,"rt":MedicineDeliveryManager,"fg":"MedicineDelivery"},"fn":"MedicineDelivery"},{"a":1,"n":"TutorialPanel","t":16,"rt":TutorialPanelController,"g":{"a":1,"n":"get_TutorialPanel","t":8,"rt":TutorialPanelController,"fg":"TutorialPanel"},"fn":"TutorialPanel"},{"a":1,"n":"_bedPatient","t":4,"rt":PatientController,"sn":"_bedPatient"},{"a":1,"n":"_bedState","t":4,"rt":EmergencyRoomManager.BedState,"sn":"_bedState","box":function ($v) { return Bridge.box($v, EmergencyRoomManager.BedState, System.Enum.toStringFn(EmergencyRoomManager.BedState));}},{"a":1,"n":"_waitOneFrame","t":4,"rt":$n[1].WaitForSeconds,"sn":"_waitOneFrame"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bed0Point1_DoctorRoom","t":4,"rt":$n[1].Transform,"sn":"bed0Point1_DoctorRoom"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bed0Point2_EREntry","t":4,"rt":$n[1].Transform,"sn":"bed0Point2_EREntry"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bed0Point3","t":4,"rt":$n[1].Transform,"sn":"bed0Point3"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bed0Point4_LayTarget","t":4,"rt":$n[1].Transform,"sn":"bed0Point4_LayTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bed0Point5_Abnormal","t":4,"rt":$n[1].Transform,"sn":"bed0Point5_Abnormal"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bed0Point6_GetUp","t":4,"rt":$n[1].Transform,"sn":"bed0Point6_GetUp"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bed0Point7_EREntry","t":4,"rt":$n[1].Transform,"sn":"bed0Point7_EREntry"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bedSlotIndex","t":4,"rt":$n[0].Int32,"sn":"bedSlotIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bedTreatmentArea","t":4,"rt":EmergencyTreatmentAreaManager,"sn":"bedTreatmentArea"}]}; }, $n);
    /*EmergencyRoomManager end.*/

    /*EmergencyRoomManager+BedState start.*/
    $m("EmergencyRoomManager.BedState", function () { return {"td":EmergencyRoomManager,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"CapsuleDelivered","is":true,"t":4,"rt":EmergencyRoomManager.BedState,"sn":"CapsuleDelivered","box":function ($v) { return Bridge.box($v, EmergencyRoomManager.BedState, System.Enum.toStringFn(EmergencyRoomManager.BedState));}},{"a":2,"n":"Free","is":true,"t":4,"rt":EmergencyRoomManager.BedState,"sn":"Free","box":function ($v) { return Bridge.box($v, EmergencyRoomManager.BedState, System.Enum.toStringFn(EmergencyRoomManager.BedState));}},{"a":2,"n":"PatientWalking","is":true,"t":4,"rt":EmergencyRoomManager.BedState,"sn":"PatientWalking","box":function ($v) { return Bridge.box($v, EmergencyRoomManager.BedState, System.Enum.toStringFn(EmergencyRoomManager.BedState));}},{"a":2,"n":"WaitingForCapsule","is":true,"t":4,"rt":EmergencyRoomManager.BedState,"sn":"WaitingForCapsule","box":function ($v) { return Bridge.box($v, EmergencyRoomManager.BedState, System.Enum.toStringFn(EmergencyRoomManager.BedState));}}]}; }, $n);
    /*EmergencyRoomManager+BedState end.*/

    /*EmergencyTreatmentAreaManager start.*/
    $m("EmergencyTreatmentAreaManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ArmDelivery","t":8,"sn":"ArmDelivery","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"CompleteDelivery","t":8,"sn":"CompleteDelivery","rt":$n[0].Void},{"a":1,"n":"FinishAfterFrame","t":8,"sn":"FinishAfterFrame","rt":$n[3].IEnumerator},{"a":1,"n":"IsPlayer","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"IsPlayer","rt":$n[0].Boolean,"p":[$n[1].Collider],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"OnTriggerExit","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerExit","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"ReadyAfterDelay","t":8,"sn":"ReadyAfterDelay","rt":$n[3].IEnumerator},{"a":2,"n":"RegisterDelivery","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"RegisterDelivery","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"RestoreArrow","t":8,"sn":"RestoreArrow","rt":$n[0].Void},{"a":1,"n":"SuppressArrow","t":8,"sn":"SuppressArrow","rt":$n[0].Void},{"a":1,"n":"ArrowFlow","t":16,"rt":ArrowFlowManager,"g":{"a":1,"n":"get_ArrowFlow","t":8,"rt":ArrowFlowManager,"fg":"ArrowFlow"},"fn":"ArrowFlow"},{"a":1,"n":"Audio","t":16,"rt":AudioManager,"g":{"a":1,"n":"get_Audio","t":8,"rt":AudioManager,"fg":"Audio"},"fn":"Audio"},{"a":1,"n":"EmergencyRoom","t":16,"rt":EmergencyRoomManager,"g":{"a":1,"n":"get_EmergencyRoom","t":8,"rt":EmergencyRoomManager,"fg":"EmergencyRoom"},"fn":"EmergencyRoom"},{"a":2,"n":"IsOccupied","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsOccupied","t":8,"rt":$n[0].Boolean,"fg":"IsOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_IsOccupied","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"IsOccupied"},"fn":"IsOccupied"},{"a":1,"n":"MedicineDelivery","t":16,"rt":MedicineDeliveryManager,"g":{"a":1,"n":"get_MedicineDelivery","t":8,"rt":MedicineDeliveryManager,"fg":"MedicineDelivery"},"fn":"MedicineDelivery"},{"a":1,"n":"MedicinePanel","t":16,"rt":PlayerMedicinePanel,"g":{"a":1,"n":"get_MedicinePanel","t":8,"rt":PlayerMedicinePanel,"fg":"MedicinePanel"},"fn":"MedicinePanel"},{"a":1,"n":"TutorialPanel","t":16,"rt":TutorialPanelController,"g":{"a":1,"n":"get_TutorialPanel","t":8,"rt":TutorialPanelController,"fg":"TutorialPanel"},"fn":"TutorialPanel"},{"a":1,"n":"_armProximitySqr","t":4,"rt":$n[0].Single,"sn":"_armProximitySqr","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_assignedPatient","t":4,"rt":PatientController,"sn":"_assignedPatient"},{"a":1,"n":"_didSuppressArrow","t":4,"rt":$n[0].Boolean,"sn":"_didSuppressArrow","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_isReady","t":4,"rt":$n[0].Boolean,"sn":"_isReady","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_patientReachedBed","t":4,"rt":$n[0].Boolean,"sn":"_patientReachedBed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_playerGO","t":4,"rt":$n[1].GameObject,"sn":"_playerGO"},{"a":1,"n":"_waitDeliveryAccept","t":4,"rt":$n[1].WaitForSeconds,"sn":"_waitDeliveryAccept"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"areaTrigger","t":4,"rt":$n[1].Collider,"sn":"areaTrigger"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"armProximityRadius","t":4,"rt":$n[0].Single,"sn":"armProximityRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bedTarget","t":4,"rt":$n[1].Transform,"sn":"bedTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"capsulePanel","t":4,"rt":$n[1].GameObject,"sn":"capsulePanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deliveryAcceptDelay","t":4,"rt":$n[0].Single,"sn":"deliveryAcceptDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":$n[1].Transform,"sn":"player"},{"a":2,"n":"playerInsideTrigger","t":4,"rt":$n[0].Boolean,"sn":"playerInsideTrigger","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"treatmentVFX","t":4,"rt":$n[1].ParticleSystem,"sn":"treatmentVFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"vfxYOffset","t":4,"rt":$n[0].Single,"sn":"vfxYOffset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<IsOccupied>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"IsOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*EmergencyTreatmentAreaManager end.*/

    /*FootstepParticleController start.*/
    $m("FootstepParticleController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"_footstepTimer","t":4,"rt":$n[0].Single,"sn":"_footstepTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_movement","t":4,"rt":CharacterMovement,"sn":"_movement"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"footstepEmitCount","t":4,"rt":$n[0].Int32,"sn":"footstepEmitCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"footstepInterval","t":4,"rt":$n[0].Single,"sn":"footstepInterval","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"footstepParticle","t":4,"rt":$n[1].ParticleSystem,"sn":"footstepParticle"}]}; }, $n);
    /*FootstepParticleController end.*/

    /*GameCompletionManager start.*/
    $m("GameCompletionManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnInstallClicked","t":8,"sn":"OnInstallClicked","rt":$n[0].Void},{"a":2,"n":"TriggerCompletion","t":8,"sn":"TriggerCompletion","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"completionPanel","t":4,"rt":$n[1].GameObject,"sn":"completionPanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"eventSystem","t":4,"rt":$n[5].EventSystem,"sn":"eventSystem"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"installButton","t":4,"rt":$n[2].Button,"sn":"installButton"}]}; }, $n);
    /*GameCompletionManager end.*/

    /*GameManager start.*/
    $m("GameManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"Instance","is":true,"t":16,"rt":GameManager,"g":{"a":2,"n":"get_Instance","t":8,"rt":GameManager,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[GameManager],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"arrowFlow","t":4,"rt":ArrowFlowManager,"sn":"arrowFlow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"audioManager","t":4,"rt":AudioManager,"sn":"audioManager"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"doctor","t":4,"rt":DoctorCounterManager,"sn":"doctor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"doctorUnlockManager","t":4,"rt":BuildingUnlockManager,"sn":"doctorUnlockManager"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"emergencyCapsuleCounter","t":4,"rt":CapsuleManager,"sn":"emergencyCapsuleCounter"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"emergencyRoom","t":4,"rt":EmergencyRoomManager,"sn":"emergencyRoom"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"emergencyUnlockManager","t":4,"rt":BuildingUnlockManager,"sn":"emergencyUnlockManager"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"gameCompletion","t":4,"rt":GameCompletionManager,"sn":"gameCompletion"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"medicineDelivery","t":4,"rt":MedicineDeliveryManager,"sn":"medicineDelivery"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"normalCapsuleCounter","t":4,"rt":CapsuleManager,"sn":"normalCapsuleCounter"},{"at":[new UnityEngine.HeaderAttribute("Dual Instance References (Multiple Objects in Scene)"),new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"patient1","t":4,"rt":PatientController,"sn":"patient1"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"patient2","t":4,"rt":PatientController,"sn":"patient2"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"patientAnimation1","t":4,"rt":PatientAnimationController,"sn":"patientAnimation1"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"patientAnimation2","t":4,"rt":PatientAnimationController,"sn":"patientAnimation2"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"playerAnimation","t":4,"rt":PlayerAnimationController,"sn":"playerAnimation"},{"at":[new UnityEngine.HeaderAttribute("UI / Presentation"),new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"playerMedicinePanel","t":4,"rt":PlayerMedicinePanel,"sn":"playerMedicinePanel"},{"at":[new UnityEngine.HeaderAttribute("Waiting / Queue Managers"),new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"preDoctorWaiting","t":4,"rt":PreDoctorWaitingManager,"sn":"preDoctorWaiting"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"preEmergencyWaiting","t":4,"rt":PreEmergencyWaitingManager,"sn":"preEmergencyWaiting"},{"at":[new UnityEngine.HeaderAttribute("Gameplay Managers"),new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"reception","t":4,"rt":ReceptionManager,"sn":"reception"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"treatmentArea","t":4,"rt":TreatmentAreaManager,"sn":"treatmentArea"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"tutorialPanel","t":4,"rt":TutorialPanelController,"sn":"tutorialPanel"},{"at":[new UnityEngine.HeaderAttribute("Core Managers"),new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wallet","t":4,"rt":WalletManager,"sn":"wallet"},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":GameManager,"sn":"Instance"}]}; }, $n);
    /*GameManager end.*/

    /*MedicineDeliveryManager start.*/
    $m("MedicineDeliveryManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnDeliveryComplete","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"OnDeliveryComplete","rt":$n[0].Void,"p":[PatientController]},{"a":2,"n":"RegisterTreatmentTarget","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0},{"n":"slotIndex","pt":$n[0].Int32,"ps":1}],"sn":"RegisterTreatmentTarget","rt":$n[0].Void,"p":[PatientController,$n[0].Int32]},{"a":1,"n":"_pendingEmergency","t":4,"rt":PatientController,"sn":"_pendingEmergency"},{"a":1,"n":"_pendingNormal","t":4,"rt":PatientController,"sn":"_pendingNormal"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"emergencyBed","t":4,"rt":EmergencyTreatmentAreaManager,"sn":"emergencyBed"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"treatmentArea","t":4,"rt":TreatmentAreaManager,"sn":"treatmentArea"}]}; }, $n);
    /*MedicineDeliveryManager end.*/

    /*PatientAnimationController start.*/
    $m("PatientAnimationController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"PlayAbnormal","t":8,"sn":"PlayAbnormal","rt":$n[0].Void},{"a":2,"n":"PlayIdle","t":8,"sn":"PlayIdle","rt":$n[0].Void},{"a":2,"n":"PlayWalk","t":8,"sn":"PlayWalk","rt":$n[0].Void},{"a":2,"n":"PlayWalkAfterTreatment","t":8,"sn":"PlayWalkAfterTreatment","rt":$n[0].Void},{"a":1,"n":"SetState","t":8,"pi":[{"n":"state","pt":$n[0].Int32,"ps":0}],"sn":"SetState","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"SitOnChair","t":8,"sn":"SitOnChair","rt":$n[0].Void},{"a":1,"n":"STATE_ABNORMAL","is":true,"t":4,"rt":$n[0].Int32,"sn":"STATE_ABNORMAL","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"STATE_IDLE","is":true,"t":4,"rt":$n[0].Int32,"sn":"STATE_IDLE","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"STATE_SIT","is":true,"t":4,"rt":$n[0].Int32,"sn":"STATE_SIT","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"STATE_WALK","is":true,"t":4,"rt":$n[0].Int32,"sn":"STATE_WALK","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"STATE_WALK_AFTER_TREAT","is":true,"t":4,"rt":$n[0].Int32,"sn":"STATE_WALK_AFTER_TREAT","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_animStateHash","t":4,"rt":$n[0].Int32,"sn":"_animStateHash","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"animStateParam","t":4,"rt":$n[0].String,"sn":"animStateParam"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"}]}; }, $n);
    /*PatientAnimationController end.*/

    /*PatientController start.*/
    $m("PatientController", function () { return {"nested":[PatientController.PatientState],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Arrived","t":8,"sn":"Arrived","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"ForceRotation","t":8,"pi":[{"n":"eulerAngles","pt":$n[1].Vector3,"ps":0}],"sn":"ForceRotation","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"GoToCheckupChair","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"GoToCheckupChair","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"GoToEmergencyQueue","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"GoToEmergencyQueue","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"GoToQueueSpot","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"GoToQueueSpot","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"GoToReceptionCounter","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"GoToReceptionCounter","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"GoToTreatmentChair","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"GoToTreatmentChair","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"GoToWaitSpot","t":8,"pi":[{"n":"position","pt":$n[1].Vector3,"ps":0},{"n":"rotation","pt":$n[1].Quaternion,"ps":1},{"n":"isEmergencyLobby","dv":false,"o":true,"pt":$n[0].Boolean,"ps":2}],"sn":"GoToWaitSpot","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Quaternion,$n[0].Boolean]},{"a":2,"n":"GoToWaitingChair","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"GoToWaitingChair","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":1,"n":"HandleExitArrival","t":8,"sn":"HandleExitArrival","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"LeaveViaWaypoints","t":8,"pi":[{"n":"waypoints","pt":System.Array.type(UnityEngine.Transform),"ps":0},{"n":"onComplete","pt":Function,"ps":1}],"sn":"LeaveViaWaypoints","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.Transform),Function]},{"a":1,"n":"MoveToTarget","t":8,"sn":"MoveToTarget","rt":$n[0].Void},{"a":1,"n":"MoveToVector3","t":8,"sn":"MoveToVector3","rt":$n[0].Void},{"a":1,"n":"PrepareToArrive","t":8,"sn":"PrepareToArrive","rt":$n[0].Void},{"a":2,"n":"SendToChairViaWaypoint","t":8,"pi":[{"n":"waypoint","pt":$n[1].Transform,"ps":0},{"n":"chair","pt":$n[1].Transform,"ps":1},{"n":"isCheckup","pt":$n[0].Boolean,"ps":2}],"sn":"SendToChairViaWaypoint","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Transform,$n[0].Boolean]},{"a":2,"n":"SendToSeatViaPath","t":8,"pi":[{"n":"doorWaypoint","pt":$n[1].Transform,"ps":0},{"n":"midWaypoint","pt":$n[1].Transform,"ps":1},{"n":"finalSeat","pt":$n[1].Transform,"ps":2},{"n":"isCheckupChair","pt":$n[0].Boolean,"ps":3}],"sn":"SendToSeatViaPath","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Transform,$n[1].Transform,$n[0].Boolean]},{"a":2,"n":"SetAssignedTreatmentArea","t":8,"pi":[{"n":"area","pt":TreatmentAreaManager,"ps":0}],"sn":"SetAssignedTreatmentArea","rt":$n[0].Void,"p":[TreatmentAreaManager]},{"a":1,"n":"StartMove","t":8,"pi":[{"n":"state","pt":PatientController.PatientState,"ps":0},{"n":"point","pt":$n[1].Transform,"ps":1}],"sn":"StartMove","rt":$n[0].Void,"p":[PatientController.PatientState,$n[1].Transform]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"WalkToPointDirect","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"WalkToPointDirect","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"WalkToPointDirectNoAnim","t":8,"pi":[{"n":"point","pt":$n[1].Transform,"ps":0}],"sn":"WalkToPointDirectNoAnim","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"AnimationController","t":16,"rt":PatientAnimationController,"g":{"a":2,"n":"get_AnimationController","t":8,"rt":PatientAnimationController,"fg":"AnimationController"},"fn":"AnimationController"},{"a":2,"n":"IsEmergencyPatient","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsEmergencyPatient","t":8,"rt":$n[0].Boolean,"fg":"IsEmergencyPatient","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsEmergencyPatient"},{"a":2,"n":"IsMoving","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsMoving","t":8,"rt":$n[0].Boolean,"fg":"IsMoving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsMoving"},{"a":2,"n":"LockRotation","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_LockRotation","t":8,"rt":$n[0].Boolean,"fg":"LockRotation","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":2,"n":"set_LockRotation","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"LockRotation"},"fn":"LockRotation"},{"a":1,"n":"_assignedTreatmentArea","t":4,"rt":TreatmentAreaManager,"sn":"_assignedTreatmentArea"},{"a":1,"n":"_checkupChairRot","t":4,"rt":$n[1].Quaternion,"sn":"_checkupChairRot"},{"a":1,"n":"_currentMoveSpeed","t":4,"rt":$n[0].Single,"sn":"_currentMoveSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_emergencyQueueRot","t":4,"rt":$n[1].Quaternion,"sn":"_emergencyQueueRot"},{"a":1,"n":"_exitWaypointIndex","t":4,"rt":$n[0].Int32,"sn":"_exitWaypointIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_exitWaypoints","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"_exitWaypoints"},{"a":1,"n":"_isMoving","t":4,"rt":$n[0].Boolean,"sn":"_isMoving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_isOnPath","t":4,"rt":$n[0].Boolean,"sn":"_isOnPath","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_onExitComplete","t":4,"rt":Function,"sn":"_onExitComplete"},{"a":1,"n":"_pathIndex","t":4,"rt":$n[0].Int32,"sn":"_pathIndex","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_pathPoints","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"_pathPoints"},{"a":1,"n":"_pendingFinalState","t":4,"rt":PatientController.PatientState,"sn":"_pendingFinalState","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":1,"n":"_preDoctorQueueRot","t":4,"rt":$n[1].Quaternion,"sn":"_preDoctorQueueRot"},{"a":1,"n":"_state","t":4,"rt":PatientController.PatientState,"sn":"_state","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":1,"n":"_targetPoint","t":4,"rt":$n[1].Transform,"sn":"_targetPoint"},{"a":1,"n":"_transform","t":4,"rt":$n[1].Transform,"sn":"_transform"},{"a":1,"n":"_treatmentChairRot","t":4,"rt":$n[1].Quaternion,"sn":"_treatmentChairRot"},{"a":1,"n":"_usingWaitSpotVector","t":4,"rt":$n[0].Boolean,"sn":"_usingWaitSpotVector","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_waitSpotPosition","t":4,"rt":$n[1].Vector3,"sn":"_waitSpotPosition"},{"a":1,"n":"_waitingChairRot","t":4,"rt":$n[1].Quaternion,"sn":"_waitingChairRot"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"animationController","t":4,"rt":PatientAnimationController,"sn":"animationController"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"checkupChairYRotation","t":4,"rt":$n[0].Single,"sn":"checkupChairYRotation","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"emergencyQueueYRotation","t":4,"rt":$n[0].Single,"sn":"emergencyQueueYRotation","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"exitMoveSpeed","t":4,"rt":$n[0].Single,"sn":"exitMoveSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"isEmergencyPatient","t":4,"rt":$n[0].Boolean,"sn":"isEmergencyPatient","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"moveSpeed","t":4,"rt":$n[0].Single,"sn":"moveSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"preDoctorQueueYRotation","t":4,"rt":$n[0].Single,"sn":"preDoctorQueueYRotation","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rotationSpeed","t":4,"rt":$n[0].Single,"sn":"rotationSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"treatmentChairYRotation","t":4,"rt":$n[0].Single,"sn":"treatmentChairYRotation","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"waitingChairYRotation","t":4,"rt":$n[0].Single,"sn":"waitingChairYRotation","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<LockRotation>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"LockRotation","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*PatientController end.*/

    /*PatientController+PatientState start.*/
    $m("PatientController.PatientState", function () { return {"td":PatientController,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"CheckupChair","is":true,"t":4,"rt":PatientController.PatientState,"sn":"CheckupChair","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"EmergencyBed","is":true,"t":4,"rt":PatientController.PatientState,"sn":"EmergencyBed","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"EmergencyQueue","is":true,"t":4,"rt":PatientController.PatientState,"sn":"EmergencyQueue","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"Exit","is":true,"t":4,"rt":PatientController.PatientState,"sn":"Exit","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"None","is":true,"t":4,"rt":PatientController.PatientState,"sn":"None","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"PreDoctorQueue","is":true,"t":4,"rt":PatientController.PatientState,"sn":"PreDoctorQueue","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"Reception","is":true,"t":4,"rt":PatientController.PatientState,"sn":"Reception","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"TreatmentChair","is":true,"t":4,"rt":PatientController.PatientState,"sn":"TreatmentChair","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}},{"a":2,"n":"WaitingChair","is":true,"t":4,"rt":PatientController.PatientState,"sn":"WaitingChair","box":function ($v) { return Bridge.box($v, PatientController.PatientState, System.Enum.toStringFn(PatientController.PatientState));}}]}; }, $n);
    /*PatientController+PatientState end.*/

    /*PlayableDynamicJoystick start.*/
    $m("PlayableDynamicJoystick", function () { return {"nested":[PlayableDynamicJoystick.AxisOptions],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"FormatInput","t":8,"sn":"FormatInput","rt":$n[0].Void},{"a":1,"n":"HandleInput","t":8,"pi":[{"n":"magnitude","pt":$n[0].Single,"ps":0},{"n":"normalised","pt":$n[1].Vector2,"ps":1}],"sn":"HandleInput","rt":$n[0].Void,"p":[$n[0].Single,$n[1].Vector2]},{"a":1,"n":"IsPointerOverUI","t":8,"sn":"IsPointerOverUI","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"OnDrag","t":8,"pi":[{"n":"mousePosition","pt":$n[1].Vector2,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"OnGameEnd","t":8,"sn":"OnGameEnd","rt":$n[0].Void},{"a":1,"n":"OnMouseDown","t":8,"pi":[{"n":"mousePosition","pt":$n[1].Vector2,"ps":0}],"sn":"OnMouseDown","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"OnMouseUp","t":8,"pi":[{"n":"mousePosition","pt":$n[1].Vector2,"ps":0}],"sn":"OnMouseUp","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"ScreenPointToAnchoredPosition","t":8,"pi":[{"n":"screenPos","pt":$n[1].Vector2,"ps":0}],"sn":"ScreenPointToAnchoredPosition","rt":$n[1].Vector2,"p":[$n[1].Vector2]},{"a":1,"n":"SetBackgroundAlpha","t":8,"pi":[{"n":"a","pt":$n[0].Single,"ps":0}],"sn":"SetBackgroundAlpha","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Direction","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Direction","t":8,"rt":$n[1].Vector2,"fg":"Direction"},"fn":"Direction"},{"a":2,"n":"Horizontal","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_Horizontal","t":8,"rt":$n[0].Single,"fg":"Horizontal","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Horizontal"},{"a":2,"n":"Vertical","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_Vertical","t":8,"rt":$n[0].Single,"fg":"Vertical","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Vertical"},{"a":1,"n":"AlphaDown","is":true,"t":4,"rt":$n[0].Single,"sn":"AlphaDown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"AlphaUp","is":true,"t":4,"rt":$n[0].Single,"sn":"AlphaUp","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_backgroundImage","t":4,"rt":$n[2].Image,"sn":"_backgroundImage"},{"a":1,"n":"_baseRect","t":4,"rt":$n[1].RectTransform,"sn":"_baseRect"},{"a":1,"n":"_bgScreenPos","t":4,"rt":$n[1].Vector2,"sn":"_bgScreenPos"},{"a":1,"n":"_cachedPointerData","t":4,"rt":$n[5].PointerEventData,"sn":"_cachedPointerData"},{"a":1,"n":"_cachedRaycastResults","t":4,"rt":$n[4].List$1(UnityEngine.EventSystems.RaycastResult),"sn":"_cachedRaycastResults","ro":true},{"a":1,"n":"_cam","t":4,"rt":$n[1].Camera,"sn":"_cam"},{"a":1,"n":"_canvas","t":4,"rt":$n[1].Canvas,"sn":"_canvas"},{"a":1,"n":"_checkUIOverlap","t":4,"rt":$n[0].Boolean,"sn":"_checkUIOverlap","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_fixedPosition","t":4,"rt":$n[1].Vector2,"sn":"_fixedPosition"},{"a":1,"n":"_handleImage","t":4,"rt":$n[2].Image,"sn":"_handleImage"},{"a":1,"n":"_input","t":4,"rt":$n[1].Vector2,"sn":"_input"},{"a":1,"n":"_isPointerDown","t":4,"rt":$n[0].Boolean,"sn":"_isPointerDown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"axisOptions","t":4,"rt":PlayableDynamicJoystick.AxisOptions,"sn":"axisOptions","box":function ($v) { return Bridge.box($v, PlayableDynamicJoystick.AxisOptions, System.Enum.toStringFn(PlayableDynamicJoystick.AxisOptions));}},{"a":2,"n":"background","t":4,"rt":$n[1].RectTransform,"sn":"background"},{"a":2,"n":"deadZone","t":4,"rt":$n[0].Single,"sn":"deadZone","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"handleRange","t":4,"rt":$n[0].Single,"sn":"handleRange","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"invertHorizontal","t":4,"rt":$n[0].Boolean,"sn":"invertHorizontal","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"invertVertical","t":4,"rt":$n[0].Boolean,"sn":"invertVertical","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"joystickHandle","t":4,"rt":$n[1].RectTransform,"sn":"joystickHandle"},{"a":2,"n":"maxRadius","t":4,"rt":$n[0].Single,"sn":"maxRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PlayableDynamicJoystick end.*/

    /*PlayableDynamicJoystick+AxisOptions start.*/
    $m("PlayableDynamicJoystick.AxisOptions", function () { return {"td":PlayableDynamicJoystick,"att":8450,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Both","is":true,"t":4,"rt":PlayableDynamicJoystick.AxisOptions,"sn":"Both","box":function ($v) { return Bridge.box($v, PlayableDynamicJoystick.AxisOptions, System.Enum.toStringFn(PlayableDynamicJoystick.AxisOptions));}},{"a":2,"n":"Horizontal","is":true,"t":4,"rt":PlayableDynamicJoystick.AxisOptions,"sn":"Horizontal","box":function ($v) { return Bridge.box($v, PlayableDynamicJoystick.AxisOptions, System.Enum.toStringFn(PlayableDynamicJoystick.AxisOptions));}},{"a":2,"n":"Vertical","is":true,"t":4,"rt":PlayableDynamicJoystick.AxisOptions,"sn":"Vertical","box":function ($v) { return Bridge.box($v, PlayableDynamicJoystick.AxisOptions, System.Enum.toStringFn(PlayableDynamicJoystick.AxisOptions));}}]}; }, $n);
    /*PlayableDynamicJoystick+AxisOptions end.*/

    /*PlayerAnimationController start.*/
    $m("PlayerAnimationController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"ForceRefresh","t":8,"sn":"ForceRefresh","rt":$n[0].Void},{"a":2,"n":"OnMedicineDelivered","t":8,"sn":"OnMedicineDelivered","rt":$n[0].Void},{"a":2,"n":"OnMedicinePickedUp","t":8,"sn":"OnMedicinePickedUp","rt":$n[0].Void},{"a":1,"n":"RefreshAnimation","t":8,"pi":[{"n":"isMoving","pt":$n[0].Boolean,"ps":0},{"n":"atService","pt":$n[0].Boolean,"ps":1},{"n":"hasItem","pt":$n[0].Boolean,"ps":2}],"sn":"RefreshAnimation","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean,$n[0].Boolean]},{"a":2,"n":"SetAtDoctor","t":8,"pi":[{"n":"state","pt":$n[0].Boolean,"ps":0}],"sn":"SetAtDoctor","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"SetAtReception","t":8,"pi":[{"n":"state","pt":$n[0].Boolean,"ps":0}],"sn":"SetAtReception","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"_atDoctor","t":4,"rt":$n[0].Boolean,"sn":"_atDoctor","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_atReception","t":4,"rt":$n[0].Boolean,"sn":"_atReception","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_currentHash","t":4,"rt":$n[0].Int32,"sn":"_currentHash","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_idleHash","t":4,"rt":$n[0].Int32,"sn":"_idleHash","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_idleWithHoldingHash","t":4,"rt":$n[0].Int32,"sn":"_idleWithHoldingHash","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_lastAtService","t":4,"rt":$n[0].Boolean,"sn":"_lastAtService","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_lastHasItem","t":4,"rt":$n[0].Boolean,"sn":"_lastHasItem","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_lastMoving","t":4,"rt":$n[0].Boolean,"sn":"_lastMoving","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_movement","t":4,"rt":CharacterMovement,"sn":"_movement"},{"a":1,"n":"_runWithHoldingHash","t":4,"rt":$n[0].Int32,"sn":"_runWithHoldingHash","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_walkingHash","t":4,"rt":$n[0].Int32,"sn":"_walkingHash","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"idleTrigger","t":4,"rt":$n[0].String,"sn":"idleTrigger"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"idleWithHoldingTrigger","t":4,"rt":$n[0].String,"sn":"idleWithHoldingTrigger"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"runWithHoldingTrigger","t":4,"rt":$n[0].String,"sn":"runWithHoldingTrigger"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"walkingTrigger","t":4,"rt":$n[0].String,"sn":"walkingTrigger"}]}; }, $n);
    /*PlayerAnimationController end.*/

    /*PlayerMedicinePanel start.*/
    $m("PlayerMedicinePanel", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"CancelLinger","t":8,"sn":"CancelLinger","rt":$n[0].Void},{"a":2,"n":"HideAfterDelivery","t":8,"sn":"HideAfterDelivery","rt":$n[0].Void},{"a":2,"n":"HidePanel","t":8,"sn":"HidePanel","rt":$n[0].Void},{"a":1,"n":"HideVisual","t":8,"sn":"HideVisual","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"ShowPanel","t":8,"sn":"ShowPanel","rt":$n[0].Void},{"a":1,"n":"ShowVisual","t":8,"sn":"ShowVisual","rt":$n[0].Void},{"a":2,"n":"UpdateUI","t":8,"pi":[{"n":"currentCount","pt":$n[0].Int32,"ps":0}],"sn":"UpdateUI","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"CAPACITY","is":true,"t":4,"rt":$n[0].Int32,"sn":"CAPACITY","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_camTransform","t":4,"rt":$n[1].Transform,"sn":"_camTransform"},{"a":1,"n":"_displayedCount","t":4,"rt":$n[0].Int32,"sn":"_displayedCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_insideTrigger","t":4,"rt":$n[0].Boolean,"sn":"_insideTrigger","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_isLingering","t":4,"rt":$n[0].Boolean,"sn":"_isLingering","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_isVisible","t":4,"rt":$n[0].Boolean,"sn":"_isVisible","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_lastDir","t":4,"rt":$n[1].Vector3,"sn":"_lastDir"},{"a":1,"n":"_lingerTimer","t":4,"rt":$n[0].Single,"sn":"_lingerTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_panelTransform","t":4,"rt":$n[1].Transform,"sn":"_panelTransform"},{"a":1,"n":"_sb","t":4,"rt":$n[6].StringBuilder,"sn":"_sb","ro":true},{"a":1,"n":"_tiltOffset","t":4,"rt":$n[1].Quaternion,"sn":"_tiltOffset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"billboardTiltX","t":4,"rt":$n[0].Single,"sn":"billboardTiltX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"canvasGroup","t":4,"rt":$n[1].CanvasGroup,"sn":"canvasGroup"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"counterText","t":4,"rt":$n[2].Text,"sn":"counterText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"enableBillboard","t":4,"rt":$n[0].Boolean,"sn":"enableBillboard","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fillImage","t":4,"rt":$n[2].Image,"sn":"fillImage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"headAnchor","t":4,"rt":$n[1].Transform,"sn":"headAnchor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"panelRoot","t":4,"rt":$n[1].GameObject,"sn":"panelRoot"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"postDeliveryLingerTime","t":4,"rt":$n[0].Single,"sn":"postDeliveryLingerTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PlayerMedicinePanel end.*/

    /*PreDoctorWaitingManager start.*/
    $m("PreDoctorWaitingManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"EnqueuePatient","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"EnqueuePatient","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"MoveToStandSpot","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0},{"n":"index","pt":$n[0].Int32,"ps":1}],"sn":"MoveToStandSpot","rt":$n[0].Void,"p":[PatientController,$n[0].Int32]},{"a":2,"n":"OnBuildingUnlocked","t":8,"sn":"OnBuildingUnlocked","rt":$n[0].Void},{"a":2,"n":"OnCheckupChairFreed","t":8,"sn":"OnCheckupChairFreed","rt":$n[0].Void},{"a":2,"n":"PatientArrived","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"PatientArrived","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"RouteUnlockedPatient","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"RouteUnlockedPatient","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"SendToCheckupChair","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0},{"n":"doc","pt":DoctorCounterManager,"ps":1}],"sn":"SendToCheckupChair","rt":$n[0].Void,"p":[PatientController,DoctorCounterManager]},{"a":1,"n":"SendToWaitingChair","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"SendToWaitingChair","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"StandSpotRotation","is":true,"t":4,"rt":$n[1].Quaternion,"sn":"StandSpotRotation","ro":true},{"a":1,"n":"_roomUnlocked","t":4,"rt":$n[0].Boolean,"sn":"_roomUnlocked","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_standingCount","t":4,"rt":$n[0].Int32,"sn":"_standingCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_standingPatient0","t":4,"rt":PatientController,"sn":"_standingPatient0"},{"a":1,"n":"_standingPatient1","t":4,"rt":PatientController,"sn":"_standingPatient1"},{"a":1,"n":"_waitingChairOccupied","t":4,"rt":$n[0].Boolean,"sn":"_waitingChairOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_waitingPatient","t":4,"rt":PatientController,"sn":"_waitingPatient"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lobbyStandPoint","t":4,"rt":$n[1].Transform,"sn":"lobbyStandPoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"preDoctorWaypoint","t":4,"rt":$n[1].Transform,"sn":"preDoctorWaypoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"waitingChair","t":4,"rt":$n[1].Transform,"sn":"waitingChair"}]}; }, $n);
    /*PreDoctorWaitingManager end.*/

    /*PreEmergencyWaitingManager start.*/
    $m("PreEmergencyWaitingManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"EnqueuePatient","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"EnqueuePatient","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"MoveToLobbySpot","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0},{"n":"index","pt":$n[0].Int32,"ps":1}],"sn":"MoveToLobbySpot","rt":$n[0].Void,"p":[PatientController,$n[0].Int32]},{"a":2,"n":"OnBuildingUnlocked","t":8,"sn":"OnBuildingUnlocked","rt":$n[0].Void},{"a":2,"n":"PatientArrived","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"PatientArrived","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"RouteToWaitingPoint","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"RouteToWaitingPoint","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"TrySendToBed","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"TrySendToBed","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"ArrowFlow","t":16,"rt":ArrowFlowManager,"g":{"a":1,"n":"get_ArrowFlow","t":8,"rt":ArrowFlowManager,"fg":"ArrowFlow"},"fn":"ArrowFlow"},{"a":1,"n":"_lobbyQueue","t":4,"rt":$n[4].List$1(PatientController),"sn":"_lobbyQueue","ro":true},{"a":1,"n":"_waitingForBed","t":4,"rt":$n[4].List$1(PatientController),"sn":"_waitingForBed","ro":true},{"a":1,"n":"_wardUnlocked","t":4,"rt":$n[0].Boolean,"sn":"_wardUnlocked","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lobbyStandPoint","t":4,"rt":$n[1].Transform,"sn":"lobbyStandPoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"preEmergencyWaitingPoint","t":4,"rt":$n[1].Transform,"sn":"preEmergencyWaitingPoint"}]}; }, $n);
    /*PreEmergencyWaitingManager end.*/

    /*ReceptionManager start.*/
    $m("ReceptionManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"BeginServe","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"BeginServe","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"OnTriggerExit","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerExit","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":2,"n":"PatientReachedReception","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"PatientReachedReception","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"PauseServing","t":8,"sn":"PauseServing","rt":$n[0].Void},{"a":1,"n":"ResumeServe","t":8,"sn":"ResumeServe","rt":$n[0].Void},{"a":1,"n":"ServeCoroutine","t":8,"sn":"ServeCoroutine","rt":$n[3].IEnumerator},{"a":1,"n":"ShowGreenCircle","t":8,"sn":"ShowGreenCircle","rt":$n[0].Void},{"a":1,"n":"ShowWhiteCircle","t":8,"sn":"ShowWhiteCircle","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"TryServeNext","t":8,"sn":"TryServeNext","rt":$n[0].Void},{"a":1,"n":"GM","is":true,"t":16,"rt":GameManager,"g":{"a":1,"n":"get_GM","t":8,"rt":GameManager,"fg":"GM","is":true},"fn":"GM"},{"a":1,"n":"_currentPatient","t":4,"rt":PatientController,"sn":"_currentPatient"},{"a":1,"n":"_currentServeTimer","t":4,"rt":$n[0].Single,"sn":"_currentServeTimer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_isServing","t":4,"rt":$n[0].Boolean,"sn":"_isServing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_patientAtCounter","t":4,"rt":PatientController,"sn":"_patientAtCounter"},{"a":1,"n":"_patientsServed","t":4,"rt":$n[0].Int32,"sn":"_patientsServed","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_playerInTrigger","t":4,"rt":$n[0].Boolean,"sn":"_playerInTrigger","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_serveCoroutine","t":4,"rt":$n[1].Coroutine,"sn":"_serveCoroutine"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"counterSpot","t":4,"rt":$n[1].Transform,"sn":"counterSpot"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"greenCircle","t":4,"rt":$n[1].GameObject,"sn":"greenCircle"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"patient1","t":4,"rt":PatientController,"sn":"patient1"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"patient2","t":4,"rt":PatientController,"sn":"patient2"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"progressFillImage","t":4,"rt":$n[2].Image,"sn":"progressFillImage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"receptionCashBundle","t":4,"rt":CashBundle,"sn":"receptionCashBundle"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"serveTime","t":4,"rt":$n[0].Single,"sn":"serveTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"treatmentPanelController","t":4,"rt":TutorialPanelController,"sn":"treatmentPanelController"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"whiteCircle","t":4,"rt":$n[1].GameObject,"sn":"whiteCircle"}]}; }, $n);
    /*ReceptionManager end.*/

    /*RoomManager start.*/
    $m("RoomManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"SetRoomActive","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0}],"sn":"SetRoomActive","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"_activeRoom","is":true,"t":4,"rt":RoomManager,"sn":"_activeRoom"},{"a":1,"n":"_allRooms","is":true,"t":4,"rt":$n[4].List$1(RoomManager),"sn":"_allRooms","ro":true},{"at":[new UnityEngine.HeaderAttribute("Player Reference"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerCollider","t":4,"rt":$n[1].Collider,"sn":"playerCollider"},{"at":[new UnityEngine.HeaderAttribute("Colliders to enable when player is in this room")],"a":2,"n":"roomColliders","t":4,"rt":$n[4].List$1(UnityEngine.Collider),"sn":"roomColliders"},{"at":[new UnityEngine.HeaderAttribute("Room Identity")],"a":2,"n":"roomName","t":4,"rt":$n[0].String,"sn":"roomName"},{"at":[new UnityEngine.HeaderAttribute("Scripts to enable when player is in this room")],"a":2,"n":"roomScripts","t":4,"rt":$n[4].List$1(UnityEngine.MonoBehaviour),"sn":"roomScripts"},{"at":[new UnityEngine.HeaderAttribute("Start Active? (tick for the room the player spawns in)"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startActive","t":4,"rt":$n[0].Boolean,"sn":"startActive","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*RoomManager end.*/

    /*TreatmentAreaManager start.*/
    $m("TreatmentAreaManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ArmDelivery","t":8,"sn":"ArmDelivery","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"CompleteDelivery","t":8,"sn":"CompleteDelivery","rt":$n[0].Void},{"a":1,"n":"FinishAfterFrame","t":8,"sn":"FinishAfterFrame","rt":$n[3].IEnumerator},{"a":2,"n":"GetNextOccupiedChairTarget","t":8,"sn":"GetNextOccupiedChairTarget","rt":$n[1].Transform},{"a":1,"n":"OnTriggerEnter","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerEnter","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":1,"n":"OnTriggerExit","t":8,"pi":[{"n":"other","pt":$n[1].Collider,"ps":0}],"sn":"OnTriggerExit","rt":$n[0].Void,"p":[$n[1].Collider]},{"a":2,"n":"PatientReachedTreatmentChair","t":8,"sn":"PatientReachedTreatmentChair","rt":$n[0].Void},{"a":2,"n":"RegisterDelivery","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"RegisterDelivery","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"SendPatientOut","t":8,"pi":[{"n":"patient","pt":PatientController,"ps":0}],"sn":"SendPatientOut","rt":$n[0].Void,"p":[PatientController]},{"a":1,"n":"Audio","t":16,"rt":AudioManager,"g":{"a":1,"n":"get_Audio","t":8,"rt":AudioManager,"fg":"Audio"},"fn":"Audio"},{"a":2,"n":"ChairTarget","t":16,"rt":$n[1].Transform,"g":{"a":2,"n":"get_ChairTarget","t":8,"rt":$n[1].Transform,"fg":"ChairTarget"},"fn":"ChairTarget"},{"a":1,"n":"DoctorCounter","t":16,"rt":DoctorCounterManager,"g":{"a":1,"n":"get_DoctorCounter","t":8,"rt":DoctorCounterManager,"fg":"DoctorCounter"},"fn":"DoctorCounter"},{"a":2,"n":"IsOccupied","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsOccupied","t":8,"rt":$n[0].Boolean,"fg":"IsOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_IsOccupied","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"IsOccupied"},"fn":"IsOccupied"},{"a":1,"n":"MedicineDelivery","t":16,"rt":MedicineDeliveryManager,"g":{"a":1,"n":"get_MedicineDelivery","t":8,"rt":MedicineDeliveryManager,"fg":"MedicineDelivery"},"fn":"MedicineDelivery"},{"a":1,"n":"MedicinePanel","t":16,"rt":PlayerMedicinePanel,"g":{"a":1,"n":"get_MedicinePanel","t":8,"rt":PlayerMedicinePanel,"fg":"MedicinePanel"},"fn":"MedicinePanel"},{"a":1,"n":"TutorialPanel","t":16,"rt":TutorialPanelController,"g":{"a":1,"n":"get_TutorialPanel","t":8,"rt":TutorialPanelController,"fg":"TutorialPanel"},"fn":"TutorialPanel"},{"a":1,"n":"_armProximitySqr","t":4,"rt":$n[0].Single,"sn":"_armProximitySqr","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_assignedPatient","t":4,"rt":PatientController,"sn":"_assignedPatient"},{"a":1,"n":"_deliveryInProgress","t":4,"rt":$n[0].Boolean,"sn":"_deliveryInProgress","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_exitPath","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"_exitPath"},{"a":1,"n":"_onPatientExitComplete","t":4,"rt":Function,"sn":"_onPatientExitComplete","ro":true},{"a":1,"n":"_patientReachedChair","t":4,"rt":$n[0].Boolean,"sn":"_patientReachedChair","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"_vfxTransform","t":4,"rt":$n[1].Transform,"sn":"_vfxTransform"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"areaTrigger","t":4,"rt":$n[1].Collider,"sn":"areaTrigger"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"armProximityRadius","t":4,"rt":$n[0].Single,"sn":"armProximityRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"capsulePanel","t":4,"rt":$n[1].GameObject,"sn":"capsulePanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"chairTarget","t":4,"rt":$n[1].Transform,"sn":"chairTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"exitWaypoint0","t":4,"rt":$n[1].Transform,"sn":"exitWaypoint0"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"exitWaypoint1","t":4,"rt":$n[1].Transform,"sn":"exitWaypoint1"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"exitWaypoint2","t":4,"rt":$n[1].Transform,"sn":"exitWaypoint2"},{"a":2,"n":"playerInsideTrigger","t":4,"rt":$n[0].Boolean,"sn":"playerInsideTrigger","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"treatmentVFX","t":4,"rt":$n[1].ParticleSystem,"sn":"treatmentVFX"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"vfxYOffset","t":4,"rt":$n[0].Single,"sn":"vfxYOffset","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<IsOccupied>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"IsOccupied","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*TreatmentAreaManager end.*/

    /*TutorialPanelController start.*/
    $m("TutorialPanelController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"HandleFlowStateChanged","t":8,"pi":[{"n":"newState","pt":ArrowFlowManager.FlowState,"ps":0}],"sn":"HandleFlowStateChanged","rt":$n[0].Void,"p":[ArrowFlowManager.FlowState]},{"a":1,"n":"HideVisual","t":8,"sn":"HideVisual","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"RunStep","t":8,"pi":[{"n":"onComplete","pt":Function,"ps":0}],"sn":"RunStep","rt":$n[3].IEnumerator,"p":[Function]},{"a":2,"n":"ShowStep","t":8,"pi":[{"n":"onComplete","dv":null,"o":true,"pt":Function,"ps":0}],"sn":"ShowStep","rt":$n[0].Void,"p":[Function]},{"a":1,"n":"ShowVisual","t":8,"sn":"ShowVisual","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"_activeRoutine","t":4,"rt":$n[1].Coroutine,"sn":"_activeRoutine"},{"a":1,"n":"_ownStartPos","t":4,"rt":$n[1].Vector2,"sn":"_ownStartPos"},{"a":1,"n":"_shiverOffset","t":4,"rt":$n[1].Vector2,"sn":"_shiverOffset"},{"a":1,"n":"_subscribedFlow","t":4,"rt":ArrowFlowManager,"sn":"_subscribedFlow"},{"a":1,"n":"_waitHold","t":4,"rt":$n[1].WaitForSeconds,"sn":"_waitHold"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"canvasGroup","t":4,"rt":$n[1].CanvasGroup,"sn":"canvasGroup"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"holdDuration","t":4,"rt":$n[0].Single,"sn":"holdDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"panelRect","t":4,"rt":$n[1].RectTransform,"sn":"panelRect"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shiverStrength","t":4,"rt":$n[0].Single,"sn":"shiverStrength","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shiversDuration","t":4,"rt":$n[0].Single,"sn":"shiversDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Show on Arrow Flow Change"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"showOnFlowStateChange","t":4,"rt":$n[0].Boolean,"sn":"showOnFlowStateChange","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*TutorialPanelController end.*/

    /*WalletManager start.*/
    $m("WalletManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AddMoney","t":8,"pi":[{"n":"amount","pt":$n[0].Single,"ps":0}],"sn":"AddMoney","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"AddXP","t":8,"pi":[{"n":"amount","pt":$n[0].Int32,"ps":0}],"sn":"AddXP","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"GetMoney","t":8,"sn":"GetMoney","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"SpendMoney","t":8,"pi":[{"n":"amount","pt":$n[0].Single,"ps":0}],"sn":"SpendMoney","rt":$n[0].Boolean,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"UpdateMoneyUI","t":8,"sn":"UpdateMoneyUI","rt":$n[0].Void},{"a":1,"n":"UpdateXPUI","t":8,"sn":"UpdateXPUI","rt":$n[0].Void},{"a":1,"n":"MaxXP","is":true,"t":4,"rt":$n[0].Int32,"sn":"MaxXP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"XP_DOCTOR_SERVE","is":true,"t":4,"rt":$n[0].Int32,"sn":"XP_DOCTOR_SERVE","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"XP_RECEPTION_SERVE","is":true,"t":4,"rt":$n[0].Int32,"sn":"XP_RECEPTION_SERVE","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_currentMoney","t":4,"rt":$n[0].Single,"sn":"_currentMoney","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"_currentXP","t":4,"rt":$n[0].Int32,"sn":"_currentXP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_displayedMoney","t":4,"rt":$n[0].Int32,"sn":"_displayedMoney","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_displayedXP","t":4,"rt":$n[0].Int32,"sn":"_displayedXP","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"_sb","t":4,"rt":$n[6].StringBuilder,"sn":"_sb","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"moneyText","t":4,"rt":$n[2].Text,"sn":"moneyText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"xpText","t":4,"rt":$n[2].Text,"sn":"xpText"}]}; }, $n);
    /*WalletManager end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});
