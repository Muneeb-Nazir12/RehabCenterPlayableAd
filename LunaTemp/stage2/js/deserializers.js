var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2798 = root || request.c( 'UnityEngine.JointSpring' )
  var i2799 = data
  i2798.spring = i2799[0]
  i2798.damper = i2799[1]
  i2798.targetPosition = i2799[2]
  return i2798
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2800 = root || request.c( 'UnityEngine.JointMotor' )
  var i2801 = data
  i2800.m_TargetVelocity = i2801[0]
  i2800.m_Force = i2801[1]
  i2800.m_FreeSpin = i2801[2]
  return i2800
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2802 = root || request.c( 'UnityEngine.JointLimits' )
  var i2803 = data
  i2802.m_Min = i2803[0]
  i2802.m_Max = i2803[1]
  i2802.m_Bounciness = i2803[2]
  i2802.m_BounceMinVelocity = i2803[3]
  i2802.m_ContactDistance = i2803[4]
  i2802.minBounce = i2803[5]
  i2802.maxBounce = i2803[6]
  return i2802
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2804 = root || request.c( 'UnityEngine.JointDrive' )
  var i2805 = data
  i2804.m_PositionSpring = i2805[0]
  i2804.m_PositionDamper = i2805[1]
  i2804.m_MaximumForce = i2805[2]
  i2804.m_UseAcceleration = i2805[3]
  return i2804
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2806 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2807 = data
  i2806.m_Spring = i2807[0]
  i2806.m_Damper = i2807[1]
  return i2806
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2808 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2809 = data
  i2808.m_Limit = i2809[0]
  i2808.m_Bounciness = i2809[1]
  i2808.m_ContactDistance = i2809[2]
  return i2808
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2810 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2811 = data
  i2810.m_ExtremumSlip = i2811[0]
  i2810.m_ExtremumValue = i2811[1]
  i2810.m_AsymptoteSlip = i2811[2]
  i2810.m_AsymptoteValue = i2811[3]
  i2810.m_Stiffness = i2811[4]
  return i2810
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2812 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2813 = data
  i2812.m_LowerAngle = i2813[0]
  i2812.m_UpperAngle = i2813[1]
  return i2812
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2814 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2815 = data
  i2814.m_MotorSpeed = i2815[0]
  i2814.m_MaximumMotorTorque = i2815[1]
  return i2814
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2816 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2817 = data
  i2816.m_DampingRatio = i2817[0]
  i2816.m_Frequency = i2817[1]
  i2816.m_Angle = i2817[2]
  return i2816
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2818 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2819 = data
  i2818.m_LowerTranslation = i2819[0]
  i2818.m_UpperTranslation = i2819[1]
  return i2818
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2820 = root || new pc.UnityMaterial()
  var i2821 = data
  i2820.name = i2821[0]
  request.r(i2821[1], i2821[2], 0, i2820, 'shader')
  i2820.renderQueue = i2821[3]
  i2820.enableInstancing = !!i2821[4]
  var i2823 = i2821[5]
  var i2822 = []
  for(var i = 0; i < i2823.length; i += 1) {
    i2822.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2823[i + 0]) );
  }
  i2820.floatParameters = i2822
  var i2825 = i2821[6]
  var i2824 = []
  for(var i = 0; i < i2825.length; i += 1) {
    i2824.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2825[i + 0]) );
  }
  i2820.colorParameters = i2824
  var i2827 = i2821[7]
  var i2826 = []
  for(var i = 0; i < i2827.length; i += 1) {
    i2826.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2827[i + 0]) );
  }
  i2820.vectorParameters = i2826
  var i2829 = i2821[8]
  var i2828 = []
  for(var i = 0; i < i2829.length; i += 1) {
    i2828.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2829[i + 0]) );
  }
  i2820.textureParameters = i2828
  var i2831 = i2821[9]
  var i2830 = []
  for(var i = 0; i < i2831.length; i += 1) {
    i2830.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2831[i + 0]) );
  }
  i2820.materialFlags = i2830
  return i2820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2835 = data
  i2834.name = i2835[0]
  i2834.value = i2835[1]
  return i2834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2839 = data
  i2838.name = i2839[0]
  i2838.value = new pc.Color(i2839[1], i2839[2], i2839[3], i2839[4])
  return i2838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2843 = data
  i2842.name = i2843[0]
  i2842.value = new pc.Vec4( i2843[1], i2843[2], i2843[3], i2843[4] )
  return i2842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2847 = data
  i2846.name = i2847[0]
  request.r(i2847[1], i2847[2], 0, i2846, 'value')
  return i2846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2851 = data
  i2850.name = i2851[0]
  i2850.enabled = !!i2851[1]
  return i2850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2853 = data
  i2852.name = i2853[0]
  i2852.width = i2853[1]
  i2852.height = i2853[2]
  i2852.mipmapCount = i2853[3]
  i2852.anisoLevel = i2853[4]
  i2852.filterMode = i2853[5]
  i2852.hdr = !!i2853[6]
  i2852.format = i2853[7]
  i2852.wrapMode = i2853[8]
  i2852.alphaIsTransparency = !!i2853[9]
  i2852.alphaSource = i2853[10]
  i2852.graphicsFormat = i2853[11]
  i2852.sRGBTexture = !!i2853[12]
  i2852.desiredColorSpace = i2853[13]
  i2852.wrapU = i2853[14]
  i2852.wrapV = i2853[15]
  return i2852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2854 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2855 = data
  i2854.name = i2855[0]
  i2854.halfPrecision = !!i2855[1]
  i2854.useSimplification = !!i2855[2]
  i2854.useUInt32IndexFormat = !!i2855[3]
  i2854.vertexCount = i2855[4]
  i2854.aabb = i2855[5]
  var i2857 = i2855[6]
  var i2856 = []
  for(var i = 0; i < i2857.length; i += 1) {
    i2856.push( !!i2857[i + 0] );
  }
  i2854.streams = i2856
  i2854.vertices = i2855[7]
  var i2859 = i2855[8]
  var i2858 = []
  for(var i = 0; i < i2859.length; i += 1) {
    i2858.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2859[i + 0]) );
  }
  i2854.subMeshes = i2858
  var i2861 = i2855[9]
  var i2860 = []
  for(var i = 0; i < i2861.length; i += 16) {
    i2860.push( new pc.Mat4().setData(i2861[i + 0], i2861[i + 1], i2861[i + 2], i2861[i + 3],  i2861[i + 4], i2861[i + 5], i2861[i + 6], i2861[i + 7],  i2861[i + 8], i2861[i + 9], i2861[i + 10], i2861[i + 11],  i2861[i + 12], i2861[i + 13], i2861[i + 14], i2861[i + 15]) );
  }
  i2854.bindposes = i2860
  var i2863 = i2855[10]
  var i2862 = []
  for(var i = 0; i < i2863.length; i += 1) {
    i2862.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2863[i + 0]) );
  }
  i2854.blendShapes = i2862
  return i2854
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2868 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2869 = data
  i2868.triangles = i2869[0]
  return i2868
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2875 = data
  i2874.name = i2875[0]
  var i2877 = i2875[1]
  var i2876 = []
  for(var i = 0; i < i2877.length; i += 1) {
    i2876.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2877[i + 0]) );
  }
  i2874.frames = i2876
  return i2874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2878 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2879 = data
  i2878.position = new pc.Vec3( i2879[0], i2879[1], i2879[2] )
  i2878.scale = new pc.Vec3( i2879[3], i2879[4], i2879[5] )
  i2878.rotation = new pc.Quat(i2879[6], i2879[7], i2879[8], i2879[9])
  return i2878
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2881 = data
  request.r(i2881[0], i2881[1], 0, i2880, 'sharedMesh')
  return i2880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2883 = data
  request.r(i2883[0], i2883[1], 0, i2882, 'additionalVertexStreams')
  i2882.enabled = !!i2883[2]
  request.r(i2883[3], i2883[4], 0, i2882, 'sharedMaterial')
  var i2885 = i2883[5]
  var i2884 = []
  for(var i = 0; i < i2885.length; i += 2) {
  request.r(i2885[i + 0], i2885[i + 1], 2, i2884, '')
  }
  i2882.sharedMaterials = i2884
  i2882.receiveShadows = !!i2883[6]
  i2882.shadowCastingMode = i2883[7]
  i2882.sortingLayerID = i2883[8]
  i2882.sortingOrder = i2883[9]
  i2882.lightmapIndex = i2883[10]
  i2882.lightmapSceneIndex = i2883[11]
  i2882.lightmapScaleOffset = new pc.Vec4( i2883[12], i2883[13], i2883[14], i2883[15] )
  i2882.lightProbeUsage = i2883[16]
  i2882.reflectionProbeUsage = i2883[17]
  return i2882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i2888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i2889 = data
  i2888.mass = i2889[0]
  i2888.drag = i2889[1]
  i2888.angularDrag = i2889[2]
  i2888.useGravity = !!i2889[3]
  i2888.isKinematic = !!i2889[4]
  i2888.constraints = i2889[5]
  i2888.maxAngularVelocity = i2889[6]
  i2888.collisionDetectionMode = i2889[7]
  i2888.interpolation = i2889[8]
  return i2888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2891 = data
  i2890.name = i2891[0]
  i2890.tagId = i2891[1]
  i2890.enabled = !!i2891[2]
  i2890.isStatic = !!i2891[3]
  i2890.layer = i2891[4]
  return i2890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2893 = data
  i2892.name = i2893[0]
  i2892.index = i2893[1]
  i2892.startup = !!i2893[2]
  return i2892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2895 = data
  i2894.aspect = i2895[0]
  i2894.orthographic = !!i2895[1]
  i2894.orthographicSize = i2895[2]
  i2894.backgroundColor = new pc.Color(i2895[3], i2895[4], i2895[5], i2895[6])
  i2894.nearClipPlane = i2895[7]
  i2894.farClipPlane = i2895[8]
  i2894.fieldOfView = i2895[9]
  i2894.depth = i2895[10]
  i2894.clearFlags = i2895[11]
  i2894.cullingMask = i2895[12]
  i2894.rect = i2895[13]
  request.r(i2895[14], i2895[15], 0, i2894, 'targetTexture')
  i2894.usePhysicalProperties = !!i2895[16]
  i2894.focalLength = i2895[17]
  i2894.sensorSize = new pc.Vec2( i2895[18], i2895[19] )
  i2894.lensShift = new pc.Vec2( i2895[20], i2895[21] )
  i2894.gateFit = i2895[22]
  i2894.commandBufferCount = i2895[23]
  i2894.cameraType = i2895[24]
  i2894.enabled = !!i2895[25]
  return i2894
}

Deserializers["CameraFollower"] = function (request, data, root) {
  var i2896 = root || request.c( 'CameraFollower' )
  var i2897 = data
  i2896.positionOffset = new pc.Vec3( i2897[0], i2897[1], i2897[2] )
  i2896.followSpeed = i2897[3]
  request.r(i2897[4], i2897[5], 0, i2896, 'character')
  i2896.focusMoveDuration = i2897[6]
  i2896.focusWaitDuration = i2897[7]
  i2896.returnMoveDuration = i2897[8]
  return i2896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2899 = data
  i2898.type = i2899[0]
  i2898.color = new pc.Color(i2899[1], i2899[2], i2899[3], i2899[4])
  i2898.cullingMask = i2899[5]
  i2898.intensity = i2899[6]
  i2898.range = i2899[7]
  i2898.spotAngle = i2899[8]
  i2898.shadows = i2899[9]
  i2898.shadowNormalBias = i2899[10]
  i2898.shadowBias = i2899[11]
  i2898.shadowStrength = i2899[12]
  i2898.shadowResolution = i2899[13]
  i2898.lightmapBakeType = i2899[14]
  i2898.renderMode = i2899[15]
  request.r(i2899[16], i2899[17], 0, i2898, 'cookie')
  i2898.cookieSize = i2899[18]
  i2898.shadowNearPlane = i2899[19]
  i2898.occlusionMaskChannel = i2899[20]
  i2898.isBaked = !!i2899[21]
  i2898.mixedLightingMode = i2899[22]
  i2898.enabled = !!i2899[23]
  return i2898
}

