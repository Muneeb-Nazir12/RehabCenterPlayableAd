var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1650 = root || request.c( 'UnityEngine.JointSpring' )
  var i1651 = data
  i1650.spring = i1651[0]
  i1650.damper = i1651[1]
  i1650.targetPosition = i1651[2]
  return i1650
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1652 = root || request.c( 'UnityEngine.JointMotor' )
  var i1653 = data
  i1652.m_TargetVelocity = i1653[0]
  i1652.m_Force = i1653[1]
  i1652.m_FreeSpin = i1653[2]
  return i1652
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1654 = root || request.c( 'UnityEngine.JointLimits' )
  var i1655 = data
  i1654.m_Min = i1655[0]
  i1654.m_Max = i1655[1]
  i1654.m_Bounciness = i1655[2]
  i1654.m_BounceMinVelocity = i1655[3]
  i1654.m_ContactDistance = i1655[4]
  i1654.minBounce = i1655[5]
  i1654.maxBounce = i1655[6]
  return i1654
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1656 = root || request.c( 'UnityEngine.JointDrive' )
  var i1657 = data
  i1656.m_PositionSpring = i1657[0]
  i1656.m_PositionDamper = i1657[1]
  i1656.m_MaximumForce = i1657[2]
  i1656.m_UseAcceleration = i1657[3]
  return i1656
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1658 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1659 = data
  i1658.m_Spring = i1659[0]
  i1658.m_Damper = i1659[1]
  return i1658
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1660 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1661 = data
  i1660.m_Limit = i1661[0]
  i1660.m_Bounciness = i1661[1]
  i1660.m_ContactDistance = i1661[2]
  return i1660
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1662 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1663 = data
  i1662.m_ExtremumSlip = i1663[0]
  i1662.m_ExtremumValue = i1663[1]
  i1662.m_AsymptoteSlip = i1663[2]
  i1662.m_AsymptoteValue = i1663[3]
  i1662.m_Stiffness = i1663[4]
  return i1662
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1664 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1665 = data
  i1664.m_LowerAngle = i1665[0]
  i1664.m_UpperAngle = i1665[1]
  return i1664
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1666 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1667 = data
  i1666.m_MotorSpeed = i1667[0]
  i1666.m_MaximumMotorTorque = i1667[1]
  return i1666
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1668 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1669 = data
  i1668.m_DampingRatio = i1669[0]
  i1668.m_Frequency = i1669[1]
  i1668.m_Angle = i1669[2]
  return i1668
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1670 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1671 = data
  i1670.m_LowerTranslation = i1671[0]
  i1670.m_UpperTranslation = i1671[1]
  return i1670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1672 = root || new pc.UnityMaterial()
  var i1673 = data
  i1672.name = i1673[0]
  request.r(i1673[1], i1673[2], 0, i1672, 'shader')
  i1672.renderQueue = i1673[3]
  i1672.enableInstancing = !!i1673[4]
  var i1675 = i1673[5]
  var i1674 = []
  for(var i = 0; i < i1675.length; i += 1) {
    i1674.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1675[i + 0]) );
  }
  i1672.floatParameters = i1674
  var i1677 = i1673[6]
  var i1676 = []
  for(var i = 0; i < i1677.length; i += 1) {
    i1676.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1677[i + 0]) );
  }
  i1672.colorParameters = i1676
  var i1679 = i1673[7]
  var i1678 = []
  for(var i = 0; i < i1679.length; i += 1) {
    i1678.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1679[i + 0]) );
  }
  i1672.vectorParameters = i1678
  var i1681 = i1673[8]
  var i1680 = []
  for(var i = 0; i < i1681.length; i += 1) {
    i1680.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1681[i + 0]) );
  }
  i1672.textureParameters = i1680
  var i1683 = i1673[9]
  var i1682 = []
  for(var i = 0; i < i1683.length; i += 1) {
    i1682.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1683[i + 0]) );
  }
  i1672.materialFlags = i1682
  return i1672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1687 = data
  i1686.name = i1687[0]
  i1686.value = i1687[1]
  return i1686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1691 = data
  i1690.name = i1691[0]
  i1690.value = new pc.Color(i1691[1], i1691[2], i1691[3], i1691[4])
  return i1690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1695 = data
  i1694.name = i1695[0]
  i1694.value = new pc.Vec4( i1695[1], i1695[2], i1695[3], i1695[4] )
  return i1694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1699 = data
  i1698.name = i1699[0]
  request.r(i1699[1], i1699[2], 0, i1698, 'value')
  return i1698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1703 = data
  i1702.name = i1703[0]
  i1702.enabled = !!i1703[1]
  return i1702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1705 = data
  i1704.name = i1705[0]
  i1704.width = i1705[1]
  i1704.height = i1705[2]
  i1704.mipmapCount = i1705[3]
  i1704.anisoLevel = i1705[4]
  i1704.filterMode = i1705[5]
  i1704.hdr = !!i1705[6]
  i1704.format = i1705[7]
  i1704.wrapMode = i1705[8]
  i1704.alphaIsTransparency = !!i1705[9]
  i1704.alphaSource = i1705[10]
  i1704.graphicsFormat = i1705[11]
  i1704.sRGBTexture = !!i1705[12]
  i1704.desiredColorSpace = i1705[13]
  i1704.wrapU = i1705[14]
  i1704.wrapV = i1705[15]
  return i1704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i1706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i1707 = data
  i1706.name = i1707[0]
  i1706.halfPrecision = !!i1707[1]
  i1706.useSimplification = !!i1707[2]
  i1706.useUInt32IndexFormat = !!i1707[3]
  i1706.vertexCount = i1707[4]
  i1706.aabb = i1707[5]
  var i1709 = i1707[6]
  var i1708 = []
  for(var i = 0; i < i1709.length; i += 1) {
    i1708.push( !!i1709[i + 0] );
  }
  i1706.streams = i1708
  i1706.vertices = i1707[7]
  var i1711 = i1707[8]
  var i1710 = []
  for(var i = 0; i < i1711.length; i += 1) {
    i1710.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i1711[i + 0]) );
  }
  i1706.subMeshes = i1710
  var i1713 = i1707[9]
  var i1712 = []
  for(var i = 0; i < i1713.length; i += 16) {
    i1712.push( new pc.Mat4().setData(i1713[i + 0], i1713[i + 1], i1713[i + 2], i1713[i + 3],  i1713[i + 4], i1713[i + 5], i1713[i + 6], i1713[i + 7],  i1713[i + 8], i1713[i + 9], i1713[i + 10], i1713[i + 11],  i1713[i + 12], i1713[i + 13], i1713[i + 14], i1713[i + 15]) );
  }
  i1706.bindposes = i1712
  var i1715 = i1707[10]
  var i1714 = []
  for(var i = 0; i < i1715.length; i += 1) {
    i1714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i1715[i + 0]) );
  }
  i1706.blendShapes = i1714
  return i1706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i1720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i1721 = data
  i1720.triangles = i1721[0]
  return i1720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i1726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i1727 = data
  i1726.name = i1727[0]
  var i1729 = i1727[1]
  var i1728 = []
  for(var i = 0; i < i1729.length; i += 1) {
    i1728.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i1729[i + 0]) );
  }
  i1726.frames = i1728
  return i1726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i1730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i1731 = data
  i1730.position = new pc.Vec3( i1731[0], i1731[1], i1731[2] )
  i1730.scale = new pc.Vec3( i1731[3], i1731[4], i1731[5] )
  i1730.rotation = new pc.Quat(i1731[6], i1731[7], i1731[8], i1731[9])
  return i1730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i1732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i1733 = data
  request.r(i1733[0], i1733[1], 0, i1732, 'sharedMesh')
  return i1732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i1734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i1735 = data
  request.r(i1735[0], i1735[1], 0, i1734, 'additionalVertexStreams')
  i1734.enabled = !!i1735[2]
  request.r(i1735[3], i1735[4], 0, i1734, 'sharedMaterial')
  var i1737 = i1735[5]
  var i1736 = []
  for(var i = 0; i < i1737.length; i += 2) {
  request.r(i1737[i + 0], i1737[i + 1], 2, i1736, '')
  }
  i1734.sharedMaterials = i1736
  i1734.receiveShadows = !!i1735[6]
  i1734.shadowCastingMode = i1735[7]
  i1734.sortingLayerID = i1735[8]
  i1734.sortingOrder = i1735[9]
  i1734.lightmapIndex = i1735[10]
  i1734.lightmapSceneIndex = i1735[11]
  i1734.lightmapScaleOffset = new pc.Vec4( i1735[12], i1735[13], i1735[14], i1735[15] )
  i1734.lightProbeUsage = i1735[16]
  i1734.reflectionProbeUsage = i1735[17]
  return i1734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i1740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i1741 = data
  i1740.mass = i1741[0]
  i1740.drag = i1741[1]
  i1740.angularDrag = i1741[2]
  i1740.useGravity = !!i1741[3]
  i1740.isKinematic = !!i1741[4]
  i1740.constraints = i1741[5]
  i1740.maxAngularVelocity = i1741[6]
  i1740.collisionDetectionMode = i1741[7]
  i1740.interpolation = i1741[8]
  return i1740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1743 = data
  i1742.name = i1743[0]
  i1742.tagId = i1743[1]
  i1742.enabled = !!i1743[2]
  i1742.isStatic = !!i1743[3]
  i1742.layer = i1743[4]
  return i1742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1745 = data
  i1744.name = i1745[0]
  i1744.index = i1745[1]
  i1744.startup = !!i1745[2]
  return i1744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1746 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1747 = data
  i1746.aspect = i1747[0]
  i1746.orthographic = !!i1747[1]
  i1746.orthographicSize = i1747[2]
  i1746.backgroundColor = new pc.Color(i1747[3], i1747[4], i1747[5], i1747[6])
  i1746.nearClipPlane = i1747[7]
  i1746.farClipPlane = i1747[8]
  i1746.fieldOfView = i1747[9]
  i1746.depth = i1747[10]
  i1746.clearFlags = i1747[11]
  i1746.cullingMask = i1747[12]
  i1746.rect = i1747[13]
  request.r(i1747[14], i1747[15], 0, i1746, 'targetTexture')
  i1746.usePhysicalProperties = !!i1747[16]
  i1746.focalLength = i1747[17]
  i1746.sensorSize = new pc.Vec2( i1747[18], i1747[19] )
  i1746.lensShift = new pc.Vec2( i1747[20], i1747[21] )
  i1746.gateFit = i1747[22]
  i1746.commandBufferCount = i1747[23]
  i1746.cameraType = i1747[24]
  i1746.enabled = !!i1747[25]
  return i1746
}