Deserializers["BuildingAppearEffect"] = function (request, data, root) {
  var i2900 = root || request.c( 'BuildingAppearEffect' )
  var i2901 = data
  request.r(i2901[0], i2901[1], 0, i2900, 'building')
  i2900.duration = i2901[2]
  return i2900
}

Deserializers["PreDoctorWaitingManager"] = function (request, data, root) {
  var i2902 = root || request.c( 'PreDoctorWaitingManager' )
  var i2903 = data
  request.r(i2903[0], i2903[1], 0, i2902, 'lobbyStandPoint')
  request.r(i2903[2], i2903[3], 0, i2902, 'preDoctorWaypoint')
  request.r(i2903[4], i2903[5], 0, i2902, 'waitingChair')
  return i2902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i2904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i2905 = data
  i2904.center = new pc.Vec3( i2905[0], i2905[1], i2905[2] )
  i2904.size = new pc.Vec3( i2905[3], i2905[4], i2905[5] )
  i2904.enabled = !!i2905[6]
  i2904.isTrigger = !!i2905[7]
  request.r(i2905[8], i2905[9], 0, i2904, 'material')
  return i2904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2907 = data
  i2906.pivot = new pc.Vec2( i2907[0], i2907[1] )
  i2906.anchorMin = new pc.Vec2( i2907[2], i2907[3] )
  i2906.anchorMax = new pc.Vec2( i2907[4], i2907[5] )
  i2906.sizeDelta = new pc.Vec2( i2907[6], i2907[7] )
  i2906.anchoredPosition3D = new pc.Vec3( i2907[8], i2907[9], i2907[10] )
  i2906.rotation = new pc.Quat(i2907[11], i2907[12], i2907[13], i2907[14])
  i2906.scale = new pc.Vec3( i2907[15], i2907[16], i2907[17] )
  return i2906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2909 = data
  i2908.planeDistance = i2909[0]
  i2908.referencePixelsPerUnit = i2909[1]
  i2908.isFallbackOverlay = !!i2909[2]
  i2908.renderMode = i2909[3]
  i2908.renderOrder = i2909[4]
  i2908.sortingLayerName = i2909[5]
  i2908.sortingOrder = i2909[6]
  i2908.scaleFactor = i2909[7]
  request.r(i2909[8], i2909[9], 0, i2908, 'worldCamera')
  i2908.overrideSorting = !!i2909[10]
  i2908.pixelPerfect = !!i2909[11]
  i2908.targetDisplay = i2909[12]
  i2908.overridePixelPerfect = !!i2909[13]
  i2908.enabled = !!i2909[14]
  return i2908
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2910 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2911 = data
  i2910.m_UiScaleMode = i2911[0]
  i2910.m_ReferencePixelsPerUnit = i2911[1]
  i2910.m_ScaleFactor = i2911[2]
  i2910.m_ReferenceResolution = new pc.Vec2( i2911[3], i2911[4] )
  i2910.m_ScreenMatchMode = i2911[5]
  i2910.m_MatchWidthOrHeight = i2911[6]
  i2910.m_PhysicalUnit = i2911[7]
  i2910.m_FallbackScreenDPI = i2911[8]
  i2910.m_DefaultSpriteDPI = i2911[9]
  i2910.m_DynamicPixelsPerUnit = i2911[10]
  i2910.m_PresetInfoIsWorld = !!i2911[11]
  return i2910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2912 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2913 = data
  i2912.cullTransparentMesh = !!i2913[0]
  return i2912
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2914 = root || request.c( 'UnityEngine.UI.Image' )
  var i2915 = data
  request.r(i2915[0], i2915[1], 0, i2914, 'm_Sprite')
  i2914.m_Type = i2915[2]
  i2914.m_PreserveAspect = !!i2915[3]
  i2914.m_FillCenter = !!i2915[4]
  i2914.m_FillMethod = i2915[5]
  i2914.m_FillAmount = i2915[6]
  i2914.m_FillClockwise = !!i2915[7]
  i2914.m_FillOrigin = i2915[8]
  i2914.m_UseSpriteMesh = !!i2915[9]
  i2914.m_PixelsPerUnitMultiplier = i2915[10]
  request.r(i2915[11], i2915[12], 0, i2914, 'm_Material')
  i2914.m_Maskable = !!i2915[13]
  i2914.m_Color = new pc.Color(i2915[14], i2915[15], i2915[16], i2915[17])
  i2914.m_RaycastTarget = !!i2915[18]
  i2914.m_RaycastPadding = new pc.Vec4( i2915[19], i2915[20], i2915[21], i2915[22] )
  return i2914
}

Deserializers["ReceptionManager"] = function (request, data, root) {
  var i2916 = root || request.c( 'ReceptionManager' )
  var i2917 = data
  request.r(i2917[0], i2917[1], 0, i2916, 'greenCircle')
  request.r(i2917[2], i2917[3], 0, i2916, 'whiteCircle')
  request.r(i2917[4], i2917[5], 0, i2916, 'counterSpot')
  request.r(i2917[6], i2917[7], 0, i2916, 'patient1')
  request.r(i2917[8], i2917[9], 0, i2916, 'patient2')
  request.r(i2917[10], i2917[11], 0, i2916, 'progressFillImage')
  i2916.serveTime = i2917[12]
  request.r(i2917[13], i2917[14], 0, i2916, 'receptionCashBundle')
  request.r(i2917[15], i2917[16], 0, i2916, 'treatmentPanelController')
  return i2916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2919 = data
  i2918.color = new pc.Color(i2919[0], i2919[1], i2919[2], i2919[3])
  request.r(i2919[4], i2919[5], 0, i2918, 'sprite')
  i2918.flipX = !!i2919[6]
  i2918.flipY = !!i2919[7]
  i2918.drawMode = i2919[8]
  i2918.size = new pc.Vec2( i2919[9], i2919[10] )
  i2918.tileMode = i2919[11]
  i2918.adaptiveModeThreshold = i2919[12]
  i2918.maskInteraction = i2919[13]
  i2918.spriteSortPoint = i2919[14]
  i2918.enabled = !!i2919[15]
  request.r(i2919[16], i2919[17], 0, i2918, 'sharedMaterial')
  var i2921 = i2919[18]
  var i2920 = []
  for(var i = 0; i < i2921.length; i += 2) {
  request.r(i2921[i + 0], i2921[i + 1], 2, i2920, '')
  }
  i2918.sharedMaterials = i2920
  i2918.receiveShadows = !!i2919[19]
  i2918.shadowCastingMode = i2919[20]
  i2918.sortingLayerID = i2919[21]
  i2918.sortingOrder = i2919[22]
  i2918.lightmapIndex = i2919[23]
  i2918.lightmapSceneIndex = i2919[24]
  i2918.lightmapScaleOffset = new pc.Vec4( i2919[25], i2919[26], i2919[27], i2919[28] )
  i2918.lightProbeUsage = i2919[29]
  i2918.reflectionProbeUsage = i2919[30]
  return i2918
}

Deserializers["CashBundle"] = function (request, data, root) {
  var i2922 = root || request.c( 'CashBundle' )
  var i2923 = data
  i2922.cashValuePerRow = i2923[0]
  request.r(i2923[1], i2923[2], 0, i2922, 'player')
  request.r(i2923[3], i2923[4], 0, i2922, 'row1')
  request.r(i2923[5], i2923[6], 0, i2922, 'row2')
  return i2922
}

Deserializers["BuildingUnlockManager"] = function (request, data, root) {
  var i2924 = root || request.c( 'BuildingUnlockManager' )
  var i2925 = data
  request.r(i2925[0], i2925[1], 0, i2924, 'buildingAppearEffect')
  request.r(i2925[2], i2925[3], 0, i2924, 'cameraFocusPoint')
  i2924.unlockCost = i2925[4]
  i2924.drainRatePerSecond = i2925[5]
  request.r(i2925[6], i2925[7], 0, i2924, 'unlockPanel')
  request.r(i2925[8], i2925[9], 0, i2924, 'unlockCostText')
  request.r(i2925[10], i2925[11], 0, i2924, 'fillImage')
  request.r(i2925[12], i2925[13], 0, i2924, 'cashDropPrefab')
  request.r(i2925[14], i2925[15], 0, i2924, 'cashSpawnPoint')
  i2924.cashDropSpeed = i2925[16]
  i2924.cashSpawnInterval = i2925[17]
  i2924.cashPoolSize = i2925[18]
  var i2927 = i2925[19]
  var i2926 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2927.length; i += 2) {
  request.r(i2927[i + 0], i2927[i + 1], 1, i2926, '')
  }
  i2924.objectsToHideOnUnlock = i2926
  request.r(i2925[20], i2925[21], 0, i2924, 'greenCircle')
  request.r(i2925[22], i2925[23], 0, i2924, 'whiteCircle')
  i2924.notifyPreDoctorWaiting = !!i2925[24]
  i2924.notifyPreEmergencyWaiting = !!i2925[25]
  request.r(i2925[26], i2925[27], 0, i2924, 'cameraFollower')
  return i2924
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2930 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2931 = data
  i2930.m_IgnoreReversedGraphics = !!i2931[0]
  i2930.m_BlockingObjects = i2931[1]
  i2930.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2931[2] )
  return i2930
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i2932 = root || request.c( 'UnityEngine.UI.Text' )
  var i2933 = data
  i2932.m_FontData = request.d('UnityEngine.UI.FontData', i2933[0], i2932.m_FontData)
  i2932.m_Text = i2933[1]
  request.r(i2933[2], i2933[3], 0, i2932, 'm_Material')
  i2932.m_Maskable = !!i2933[4]
  i2932.m_Color = new pc.Color(i2933[5], i2933[6], i2933[7], i2933[8])
  i2932.m_RaycastTarget = !!i2933[9]
  i2932.m_RaycastPadding = new pc.Vec4( i2933[10], i2933[11], i2933[12], i2933[13] )
  return i2932
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i2934 = root || request.c( 'UnityEngine.UI.FontData' )
  var i2935 = data
  request.r(i2935[0], i2935[1], 0, i2934, 'm_Font')
  i2934.m_FontSize = i2935[2]
  i2934.m_FontStyle = i2935[3]
  i2934.m_BestFit = !!i2935[4]
  i2934.m_MinSize = i2935[5]
  i2934.m_MaxSize = i2935[6]
  i2934.m_Alignment = i2935[7]
  i2934.m_AlignByGeometry = !!i2935[8]
  i2934.m_RichText = !!i2935[9]
  i2934.m_HorizontalOverflow = i2935[10]
  i2934.m_VerticalOverflow = i2935[11]
  i2934.m_LineSpacing = i2935[12]
  return i2934
}

Deserializers["PreEmergencyWaitingManager"] = function (request, data, root) {
  var i2936 = root || request.c( 'PreEmergencyWaitingManager' )
  var i2937 = data
  request.r(i2937[0], i2937[1], 0, i2936, 'lobbyStandPoint')
  request.r(i2937[2], i2937[3], 0, i2936, 'preEmergencyWaitingPoint')
  return i2936
}

Deserializers["DoorOpen"] = function (request, data, root) {
  var i2938 = root || request.c( 'DoorOpen' )
  var i2939 = data
  request.r(i2939[0], i2939[1], 0, i2938, 'doorObject')
  i2938.rotationAngle = i2939[2]
  return i2938
}

Deserializers["TreatmentAreaManager"] = function (request, data, root) {
  var i2940 = root || request.c( 'TreatmentAreaManager' )
  var i2941 = data
  i2940.playerInsideTrigger = !!i2941[0]
  request.r(i2941[1], i2941[2], 0, i2940, 'chairTarget')
  request.r(i2941[3], i2941[4], 0, i2940, 'areaTrigger')
  i2940.armProximityRadius = i2941[5]
  request.r(i2941[6], i2941[7], 0, i2940, 'capsulePanel')
  request.r(i2941[8], i2941[9], 0, i2940, 'treatmentVFX')
  i2940.vfxYOffset = i2941[10]
  request.r(i2941[11], i2941[12], 0, i2940, 'exitWaypoint0')
  request.r(i2941[13], i2941[14], 0, i2940, 'exitWaypoint1')
  request.r(i2941[15], i2941[16], 0, i2940, 'exitWaypoint2')
  return i2940
}

Deserializers["DoctorCounterManager"] = function (request, data, root) {
  var i2942 = root || request.c( 'DoctorCounterManager' )
  var i2943 = data
  request.r(i2943[0], i2943[1], 0, i2942, 'player')
  request.r(i2943[2], i2943[3], 0, i2942, 'wardUnlockObject')
  i2942.patientTreated = i2943[4]
  i2942.serveTime = i2943[5]
  request.r(i2943[6], i2943[7], 0, i2942, 'doctorTrigger')
  request.r(i2943[8], i2943[9], 0, i2942, 'greenCircle')
  request.r(i2943[10], i2943[11], 0, i2942, 'whiteCircle')
  request.r(i2943[12], i2943[13], 0, i2942, 'progressFillImage')
  request.r(i2943[14], i2943[15], 0, i2942, 'doctorCashBundle')
  request.r(i2943[16], i2943[17], 0, i2942, 'checkupChair')
  request.r(i2943[18], i2943[19], 0, i2942, 'treatmentChairPoint')
  request.r(i2943[20], i2943[21], 0, i2942, 'emergencyBuilding')
  request.r(i2943[22], i2943[23], 0, i2942, 'doctorRoomCashBundleTarget')
  return i2942
}

Deserializers["CapsuleManager"] = function (request, data, root) {
  var i2944 = root || request.c( 'CapsuleManager' )
  var i2945 = data
  request.r(i2945[0], i2945[1], 0, i2944, 'greenCircle')
  request.r(i2945[2], i2945[3], 0, i2944, 'whiteCircle')
  request.r(i2945[4], i2945[5], 0, i2944, 'rackSlot0')
  request.r(i2945[6], i2945[7], 0, i2944, 'rackSlot1')
  request.r(i2945[8], i2945[9], 0, i2944, 'pickupPanel')
  request.r(i2945[10], i2945[11], 0, i2944, 'pickupFill')
  i2944.pickupTime = i2945[12]
  request.r(i2945[13], i2945[14], 0, i2944, 'handSlot0')
  request.r(i2945[15], i2945[16], 0, i2944, 'handSlot1')
  return i2944
}

Deserializers["EmergencyRoomManager"] = function (request, data, root) {
  var i2946 = root || request.c( 'EmergencyRoomManager' )
  var i2947 = data
  request.r(i2947[0], i2947[1], 0, i2946, 'bed0Point1_DoctorRoom')
  request.r(i2947[2], i2947[3], 0, i2946, 'bed0Point2_EREntry')
  request.r(i2947[4], i2947[5], 0, i2946, 'bed0Point3')
  request.r(i2947[6], i2947[7], 0, i2946, 'bed0Point4_LayTarget')
  request.r(i2947[8], i2947[9], 0, i2946, 'bed0Point5_Abnormal')
  request.r(i2947[10], i2947[11], 0, i2946, 'bed0Point6_GetUp')
  request.r(i2947[12], i2947[13], 0, i2946, 'bed0Point7_EREntry')
  request.r(i2947[14], i2947[15], 0, i2946, 'bedTreatmentArea')
  i2946.bedSlotIndex = i2947[16]
  return i2946
}

Deserializers["EmergencyTreatmentAreaManager"] = function (request, data, root) {
  var i2948 = root || request.c( 'EmergencyTreatmentAreaManager' )
  var i2949 = data
  i2948.playerInsideTrigger = !!i2949[0]
  request.r(i2949[1], i2949[2], 0, i2948, 'player')
  request.r(i2949[3], i2949[4], 0, i2948, 'areaTrigger')
  request.r(i2949[5], i2949[6], 0, i2948, 'capsulePanel')
  i2948.armProximityRadius = i2949[7]
  request.r(i2949[8], i2949[9], 0, i2948, 'treatmentVFX')
  request.r(i2949[10], i2949[11], 0, i2948, 'bedTarget')
  i2948.vfxYOffset = i2949[12]
  i2948.deliveryAcceptDelay = i2949[13]
  return i2948
}

Deserializers["RoomManager"] = function (request, data, root) {
  var i2950 = root || request.c( 'RoomManager' )
  var i2951 = data
  i2950.roomName = i2951[0]
  var i2953 = i2951[1]
  var i2952 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.MonoBehaviour')))
  for(var i = 0; i < i2953.length; i += 2) {
  request.r(i2953[i + 0], i2953[i + 1], 1, i2952, '')
  }
  i2950.roomScripts = i2952
  var i2955 = i2951[2]
  var i2954 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Collider')))
  for(var i = 0; i < i2955.length; i += 2) {
  request.r(i2955[i + 0], i2955[i + 1], 1, i2954, '')
  }
  i2950.roomColliders = i2954
  request.r(i2951[3], i2951[4], 0, i2950, 'playerCollider')
  i2950.startActive = !!i2951[5]
  return i2950
}

Deserializers["FootstepParticleController"] = function (request, data, root) {
  var i2960 = root || request.c( 'FootstepParticleController' )
  var i2961 = data
  request.r(i2961[0], i2961[1], 0, i2960, 'footstepParticle')
  request.r(i2961[2], i2961[3], 0, i2960, '_movement')
  i2960.footstepInterval = i2961[4]
  i2960.footstepEmitCount = i2961[5]
  return i2960
}

Deserializers["CharacterMovement"] = function (request, data, root) {
  var i2962 = root || request.c( 'CharacterMovement' )
  var i2963 = data
  request.r(i2963[0], i2963[1], 0, i2962, 'joystick')
  request.r(i2963[2], i2963[3], 0, i2962, 'playerCamera')
  i2962.moveSpeed = i2963[4]
  i2962.rotationSpeed = i2963[5]
  i2962.canMove = !!i2963[6]
  request.r(i2963[7], i2963[8], 0, i2962, 'rb')
  i2962.movementThreshold = i2963[9]
  request.r(i2963[10], i2963[11], 0, i2962, '_footstep')
  return i2962
}

Deserializers["PlayerAnimationController"] = function (request, data, root) {
  var i2964 = root || request.c( 'PlayerAnimationController' )
  var i2965 = data
  request.r(i2965[0], i2965[1], 0, i2964, 'animator')
  request.r(i2965[2], i2965[3], 0, i2964, '_movement')
  i2964.idleTrigger = i2965[4]
  i2964.walkingTrigger = i2965[5]
  i2964.idleWithHoldingTrigger = i2965[6]
  i2964.runWithHoldingTrigger = i2965[7]
  return i2964
}

Deserializers["PlayerMedicinePanel"] = function (request, data, root) {
  var i2966 = root || request.c( 'PlayerMedicinePanel' )
  var i2967 = data
  request.r(i2967[0], i2967[1], 0, i2966, 'panelRoot')
  request.r(i2967[2], i2967[3], 0, i2966, 'canvasGroup')
  request.r(i2967[4], i2967[5], 0, i2966, 'fillImage')
  request.r(i2967[6], i2967[7], 0, i2966, 'counterText')
  request.r(i2967[8], i2967[9], 0, i2966, 'headAnchor')
  i2966.enableBillboard = !!i2967[10]
  i2966.billboardTiltX = i2967[11]
  i2966.postDeliveryLingerTime = i2967[12]
  return i2966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i2968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i2969 = data
  i2968.center = new pc.Vec3( i2969[0], i2969[1], i2969[2] )
  i2968.radius = i2969[3]
  i2968.height = i2969[4]
  i2968.direction = i2969[5]
  i2968.enabled = !!i2969[6]
  i2968.isTrigger = !!i2969[7]
  request.r(i2969[8], i2969[9], 0, i2968, 'material')
  return i2968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2971 = data
  request.r(i2971[0], i2971[1], 0, i2970, 'animatorController')
  request.r(i2971[2], i2971[3], 0, i2970, 'avatar')
  i2970.updateMode = i2971[4]
  i2970.hasTransformHierarchy = !!i2971[5]
  i2970.applyRootMotion = !!i2971[6]
  var i2973 = i2971[7]
  var i2972 = []
  for(var i = 0; i < i2973.length; i += 2) {
  request.r(i2973[i + 0], i2973[i + 1], 2, i2972, '')
  }
  i2970.humanBones = i2972
  i2970.enabled = !!i2971[8]
  return i2970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2977 = data
  request.r(i2977[0], i2977[1], 0, i2976, 'sharedMesh')
  var i2979 = i2977[2]
  var i2978 = []
  for(var i = 0; i < i2979.length; i += 2) {
  request.r(i2979[i + 0], i2979[i + 1], 2, i2978, '')
  }
  i2976.bones = i2978
  i2976.updateWhenOffscreen = !!i2977[3]
  i2976.localBounds = i2977[4]
  request.r(i2977[5], i2977[6], 0, i2976, 'rootBone')
  var i2981 = i2977[7]
  var i2980 = []
  for(var i = 0; i < i2981.length; i += 1) {
    i2980.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2981[i + 0]) );
  }
  i2976.blendShapesWeights = i2980
  i2976.enabled = !!i2977[8]
  request.r(i2977[9], i2977[10], 0, i2976, 'sharedMaterial')
  var i2983 = i2977[11]
  var i2982 = []
  for(var i = 0; i < i2983.length; i += 2) {
  request.r(i2983[i + 0], i2983[i + 1], 2, i2982, '')
  }
  i2976.sharedMaterials = i2982
  i2976.receiveShadows = !!i2977[12]
  i2976.shadowCastingMode = i2977[13]
  i2976.sortingLayerID = i2977[14]
  i2976.sortingOrder = i2977[15]
  i2976.lightmapIndex = i2977[16]
  i2976.lightmapSceneIndex = i2977[17]
  i2976.lightmapScaleOffset = new pc.Vec4( i2977[18], i2977[19], i2977[20], i2977[21] )
  i2976.lightProbeUsage = i2977[22]
  i2976.reflectionProbeUsage = i2977[23]
  return i2976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2987 = data
  i2986.weight = i2987[0]
  return i2986
}