Deserializers["CameraFollower"] = function (request, data, root) {
  var i1748 = root || request.c( 'CameraFollower' )
  var i1749 = data
  i1748.positionOffset = new pc.Vec3( i1749[0], i1749[1], i1749[2] )
  i1748.followSpeed = i1749[3]
  request.r(i1749[4], i1749[5], 0, i1748, 'character')
  i1748.focusMoveDuration = i1749[6]
  i1748.focusWaitDuration = i1749[7]
  i1748.returnMoveDuration = i1749[8]
  return i1748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i1750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i1751 = data
  i1750.type = i1751[0]
  i1750.color = new pc.Color(i1751[1], i1751[2], i1751[3], i1751[4])
  i1750.cullingMask = i1751[5]
  i1750.intensity = i1751[6]
  i1750.range = i1751[7]
  i1750.spotAngle = i1751[8]
  i1750.shadows = i1751[9]
  i1750.shadowNormalBias = i1751[10]
  i1750.shadowBias = i1751[11]
  i1750.shadowStrength = i1751[12]
  i1750.shadowResolution = i1751[13]
  i1750.lightmapBakeType = i1751[14]
  i1750.renderMode = i1751[15]
  request.r(i1751[16], i1751[17], 0, i1750, 'cookie')
  i1750.cookieSize = i1751[18]
  i1750.shadowNearPlane = i1751[19]
  i1750.occlusionMaskChannel = i1751[20]
  i1750.isBaked = !!i1751[21]
  i1750.mixedLightingMode = i1751[22]
  i1750.enabled = !!i1751[23]
  return i1750
}

Deserializers["BuildingAppearEffect"] = function (request, data, root) {
  var i1752 = root || request.c( 'BuildingAppearEffect' )
  var i1753 = data
  request.r(i1753[0], i1753[1], 0, i1752, 'building')
  i1752.duration = i1753[2]
  return i1752
}

Deserializers["PreDoctorWaitingManager"] = function (request, data, root) {
  var i1754 = root || request.c( 'PreDoctorWaitingManager' )
  var i1755 = data
  request.r(i1755[0], i1755[1], 0, i1754, 'lobbyStandPoint')
  request.r(i1755[2], i1755[3], 0, i1754, 'preDoctorWaypoint')
  request.r(i1755[4], i1755[5], 0, i1754, 'waitingChair')
  return i1754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i1756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i1757 = data
  i1756.center = new pc.Vec3( i1757[0], i1757[1], i1757[2] )
  i1756.size = new pc.Vec3( i1757[3], i1757[4], i1757[5] )
  i1756.enabled = !!i1757[6]
  i1756.isTrigger = !!i1757[7]
  request.r(i1757[8], i1757[9], 0, i1756, 'material')
  return i1756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1759 = data
  i1758.pivot = new pc.Vec2( i1759[0], i1759[1] )
  i1758.anchorMin = new pc.Vec2( i1759[2], i1759[3] )
  i1758.anchorMax = new pc.Vec2( i1759[4], i1759[5] )
  i1758.sizeDelta = new pc.Vec2( i1759[6], i1759[7] )
  i1758.anchoredPosition3D = new pc.Vec3( i1759[8], i1759[9], i1759[10] )
  i1758.rotation = new pc.Quat(i1759[11], i1759[12], i1759[13], i1759[14])
  i1758.scale = new pc.Vec3( i1759[15], i1759[16], i1759[17] )
  return i1758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1761 = data
  i1760.planeDistance = i1761[0]
  i1760.referencePixelsPerUnit = i1761[1]
  i1760.isFallbackOverlay = !!i1761[2]
  i1760.renderMode = i1761[3]
  i1760.renderOrder = i1761[4]
  i1760.sortingLayerName = i1761[5]
  i1760.sortingOrder = i1761[6]
  i1760.scaleFactor = i1761[7]
  request.r(i1761[8], i1761[9], 0, i1760, 'worldCamera')
  i1760.overrideSorting = !!i1761[10]
  i1760.pixelPerfect = !!i1761[11]
  i1760.targetDisplay = i1761[12]
  i1760.overridePixelPerfect = !!i1761[13]
  i1760.enabled = !!i1761[14]
  return i1760
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1762 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1763 = data
  i1762.m_UiScaleMode = i1763[0]
  i1762.m_ReferencePixelsPerUnit = i1763[1]
  i1762.m_ScaleFactor = i1763[2]
  i1762.m_ReferenceResolution = new pc.Vec2( i1763[3], i1763[4] )
  i1762.m_ScreenMatchMode = i1763[5]
  i1762.m_MatchWidthOrHeight = i1763[6]
  i1762.m_PhysicalUnit = i1763[7]
  i1762.m_FallbackScreenDPI = i1763[8]
  i1762.m_DefaultSpriteDPI = i1763[9]
  i1762.m_DynamicPixelsPerUnit = i1763[10]
  i1762.m_PresetInfoIsWorld = !!i1763[11]
  return i1762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1765 = data
  i1764.cullTransparentMesh = !!i1765[0]
  return i1764
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1766 = root || request.c( 'UnityEngine.UI.Image' )
  var i1767 = data
  request.r(i1767[0], i1767[1], 0, i1766, 'm_Sprite')
  i1766.m_Type = i1767[2]
  i1766.m_PreserveAspect = !!i1767[3]
  i1766.m_FillCenter = !!i1767[4]
  i1766.m_FillMethod = i1767[5]
  i1766.m_FillAmount = i1767[6]
  i1766.m_FillClockwise = !!i1767[7]
  i1766.m_FillOrigin = i1767[8]
  i1766.m_UseSpriteMesh = !!i1767[9]
  i1766.m_PixelsPerUnitMultiplier = i1767[10]
  request.r(i1767[11], i1767[12], 0, i1766, 'm_Material')
  i1766.m_Maskable = !!i1767[13]
  i1766.m_Color = new pc.Color(i1767[14], i1767[15], i1767[16], i1767[17])
  i1766.m_RaycastTarget = !!i1767[18]
  i1766.m_RaycastPadding = new pc.Vec4( i1767[19], i1767[20], i1767[21], i1767[22] )
  return i1766
}

Deserializers["ReceptionManager"] = function (request, data, root) {
  var i1768 = root || request.c( 'ReceptionManager' )
  var i1769 = data
  request.r(i1769[0], i1769[1], 0, i1768, 'greenCircle')
  request.r(i1769[2], i1769[3], 0, i1768, 'whiteCircle')
  request.r(i1769[4], i1769[5], 0, i1768, 'counterSpot')
  request.r(i1769[6], i1769[7], 0, i1768, 'patient1')
  request.r(i1769[8], i1769[9], 0, i1768, 'patient2')
  request.r(i1769[10], i1769[11], 0, i1768, 'progressFillImage')
  i1768.serveTime = i1769[12]
  request.r(i1769[13], i1769[14], 0, i1768, 'receptionCashBundle')
  request.r(i1769[15], i1769[16], 0, i1768, 'treatmentPanelController')
  return i1768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1770 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1771 = data
  i1770.color = new pc.Color(i1771[0], i1771[1], i1771[2], i1771[3])
  request.r(i1771[4], i1771[5], 0, i1770, 'sprite')
  i1770.flipX = !!i1771[6]
  i1770.flipY = !!i1771[7]
  i1770.drawMode = i1771[8]
  i1770.size = new pc.Vec2( i1771[9], i1771[10] )
  i1770.tileMode = i1771[11]
  i1770.adaptiveModeThreshold = i1771[12]
  i1770.maskInteraction = i1771[13]
  i1770.spriteSortPoint = i1771[14]
  i1770.enabled = !!i1771[15]
  request.r(i1771[16], i1771[17], 0, i1770, 'sharedMaterial')
  var i1773 = i1771[18]
  var i1772 = []
  for(var i = 0; i < i1773.length; i += 2) {
  request.r(i1773[i + 0], i1773[i + 1], 2, i1772, '')
  }
  i1770.sharedMaterials = i1772
  i1770.receiveShadows = !!i1771[19]
  i1770.shadowCastingMode = i1771[20]
  i1770.sortingLayerID = i1771[21]
  i1770.sortingOrder = i1771[22]
  i1770.lightmapIndex = i1771[23]
  i1770.lightmapSceneIndex = i1771[24]
  i1770.lightmapScaleOffset = new pc.Vec4( i1771[25], i1771[26], i1771[27], i1771[28] )
  i1770.lightProbeUsage = i1771[29]
  i1770.reflectionProbeUsage = i1771[30]
  return i1770
}

Deserializers["CashBundle"] = function (request, data, root) {
  var i1774 = root || request.c( 'CashBundle' )
  var i1775 = data
  i1774.cashValuePerRow = i1775[0]
  request.r(i1775[1], i1775[2], 0, i1774, 'player')
  request.r(i1775[3], i1775[4], 0, i1774, 'row1')
  request.r(i1775[5], i1775[6], 0, i1774, 'row2')
  return i1774
}

Deserializers["BuildingUnlockManager"] = function (request, data, root) {
  var i1776 = root || request.c( 'BuildingUnlockManager' )
  var i1777 = data
  request.r(i1777[0], i1777[1], 0, i1776, 'buildingAppearEffect')
  request.r(i1777[2], i1777[3], 0, i1776, 'cameraFocusPoint')
  i1776.unlockCost = i1777[4]
  i1776.drainRatePerSecond = i1777[5]
  request.r(i1777[6], i1777[7], 0, i1776, 'unlockPanel')
  request.r(i1777[8], i1777[9], 0, i1776, 'unlockCostText')
  request.r(i1777[10], i1777[11], 0, i1776, 'fillImage')
  request.r(i1777[12], i1777[13], 0, i1776, 'cashDropPrefab')
  request.r(i1777[14], i1777[15], 0, i1776, 'cashSpawnPoint')
  i1776.cashDropSpeed = i1777[16]
  i1776.cashSpawnInterval = i1777[17]
  i1776.cashPoolSize = i1777[18]
  var i1779 = i1777[19]
  var i1778 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1779.length; i += 2) {
  request.r(i1779[i + 0], i1779[i + 1], 1, i1778, '')
  }
  i1776.objectsToHideOnUnlock = i1778
  request.r(i1777[20], i1777[21], 0, i1776, 'greenCircle')
  request.r(i1777[22], i1777[23], 0, i1776, 'whiteCircle')
  i1776.notifyPreDoctorWaiting = !!i1777[24]
  i1776.notifyPreEmergencyWaiting = !!i1777[25]
  request.r(i1777[26], i1777[27], 0, i1776, 'cameraFollower')
  return i1776
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1782 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1783 = data
  i1782.m_IgnoreReversedGraphics = !!i1783[0]
  i1782.m_BlockingObjects = i1783[1]
  i1782.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1783[2] )
  return i1782
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1784 = root || request.c( 'UnityEngine.UI.Text' )
  var i1785 = data
  i1784.m_FontData = request.d('UnityEngine.UI.FontData', i1785[0], i1784.m_FontData)
  i1784.m_Text = i1785[1]
  request.r(i1785[2], i1785[3], 0, i1784, 'm_Material')
  i1784.m_Maskable = !!i1785[4]
  i1784.m_Color = new pc.Color(i1785[5], i1785[6], i1785[7], i1785[8])
  i1784.m_RaycastTarget = !!i1785[9]
  i1784.m_RaycastPadding = new pc.Vec4( i1785[10], i1785[11], i1785[12], i1785[13] )
  return i1784
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1786 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1787 = data
  request.r(i1787[0], i1787[1], 0, i1786, 'm_Font')
  i1786.m_FontSize = i1787[2]
  i1786.m_FontStyle = i1787[3]
  i1786.m_BestFit = !!i1787[4]
  i1786.m_MinSize = i1787[5]
  i1786.m_MaxSize = i1787[6]
  i1786.m_Alignment = i1787[7]
  i1786.m_AlignByGeometry = !!i1787[8]
  i1786.m_RichText = !!i1787[9]
  i1786.m_HorizontalOverflow = i1787[10]
  i1786.m_VerticalOverflow = i1787[11]
  i1786.m_LineSpacing = i1787[12]
  return i1786
}