Deserializers["ArrowFlowManager"] = function (request, data, root) {
  var i2988 = root || request.c( 'ArrowFlowManager' )
  var i2989 = data
  i2988.currentState = i2989[0]
  request.r(i2989[1], i2989[2], 0, i2988, 'arrowObject')
  request.r(i2989[3], i2989[4], 0, i2988, 'playerTransform')
  i2988.distanceFromPlayer = i2989[5]
  i2988.heightOffset = i2989[6]
  i2988.modelRotationOffsetY = i2989[7]
  request.r(i2989[8], i2989[9], 0, i2988, 'receptionTarget')
  request.r(i2989[10], i2989[11], 0, i2988, 'cashBundleTarget')
  request.r(i2989[12], i2989[13], 0, i2988, 'unlockPointTarget')
  request.r(i2989[14], i2989[15], 0, i2988, 'emergencyUnlockPointTarget')
  request.r(i2989[16], i2989[17], 0, i2988, 'doctorRoomTarget')
  request.r(i2989[18], i2989[19], 0, i2988, 'capsuleCounterTarget')
  request.r(i2989[20], i2989[21], 0, i2988, 'emergencyCapsuleTarget')
  request.r(i2989[22], i2989[23], 0, i2988, 'emergencyBedTarget')
  request.r(i2989[24], i2989[25], 0, i2988, 'activeTreatmentChairTarget')
  request.r(i2989[26], i2989[27], 0, i2988, 'arrowRenderer')
  request.r(i2989[28], i2989[29], 0, i2988, 'messageText')
  return i2988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i2990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i2991 = data
  i2990.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i2991[0], i2990.main)
  i2990.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i2991[1], i2990.colorBySpeed)
  i2990.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i2991[2], i2990.colorOverLifetime)
  i2990.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i2991[3], i2990.emission)
  i2990.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i2991[4], i2990.rotationBySpeed)
  i2990.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i2991[5], i2990.rotationOverLifetime)
  i2990.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i2991[6], i2990.shape)
  i2990.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i2991[7], i2990.sizeBySpeed)
  i2990.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i2991[8], i2990.sizeOverLifetime)
  i2990.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i2991[9], i2990.textureSheetAnimation)
  i2990.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i2991[10], i2990.velocityOverLifetime)
  i2990.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i2991[11], i2990.noise)
  i2990.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i2991[12], i2990.inheritVelocity)
  i2990.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i2991[13], i2990.forceOverLifetime)
  i2990.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i2991[14], i2990.limitVelocityOverLifetime)
  i2990.useAutoRandomSeed = !!i2991[15]
  i2990.randomSeed = i2991[16]
  return i2990
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i2992 = root || new pc.ParticleSystemMain()
  var i2993 = data
  i2992.duration = i2993[0]
  i2992.loop = !!i2993[1]
  i2992.prewarm = !!i2993[2]
  i2992.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[3], i2992.startDelay)
  i2992.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[4], i2992.startLifetime)
  i2992.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[5], i2992.startSpeed)
  i2992.startSize3D = !!i2993[6]
  i2992.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[7], i2992.startSizeX)
  i2992.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[8], i2992.startSizeY)
  i2992.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[9], i2992.startSizeZ)
  i2992.startRotation3D = !!i2993[10]
  i2992.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[11], i2992.startRotationX)
  i2992.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[12], i2992.startRotationY)
  i2992.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[13], i2992.startRotationZ)
  i2992.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2993[14], i2992.startColor)
  i2992.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2993[15], i2992.gravityModifier)
  i2992.simulationSpace = i2993[16]
  request.r(i2993[17], i2993[18], 0, i2992, 'customSimulationSpace')
  i2992.simulationSpeed = i2993[19]
  i2992.useUnscaledTime = !!i2993[20]
  i2992.scalingMode = i2993[21]
  i2992.playOnAwake = !!i2993[22]
  i2992.maxParticles = i2993[23]
  i2992.emitterVelocityMode = i2993[24]
  i2992.stopAction = i2993[25]
  return i2992
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i2994 = root || new pc.MinMaxCurve()
  var i2995 = data
  i2994.mode = i2995[0]
  i2994.curveMin = new pc.AnimationCurve( { keys_flow: i2995[1] } )
  i2994.curveMax = new pc.AnimationCurve( { keys_flow: i2995[2] } )
  i2994.curveMultiplier = i2995[3]
  i2994.constantMin = i2995[4]
  i2994.constantMax = i2995[5]
  return i2994
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i2996 = root || new pc.MinMaxGradient()
  var i2997 = data
  i2996.mode = i2997[0]
  i2996.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2997[1], i2996.gradientMin)
  i2996.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2997[2], i2996.gradientMax)
  i2996.colorMin = new pc.Color(i2997[3], i2997[4], i2997[5], i2997[6])
  i2996.colorMax = new pc.Color(i2997[7], i2997[8], i2997[9], i2997[10])
  return i2996
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i2998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i2999 = data
  i2998.mode = i2999[0]
  var i3001 = i2999[1]
  var i3000 = []
  for(var i = 0; i < i3001.length; i += 1) {
    i3000.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i3001[i + 0]) );
  }
  i2998.colorKeys = i3000
  var i3003 = i2999[2]
  var i3002 = []
  for(var i = 0; i < i3003.length; i += 1) {
    i3002.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i3003[i + 0]) );
  }
  i2998.alphaKeys = i3002
  return i2998
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i3004 = root || new pc.ParticleSystemColorBySpeed()
  var i3005 = data
  i3004.enabled = !!i3005[0]
  i3004.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3005[1], i3004.color)
  i3004.range = new pc.Vec2( i3005[2], i3005[3] )
  return i3004
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i3008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i3009 = data
  i3008.color = new pc.Color(i3009[0], i3009[1], i3009[2], i3009[3])
  i3008.time = i3009[4]
  return i3008
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i3012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i3013 = data
  i3012.alpha = i3013[0]
  i3012.time = i3013[1]
  return i3012
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i3014 = root || new pc.ParticleSystemColorOverLifetime()
  var i3015 = data
  i3014.enabled = !!i3015[0]
  i3014.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3015[1], i3014.color)
  return i3014
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i3016 = root || new pc.ParticleSystemEmitter()
  var i3017 = data
  i3016.enabled = !!i3017[0]
  i3016.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3017[1], i3016.rateOverTime)
  i3016.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3017[2], i3016.rateOverDistance)
  var i3019 = i3017[3]
  var i3018 = []
  for(var i = 0; i < i3019.length; i += 1) {
    i3018.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i3019[i + 0]) );
  }
  i3016.bursts = i3018
  return i3016
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i3022 = root || new pc.ParticleSystemBurst()
  var i3023 = data
  i3022.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3023[0], i3022.count)
  i3022.cycleCount = i3023[1]
  i3022.minCount = i3023[2]
  i3022.maxCount = i3023[3]
  i3022.repeatInterval = i3023[4]
  i3022.time = i3023[5]
  return i3022
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i3024 = root || new pc.ParticleSystemRotationBySpeed()
  var i3025 = data
  i3024.enabled = !!i3025[0]
  i3024.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3025[1], i3024.x)
  i3024.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3025[2], i3024.y)
  i3024.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3025[3], i3024.z)
  i3024.separateAxes = !!i3025[4]
  i3024.range = new pc.Vec2( i3025[5], i3025[6] )
  return i3024
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i3026 = root || new pc.ParticleSystemRotationOverLifetime()
  var i3027 = data
  i3026.enabled = !!i3027[0]
  i3026.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3027[1], i3026.x)
  i3026.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3027[2], i3026.y)
  i3026.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3027[3], i3026.z)
  i3026.separateAxes = !!i3027[4]
  return i3026
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i3028 = root || new pc.ParticleSystemShape()
  var i3029 = data
  i3028.enabled = !!i3029[0]
  i3028.shapeType = i3029[1]
  i3028.randomDirectionAmount = i3029[2]
  i3028.sphericalDirectionAmount = i3029[3]
  i3028.randomPositionAmount = i3029[4]
  i3028.alignToDirection = !!i3029[5]
  i3028.radius = i3029[6]
  i3028.radiusMode = i3029[7]
  i3028.radiusSpread = i3029[8]
  i3028.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3029[9], i3028.radiusSpeed)
  i3028.radiusThickness = i3029[10]
  i3028.angle = i3029[11]
  i3028.length = i3029[12]
  i3028.boxThickness = new pc.Vec3( i3029[13], i3029[14], i3029[15] )
  i3028.meshShapeType = i3029[16]
  request.r(i3029[17], i3029[18], 0, i3028, 'mesh')
  request.r(i3029[19], i3029[20], 0, i3028, 'meshRenderer')
  request.r(i3029[21], i3029[22], 0, i3028, 'skinnedMeshRenderer')
  i3028.useMeshMaterialIndex = !!i3029[23]
  i3028.meshMaterialIndex = i3029[24]
  i3028.useMeshColors = !!i3029[25]
  i3028.normalOffset = i3029[26]
  i3028.arc = i3029[27]
  i3028.arcMode = i3029[28]
  i3028.arcSpread = i3029[29]
  i3028.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3029[30], i3028.arcSpeed)
  i3028.donutRadius = i3029[31]
  i3028.position = new pc.Vec3( i3029[32], i3029[33], i3029[34] )
  i3028.rotation = new pc.Vec3( i3029[35], i3029[36], i3029[37] )
  i3028.scale = new pc.Vec3( i3029[38], i3029[39], i3029[40] )
  return i3028
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i3030 = root || new pc.ParticleSystemSizeBySpeed()
  var i3031 = data
  i3030.enabled = !!i3031[0]
  i3030.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3031[1], i3030.x)
  i3030.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3031[2], i3030.y)
  i3030.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3031[3], i3030.z)
  i3030.separateAxes = !!i3031[4]
  i3030.range = new pc.Vec2( i3031[5], i3031[6] )
  return i3030
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i3032 = root || new pc.ParticleSystemSizeOverLifetime()
  var i3033 = data
  i3032.enabled = !!i3033[0]
  i3032.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3033[1], i3032.x)
  i3032.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3033[2], i3032.y)
  i3032.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3033[3], i3032.z)
  i3032.separateAxes = !!i3033[4]
  return i3032
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i3034 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i3035 = data
  i3034.enabled = !!i3035[0]
  i3034.mode = i3035[1]
  i3034.animation = i3035[2]
  i3034.numTilesX = i3035[3]
  i3034.numTilesY = i3035[4]
  i3034.useRandomRow = !!i3035[5]
  i3034.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3035[6], i3034.frameOverTime)
  i3034.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3035[7], i3034.startFrame)
  i3034.cycleCount = i3035[8]
  i3034.rowIndex = i3035[9]
  i3034.flipU = i3035[10]
  i3034.flipV = i3035[11]
  i3034.spriteCount = i3035[12]
  var i3037 = i3035[13]
  var i3036 = []
  for(var i = 0; i < i3037.length; i += 2) {
  request.r(i3037[i + 0], i3037[i + 1], 2, i3036, '')
  }
  i3034.sprites = i3036
  return i3034
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i3040 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i3041 = data
  i3040.enabled = !!i3041[0]
  i3040.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[1], i3040.x)
  i3040.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[2], i3040.y)
  i3040.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[3], i3040.z)
  i3040.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[4], i3040.radial)
  i3040.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[5], i3040.speedModifier)
  i3040.space = i3041[6]
  i3040.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[7], i3040.orbitalX)
  i3040.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[8], i3040.orbitalY)
  i3040.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[9], i3040.orbitalZ)
  i3040.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[10], i3040.orbitalOffsetX)
  i3040.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[11], i3040.orbitalOffsetY)
  i3040.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3041[12], i3040.orbitalOffsetZ)
  return i3040
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i3042 = root || new pc.ParticleSystemNoise()
  var i3043 = data
  i3042.enabled = !!i3043[0]
  i3042.separateAxes = !!i3043[1]
  i3042.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[2], i3042.strengthX)
  i3042.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[3], i3042.strengthY)
  i3042.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[4], i3042.strengthZ)
  i3042.frequency = i3043[5]
  i3042.damping = !!i3043[6]
  i3042.octaveCount = i3043[7]
  i3042.octaveMultiplier = i3043[8]
  i3042.octaveScale = i3043[9]
  i3042.quality = i3043[10]
  i3042.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[11], i3042.scrollSpeed)
  i3042.scrollSpeedMultiplier = i3043[12]
  i3042.remapEnabled = !!i3043[13]
  i3042.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[14], i3042.remapX)
  i3042.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[15], i3042.remapY)
  i3042.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[16], i3042.remapZ)
  i3042.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[17], i3042.positionAmount)
  i3042.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[18], i3042.rotationAmount)
  i3042.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3043[19], i3042.sizeAmount)
  return i3042
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i3044 = root || new pc.ParticleSystemInheritVelocity()
  var i3045 = data
  i3044.enabled = !!i3045[0]
  i3044.mode = i3045[1]
  i3044.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3045[2], i3044.curve)
  return i3044
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i3046 = root || new pc.ParticleSystemForceOverLifetime()
  var i3047 = data
  i3046.enabled = !!i3047[0]
  i3046.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3047[1], i3046.x)
  i3046.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3047[2], i3046.y)
  i3046.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3047[3], i3046.z)
  i3046.space = i3047[4]
  i3046.randomized = !!i3047[5]
  return i3046
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i3048 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i3049 = data
  i3048.enabled = !!i3049[0]
  i3048.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3049[1], i3048.limit)
  i3048.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3049[2], i3048.limitX)
  i3048.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3049[3], i3048.limitY)
  i3048.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3049[4], i3048.limitZ)
  i3048.dampen = i3049[5]
  i3048.separateAxes = !!i3049[6]
  i3048.space = i3049[7]
  i3048.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3049[8], i3048.drag)
  i3048.multiplyDragByParticleSize = !!i3049[9]
  i3048.multiplyDragByParticleVelocity = !!i3049[10]
  return i3048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i3050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i3051 = data
  request.r(i3051[0], i3051[1], 0, i3050, 'mesh')
  i3050.meshCount = i3051[2]
  i3050.activeVertexStreamsCount = i3051[3]
  i3050.alignment = i3051[4]
  i3050.renderMode = i3051[5]
  i3050.sortMode = i3051[6]
  i3050.lengthScale = i3051[7]
  i3050.velocityScale = i3051[8]
  i3050.cameraVelocityScale = i3051[9]
  i3050.normalDirection = i3051[10]
  i3050.sortingFudge = i3051[11]
  i3050.minParticleSize = i3051[12]
  i3050.maxParticleSize = i3051[13]
  i3050.pivot = new pc.Vec3( i3051[14], i3051[15], i3051[16] )
  request.r(i3051[17], i3051[18], 0, i3050, 'trailMaterial')
  i3050.applyActiveColorSpace = !!i3051[19]
  i3050.enabled = !!i3051[20]
  request.r(i3051[21], i3051[22], 0, i3050, 'sharedMaterial')
  var i3053 = i3051[23]
  var i3052 = []
  for(var i = 0; i < i3053.length; i += 2) {
  request.r(i3053[i + 0], i3053[i + 1], 2, i3052, '')
  }
  i3050.sharedMaterials = i3052
  i3050.receiveShadows = !!i3051[24]
  i3050.shadowCastingMode = i3051[25]
  i3050.sortingLayerID = i3051[26]
  i3050.sortingOrder = i3051[27]
  i3050.lightmapIndex = i3051[28]
  i3050.lightmapSceneIndex = i3051[29]
  i3050.lightmapScaleOffset = new pc.Vec4( i3051[30], i3051[31], i3051[32], i3051[33] )
  i3050.lightProbeUsage = i3051[34]
  i3050.reflectionProbeUsage = i3051[35]
  return i3050
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i3054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i3055 = data
  i3054.m_Alpha = i3055[0]
  i3054.m_Interactable = !!i3055[1]
  i3054.m_BlocksRaycasts = !!i3055[2]
  i3054.m_IgnoreParentGroups = !!i3055[3]
  i3054.enabled = !!i3055[4]
  return i3054
}

Deserializers["PatientAnimationController"] = function (request, data, root) {
  var i3056 = root || request.c( 'PatientAnimationController' )
  var i3057 = data
  request.r(i3057[0], i3057[1], 0, i3056, 'animator')
  i3056.animStateParam = i3057[2]
  return i3056
}

Deserializers["PatientController"] = function (request, data, root) {
  var i3058 = root || request.c( 'PatientController' )
  var i3059 = data
  i3058.isEmergencyPatient = !!i3059[0]
  i3058.moveSpeed = i3059[1]
  i3058.exitMoveSpeed = i3059[2]
  i3058.rotationSpeed = i3059[3]
  request.r(i3059[4], i3059[5], 0, i3058, 'animationController')
  i3058.waitingChairYRotation = i3059[6]
  i3058.checkupChairYRotation = i3059[7]
  i3058.treatmentChairYRotation = i3059[8]
  i3058.preDoctorQueueYRotation = i3059[9]
  i3058.emergencyQueueYRotation = i3059[10]
  return i3058
}

Deserializers["MedicineDeliveryManager"] = function (request, data, root) {
  var i3060 = root || request.c( 'MedicineDeliveryManager' )
  var i3061 = data
  request.r(i3061[0], i3061[1], 0, i3060, 'treatmentArea')
  request.r(i3061[2], i3061[3], 0, i3060, 'emergencyBed')
  return i3060
}

Deserializers["GameManager"] = function (request, data, root) {
  var i3062 = root || request.c( 'GameManager' )
  var i3063 = data
  request.r(i3063[0], i3063[1], 0, i3062, 'wallet')
  request.r(i3063[2], i3063[3], 0, i3062, 'arrowFlow')
  request.r(i3063[4], i3063[5], 0, i3062, 'audioManager')
  request.r(i3063[6], i3063[7], 0, i3062, 'reception')
  request.r(i3063[8], i3063[9], 0, i3062, 'doctor')
  request.r(i3063[10], i3063[11], 0, i3062, 'medicineDelivery')
  request.r(i3063[12], i3063[13], 0, i3062, 'treatmentArea')
  request.r(i3063[14], i3063[15], 0, i3062, 'emergencyRoom')
  request.r(i3063[16], i3063[17], 0, i3062, 'preDoctorWaiting')
  request.r(i3063[18], i3063[19], 0, i3062, 'preEmergencyWaiting')
  request.r(i3063[20], i3063[21], 0, i3062, 'playerMedicinePanel')
  request.r(i3063[22], i3063[23], 0, i3062, 'playerAnimation')
  request.r(i3063[24], i3063[25], 0, i3062, 'tutorialPanel')
  request.r(i3063[26], i3063[27], 0, i3062, 'gameCompletion')
  request.r(i3063[28], i3063[29], 0, i3062, 'patient1')
  request.r(i3063[30], i3063[31], 0, i3062, 'patient2')
  request.r(i3063[32], i3063[33], 0, i3062, 'doctorUnlockManager')
  request.r(i3063[34], i3063[35], 0, i3062, 'emergencyUnlockManager')
  request.r(i3063[36], i3063[37], 0, i3062, 'normalCapsuleCounter')
  request.r(i3063[38], i3063[39], 0, i3062, 'emergencyCapsuleCounter')
  request.r(i3063[40], i3063[41], 0, i3062, 'patientAnimation1')
  request.r(i3063[42], i3063[43], 0, i3062, 'patientAnimation2')
  return i3062
}

Deserializers["TutorialPanelController"] = function (request, data, root) {
  var i3064 = root || request.c( 'TutorialPanelController' )
  var i3065 = data
  request.r(i3065[0], i3065[1], 0, i3064, 'panelRect')
  request.r(i3065[2], i3065[3], 0, i3064, 'canvasGroup')
  i3064.holdDuration = i3065[4]
  i3064.shiversDuration = i3065[5]
  i3064.shiverStrength = i3065[6]
  i3064.showOnFlowStateChange = !!i3065[7]
  return i3064
}

Deserializers["GameCompletionManager"] = function (request, data, root) {
  var i3066 = root || request.c( 'GameCompletionManager' )
  var i3067 = data
  request.r(i3067[0], i3067[1], 0, i3066, 'completionPanel')
  request.r(i3067[2], i3067[3], 0, i3066, 'installButton')
  request.r(i3067[4], i3067[5], 0, i3066, 'eventSystem')
  return i3066
}

Deserializers["PlayableDynamicJoystick"] = function (request, data, root) {
  var i3068 = root || request.c( 'PlayableDynamicJoystick' )
  var i3069 = data
  i3068.deadZone = i3069[0]
  i3068.handleRange = i3069[1]
  request.r(i3069[2], i3069[3], 0, i3068, 'background')
  request.r(i3069[4], i3069[5], 0, i3068, 'joystickHandle')
  i3068.axisOptions = i3069[6]
  i3068.maxRadius = i3069[7]
  i3068.invertHorizontal = !!i3069[8]
  i3068.invertVertical = !!i3069[9]
  return i3068
}

Deserializers["WalletManager"] = function (request, data, root) {
  var i3070 = root || request.c( 'WalletManager' )
  var i3071 = data
  request.r(i3071[0], i3071[1], 0, i3070, 'xpText')
  request.r(i3071[2], i3071[3], 0, i3070, 'moneyText')
  return i3070
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i3072 = root || request.c( 'UnityEngine.UI.Button' )
  var i3073 = data
  i3072.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i3073[0], i3072.m_OnClick)
  i3072.m_Navigation = request.d('UnityEngine.UI.Navigation', i3073[1], i3072.m_Navigation)
  i3072.m_Transition = i3073[2]
  i3072.m_Colors = request.d('UnityEngine.UI.ColorBlock', i3073[3], i3072.m_Colors)
  i3072.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i3073[4], i3072.m_SpriteState)
  i3072.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i3073[5], i3072.m_AnimationTriggers)
  i3072.m_Interactable = !!i3073[6]
  request.r(i3073[7], i3073[8], 0, i3072, 'm_TargetGraphic')
  return i3072
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i3074 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i3075 = data
  i3074.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3075[0], i3074.m_PersistentCalls)
  return i3074
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i3076 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i3077 = data
  var i3079 = i3077[0]
  var i3078 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i3079.length; i += 1) {
    i3078.add(request.d('UnityEngine.Events.PersistentCall', i3079[i + 0]));
  }
  i3076.m_Calls = i3078
  return i3076
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i3082 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i3083 = data
  request.r(i3083[0], i3083[1], 0, i3082, 'm_Target')
  i3082.m_TargetAssemblyTypeName = i3083[2]
  i3082.m_MethodName = i3083[3]
  i3082.m_Mode = i3083[4]
  i3082.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i3083[5], i3082.m_Arguments)
  i3082.m_CallState = i3083[6]
  return i3082
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i3084 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i3085 = data
  i3084.m_Mode = i3085[0]
  i3084.m_WrapAround = !!i3085[1]
  request.r(i3085[2], i3085[3], 0, i3084, 'm_SelectOnUp')
  request.r(i3085[4], i3085[5], 0, i3084, 'm_SelectOnDown')
  request.r(i3085[6], i3085[7], 0, i3084, 'm_SelectOnLeft')
  request.r(i3085[8], i3085[9], 0, i3084, 'm_SelectOnRight')
  return i3084
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i3086 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i3087 = data
  i3086.m_NormalColor = new pc.Color(i3087[0], i3087[1], i3087[2], i3087[3])
  i3086.m_HighlightedColor = new pc.Color(i3087[4], i3087[5], i3087[6], i3087[7])
  i3086.m_PressedColor = new pc.Color(i3087[8], i3087[9], i3087[10], i3087[11])
  i3086.m_SelectedColor = new pc.Color(i3087[12], i3087[13], i3087[14], i3087[15])
  i3086.m_DisabledColor = new pc.Color(i3087[16], i3087[17], i3087[18], i3087[19])
  i3086.m_ColorMultiplier = i3087[20]
  i3086.m_FadeDuration = i3087[21]
  return i3086
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i3088 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i3089 = data
  request.r(i3089[0], i3089[1], 0, i3088, 'm_HighlightedSprite')
  request.r(i3089[2], i3089[3], 0, i3088, 'm_PressedSprite')
  request.r(i3089[4], i3089[5], 0, i3088, 'm_SelectedSprite')
  request.r(i3089[6], i3089[7], 0, i3088, 'm_DisabledSprite')
  return i3088
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i3090 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i3091 = data
  i3090.m_NormalTrigger = i3091[0]
  i3090.m_HighlightedTrigger = i3091[1]
  i3090.m_PressedTrigger = i3091[2]
  i3090.m_SelectedTrigger = i3091[3]
  i3090.m_DisabledTrigger = i3091[4]
  return i3090
}