Deserializers["PreEmergencyWaitingManager"] = function (request, data, root) {
  var i1788 = root || request.c( 'PreEmergencyWaitingManager' )
  var i1789 = data
  request.r(i1789[0], i1789[1], 0, i1788, 'lobbyStandPoint')
  request.r(i1789[2], i1789[3], 0, i1788, 'preEmergencyWaitingPoint')
  return i1788
}

Deserializers["DoorOpen"] = function (request, data, root) {
  var i1790 = root || request.c( 'DoorOpen' )
  var i1791 = data
  request.r(i1791[0], i1791[1], 0, i1790, 'doorObject')
  i1790.rotationAngle = i1791[2]
  return i1790
}

Deserializers["TreatmentAreaManager"] = function (request, data, root) {
  var i1792 = root || request.c( 'TreatmentAreaManager' )
  var i1793 = data
  i1792.playerInsideTrigger = !!i1793[0]
  request.r(i1793[1], i1793[2], 0, i1792, 'chairTarget')
  request.r(i1793[3], i1793[4], 0, i1792, 'areaTrigger')
  i1792.armProximityRadius = i1793[5]
  request.r(i1793[6], i1793[7], 0, i1792, 'capsulePanel')
  request.r(i1793[8], i1793[9], 0, i1792, 'treatmentVFX')
  i1792.vfxYOffset = i1793[10]
  request.r(i1793[11], i1793[12], 0, i1792, 'exitWaypoint0')
  request.r(i1793[13], i1793[14], 0, i1792, 'exitWaypoint1')
  request.r(i1793[15], i1793[16], 0, i1792, 'exitWaypoint2')
  return i1792
}

Deserializers["DoctorCounterManager"] = function (request, data, root) {
  var i1794 = root || request.c( 'DoctorCounterManager' )
  var i1795 = data
  request.r(i1795[0], i1795[1], 0, i1794, 'player')
  request.r(i1795[2], i1795[3], 0, i1794, 'wardUnlockObject')
  i1794.patientTreated = i1795[4]
  i1794.serveTime = i1795[5]
  request.r(i1795[6], i1795[7], 0, i1794, 'doctorTrigger')
  request.r(i1795[8], i1795[9], 0, i1794, 'greenCircle')
  request.r(i1795[10], i1795[11], 0, i1794, 'whiteCircle')
  request.r(i1795[12], i1795[13], 0, i1794, 'progressFillImage')
  request.r(i1795[14], i1795[15], 0, i1794, 'doctorCashBundle')
  request.r(i1795[16], i1795[17], 0, i1794, 'checkupChair')
  request.r(i1795[18], i1795[19], 0, i1794, 'treatmentChairPoint')
  request.r(i1795[20], i1795[21], 0, i1794, 'emergencyBuilding')
  request.r(i1795[22], i1795[23], 0, i1794, 'doctorRoomCashBundleTarget')
  return i1794
}

Deserializers["CapsuleManager"] = function (request, data, root) {
  var i1796 = root || request.c( 'CapsuleManager' )
  var i1797 = data
  request.r(i1797[0], i1797[1], 0, i1796, 'greenCircle')
  request.r(i1797[2], i1797[3], 0, i1796, 'whiteCircle')
  request.r(i1797[4], i1797[5], 0, i1796, 'rackSlot0')
  request.r(i1797[6], i1797[7], 0, i1796, 'rackSlot1')
  request.r(i1797[8], i1797[9], 0, i1796, 'pickupPanel')
  request.r(i1797[10], i1797[11], 0, i1796, 'pickupFill')
  i1796.pickupTime = i1797[12]
  request.r(i1797[13], i1797[14], 0, i1796, 'handSlot0')
  request.r(i1797[15], i1797[16], 0, i1796, 'handSlot1')
  return i1796
}

Deserializers["EmergencyRoomManager"] = function (request, data, root) {
  var i1798 = root || request.c( 'EmergencyRoomManager' )
  var i1799 = data
  request.r(i1799[0], i1799[1], 0, i1798, 'bed0Point1_DoctorRoom')
  request.r(i1799[2], i1799[3], 0, i1798, 'bed0Point2_EREntry')
  request.r(i1799[4], i1799[5], 0, i1798, 'bed0Point3')
  request.r(i1799[6], i1799[7], 0, i1798, 'bed0Point4_LayTarget')
  request.r(i1799[8], i1799[9], 0, i1798, 'bed0Point5_Abnormal')
  request.r(i1799[10], i1799[11], 0, i1798, 'bed0Point6_GetUp')
  request.r(i1799[12], i1799[13], 0, i1798, 'bed0Point7_EREntry')
  request.r(i1799[14], i1799[15], 0, i1798, 'bedTreatmentArea')
  i1798.bedSlotIndex = i1799[16]
  return i1798
}

Deserializers["EmergencyTreatmentAreaManager"] = function (request, data, root) {
  var i1800 = root || request.c( 'EmergencyTreatmentAreaManager' )
  var i1801 = data
  i1800.playerInsideTrigger = !!i1801[0]
  request.r(i1801[1], i1801[2], 0, i1800, 'player')
  request.r(i1801[3], i1801[4], 0, i1800, 'areaTrigger')
  request.r(i1801[5], i1801[6], 0, i1800, 'capsulePanel')
  i1800.armProximityRadius = i1801[7]
  request.r(i1801[8], i1801[9], 0, i1800, 'treatmentVFX')
  request.r(i1801[10], i1801[11], 0, i1800, 'bedTarget')
  i1800.vfxYOffset = i1801[12]
  i1800.deliveryAcceptDelay = i1801[13]
  return i1800
}

Deserializers["RoomManager"] = function (request, data, root) {
  var i1802 = root || request.c( 'RoomManager' )
  var i1803 = data
  i1802.roomName = i1803[0]
  var i1805 = i1803[1]
  var i1804 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.MonoBehaviour')))
  for(var i = 0; i < i1805.length; i += 2) {
  request.r(i1805[i + 0], i1805[i + 1], 1, i1804, '')
  }
  i1802.roomScripts = i1804
  var i1807 = i1803[2]
  var i1806 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Collider')))
  for(var i = 0; i < i1807.length; i += 2) {
  request.r(i1807[i + 0], i1807[i + 1], 1, i1806, '')
  }
  i1802.roomColliders = i1806
  request.r(i1803[3], i1803[4], 0, i1802, 'playerCollider')
  i1802.startActive = !!i1803[5]
  return i1802
}

Deserializers["FootstepParticleController"] = function (request, data, root) {
  var i1812 = root || request.c( 'FootstepParticleController' )
  var i1813 = data
  request.r(i1813[0], i1813[1], 0, i1812, 'footstepParticle')
  request.r(i1813[2], i1813[3], 0, i1812, '_movement')
  i1812.footstepInterval = i1813[4]
  i1812.footstepEmitCount = i1813[5]
  return i1812
}

Deserializers["CharacterMovement"] = function (request, data, root) {
  var i1814 = root || request.c( 'CharacterMovement' )
  var i1815 = data
  request.r(i1815[0], i1815[1], 0, i1814, 'joystick')
  request.r(i1815[2], i1815[3], 0, i1814, 'playerCamera')
  i1814.moveSpeed = i1815[4]
  i1814.rotationSpeed = i1815[5]
  i1814.canMove = !!i1815[6]
  request.r(i1815[7], i1815[8], 0, i1814, 'rb')
  i1814.movementThreshold = i1815[9]
  request.r(i1815[10], i1815[11], 0, i1814, '_footstep')
  return i1814
}

Deserializers["PlayerAnimationController"] = function (request, data, root) {
  var i1816 = root || request.c( 'PlayerAnimationController' )
  var i1817 = data
  request.r(i1817[0], i1817[1], 0, i1816, 'animator')
  request.r(i1817[2], i1817[3], 0, i1816, '_movement')
  i1816.idleTrigger = i1817[4]
  i1816.walkingTrigger = i1817[5]
  i1816.idleWithHoldingTrigger = i1817[6]
  i1816.runWithHoldingTrigger = i1817[7]
  return i1816
}

Deserializers["PlayerMedicinePanel"] = function (request, data, root) {
  var i1818 = root || request.c( 'PlayerMedicinePanel' )
  var i1819 = data
  request.r(i1819[0], i1819[1], 0, i1818, 'panelRoot')
  request.r(i1819[2], i1819[3], 0, i1818, 'canvasGroup')
  request.r(i1819[4], i1819[5], 0, i1818, 'fillImage')
  request.r(i1819[6], i1819[7], 0, i1818, 'counterText')
  request.r(i1819[8], i1819[9], 0, i1818, 'headAnchor')
  i1818.enableBillboard = !!i1819[10]
  i1818.billboardTiltX = i1819[11]
  i1818.postDeliveryLingerTime = i1819[12]
  return i1818
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i1820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i1821 = data
  i1820.center = new pc.Vec3( i1821[0], i1821[1], i1821[2] )
  i1820.radius = i1821[3]
  i1820.height = i1821[4]
  i1820.direction = i1821[5]
  i1820.enabled = !!i1821[6]
  i1820.isTrigger = !!i1821[7]
  request.r(i1821[8], i1821[9], 0, i1820, 'material')
  return i1820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1823 = data
  request.r(i1823[0], i1823[1], 0, i1822, 'animatorController')
  request.r(i1823[2], i1823[3], 0, i1822, 'avatar')
  i1822.updateMode = i1823[4]
  i1822.hasTransformHierarchy = !!i1823[5]
  i1822.applyRootMotion = !!i1823[6]
  var i1825 = i1823[7]
  var i1824 = []
  for(var i = 0; i < i1825.length; i += 2) {
  request.r(i1825[i + 0], i1825[i + 1], 2, i1824, '')
  }
  i1822.humanBones = i1824
  i1822.enabled = !!i1823[8]
  return i1822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i1828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i1829 = data
  request.r(i1829[0], i1829[1], 0, i1828, 'sharedMesh')
  var i1831 = i1829[2]
  var i1830 = []
  for(var i = 0; i < i1831.length; i += 2) {
  request.r(i1831[i + 0], i1831[i + 1], 2, i1830, '')
  }
  i1828.bones = i1830
  i1828.updateWhenOffscreen = !!i1829[3]
  i1828.localBounds = i1829[4]
  request.r(i1829[5], i1829[6], 0, i1828, 'rootBone')
  var i1833 = i1829[7]
  var i1832 = []
  for(var i = 0; i < i1833.length; i += 1) {
    i1832.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i1833[i + 0]) );
  }
  i1828.blendShapesWeights = i1832
  i1828.enabled = !!i1829[8]
  request.r(i1829[9], i1829[10], 0, i1828, 'sharedMaterial')
  var i1835 = i1829[11]
  var i1834 = []
  for(var i = 0; i < i1835.length; i += 2) {
  request.r(i1835[i + 0], i1835[i + 1], 2, i1834, '')
  }
  i1828.sharedMaterials = i1834
  i1828.receiveShadows = !!i1829[12]
  i1828.shadowCastingMode = i1829[13]
  i1828.sortingLayerID = i1829[14]
  i1828.sortingOrder = i1829[15]
  i1828.lightmapIndex = i1829[16]
  i1828.lightmapSceneIndex = i1829[17]
  i1828.lightmapScaleOffset = new pc.Vec4( i1829[18], i1829[19], i1829[20], i1829[21] )
  i1828.lightProbeUsage = i1829[22]
  i1828.reflectionProbeUsage = i1829[23]
  return i1828
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i1838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i1839 = data
  i1838.weight = i1839[0]
  return i1838
}

Deserializers["ArrowFlowManager"] = function (request, data, root) {
  var i1840 = root || request.c( 'ArrowFlowManager' )
  var i1841 = data
  i1840.currentState = i1841[0]
  request.r(i1841[1], i1841[2], 0, i1840, 'arrowObject')
  request.r(i1841[3], i1841[4], 0, i1840, 'playerTransform')
  i1840.distanceFromPlayer = i1841[5]
  i1840.heightOffset = i1841[6]
  i1840.modelRotationOffsetY = i1841[7]
  request.r(i1841[8], i1841[9], 0, i1840, 'receptionTarget')
  request.r(i1841[10], i1841[11], 0, i1840, 'cashBundleTarget')
  request.r(i1841[12], i1841[13], 0, i1840, 'unlockPointTarget')
  request.r(i1841[14], i1841[15], 0, i1840, 'emergencyUnlockPointTarget')
  request.r(i1841[16], i1841[17], 0, i1840, 'doctorRoomTarget')
  request.r(i1841[18], i1841[19], 0, i1840, 'capsuleCounterTarget')
  request.r(i1841[20], i1841[21], 0, i1840, 'emergencyCapsuleTarget')
  request.r(i1841[22], i1841[23], 0, i1840, 'emergencyBedTarget')
  request.r(i1841[24], i1841[25], 0, i1840, 'activeTreatmentChairTarget')
  request.r(i1841[26], i1841[27], 0, i1840, 'arrowRenderer')
  request.r(i1841[28], i1841[29], 0, i1840, 'messageText')
  return i1840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i1842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i1843 = data
  i1842.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i1843[0], i1842.main)
  i1842.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i1843[1], i1842.colorBySpeed)
  i1842.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i1843[2], i1842.colorOverLifetime)
  i1842.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i1843[3], i1842.emission)
  i1842.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i1843[4], i1842.rotationBySpeed)
  i1842.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i1843[5], i1842.rotationOverLifetime)
  i1842.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i1843[6], i1842.shape)
  i1842.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i1843[7], i1842.sizeBySpeed)
  i1842.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i1843[8], i1842.sizeOverLifetime)
  i1842.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i1843[9], i1842.textureSheetAnimation)
  i1842.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i1843[10], i1842.velocityOverLifetime)
  i1842.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i1843[11], i1842.noise)
  i1842.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i1843[12], i1842.inheritVelocity)
  i1842.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i1843[13], i1842.forceOverLifetime)
  i1842.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i1843[14], i1842.limitVelocityOverLifetime)
  i1842.useAutoRandomSeed = !!i1843[15]
  i1842.randomSeed = i1843[16]
  return i1842
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i1844 = root || new pc.ParticleSystemMain()
  var i1845 = data
  i1844.duration = i1845[0]
  i1844.loop = !!i1845[1]
  i1844.prewarm = !!i1845[2]
  i1844.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[3], i1844.startDelay)
  i1844.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[4], i1844.startLifetime)
  i1844.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[5], i1844.startSpeed)
  i1844.startSize3D = !!i1845[6]
  i1844.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[7], i1844.startSizeX)
  i1844.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[8], i1844.startSizeY)
  i1844.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[9], i1844.startSizeZ)
  i1844.startRotation3D = !!i1845[10]
  i1844.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[11], i1844.startRotationX)
  i1844.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[12], i1844.startRotationY)
  i1844.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[13], i1844.startRotationZ)
  i1844.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1845[14], i1844.startColor)
  i1844.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1845[15], i1844.gravityModifier)
  i1844.simulationSpace = i1845[16]
  request.r(i1845[17], i1845[18], 0, i1844, 'customSimulationSpace')
  i1844.simulationSpeed = i1845[19]
  i1844.useUnscaledTime = !!i1845[20]
  i1844.scalingMode = i1845[21]
  i1844.playOnAwake = !!i1845[22]
  i1844.maxParticles = i1845[23]
  i1844.emitterVelocityMode = i1845[24]
  i1844.stopAction = i1845[25]
  return i1844
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i1846 = root || new pc.MinMaxCurve()
  var i1847 = data
  i1846.mode = i1847[0]
  i1846.curveMin = new pc.AnimationCurve( { keys_flow: i1847[1] } )
  i1846.curveMax = new pc.AnimationCurve( { keys_flow: i1847[2] } )
  i1846.curveMultiplier = i1847[3]
  i1846.constantMin = i1847[4]
  i1846.constantMax = i1847[5]
  return i1846
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i1848 = root || new pc.MinMaxGradient()
  var i1849 = data
  i1848.mode = i1849[0]
  i1848.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1849[1], i1848.gradientMin)
  i1848.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1849[2], i1848.gradientMax)
  i1848.colorMin = new pc.Color(i1849[3], i1849[4], i1849[5], i1849[6])
  i1848.colorMax = new pc.Color(i1849[7], i1849[8], i1849[9], i1849[10])
  return i1848
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i1850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i1851 = data
  i1850.mode = i1851[0]
  var i1853 = i1851[1]
  var i1852 = []
  for(var i = 0; i < i1853.length; i += 1) {
    i1852.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i1853[i + 0]) );
  }
  i1850.colorKeys = i1852
  var i1855 = i1851[2]
  var i1854 = []
  for(var i = 0; i < i1855.length; i += 1) {
    i1854.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i1855[i + 0]) );
  }
  i1850.alphaKeys = i1854
  return i1850
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i1856 = root || new pc.ParticleSystemColorBySpeed()
  var i1857 = data
  i1856.enabled = !!i1857[0]
  i1856.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1857[1], i1856.color)
  i1856.range = new pc.Vec2( i1857[2], i1857[3] )
  return i1856
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i1860 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i1861 = data
  i1860.color = new pc.Color(i1861[0], i1861[1], i1861[2], i1861[3])
  i1860.time = i1861[4]
  return i1860
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i1864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i1865 = data
  i1864.alpha = i1865[0]
  i1864.time = i1865[1]
  return i1864
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i1866 = root || new pc.ParticleSystemColorOverLifetime()
  var i1867 = data
  i1866.enabled = !!i1867[0]
  i1866.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1867[1], i1866.color)
  return i1866
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i1868 = root || new pc.ParticleSystemEmitter()
  var i1869 = data
  i1868.enabled = !!i1869[0]
  i1868.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1869[1], i1868.rateOverTime)
  i1868.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1869[2], i1868.rateOverDistance)
  var i1871 = i1869[3]
  var i1870 = []
  for(var i = 0; i < i1871.length; i += 1) {
    i1870.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i1871[i + 0]) );
  }
  i1868.bursts = i1870
  return i1868
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i1874 = root || new pc.ParticleSystemBurst()
  var i1875 = data
  i1874.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1875[0], i1874.count)
  i1874.cycleCount = i1875[1]
  i1874.minCount = i1875[2]
  i1874.maxCount = i1875[3]
  i1874.repeatInterval = i1875[4]
  i1874.time = i1875[5]
  return i1874
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i1876 = root || new pc.ParticleSystemRotationBySpeed()
  var i1877 = data
  i1876.enabled = !!i1877[0]
  i1876.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[1], i1876.x)
  i1876.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[2], i1876.y)
  i1876.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1877[3], i1876.z)
  i1876.separateAxes = !!i1877[4]
  i1876.range = new pc.Vec2( i1877[5], i1877[6] )
  return i1876
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i1878 = root || new pc.ParticleSystemRotationOverLifetime()
  var i1879 = data
  i1878.enabled = !!i1879[0]
  i1878.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1879[1], i1878.x)
  i1878.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1879[2], i1878.y)
  i1878.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1879[3], i1878.z)
  i1878.separateAxes = !!i1879[4]
  return i1878
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i1880 = root || new pc.ParticleSystemShape()
  var i1881 = data
  i1880.enabled = !!i1881[0]
  i1880.shapeType = i1881[1]
  i1880.randomDirectionAmount = i1881[2]
  i1880.sphericalDirectionAmount = i1881[3]
  i1880.randomPositionAmount = i1881[4]
  i1880.alignToDirection = !!i1881[5]
  i1880.radius = i1881[6]
  i1880.radiusMode = i1881[7]
  i1880.radiusSpread = i1881[8]
  i1880.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1881[9], i1880.radiusSpeed)
  i1880.radiusThickness = i1881[10]
  i1880.angle = i1881[11]
  i1880.length = i1881[12]
  i1880.boxThickness = new pc.Vec3( i1881[13], i1881[14], i1881[15] )
  i1880.meshShapeType = i1881[16]
  request.r(i1881[17], i1881[18], 0, i1880, 'mesh')
  request.r(i1881[19], i1881[20], 0, i1880, 'meshRenderer')
  request.r(i1881[21], i1881[22], 0, i1880, 'skinnedMeshRenderer')
  i1880.useMeshMaterialIndex = !!i1881[23]
  i1880.meshMaterialIndex = i1881[24]
  i1880.useMeshColors = !!i1881[25]
  i1880.normalOffset = i1881[26]
  i1880.arc = i1881[27]
  i1880.arcMode = i1881[28]
  i1880.arcSpread = i1881[29]
  i1880.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1881[30], i1880.arcSpeed)
  i1880.donutRadius = i1881[31]
  i1880.position = new pc.Vec3( i1881[32], i1881[33], i1881[34] )
  i1880.rotation = new pc.Vec3( i1881[35], i1881[36], i1881[37] )
  i1880.scale = new pc.Vec3( i1881[38], i1881[39], i1881[40] )
  return i1880
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i1882 = root || new pc.ParticleSystemSizeBySpeed()
  var i1883 = data
  i1882.enabled = !!i1883[0]
  i1882.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1883[1], i1882.x)
  i1882.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1883[2], i1882.y)
  i1882.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1883[3], i1882.z)
  i1882.separateAxes = !!i1883[4]
  i1882.range = new pc.Vec2( i1883[5], i1883[6] )
  return i1882
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i1884 = root || new pc.ParticleSystemSizeOverLifetime()
  var i1885 = data
  i1884.enabled = !!i1885[0]
  i1884.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1885[1], i1884.x)
  i1884.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1885[2], i1884.y)
  i1884.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1885[3], i1884.z)
  i1884.separateAxes = !!i1885[4]
  return i1884
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i1886 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i1887 = data
  i1886.enabled = !!i1887[0]
  i1886.mode = i1887[1]
  i1886.animation = i1887[2]
  i1886.numTilesX = i1887[3]
  i1886.numTilesY = i1887[4]
  i1886.useRandomRow = !!i1887[5]
  i1886.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1887[6], i1886.frameOverTime)
  i1886.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1887[7], i1886.startFrame)
  i1886.cycleCount = i1887[8]
  i1886.rowIndex = i1887[9]
  i1886.flipU = i1887[10]
  i1886.flipV = i1887[11]
  i1886.spriteCount = i1887[12]
  var i1889 = i1887[13]
  var i1888 = []
  for(var i = 0; i < i1889.length; i += 2) {
  request.r(i1889[i + 0], i1889[i + 1], 2, i1888, '')
  }
  i1886.sprites = i1888
  return i1886
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i1892 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i1893 = data
  i1892.enabled = !!i1893[0]
  i1892.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[1], i1892.x)
  i1892.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[2], i1892.y)
  i1892.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[3], i1892.z)
  i1892.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[4], i1892.radial)
  i1892.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[5], i1892.speedModifier)
  i1892.space = i1893[6]
  i1892.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[7], i1892.orbitalX)
  i1892.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[8], i1892.orbitalY)
  i1892.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[9], i1892.orbitalZ)
  i1892.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[10], i1892.orbitalOffsetX)
  i1892.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[11], i1892.orbitalOffsetY)
  i1892.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1893[12], i1892.orbitalOffsetZ)
  return i1892
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i1894 = root || new pc.ParticleSystemNoise()
  var i1895 = data
  i1894.enabled = !!i1895[0]
  i1894.separateAxes = !!i1895[1]
  i1894.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[2], i1894.strengthX)
  i1894.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[3], i1894.strengthY)
  i1894.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[4], i1894.strengthZ)
  i1894.frequency = i1895[5]
  i1894.damping = !!i1895[6]
  i1894.octaveCount = i1895[7]
  i1894.octaveMultiplier = i1895[8]
  i1894.octaveScale = i1895[9]
  i1894.quality = i1895[10]
  i1894.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[11], i1894.scrollSpeed)
  i1894.scrollSpeedMultiplier = i1895[12]
  i1894.remapEnabled = !!i1895[13]
  i1894.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[14], i1894.remapX)
  i1894.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[15], i1894.remapY)
  i1894.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[16], i1894.remapZ)
  i1894.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[17], i1894.positionAmount)
  i1894.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[18], i1894.rotationAmount)
  i1894.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1895[19], i1894.sizeAmount)
  return i1894
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i1896 = root || new pc.ParticleSystemInheritVelocity()
  var i1897 = data
  i1896.enabled = !!i1897[0]
  i1896.mode = i1897[1]
  i1896.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1897[2], i1896.curve)
  return i1896
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i1898 = root || new pc.ParticleSystemForceOverLifetime()
  var i1899 = data
  i1898.enabled = !!i1899[0]
  i1898.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1899[1], i1898.x)
  i1898.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1899[2], i1898.y)
  i1898.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1899[3], i1898.z)
  i1898.space = i1899[4]
  i1898.randomized = !!i1899[5]
  return i1898
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i1900 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i1901 = data
  i1900.enabled = !!i1901[0]
  i1900.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1901[1], i1900.limit)
  i1900.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1901[2], i1900.limitX)
  i1900.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1901[3], i1900.limitY)
  i1900.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1901[4], i1900.limitZ)
  i1900.dampen = i1901[5]
  i1900.separateAxes = !!i1901[6]
  i1900.space = i1901[7]
  i1900.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1901[8], i1900.drag)
  i1900.multiplyDragByParticleSize = !!i1901[9]
  i1900.multiplyDragByParticleVelocity = !!i1901[10]
  return i1900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i1902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i1903 = data
  request.r(i1903[0], i1903[1], 0, i1902, 'mesh')
  i1902.meshCount = i1903[2]
  i1902.activeVertexStreamsCount = i1903[3]
  i1902.alignment = i1903[4]
  i1902.renderMode = i1903[5]
  i1902.sortMode = i1903[6]
  i1902.lengthScale = i1903[7]
  i1902.velocityScale = i1903[8]
  i1902.cameraVelocityScale = i1903[9]
  i1902.normalDirection = i1903[10]
  i1902.sortingFudge = i1903[11]
  i1902.minParticleSize = i1903[12]
  i1902.maxParticleSize = i1903[13]
  i1902.pivot = new pc.Vec3( i1903[14], i1903[15], i1903[16] )
  request.r(i1903[17], i1903[18], 0, i1902, 'trailMaterial')
  i1902.applyActiveColorSpace = !!i1903[19]
  i1902.enabled = !!i1903[20]
  request.r(i1903[21], i1903[22], 0, i1902, 'sharedMaterial')
  var i1905 = i1903[23]
  var i1904 = []
  for(var i = 0; i < i1905.length; i += 2) {
  request.r(i1905[i + 0], i1905[i + 1], 2, i1904, '')
  }
  i1902.sharedMaterials = i1904
  i1902.receiveShadows = !!i1903[24]
  i1902.shadowCastingMode = i1903[25]
  i1902.sortingLayerID = i1903[26]
  i1902.sortingOrder = i1903[27]
  i1902.lightmapIndex = i1903[28]
  i1902.lightmapSceneIndex = i1903[29]
  i1902.lightmapScaleOffset = new pc.Vec4( i1903[30], i1903[31], i1903[32], i1903[33] )
  i1902.lightProbeUsage = i1903[34]
  i1902.reflectionProbeUsage = i1903[35]
  return i1902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1907 = data
  i1906.m_Alpha = i1907[0]
  i1906.m_Interactable = !!i1907[1]
  i1906.m_BlocksRaycasts = !!i1907[2]
  i1906.m_IgnoreParentGroups = !!i1907[3]
  i1906.enabled = !!i1907[4]
  return i1906
}