Deserializers["AudioManager"] = function (request, data, root) {
  var i3092 = root || request.c( 'AudioManager' )
  var i3093 = data
  request.r(i3093[0], i3093[1], 0, i3092, 'bgmSource')
  request.r(i3093[2], i3093[3], 0, i3092, 'bgmClip')
  request.r(i3093[4], i3093[5], 0, i3092, '_cashSource')
  request.r(i3093[6], i3093[7], 0, i3092, 'cashCollectClip')
  request.r(i3093[8], i3093[9], 0, i3092, '_servingSource')
  request.r(i3093[10], i3093[11], 0, i3092, 'servingClip')
  request.r(i3093[12], i3093[13], 0, i3092, '_unlockSource')
  request.r(i3093[14], i3093[15], 0, i3092, 'unlockClip')
  request.r(i3093[16], i3093[17], 0, i3092, '_treatmentSource')
  request.r(i3093[18], i3093[19], 0, i3092, 'treatmentCompleteClip')
  return i3092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i3094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i3095 = data
  request.r(i3095[0], i3095[1], 0, i3094, 'clip')
  request.r(i3095[2], i3095[3], 0, i3094, 'outputAudioMixerGroup')
  i3094.playOnAwake = !!i3095[4]
  i3094.loop = !!i3095[5]
  i3094.time = i3095[6]
  i3094.volume = i3095[7]
  i3094.pitch = i3095[8]
  i3094.enabled = !!i3095[9]
  return i3094
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i3096 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i3097 = data
  request.r(i3097[0], i3097[1], 0, i3096, 'm_FirstSelected')
  i3096.m_sendNavigationEvents = !!i3097[2]
  i3096.m_DragThreshold = i3097[3]
  return i3096
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i3098 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i3099 = data
  i3098.m_HorizontalAxis = i3099[0]
  i3098.m_VerticalAxis = i3099[1]
  i3098.m_SubmitButton = i3099[2]
  i3098.m_CancelButton = i3099[3]
  i3098.m_InputActionsPerSecond = i3099[4]
  i3098.m_RepeatDelay = i3099[5]
  i3098.m_ForceModuleActive = !!i3099[6]
  i3098.m_SendPointerHoverToParent = !!i3099[7]
  return i3098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i3100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i3101 = data
  i3100.ambientIntensity = i3101[0]
  i3100.reflectionIntensity = i3101[1]
  i3100.ambientMode = i3101[2]
  i3100.ambientLight = new pc.Color(i3101[3], i3101[4], i3101[5], i3101[6])
  i3100.ambientSkyColor = new pc.Color(i3101[7], i3101[8], i3101[9], i3101[10])
  i3100.ambientGroundColor = new pc.Color(i3101[11], i3101[12], i3101[13], i3101[14])
  i3100.ambientEquatorColor = new pc.Color(i3101[15], i3101[16], i3101[17], i3101[18])
  i3100.fogColor = new pc.Color(i3101[19], i3101[20], i3101[21], i3101[22])
  i3100.fogEndDistance = i3101[23]
  i3100.fogStartDistance = i3101[24]
  i3100.fogDensity = i3101[25]
  i3100.fog = !!i3101[26]
  request.r(i3101[27], i3101[28], 0, i3100, 'skybox')
  i3100.fogMode = i3101[29]
  var i3103 = i3101[30]
  var i3102 = []
  for(var i = 0; i < i3103.length; i += 1) {
    i3102.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i3103[i + 0]) );
  }
  i3100.lightmaps = i3102
  i3100.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i3101[31], i3100.lightProbes)
  i3100.lightmapsMode = i3101[32]
  i3100.mixedBakeMode = i3101[33]
  i3100.environmentLightingMode = i3101[34]
  i3100.ambientProbe = new pc.SphericalHarmonicsL2(i3101[35])
  request.r(i3101[36], i3101[37], 0, i3100, 'customReflection')
  request.r(i3101[38], i3101[39], 0, i3100, 'defaultReflection')
  i3100.defaultReflectionMode = i3101[40]
  i3100.defaultReflectionResolution = i3101[41]
  i3100.sunLightObjectId = i3101[42]
  i3100.pixelLightCount = i3101[43]
  i3100.defaultReflectionHDR = !!i3101[44]
  i3100.hasLightDataAsset = !!i3101[45]
  i3100.hasManualGenerate = !!i3101[46]
  return i3100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i3106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i3107 = data
  request.r(i3107[0], i3107[1], 0, i3106, 'lightmapColor')
  request.r(i3107[2], i3107[3], 0, i3106, 'lightmapDirection')
  request.r(i3107[4], i3107[5], 0, i3106, 'shadowMask')
  return i3106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i3108 = root || new UnityEngine.LightProbes()
  var i3109 = data
  return i3108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i3116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i3117 = data
  var i3119 = i3117[0]
  var i3118 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i3119.length; i += 1) {
    i3118.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i3119[i + 0]));
  }
  i3116.ShaderCompilationErrors = i3118
  i3116.name = i3117[1]
  i3116.guid = i3117[2]
  var i3121 = i3117[3]
  var i3120 = []
  for(var i = 0; i < i3121.length; i += 1) {
    i3120.push( i3121[i + 0] );
  }
  i3116.shaderDefinedKeywords = i3120
  var i3123 = i3117[4]
  var i3122 = []
  for(var i = 0; i < i3123.length; i += 1) {
    i3122.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i3123[i + 0]) );
  }
  i3116.passes = i3122
  var i3125 = i3117[5]
  var i3124 = []
  for(var i = 0; i < i3125.length; i += 1) {
    i3124.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i3125[i + 0]) );
  }
  i3116.usePasses = i3124
  var i3127 = i3117[6]
  var i3126 = []
  for(var i = 0; i < i3127.length; i += 1) {
    i3126.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i3127[i + 0]) );
  }
  i3116.defaultParameterValues = i3126
  request.r(i3117[7], i3117[8], 0, i3116, 'unityFallbackShader')
  i3116.readDepth = !!i3117[9]
  i3116.hasDepthOnlyPass = !!i3117[10]
  i3116.isCreatedByShaderGraph = !!i3117[11]
  i3116.disableBatching = !!i3117[12]
  i3116.compiled = !!i3117[13]
  return i3116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i3130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i3131 = data
  i3130.shaderName = i3131[0]
  i3130.errorMessage = i3131[1]
  return i3130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i3136 = root || new pc.UnityShaderPass()
  var i3137 = data
  i3136.id = i3137[0]
  i3136.subShaderIndex = i3137[1]
  i3136.name = i3137[2]
  i3136.passType = i3137[3]
  i3136.grabPassTextureName = i3137[4]
  i3136.usePass = !!i3137[5]
  i3136.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[6], i3136.zTest)
  i3136.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[7], i3136.zWrite)
  i3136.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[8], i3136.culling)
  i3136.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3137[9], i3136.blending)
  i3136.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3137[10], i3136.alphaBlending)
  i3136.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[11], i3136.colorWriteMask)
  i3136.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[12], i3136.offsetUnits)
  i3136.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[13], i3136.offsetFactor)
  i3136.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[14], i3136.stencilRef)
  i3136.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[15], i3136.stencilReadMask)
  i3136.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3137[16], i3136.stencilWriteMask)
  i3136.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3137[17], i3136.stencilOp)
  i3136.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3137[18], i3136.stencilOpFront)
  i3136.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3137[19], i3136.stencilOpBack)
  var i3139 = i3137[20]
  var i3138 = []
  for(var i = 0; i < i3139.length; i += 1) {
    i3138.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i3139[i + 0]) );
  }
  i3136.tags = i3138
  var i3141 = i3137[21]
  var i3140 = []
  for(var i = 0; i < i3141.length; i += 1) {
    i3140.push( i3141[i + 0] );
  }
  i3136.passDefinedKeywords = i3140
  var i3143 = i3137[22]
  var i3142 = []
  for(var i = 0; i < i3143.length; i += 1) {
    i3142.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i3143[i + 0]) );
  }
  i3136.passDefinedKeywordGroups = i3142
  var i3145 = i3137[23]
  var i3144 = []
  for(var i = 0; i < i3145.length; i += 1) {
    i3144.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3145[i + 0]) );
  }
  i3136.variants = i3144
  var i3147 = i3137[24]
  var i3146 = []
  for(var i = 0; i < i3147.length; i += 1) {
    i3146.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3147[i + 0]) );
  }
  i3136.excludedVariants = i3146
  i3136.hasDepthReader = !!i3137[25]
  return i3136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i3148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i3149 = data
  i3148.val = i3149[0]
  i3148.name = i3149[1]
  return i3148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i3150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i3151 = data
  i3150.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3151[0], i3150.src)
  i3150.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3151[1], i3150.dst)
  i3150.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3151[2], i3150.op)
  return i3150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i3152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i3153 = data
  i3152.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3153[0], i3152.pass)
  i3152.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3153[1], i3152.fail)
  i3152.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3153[2], i3152.zFail)
  i3152.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3153[3], i3152.comp)
  return i3152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i3156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i3157 = data
  i3156.name = i3157[0]
  i3156.value = i3157[1]
  return i3156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i3160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i3161 = data
  var i3163 = i3161[0]
  var i3162 = []
  for(var i = 0; i < i3163.length; i += 1) {
    i3162.push( i3163[i + 0] );
  }
  i3160.keywords = i3162
  i3160.hasDiscard = !!i3161[1]
  return i3160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i3166 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i3167 = data
  i3166.passId = i3167[0]
  i3166.subShaderIndex = i3167[1]
  var i3169 = i3167[2]
  var i3168 = []
  for(var i = 0; i < i3169.length; i += 1) {
    i3168.push( i3169[i + 0] );
  }
  i3166.keywords = i3168
  i3166.vertexProgram = i3167[3]
  i3166.fragmentProgram = i3167[4]
  i3166.exportedForWebGl2 = !!i3167[5]
  i3166.readDepth = !!i3167[6]
  return i3166
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i3172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i3173 = data
  request.r(i3173[0], i3173[1], 0, i3172, 'shader')
  i3172.pass = i3173[2]
  return i3172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i3176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i3177 = data
  i3176.name = i3177[0]
  i3176.type = i3177[1]
  i3176.value = new pc.Vec4( i3177[2], i3177[3], i3177[4], i3177[5] )
  i3176.textureValue = i3177[6]
  i3176.shaderPropertyFlag = i3177[7]
  return i3176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i3178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i3179 = data
  i3178.name = i3179[0]
  request.r(i3179[1], i3179[2], 0, i3178, 'texture')
  i3178.aabb = i3179[3]
  i3178.vertices = i3179[4]
  i3178.triangles = i3179[5]
  i3178.textureRect = UnityEngine.Rect.MinMaxRect(i3179[6], i3179[7], i3179[8], i3179[9])
  i3178.packedRect = UnityEngine.Rect.MinMaxRect(i3179[10], i3179[11], i3179[12], i3179[13])
  i3178.border = new pc.Vec4( i3179[14], i3179[15], i3179[16], i3179[17] )
  i3178.transparency = i3179[18]
  i3178.bounds = i3179[19]
  i3178.pixelsPerUnit = i3179[20]
  i3178.textureWidth = i3179[21]
  i3178.textureHeight = i3179[22]
  i3178.nativeSize = new pc.Vec2( i3179[23], i3179[24] )
  i3178.pivot = new pc.Vec2( i3179[25], i3179[26] )
  i3178.textureRectOffset = new pc.Vec2( i3179[27], i3179[28] )
  return i3178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i3180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i3181 = data
  i3180.name = i3181[0]
  return i3180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i3182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i3183 = data
  i3182.name = i3183[0]
  i3182.wrapMode = i3183[1]
  i3182.isLooping = !!i3183[2]
  i3182.length = i3183[3]
  var i3185 = i3183[4]
  var i3184 = []
  for(var i = 0; i < i3185.length; i += 1) {
    i3184.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i3185[i + 0]) );
  }
  i3182.curves = i3184
  var i3187 = i3183[5]
  var i3186 = []
  for(var i = 0; i < i3187.length; i += 1) {
    i3186.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i3187[i + 0]) );
  }
  i3182.events = i3186
  i3182.halfPrecision = !!i3183[6]
  i3182._frameRate = i3183[7]
  i3182.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i3183[8], i3182.localBounds)
  i3182.hasMuscleCurves = !!i3183[9]
  var i3189 = i3183[10]
  var i3188 = []
  for(var i = 0; i < i3189.length; i += 1) {
    i3188.push( i3189[i + 0] );
  }
  i3182.clipMuscleConstant = i3188
  i3182.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i3183[11], i3182.clipBindingConstant)
  return i3182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i3192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i3193 = data
  i3192.path = i3193[0]
  i3192.hash = i3193[1]
  i3192.componentType = i3193[2]
  i3192.property = i3193[3]
  i3192.keys = i3193[4]
  var i3195 = i3193[5]
  var i3194 = []
  for(var i = 0; i < i3195.length; i += 1) {
    i3194.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i3195[i + 0]) );
  }
  i3192.objectReferenceKeys = i3194
  return i3192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i3198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i3199 = data
  i3198.time = i3199[0]
  request.r(i3199[1], i3199[2], 0, i3198, 'value')
  return i3198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i3202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i3203 = data
  i3202.functionName = i3203[0]
  i3202.floatParameter = i3203[1]
  i3202.intParameter = i3203[2]
  i3202.stringParameter = i3203[3]
  request.r(i3203[4], i3203[5], 0, i3202, 'objectReferenceParameter')
  i3202.time = i3203[6]
  return i3202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i3204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i3205 = data
  i3204.center = new pc.Vec3( i3205[0], i3205[1], i3205[2] )
  i3204.extends = new pc.Vec3( i3205[3], i3205[4], i3205[5] )
  return i3204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i3208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i3209 = data
  var i3211 = i3209[0]
  var i3210 = []
  for(var i = 0; i < i3211.length; i += 1) {
    i3210.push( i3211[i + 0] );
  }
  i3208.genericBindings = i3210
  var i3213 = i3209[1]
  var i3212 = []
  for(var i = 0; i < i3213.length; i += 1) {
    i3212.push( i3213[i + 0] );
  }
  i3208.pptrCurveMapping = i3212
  return i3208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i3214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i3215 = data
  i3214.name = i3215[0]
  i3214.ascent = i3215[1]
  i3214.originalLineHeight = i3215[2]
  i3214.fontSize = i3215[3]
  var i3217 = i3215[4]
  var i3216 = []
  for(var i = 0; i < i3217.length; i += 1) {
    i3216.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i3217[i + 0]) );
  }
  i3214.characterInfo = i3216
  request.r(i3215[5], i3215[6], 0, i3214, 'texture')
  i3214.originalFontSize = i3215[7]
  return i3214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i3220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i3221 = data
  i3220.index = i3221[0]
  i3220.advance = i3221[1]
  i3220.bearing = i3221[2]
  i3220.glyphWidth = i3221[3]
  i3220.glyphHeight = i3221[4]
  i3220.minX = i3221[5]
  i3220.maxX = i3221[6]
  i3220.minY = i3221[7]
  i3220.maxY = i3221[8]
  i3220.uvBottomLeftX = i3221[9]
  i3220.uvBottomLeftY = i3221[10]
  i3220.uvBottomRightX = i3221[11]
  i3220.uvBottomRightY = i3221[12]
  i3220.uvTopLeftX = i3221[13]
  i3220.uvTopLeftY = i3221[14]
  i3220.uvTopRightX = i3221[15]
  i3220.uvTopRightY = i3221[16]
  return i3220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i3222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i3223 = data
  i3222.name = i3223[0]
  var i3225 = i3223[1]
  var i3224 = []
  for(var i = 0; i < i3225.length; i += 1) {
    i3224.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i3225[i + 0]) );
  }
  i3222.layers = i3224
  var i3227 = i3223[2]
  var i3226 = []
  for(var i = 0; i < i3227.length; i += 1) {
    i3226.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i3227[i + 0]) );
  }
  i3222.parameters = i3226
  i3222.animationClips = i3223[3]
  i3222.avatarUnsupported = i3223[4]
  return i3222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i3230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i3231 = data
  i3230.name = i3231[0]
  i3230.defaultWeight = i3231[1]
  i3230.blendingMode = i3231[2]
  i3230.avatarMask = i3231[3]
  i3230.syncedLayerIndex = i3231[4]
  i3230.syncedLayerAffectsTiming = !!i3231[5]
  i3230.syncedLayers = i3231[6]
  i3230.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i3231[7], i3230.stateMachine)
  return i3230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i3232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i3233 = data
  i3232.id = i3233[0]
  i3232.name = i3233[1]
  i3232.path = i3233[2]
  var i3235 = i3233[3]
  var i3234 = []
  for(var i = 0; i < i3235.length; i += 1) {
    i3234.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i3235[i + 0]) );
  }
  i3232.states = i3234
  var i3237 = i3233[4]
  var i3236 = []
  for(var i = 0; i < i3237.length; i += 1) {
    i3236.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i3237[i + 0]) );
  }
  i3232.machines = i3236
  var i3239 = i3233[5]
  var i3238 = []
  for(var i = 0; i < i3239.length; i += 1) {
    i3238.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i3239[i + 0]) );
  }
  i3232.entryStateTransitions = i3238
  var i3241 = i3233[6]
  var i3240 = []
  for(var i = 0; i < i3241.length; i += 1) {
    i3240.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i3241[i + 0]) );
  }
  i3232.exitStateTransitions = i3240
  var i3243 = i3233[7]
  var i3242 = []
  for(var i = 0; i < i3243.length; i += 1) {
    i3242.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i3243[i + 0]) );
  }
  i3232.anyStateTransitions = i3242
  i3232.defaultStateId = i3233[8]
  return i3232
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i3246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i3247 = data
  i3246.id = i3247[0]
  i3246.name = i3247[1]
  i3246.cycleOffset = i3247[2]
  i3246.cycleOffsetParameter = i3247[3]
  i3246.cycleOffsetParameterActive = !!i3247[4]
  i3246.mirror = !!i3247[5]
  i3246.mirrorParameter = i3247[6]
  i3246.mirrorParameterActive = !!i3247[7]
  i3246.motionId = i3247[8]
  i3246.nameHash = i3247[9]
  i3246.fullPathHash = i3247[10]
  i3246.speed = i3247[11]
  i3246.speedParameter = i3247[12]
  i3246.speedParameterActive = !!i3247[13]
  i3246.tag = i3247[14]
  i3246.tagHash = i3247[15]
  i3246.writeDefaultValues = !!i3247[16]
  var i3249 = i3247[17]
  var i3248 = []
  for(var i = 0; i < i3249.length; i += 2) {
  request.r(i3249[i + 0], i3249[i + 1], 2, i3248, '')
  }
  i3246.behaviours = i3248
  var i3251 = i3247[18]
  var i3250 = []
  for(var i = 0; i < i3251.length; i += 1) {
    i3250.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i3251[i + 0]) );
  }
  i3246.transitions = i3250
  return i3246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i3256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i3257 = data
  i3256.fullPath = i3257[0]
  i3256.canTransitionToSelf = !!i3257[1]
  i3256.duration = i3257[2]
  i3256.exitTime = i3257[3]
  i3256.hasExitTime = !!i3257[4]
  i3256.hasFixedDuration = !!i3257[5]
  i3256.interruptionSource = i3257[6]
  i3256.offset = i3257[7]
  i3256.orderedInterruption = !!i3257[8]
  i3256.destinationStateId = i3257[9]
  i3256.isExit = !!i3257[10]
  i3256.mute = !!i3257[11]
  i3256.solo = !!i3257[12]
  var i3259 = i3257[13]
  var i3258 = []
  for(var i = 0; i < i3259.length; i += 1) {
    i3258.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i3259[i + 0]) );
  }
  i3256.conditions = i3258
  return i3256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i3262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i3263 = data
  i3262.mode = i3263[0]
  i3262.parameter = i3263[1]
  i3262.threshold = i3263[2]
  return i3262
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i3268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i3269 = data
  i3268.destinationStateId = i3269[0]
  i3268.isExit = !!i3269[1]
  i3268.mute = !!i3269[2]
  i3268.solo = !!i3269[3]
  var i3271 = i3269[4]
  var i3270 = []
  for(var i = 0; i < i3271.length; i += 1) {
    i3270.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i3271[i + 0]) );
  }
  i3268.conditions = i3270
  return i3268
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i3274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i3275 = data
  i3274.defaultBool = !!i3275[0]
  i3274.defaultFloat = i3275[1]
  i3274.defaultInt = i3275[2]
  i3274.name = i3275[3]
  i3274.nameHash = i3275[4]
  i3274.type = i3275[5]
  return i3274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i3276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i3277 = data
  var i3279 = i3277[0]
  var i3278 = []
  for(var i = 0; i < i3279.length; i += 1) {
    i3278.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i3279[i + 0]) );
  }
  i3276.files = i3278
  i3276.componentToPrefabIds = i3277[1]
  return i3276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i3282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i3283 = data
  i3282.path = i3283[0]
  request.r(i3283[1], i3283[2], 0, i3282, 'unityObject')
  return i3282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i3284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i3285 = data
  var i3287 = i3285[0]
  var i3286 = []
  for(var i = 0; i < i3287.length; i += 1) {
    i3286.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i3287[i + 0]) );
  }
  i3284.scriptsExecutionOrder = i3286
  var i3289 = i3285[1]
  var i3288 = []
  for(var i = 0; i < i3289.length; i += 1) {
    i3288.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i3289[i + 0]) );
  }
  i3284.sortingLayers = i3288
  var i3291 = i3285[2]
  var i3290 = []
  for(var i = 0; i < i3291.length; i += 1) {
    i3290.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i3291[i + 0]) );
  }
  i3284.cullingLayers = i3290
  i3284.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i3285[3], i3284.timeSettings)
  i3284.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i3285[4], i3284.physicsSettings)
  i3284.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i3285[5], i3284.physics2DSettings)
  i3284.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3285[6], i3284.qualitySettings)
  i3284.enableRealtimeShadows = !!i3285[7]
  i3284.enableAutoInstancing = !!i3285[8]
  i3284.enableStaticBatching = !!i3285[9]
  i3284.enableDynamicBatching = !!i3285[10]
  i3284.usePreservativeDynamicBatching = !!i3285[11]
  i3284.lightmapEncodingQuality = i3285[12]
  i3284.desiredColorSpace = i3285[13]
  var i3293 = i3285[14]
  var i3292 = []
  for(var i = 0; i < i3293.length; i += 1) {
    i3292.push( i3293[i + 0] );
  }
  i3284.allTags = i3292
  return i3284
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i3296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i3297 = data
  i3296.name = i3297[0]
  i3296.value = i3297[1]
  return i3296
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i3300 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i3301 = data
  i3300.id = i3301[0]
  i3300.name = i3301[1]
  i3300.value = i3301[2]
  return i3300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i3304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i3305 = data
  i3304.id = i3305[0]
  i3304.name = i3305[1]
  return i3304
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i3306 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i3307 = data
  i3306.fixedDeltaTime = i3307[0]
  i3306.maximumDeltaTime = i3307[1]
  i3306.timeScale = i3307[2]
  i3306.maximumParticleTimestep = i3307[3]
  return i3306
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i3308 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i3309 = data
  i3308.gravity = new pc.Vec3( i3309[0], i3309[1], i3309[2] )
  i3308.defaultSolverIterations = i3309[3]
  i3308.bounceThreshold = i3309[4]
  i3308.autoSyncTransforms = !!i3309[5]
  i3308.autoSimulation = !!i3309[6]
  var i3311 = i3309[7]
  var i3310 = []
  for(var i = 0; i < i3311.length; i += 1) {
    i3310.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i3311[i + 0]) );
  }
  i3308.collisionMatrix = i3310
  return i3308
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i3314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i3315 = data
  i3314.enabled = !!i3315[0]
  i3314.layerId = i3315[1]
  i3314.otherLayerId = i3315[2]
  return i3314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i3316 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i3317 = data
  request.r(i3317[0], i3317[1], 0, i3316, 'material')
  i3316.gravity = new pc.Vec2( i3317[2], i3317[3] )
  i3316.positionIterations = i3317[4]
  i3316.velocityIterations = i3317[5]
  i3316.velocityThreshold = i3317[6]
  i3316.maxLinearCorrection = i3317[7]
  i3316.maxAngularCorrection = i3317[8]
  i3316.maxTranslationSpeed = i3317[9]
  i3316.maxRotationSpeed = i3317[10]
  i3316.baumgarteScale = i3317[11]
  i3316.baumgarteTOIScale = i3317[12]
  i3316.timeToSleep = i3317[13]
  i3316.linearSleepTolerance = i3317[14]
  i3316.angularSleepTolerance = i3317[15]
  i3316.defaultContactOffset = i3317[16]
  i3316.autoSimulation = !!i3317[17]
  i3316.queriesHitTriggers = !!i3317[18]
  i3316.queriesStartInColliders = !!i3317[19]
  i3316.callbacksOnDisable = !!i3317[20]
  i3316.reuseCollisionCallbacks = !!i3317[21]
  i3316.autoSyncTransforms = !!i3317[22]
  var i3319 = i3317[23]
  var i3318 = []
  for(var i = 0; i < i3319.length; i += 1) {
    i3318.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i3319[i + 0]) );
  }
  i3316.collisionMatrix = i3318
  return i3316
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i3322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i3323 = data
  i3322.enabled = !!i3323[0]
  i3322.layerId = i3323[1]
  i3322.otherLayerId = i3323[2]
  return i3322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i3324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i3325 = data
  var i3327 = i3325[0]
  var i3326 = []
  for(var i = 0; i < i3327.length; i += 1) {
    i3326.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3327[i + 0]) );
  }
  i3324.qualityLevels = i3326
  var i3329 = i3325[1]
  var i3328 = []
  for(var i = 0; i < i3329.length; i += 1) {
    i3328.push( i3329[i + 0] );
  }
  i3324.names = i3328
  i3324.shadows = i3325[2]
  i3324.anisotropicFiltering = i3325[3]
  i3324.antiAliasing = i3325[4]
  i3324.lodBias = i3325[5]
  i3324.shadowCascades = i3325[6]
  i3324.shadowDistance = i3325[7]
  i3324.shadowmaskMode = i3325[8]
  i3324.shadowProjection = i3325[9]
  i3324.shadowResolution = i3325[10]
  i3324.softParticles = !!i3325[11]
  i3324.softVegetation = !!i3325[12]
  i3324.activeColorSpace = i3325[13]
  i3324.desiredColorSpace = i3325[14]
  i3324.masterTextureLimit = i3325[15]
  i3324.maxQueuedFrames = i3325[16]
  i3324.particleRaycastBudget = i3325[17]
  i3324.pixelLightCount = i3325[18]
  i3324.realtimeReflectionProbes = !!i3325[19]
  i3324.shadowCascade2Split = i3325[20]
  i3324.shadowCascade4Split = new pc.Vec3( i3325[21], i3325[22], i3325[23] )
  i3324.streamingMipmapsActive = !!i3325[24]
  i3324.vSyncCount = i3325[25]
  i3324.asyncUploadBufferSize = i3325[26]
  i3324.asyncUploadTimeSlice = i3325[27]
  i3324.billboardsFaceCameraPosition = !!i3325[28]
  i3324.shadowNearPlaneOffset = i3325[29]
  i3324.streamingMipmapsMemoryBudget = i3325[30]
  i3324.maximumLODLevel = i3325[31]
  i3324.streamingMipmapsAddAllCameras = !!i3325[32]
  i3324.streamingMipmapsMaxLevelReduction = i3325[33]
  i3324.streamingMipmapsRenderersPerFrame = i3325[34]
  i3324.resolutionScalingFixedDPIFactor = i3325[35]
  i3324.streamingMipmapsMaxFileIORequests = i3325[36]
  i3324.currentQualityLevel = i3325[37]
  return i3324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i3332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i3333 = data
  i3332.name = i3333[0]
  var i3335 = i3333[1]
  var i3334 = []
  for(var i = 0; i < i3335.length; i += 1) {
    i3334.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i3335[i + 0]) );
  }
  i3332.tos = i3334
  var i3337 = i3333[2]
  var i3336 = []
  for(var i = 0; i < i3337.length; i += 1) {
    i3336.push( i3337[i + 0] );
  }
  i3332.constant = i3336
  i3332.isValid = !!i3333[3]
  i3332.isHuman = !!i3333[4]
  i3332.hasRootMotion = !!i3333[5]
  return i3332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i3340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i3341 = data
  i3340.hash = i3341[0]
  i3340.path = i3341[1]
  return i3340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i3344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i3345 = data
  i3344.weight = i3345[0]
  i3344.vertices = i3345[1]
  i3344.normals = i3345[2]
  i3344.tangents = i3345[3]
  return i3344
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i3346 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i3347 = data
  request.r(i3347[0], i3347[1], 0, i3346, 'm_ObjectArgument')
  i3346.m_ObjectArgumentAssemblyTypeName = i3347[2]
  i3346.m_IntArgument = i3347[3]
  i3346.m_FloatArgument = i3347[4]
  i3346.m_StringArgument = i3347[5]
  i3346.m_BoolArgument = !!i3347[6]
  return i3346
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"66":[67],"68":[67],"69":[67],"70":[67],"71":[67],"72":[67],"73":[53],"74":[8],"75":[7],"76":[7],"77":[7],"78":[7],"79":[7],"80":[7],"81":[82],"83":[82],"84":[82],"85":[82],"86":[82],"87":[82],"88":[82],"89":[82],"90":[82],"91":[82],"92":[82],"93":[82],"94":[82],"95":[8],"96":[5],"97":[98],"99":[98],"18":[17],"100":[17],"101":[21,17],"102":[5],"103":[21,17],"104":[17],"105":[17],"106":[5,17],"107":[17,21],"108":[17],"109":[17],"31":[18],"22":[21,17],"110":[17],"20":[18],"111":[17],"112":[17],"113":[17],"114":[17],"115":[17],"116":[17],"117":[17],"118":[17],"119":[17],"120":[21,17],"121":[17],"122":[17],"123":[17],"124":[17],"30":[21,17],"125":[17],"126":[62],"127":[62],"65":[62],"128":[62],"129":[8],"130":[8]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.Material","UnityEngine.Rigidbody","UnityEngine.Camera","UnityEngine.MonoBehaviour","CameraFollower","UnityEngine.AudioListener","UnityEngine.Light","BuildingAppearEffect","UnityEngine.GameObject","PreDoctorWaitingManager","UnityEngine.BoxCollider","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","ReceptionManager","PatientController","CashBundle","TutorialPanelController","UnityEngine.SpriteRenderer","BuildingUnlockManager","UnityEngine.UI.Text","UnityEngine.UI.GraphicRaycaster","UnityEngine.Font","PreEmergencyWaitingManager","DoorOpen","TreatmentAreaManager","UnityEngine.ParticleSystem","DoctorCounterManager","CapsuleManager","EmergencyRoomManager","EmergencyTreatmentAreaManager","RoomManager","FootstepParticleController","UnityEngine.CapsuleCollider","MedicineDeliveryManager","CharacterMovement","PlayableDynamicJoystick","PlayerAnimationController","UnityEngine.Animator","PlayerMedicinePanel","UnityEngine.CanvasGroup","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","UnityEngine.SkinnedMeshRenderer","ArrowFlowManager","UnityEngine.ParticleSystemRenderer","PatientAnimationController","GameManager","WalletManager","AudioManager","GameCompletionManager","UnityEngine.UI.Button","UnityEngine.EventSystems.EventSystem","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.79f1";

Deserializers.productName = "My project (1)";

Deserializers.lunaInitializationTime = "07/21/2026 16:51:37";

Deserializers.lunaDaysRunning = "19.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "Rehab_Final";

Deserializers.lunaAppID = "41319";

Deserializers.projectId = "497362e652d74ea40bd61cf20a79b26b";

Deserializers.packagesInfo = "com.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "True";

Deserializers.runtimeAnalysisExcludedClassesCount = "0";

Deserializers.runtimeAnalysisExcludedMethodsCount = "0";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, reflection, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.3D-Project";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "716f17ea-a163-45c1-89a2-352cff9ee6b9";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