Deserializers["PatientAnimationController"] = function (request, data, root) {
  var i1908 = root || request.c( 'PatientAnimationController' )
  var i1909 = data
  request.r(i1909[0], i1909[1], 0, i1908, 'animator')
  i1908.animStateParam = i1909[2]
  return i1908
}

Deserializers["PatientController"] = function (request, data, root) {
  var i1910 = root || request.c( 'PatientController' )
  var i1911 = data
  i1910.isEmergencyPatient = !!i1911[0]
  i1910.moveSpeed = i1911[1]
  i1910.exitMoveSpeed = i1911[2]
  i1910.rotationSpeed = i1911[3]
  request.r(i1911[4], i1911[5], 0, i1910, 'animationController')
  i1910.waitingChairYRotation = i1911[6]
  i1910.checkupChairYRotation = i1911[7]
  i1910.treatmentChairYRotation = i1911[8]
  i1910.preDoctorQueueYRotation = i1911[9]
  i1910.emergencyQueueYRotation = i1911[10]
  return i1910
}

Deserializers["MedicineDeliveryManager"] = function (request, data, root) {
  var i1912 = root || request.c( 'MedicineDeliveryManager' )
  var i1913 = data
  request.r(i1913[0], i1913[1], 0, i1912, 'treatmentArea')
  request.r(i1913[2], i1913[3], 0, i1912, 'emergencyBed')
  return i1912
}

Deserializers["GameManager"] = function (request, data, root) {
  var i1914 = root || request.c( 'GameManager' )
  var i1915 = data
  request.r(i1915[0], i1915[1], 0, i1914, 'wallet')
  request.r(i1915[2], i1915[3], 0, i1914, 'arrowFlow')
  request.r(i1915[4], i1915[5], 0, i1914, 'audioManager')
  request.r(i1915[6], i1915[7], 0, i1914, 'reception')
  request.r(i1915[8], i1915[9], 0, i1914, 'doctor')
  request.r(i1915[10], i1915[11], 0, i1914, 'medicineDelivery')
  request.r(i1915[12], i1915[13], 0, i1914, 'treatmentArea')
  request.r(i1915[14], i1915[15], 0, i1914, 'emergencyRoom')
  request.r(i1915[16], i1915[17], 0, i1914, 'preDoctorWaiting')
  request.r(i1915[18], i1915[19], 0, i1914, 'preEmergencyWaiting')
  request.r(i1915[20], i1915[21], 0, i1914, 'playerMedicinePanel')
  request.r(i1915[22], i1915[23], 0, i1914, 'playerAnimation')
  request.r(i1915[24], i1915[25], 0, i1914, 'tutorialPanel')
  request.r(i1915[26], i1915[27], 0, i1914, 'gameCompletion')
  request.r(i1915[28], i1915[29], 0, i1914, 'patient1')
  request.r(i1915[30], i1915[31], 0, i1914, 'patient2')
  request.r(i1915[32], i1915[33], 0, i1914, 'doctorUnlockManager')
  request.r(i1915[34], i1915[35], 0, i1914, 'emergencyUnlockManager')
  request.r(i1915[36], i1915[37], 0, i1914, 'normalCapsuleCounter')
  request.r(i1915[38], i1915[39], 0, i1914, 'emergencyCapsuleCounter')
  request.r(i1915[40], i1915[41], 0, i1914, 'patientAnimation1')
  request.r(i1915[42], i1915[43], 0, i1914, 'patientAnimation2')
  return i1914
}

Deserializers["TutorialPanelController"] = function (request, data, root) {
  var i1916 = root || request.c( 'TutorialPanelController' )
  var i1917 = data
  request.r(i1917[0], i1917[1], 0, i1916, 'panelRect')
  request.r(i1917[2], i1917[3], 0, i1916, 'canvasGroup')
  i1916.holdDuration = i1917[4]
  i1916.shiversDuration = i1917[5]
  i1916.shiverStrength = i1917[6]
  i1916.showOnFlowStateChange = !!i1917[7]
  return i1916
}

Deserializers["GameCompletionManager"] = function (request, data, root) {
  var i1918 = root || request.c( 'GameCompletionManager' )
  var i1919 = data
  request.r(i1919[0], i1919[1], 0, i1918, 'completionPanel')
  request.r(i1919[2], i1919[3], 0, i1918, 'installButton')
  request.r(i1919[4], i1919[5], 0, i1918, 'eventSystem')
  return i1918
}

Deserializers["PlayableDynamicJoystick"] = function (request, data, root) {
  var i1920 = root || request.c( 'PlayableDynamicJoystick' )
  var i1921 = data
  i1920.deadZone = i1921[0]
  i1920.handleRange = i1921[1]
  request.r(i1921[2], i1921[3], 0, i1920, 'background')
  request.r(i1921[4], i1921[5], 0, i1920, 'joystickHandle')
  i1920.axisOptions = i1921[6]
  i1920.maxRadius = i1921[7]
  i1920.invertHorizontal = !!i1921[8]
  i1920.invertVertical = !!i1921[9]
  return i1920
}

Deserializers["WalletManager"] = function (request, data, root) {
  var i1922 = root || request.c( 'WalletManager' )
  var i1923 = data
  request.r(i1923[0], i1923[1], 0, i1922, 'xpText')
  request.r(i1923[2], i1923[3], 0, i1922, 'moneyText')
  return i1922
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1924 = root || request.c( 'UnityEngine.UI.Button' )
  var i1925 = data
  i1924.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1925[0], i1924.m_OnClick)
  i1924.m_Navigation = request.d('UnityEngine.UI.Navigation', i1925[1], i1924.m_Navigation)
  i1924.m_Transition = i1925[2]
  i1924.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1925[3], i1924.m_Colors)
  i1924.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1925[4], i1924.m_SpriteState)
  i1924.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1925[5], i1924.m_AnimationTriggers)
  i1924.m_Interactable = !!i1925[6]
  request.r(i1925[7], i1925[8], 0, i1924, 'm_TargetGraphic')
  return i1924
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1926 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1927 = data
  i1926.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1927[0], i1926.m_PersistentCalls)
  return i1926
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1928 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1929 = data
  var i1931 = i1929[0]
  var i1930 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1931.length; i += 1) {
    i1930.add(request.d('UnityEngine.Events.PersistentCall', i1931[i + 0]));
  }
  i1928.m_Calls = i1930
  return i1928
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1934 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1935 = data
  request.r(i1935[0], i1935[1], 0, i1934, 'm_Target')
  i1934.m_TargetAssemblyTypeName = i1935[2]
  i1934.m_MethodName = i1935[3]
  i1934.m_Mode = i1935[4]
  i1934.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1935[5], i1934.m_Arguments)
  i1934.m_CallState = i1935[6]
  return i1934
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1936 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1937 = data
  i1936.m_Mode = i1937[0]
  i1936.m_WrapAround = !!i1937[1]
  request.r(i1937[2], i1937[3], 0, i1936, 'm_SelectOnUp')
  request.r(i1937[4], i1937[5], 0, i1936, 'm_SelectOnDown')
  request.r(i1937[6], i1937[7], 0, i1936, 'm_SelectOnLeft')
  request.r(i1937[8], i1937[9], 0, i1936, 'm_SelectOnRight')
  return i1936
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1938 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1939 = data
  i1938.m_NormalColor = new pc.Color(i1939[0], i1939[1], i1939[2], i1939[3])
  i1938.m_HighlightedColor = new pc.Color(i1939[4], i1939[5], i1939[6], i1939[7])
  i1938.m_PressedColor = new pc.Color(i1939[8], i1939[9], i1939[10], i1939[11])
  i1938.m_SelectedColor = new pc.Color(i1939[12], i1939[13], i1939[14], i1939[15])
  i1938.m_DisabledColor = new pc.Color(i1939[16], i1939[17], i1939[18], i1939[19])
  i1938.m_ColorMultiplier = i1939[20]
  i1938.m_FadeDuration = i1939[21]
  return i1938
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1940 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1941 = data
  request.r(i1941[0], i1941[1], 0, i1940, 'm_HighlightedSprite')
  request.r(i1941[2], i1941[3], 0, i1940, 'm_PressedSprite')
  request.r(i1941[4], i1941[5], 0, i1940, 'm_SelectedSprite')
  request.r(i1941[6], i1941[7], 0, i1940, 'm_DisabledSprite')
  return i1940
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1942 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1943 = data
  i1942.m_NormalTrigger = i1943[0]
  i1942.m_HighlightedTrigger = i1943[1]
  i1942.m_PressedTrigger = i1943[2]
  i1942.m_SelectedTrigger = i1943[3]
  i1942.m_DisabledTrigger = i1943[4]
  return i1942
}

Deserializers["AudioManager"] = function (request, data, root) {
  var i1944 = root || request.c( 'AudioManager' )
  var i1945 = data
  request.r(i1945[0], i1945[1], 0, i1944, 'bgmSource')
  request.r(i1945[2], i1945[3], 0, i1944, 'bgmClip')
  request.r(i1945[4], i1945[5], 0, i1944, '_cashSource')
  request.r(i1945[6], i1945[7], 0, i1944, 'cashCollectClip')
  request.r(i1945[8], i1945[9], 0, i1944, '_servingSource')
  request.r(i1945[10], i1945[11], 0, i1944, 'servingClip')
  request.r(i1945[12], i1945[13], 0, i1944, '_unlockSource')
  request.r(i1945[14], i1945[15], 0, i1944, 'unlockClip')
  request.r(i1945[16], i1945[17], 0, i1944, '_treatmentSource')
  request.r(i1945[18], i1945[19], 0, i1944, 'treatmentCompleteClip')
  return i1944
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1947 = data
  request.r(i1947[0], i1947[1], 0, i1946, 'clip')
  request.r(i1947[2], i1947[3], 0, i1946, 'outputAudioMixerGroup')
  i1946.playOnAwake = !!i1947[4]
  i1946.loop = !!i1947[5]
  i1946.time = i1947[6]
  i1946.volume = i1947[7]
  i1946.pitch = i1947[8]
  i1946.enabled = !!i1947[9]
  return i1946
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1948 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1949 = data
  request.r(i1949[0], i1949[1], 0, i1948, 'm_FirstSelected')
  i1948.m_sendNavigationEvents = !!i1949[2]
  i1948.m_DragThreshold = i1949[3]
  return i1948
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1950 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1951 = data
  i1950.m_HorizontalAxis = i1951[0]
  i1950.m_VerticalAxis = i1951[1]
  i1950.m_SubmitButton = i1951[2]
  i1950.m_CancelButton = i1951[3]
  i1950.m_InputActionsPerSecond = i1951[4]
  i1950.m_RepeatDelay = i1951[5]
  i1950.m_ForceModuleActive = !!i1951[6]
  i1950.m_SendPointerHoverToParent = !!i1951[7]
  return i1950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1953 = data
  i1952.ambientIntensity = i1953[0]
  i1952.reflectionIntensity = i1953[1]
  i1952.ambientMode = i1953[2]
  i1952.ambientLight = new pc.Color(i1953[3], i1953[4], i1953[5], i1953[6])
  i1952.ambientSkyColor = new pc.Color(i1953[7], i1953[8], i1953[9], i1953[10])
  i1952.ambientGroundColor = new pc.Color(i1953[11], i1953[12], i1953[13], i1953[14])
  i1952.ambientEquatorColor = new pc.Color(i1953[15], i1953[16], i1953[17], i1953[18])
  i1952.fogColor = new pc.Color(i1953[19], i1953[20], i1953[21], i1953[22])
  i1952.fogEndDistance = i1953[23]
  i1952.fogStartDistance = i1953[24]
  i1952.fogDensity = i1953[25]
  i1952.fog = !!i1953[26]
  request.r(i1953[27], i1953[28], 0, i1952, 'skybox')
  i1952.fogMode = i1953[29]
  var i1955 = i1953[30]
  var i1954 = []
  for(var i = 0; i < i1955.length; i += 1) {
    i1954.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1955[i + 0]) );
  }
  i1952.lightmaps = i1954
  i1952.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1953[31], i1952.lightProbes)
  i1952.lightmapsMode = i1953[32]
  i1952.mixedBakeMode = i1953[33]
  i1952.environmentLightingMode = i1953[34]
  i1952.ambientProbe = new pc.SphericalHarmonicsL2(i1953[35])
  request.r(i1953[36], i1953[37], 0, i1952, 'customReflection')
  request.r(i1953[38], i1953[39], 0, i1952, 'defaultReflection')
  i1952.defaultReflectionMode = i1953[40]
  i1952.defaultReflectionResolution = i1953[41]
  i1952.sunLightObjectId = i1953[42]
  i1952.pixelLightCount = i1953[43]
  i1952.defaultReflectionHDR = !!i1953[44]
  i1952.hasLightDataAsset = !!i1953[45]
  i1952.hasManualGenerate = !!i1953[46]
  return i1952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1959 = data
  request.r(i1959[0], i1959[1], 0, i1958, 'lightmapColor')
  request.r(i1959[2], i1959[3], 0, i1958, 'lightmapDirection')
  request.r(i1959[4], i1959[5], 0, i1958, 'shadowMask')
  return i1958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1960 = root || new UnityEngine.LightProbes()
  var i1961 = data
  return i1960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1969 = data
  var i1971 = i1969[0]
  var i1970 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1971.length; i += 1) {
    i1970.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1971[i + 0]));
  }
  i1968.ShaderCompilationErrors = i1970
  i1968.name = i1969[1]
  i1968.guid = i1969[2]
  var i1973 = i1969[3]
  var i1972 = []
  for(var i = 0; i < i1973.length; i += 1) {
    i1972.push( i1973[i + 0] );
  }
  i1968.shaderDefinedKeywords = i1972
  var i1975 = i1969[4]
  var i1974 = []
  for(var i = 0; i < i1975.length; i += 1) {
    i1974.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1975[i + 0]) );
  }
  i1968.passes = i1974
  var i1977 = i1969[5]
  var i1976 = []
  for(var i = 0; i < i1977.length; i += 1) {
    i1976.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1977[i + 0]) );
  }
  i1968.usePasses = i1976
  var i1979 = i1969[6]
  var i1978 = []
  for(var i = 0; i < i1979.length; i += 1) {
    i1978.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1979[i + 0]) );
  }
  i1968.defaultParameterValues = i1978
  request.r(i1969[7], i1969[8], 0, i1968, 'unityFallbackShader')
  i1968.readDepth = !!i1969[9]
  i1968.hasDepthOnlyPass = !!i1969[10]
  i1968.isCreatedByShaderGraph = !!i1969[11]
  i1968.disableBatching = !!i1969[12]
  i1968.compiled = !!i1969[13]
  return i1968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1983 = data
  i1982.shaderName = i1983[0]
  i1982.errorMessage = i1983[1]
  return i1982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1988 = root || new pc.UnityShaderPass()
  var i1989 = data
  i1988.id = i1989[0]
  i1988.subShaderIndex = i1989[1]
  i1988.name = i1989[2]
  i1988.passType = i1989[3]
  i1988.grabPassTextureName = i1989[4]
  i1988.usePass = !!i1989[5]
  i1988.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[6], i1988.zTest)
  i1988.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[7], i1988.zWrite)
  i1988.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[8], i1988.culling)
  i1988.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1989[9], i1988.blending)
  i1988.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1989[10], i1988.alphaBlending)
  i1988.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[11], i1988.colorWriteMask)
  i1988.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[12], i1988.offsetUnits)
  i1988.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[13], i1988.offsetFactor)
  i1988.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[14], i1988.stencilRef)
  i1988.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[15], i1988.stencilReadMask)
  i1988.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1989[16], i1988.stencilWriteMask)
  i1988.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1989[17], i1988.stencilOp)
  i1988.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1989[18], i1988.stencilOpFront)
  i1988.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1989[19], i1988.stencilOpBack)
  var i1991 = i1989[20]
  var i1990 = []
  for(var i = 0; i < i1991.length; i += 1) {
    i1990.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1991[i + 0]) );
  }
  i1988.tags = i1990
  var i1993 = i1989[21]
  var i1992 = []
  for(var i = 0; i < i1993.length; i += 1) {
    i1992.push( i1993[i + 0] );
  }
  i1988.passDefinedKeywords = i1992
  var i1995 = i1989[22]
  var i1994 = []
  for(var i = 0; i < i1995.length; i += 1) {
    i1994.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1995[i + 0]) );
  }
  i1988.passDefinedKeywordGroups = i1994
  var i1997 = i1989[23]
  var i1996 = []
  for(var i = 0; i < i1997.length; i += 1) {
    i1996.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1997[i + 0]) );
  }
  i1988.variants = i1996
  var i1999 = i1989[24]
  var i1998 = []
  for(var i = 0; i < i1999.length; i += 1) {
    i1998.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1999[i + 0]) );
  }
  i1988.excludedVariants = i1998
  i1988.hasDepthReader = !!i1989[25]
  return i1988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2001 = data
  i2000.val = i2001[0]
  i2000.name = i2001[1]
  return i2000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2003 = data
  i2002.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2003[0], i2002.src)
  i2002.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2003[1], i2002.dst)
  i2002.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2003[2], i2002.op)
  return i2002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2005 = data
  i2004.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2005[0], i2004.pass)
  i2004.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2005[1], i2004.fail)
  i2004.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2005[2], i2004.zFail)
  i2004.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2005[3], i2004.comp)
  return i2004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2009 = data
  i2008.name = i2009[0]
  i2008.value = i2009[1]
  return i2008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2013 = data
  var i2015 = i2013[0]
  var i2014 = []
  for(var i = 0; i < i2015.length; i += 1) {
    i2014.push( i2015[i + 0] );
  }
  i2012.keywords = i2014
  i2012.hasDiscard = !!i2013[1]
  return i2012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2019 = data
  i2018.passId = i2019[0]
  i2018.subShaderIndex = i2019[1]
  var i2021 = i2019[2]
  var i2020 = []
  for(var i = 0; i < i2021.length; i += 1) {
    i2020.push( i2021[i + 0] );
  }
  i2018.keywords = i2020
  i2018.vertexProgram = i2019[3]
  i2018.fragmentProgram = i2019[4]
  i2018.exportedForWebGl2 = !!i2019[5]
  i2018.readDepth = !!i2019[6]
  return i2018
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2024 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2025 = data
  request.r(i2025[0], i2025[1], 0, i2024, 'shader')
  i2024.pass = i2025[2]
  return i2024
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2028 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2029 = data
  i2028.name = i2029[0]
  i2028.type = i2029[1]
  i2028.value = new pc.Vec4( i2029[2], i2029[3], i2029[4], i2029[5] )
  i2028.textureValue = i2029[6]
  i2028.shaderPropertyFlag = i2029[7]
  return i2028
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2031 = data
  i2030.name = i2031[0]
  request.r(i2031[1], i2031[2], 0, i2030, 'texture')
  i2030.aabb = i2031[3]
  i2030.vertices = i2031[4]
  i2030.triangles = i2031[5]
  i2030.textureRect = UnityEngine.Rect.MinMaxRect(i2031[6], i2031[7], i2031[8], i2031[9])
  i2030.packedRect = UnityEngine.Rect.MinMaxRect(i2031[10], i2031[11], i2031[12], i2031[13])
  i2030.border = new pc.Vec4( i2031[14], i2031[15], i2031[16], i2031[17] )
  i2030.transparency = i2031[18]
  i2030.bounds = i2031[19]
  i2030.pixelsPerUnit = i2031[20]
  i2030.textureWidth = i2031[21]
  i2030.textureHeight = i2031[22]
  i2030.nativeSize = new pc.Vec2( i2031[23], i2031[24] )
  i2030.pivot = new pc.Vec2( i2031[25], i2031[26] )
  i2030.textureRectOffset = new pc.Vec2( i2031[27], i2031[28] )
  return i2030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2033 = data
  i2032.name = i2033[0]
  return i2032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2035 = data
  i2034.name = i2035[0]
  i2034.wrapMode = i2035[1]
  i2034.isLooping = !!i2035[2]
  i2034.length = i2035[3]
  var i2037 = i2035[4]
  var i2036 = []
  for(var i = 0; i < i2037.length; i += 1) {
    i2036.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2037[i + 0]) );
  }
  i2034.curves = i2036
  var i2039 = i2035[5]
  var i2038 = []
  for(var i = 0; i < i2039.length; i += 1) {
    i2038.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2039[i + 0]) );
  }
  i2034.events = i2038
  i2034.halfPrecision = !!i2035[6]
  i2034._frameRate = i2035[7]
  i2034.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2035[8], i2034.localBounds)
  i2034.hasMuscleCurves = !!i2035[9]
  var i2041 = i2035[10]
  var i2040 = []
  for(var i = 0; i < i2041.length; i += 1) {
    i2040.push( i2041[i + 0] );
  }
  i2034.clipMuscleConstant = i2040
  i2034.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2035[11], i2034.clipBindingConstant)
  return i2034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2044 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2045 = data
  i2044.path = i2045[0]
  i2044.hash = i2045[1]
  i2044.componentType = i2045[2]
  i2044.property = i2045[3]
  i2044.keys = i2045[4]
  var i2047 = i2045[5]
  var i2046 = []
  for(var i = 0; i < i2047.length; i += 1) {
    i2046.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2047[i + 0]) );
  }
  i2044.objectReferenceKeys = i2046
  return i2044
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2051 = data
  i2050.time = i2051[0]
  request.r(i2051[1], i2051[2], 0, i2050, 'value')
  return i2050
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2055 = data
  i2054.functionName = i2055[0]
  i2054.floatParameter = i2055[1]
  i2054.intParameter = i2055[2]
  i2054.stringParameter = i2055[3]
  request.r(i2055[4], i2055[5], 0, i2054, 'objectReferenceParameter')
  i2054.time = i2055[6]
  return i2054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2056 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2057 = data
  i2056.center = new pc.Vec3( i2057[0], i2057[1], i2057[2] )
  i2056.extends = new pc.Vec3( i2057[3], i2057[4], i2057[5] )
  return i2056
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2061 = data
  var i2063 = i2061[0]
  var i2062 = []
  for(var i = 0; i < i2063.length; i += 1) {
    i2062.push( i2063[i + 0] );
  }
  i2060.genericBindings = i2062
  var i2065 = i2061[1]
  var i2064 = []
  for(var i = 0; i < i2065.length; i += 1) {
    i2064.push( i2065[i + 0] );
  }
  i2060.pptrCurveMapping = i2064
  return i2060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2066 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2067 = data
  i2066.name = i2067[0]
  i2066.ascent = i2067[1]
  i2066.originalLineHeight = i2067[2]
  i2066.fontSize = i2067[3]
  var i2069 = i2067[4]
  var i2068 = []
  for(var i = 0; i < i2069.length; i += 1) {
    i2068.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2069[i + 0]) );
  }
  i2066.characterInfo = i2068
  request.r(i2067[5], i2067[6], 0, i2066, 'texture')
  i2066.originalFontSize = i2067[7]
  return i2066
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2073 = data
  i2072.index = i2073[0]
  i2072.advance = i2073[1]
  i2072.bearing = i2073[2]
  i2072.glyphWidth = i2073[3]
  i2072.glyphHeight = i2073[4]
  i2072.minX = i2073[5]
  i2072.maxX = i2073[6]
  i2072.minY = i2073[7]
  i2072.maxY = i2073[8]
  i2072.uvBottomLeftX = i2073[9]
  i2072.uvBottomLeftY = i2073[10]
  i2072.uvBottomRightX = i2073[11]
  i2072.uvBottomRightY = i2073[12]
  i2072.uvTopLeftX = i2073[13]
  i2072.uvTopLeftY = i2073[14]
  i2072.uvTopRightX = i2073[15]
  i2072.uvTopRightY = i2073[16]
  return i2072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2075 = data
  i2074.name = i2075[0]
  var i2077 = i2075[1]
  var i2076 = []
  for(var i = 0; i < i2077.length; i += 1) {
    i2076.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2077[i + 0]) );
  }
  i2074.layers = i2076
  var i2079 = i2075[2]
  var i2078 = []
  for(var i = 0; i < i2079.length; i += 1) {
    i2078.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2079[i + 0]) );
  }
  i2074.parameters = i2078
  i2074.animationClips = i2075[3]
  i2074.avatarUnsupported = i2075[4]
  return i2074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2083 = data
  i2082.name = i2083[0]
  i2082.defaultWeight = i2083[1]
  i2082.blendingMode = i2083[2]
  i2082.avatarMask = i2083[3]
  i2082.syncedLayerIndex = i2083[4]
  i2082.syncedLayerAffectsTiming = !!i2083[5]
  i2082.syncedLayers = i2083[6]
  i2082.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2083[7], i2082.stateMachine)
  return i2082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2085 = data
  i2084.id = i2085[0]
  i2084.name = i2085[1]
  i2084.path = i2085[2]
  var i2087 = i2085[3]
  var i2086 = []
  for(var i = 0; i < i2087.length; i += 1) {
    i2086.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2087[i + 0]) );
  }
  i2084.states = i2086
  var i2089 = i2085[4]
  var i2088 = []
  for(var i = 0; i < i2089.length; i += 1) {
    i2088.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2089[i + 0]) );
  }
  i2084.machines = i2088
  var i2091 = i2085[5]
  var i2090 = []
  for(var i = 0; i < i2091.length; i += 1) {
    i2090.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2091[i + 0]) );
  }
  i2084.entryStateTransitions = i2090
  var i2093 = i2085[6]
  var i2092 = []
  for(var i = 0; i < i2093.length; i += 1) {
    i2092.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2093[i + 0]) );
  }
  i2084.exitStateTransitions = i2092
  var i2095 = i2085[7]
  var i2094 = []
  for(var i = 0; i < i2095.length; i += 1) {
    i2094.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2095[i + 0]) );
  }
  i2084.anyStateTransitions = i2094
  i2084.defaultStateId = i2085[8]
  return i2084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2099 = data
  i2098.id = i2099[0]
  i2098.name = i2099[1]
  i2098.cycleOffset = i2099[2]
  i2098.cycleOffsetParameter = i2099[3]
  i2098.cycleOffsetParameterActive = !!i2099[4]
  i2098.mirror = !!i2099[5]
  i2098.mirrorParameter = i2099[6]
  i2098.mirrorParameterActive = !!i2099[7]
  i2098.motionId = i2099[8]
  i2098.nameHash = i2099[9]
  i2098.fullPathHash = i2099[10]
  i2098.speed = i2099[11]
  i2098.speedParameter = i2099[12]
  i2098.speedParameterActive = !!i2099[13]
  i2098.tag = i2099[14]
  i2098.tagHash = i2099[15]
  i2098.writeDefaultValues = !!i2099[16]
  var i2101 = i2099[17]
  var i2100 = []
  for(var i = 0; i < i2101.length; i += 2) {
  request.r(i2101[i + 0], i2101[i + 1], 2, i2100, '')
  }
  i2098.behaviours = i2100
  var i2103 = i2099[18]
  var i2102 = []
  for(var i = 0; i < i2103.length; i += 1) {
    i2102.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2103[i + 0]) );
  }
  i2098.transitions = i2102
  return i2098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2109 = data
  i2108.fullPath = i2109[0]
  i2108.canTransitionToSelf = !!i2109[1]
  i2108.duration = i2109[2]
  i2108.exitTime = i2109[3]
  i2108.hasExitTime = !!i2109[4]
  i2108.hasFixedDuration = !!i2109[5]
  i2108.interruptionSource = i2109[6]
  i2108.offset = i2109[7]
  i2108.orderedInterruption = !!i2109[8]
  i2108.destinationStateId = i2109[9]
  i2108.isExit = !!i2109[10]
  i2108.mute = !!i2109[11]
  i2108.solo = !!i2109[12]
  var i2111 = i2109[13]
  var i2110 = []
  for(var i = 0; i < i2111.length; i += 1) {
    i2110.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2111[i + 0]) );
  }
  i2108.conditions = i2110
  return i2108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2115 = data
  i2114.mode = i2115[0]
  i2114.parameter = i2115[1]
  i2114.threshold = i2115[2]
  return i2114
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2121 = data
  i2120.destinationStateId = i2121[0]
  i2120.isExit = !!i2121[1]
  i2120.mute = !!i2121[2]
  i2120.solo = !!i2121[3]
  var i2123 = i2121[4]
  var i2122 = []
  for(var i = 0; i < i2123.length; i += 1) {
    i2122.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2123[i + 0]) );
  }
  i2120.conditions = i2122
  return i2120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2127 = data
  i2126.defaultBool = !!i2127[0]
  i2126.defaultFloat = i2127[1]
  i2126.defaultInt = i2127[2]
  i2126.name = i2127[3]
  i2126.nameHash = i2127[4]
  i2126.type = i2127[5]
  return i2126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2129 = data
  var i2131 = i2129[0]
  var i2130 = []
  for(var i = 0; i < i2131.length; i += 1) {
    i2130.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2131[i + 0]) );
  }
  i2128.files = i2130
  i2128.componentToPrefabIds = i2129[1]
  return i2128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2135 = data
  i2134.path = i2135[0]
  request.r(i2135[1], i2135[2], 0, i2134, 'unityObject')
  return i2134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2137 = data
  var i2139 = i2137[0]
  var i2138 = []
  for(var i = 0; i < i2139.length; i += 1) {
    i2138.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2139[i + 0]) );
  }
  i2136.scriptsExecutionOrder = i2138
  var i2141 = i2137[1]
  var i2140 = []
  for(var i = 0; i < i2141.length; i += 1) {
    i2140.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2141[i + 0]) );
  }
  i2136.sortingLayers = i2140
  var i2143 = i2137[2]
  var i2142 = []
  for(var i = 0; i < i2143.length; i += 1) {
    i2142.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2143[i + 0]) );
  }
  i2136.cullingLayers = i2142
  i2136.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2137[3], i2136.timeSettings)
  i2136.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2137[4], i2136.physicsSettings)
  i2136.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2137[5], i2136.physics2DSettings)
  i2136.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2137[6], i2136.qualitySettings)
  i2136.enableRealtimeShadows = !!i2137[7]
  i2136.enableAutoInstancing = !!i2137[8]
  i2136.enableStaticBatching = !!i2137[9]
  i2136.enableDynamicBatching = !!i2137[10]
  i2136.usePreservativeDynamicBatching = !!i2137[11]
  i2136.lightmapEncodingQuality = i2137[12]
  i2136.desiredColorSpace = i2137[13]
  var i2145 = i2137[14]
  var i2144 = []
  for(var i = 0; i < i2145.length; i += 1) {
    i2144.push( i2145[i + 0] );
  }
  i2136.allTags = i2144
  return i2136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2149 = data
  i2148.name = i2149[0]
  i2148.value = i2149[1]
  return i2148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2153 = data
  i2152.id = i2153[0]
  i2152.name = i2153[1]
  i2152.value = i2153[2]
  return i2152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2157 = data
  i2156.id = i2157[0]
  i2156.name = i2157[1]
  return i2156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2159 = data
  i2158.fixedDeltaTime = i2159[0]
  i2158.maximumDeltaTime = i2159[1]
  i2158.timeScale = i2159[2]
  i2158.maximumParticleTimestep = i2159[3]
  return i2158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2161 = data
  i2160.gravity = new pc.Vec3( i2161[0], i2161[1], i2161[2] )
  i2160.defaultSolverIterations = i2161[3]
  i2160.bounceThreshold = i2161[4]
  i2160.autoSyncTransforms = !!i2161[5]
  i2160.autoSimulation = !!i2161[6]
  var i2163 = i2161[7]
  var i2162 = []
  for(var i = 0; i < i2163.length; i += 1) {
    i2162.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2163[i + 0]) );
  }
  i2160.collisionMatrix = i2162
  return i2160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2166 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2167 = data
  i2166.enabled = !!i2167[0]
  i2166.layerId = i2167[1]
  i2166.otherLayerId = i2167[2]
  return i2166
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2169 = data
  request.r(i2169[0], i2169[1], 0, i2168, 'material')
  i2168.gravity = new pc.Vec2( i2169[2], i2169[3] )
  i2168.positionIterations = i2169[4]
  i2168.velocityIterations = i2169[5]
  i2168.velocityThreshold = i2169[6]
  i2168.maxLinearCorrection = i2169[7]
  i2168.maxAngularCorrection = i2169[8]
  i2168.maxTranslationSpeed = i2169[9]
  i2168.maxRotationSpeed = i2169[10]
  i2168.baumgarteScale = i2169[11]
  i2168.baumgarteTOIScale = i2169[12]
  i2168.timeToSleep = i2169[13]
  i2168.linearSleepTolerance = i2169[14]
  i2168.angularSleepTolerance = i2169[15]
  i2168.defaultContactOffset = i2169[16]
  i2168.autoSimulation = !!i2169[17]
  i2168.queriesHitTriggers = !!i2169[18]
  i2168.queriesStartInColliders = !!i2169[19]
  i2168.callbacksOnDisable = !!i2169[20]
  i2168.reuseCollisionCallbacks = !!i2169[21]
  i2168.autoSyncTransforms = !!i2169[22]
  var i2171 = i2169[23]
  var i2170 = []
  for(var i = 0; i < i2171.length; i += 1) {
    i2170.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2171[i + 0]) );
  }
  i2168.collisionMatrix = i2170
  return i2168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2175 = data
  i2174.enabled = !!i2175[0]
  i2174.layerId = i2175[1]
  i2174.otherLayerId = i2175[2]
  return i2174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2177 = data
  var i2179 = i2177[0]
  var i2178 = []
  for(var i = 0; i < i2179.length; i += 1) {
    i2178.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2179[i + 0]) );
  }
  i2176.qualityLevels = i2178
  var i2181 = i2177[1]
  var i2180 = []
  for(var i = 0; i < i2181.length; i += 1) {
    i2180.push( i2181[i + 0] );
  }
  i2176.names = i2180
  i2176.shadows = i2177[2]
  i2176.anisotropicFiltering = i2177[3]
  i2176.antiAliasing = i2177[4]
  i2176.lodBias = i2177[5]
  i2176.shadowCascades = i2177[6]
  i2176.shadowDistance = i2177[7]
  i2176.shadowmaskMode = i2177[8]
  i2176.shadowProjection = i2177[9]
  i2176.shadowResolution = i2177[10]
  i2176.softParticles = !!i2177[11]
  i2176.softVegetation = !!i2177[12]
  i2176.activeColorSpace = i2177[13]
  i2176.desiredColorSpace = i2177[14]
  i2176.masterTextureLimit = i2177[15]
  i2176.maxQueuedFrames = i2177[16]
  i2176.particleRaycastBudget = i2177[17]
  i2176.pixelLightCount = i2177[18]
  i2176.realtimeReflectionProbes = !!i2177[19]
  i2176.shadowCascade2Split = i2177[20]
  i2176.shadowCascade4Split = new pc.Vec3( i2177[21], i2177[22], i2177[23] )
  i2176.streamingMipmapsActive = !!i2177[24]
  i2176.vSyncCount = i2177[25]
  i2176.asyncUploadBufferSize = i2177[26]
  i2176.asyncUploadTimeSlice = i2177[27]
  i2176.billboardsFaceCameraPosition = !!i2177[28]
  i2176.shadowNearPlaneOffset = i2177[29]
  i2176.streamingMipmapsMemoryBudget = i2177[30]
  i2176.maximumLODLevel = i2177[31]
  i2176.streamingMipmapsAddAllCameras = !!i2177[32]
  i2176.streamingMipmapsMaxLevelReduction = i2177[33]
  i2176.streamingMipmapsRenderersPerFrame = i2177[34]
  i2176.resolutionScalingFixedDPIFactor = i2177[35]
  i2176.streamingMipmapsMaxFileIORequests = i2177[36]
  i2176.currentQualityLevel = i2177[37]
  return i2176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i2184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i2185 = data
  i2184.name = i2185[0]
  var i2187 = i2185[1]
  var i2186 = []
  for(var i = 0; i < i2187.length; i += 1) {
    i2186.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i2187[i + 0]) );
  }
  i2184.tos = i2186
  var i2189 = i2185[2]
  var i2188 = []
  for(var i = 0; i < i2189.length; i += 1) {
    i2188.push( i2189[i + 0] );
  }
  i2184.constant = i2188
  i2184.isValid = !!i2185[3]
  i2184.isHuman = !!i2185[4]
  i2184.hasRootMotion = !!i2185[5]
  return i2184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i2192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i2193 = data
  i2192.hash = i2193[0]
  i2192.path = i2193[1]
  return i2192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2197 = data
  i2196.weight = i2197[0]
  i2196.vertices = i2197[1]
  i2196.normals = i2197[2]
  i2196.tangents = i2197[3]
  return i2196
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2198 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2199 = data
  request.r(i2199[0], i2199[1], 0, i2198, 'm_ObjectArgument')
  i2198.m_ObjectArgumentAssemblyTypeName = i2199[2]
  i2198.m_IntArgument = i2199[3]
  i2198.m_FloatArgument = i2199[4]
  i2198.m_StringArgument = i2199[5]
  i2198.m_BoolArgument = !!i2199[6]
  return i2198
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

Deserializers.buildID = "a3024fde-d4cd-404b-81a2-661b795cab1a";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

