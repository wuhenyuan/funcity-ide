/* eslint-disable prefer-destructuring */

import * as THREE from 'three';
import ParticleEmitter from '../../effects/ParticleEmitter';
import RiseCloudNode from '../../effects/RiseCloudNode';
import SkyFlyLineNode from '../../effects/SkyFlyLineNode';
import EffectPlane from '../../effects/effcetPlane';

/**
 * SpaceEffectsLayer 类用于在地图中管理空间特效的添加、更新、显示和移除。该类支持加载预设的空间特效图层。
 */
class SpaceEffectsLayer {
  /**
   * SpaceEffectsLayer 构造函数
   * @param {Object} viewer funcity.viewer
   */
  constructor(viewer) {
    this.viewer = viewer;
    this.effects = {};
  }

  /**
   * 初始化空间特效，并将其添加到地图上。
   * @param {Object} options - 空间特效的配置选项。
   */
  init(options) {
    const { threeLayer } = this.viewer;
    let semesh = null;
    switch (options.layerType) {
      case 'riseNode':
        semesh = this.addriseNode(options);
        break;
      case 'SkyFlyLine':
        semesh = this.addSkyFlyLine(options);
        break;
      case 'effectPlane':
        semesh = this.addEffectPlan(options);
        break;
      case 'particleEmitter':
        semesh = this.addParticleMesh(options);
        break;
      default:
        break;
    }
    semesh.layerconfig = options;
    threeLayer.addMesh(semesh);

    this.effects[options.id] = semesh;
  }

  addParticleMesh(options, isInterface = false) {
    const rightSideOptions = isInterface ? options : options.rightSideOptions;
    return new ParticleEmitter(this.viewer.threeLayer, rightSideOptions);
  }

  addEffectPlan(options, isInterface = false) {
    const rightSideOptions = isInterface ? options : options.rightSideOptions;
    return new EffectPlane(this.viewer, rightSideOptions);
  }

  addriseNode(options, isInterface = false) {
    const rightSideOptions = isInterface ? options : options.rightSideOptions;
    const center =
      rightSideOptions.center?.x && rightSideOptions.center?.y
        ? rightSideOptions.center
        : this.viewer.map.getCenter();
    const centerZ = rightSideOptions.center?.z ?? 0;
    const newcolor = Object.keys(rightSideOptions.colors).map((key) => {
      return {
        color: rightSideOptions.colors[key],
        per: key * 100
      };
    });
    const { threeLayer } = this.viewer;
    const z = threeLayer.altitudeToVector3(0, 0).x;
    const centerPoint = threeLayer.coordinateToVector3([center.x, center.y], z);
    const newConfig = {
      ...options,
      bounds: [
        centerPoint.x - rightSideOptions.range * 6.75,
        centerPoint.y - rightSideOptions.range * 6.75,
        centerPoint.x + rightSideOptions.range * 6.75,
        centerPoint.y + rightSideOptions.range * 6.75
      ],
      maxHeight: centerZ + rightSideOptions.height * 1000,
      minHeight: centerZ,
      speed: rightSideOptions.speed,
      count: rightSideOptions.count,
      size: rightSideOptions.size,
      color: {
        type: 'linear-gradient',
        angle: '0',
        colors: newcolor
      },
      fitView: rightSideOptions.fitView
    };
    return new RiseCloudNode(this.viewer.threeLayer, newConfig);
  }

  addSkyFlyLine(options, isInterface = false) {
    const rightSideOptions = isInterface ? options : options.rightSideOptions;
    const center = rightSideOptions.center?.x
      ? rightSideOptions.center
      : this.viewer.map.getCenter();
    const heightRange = rightSideOptions.heightRange ?? 0;
    const { threeLayer } = this.viewer;
    const z = threeLayer.altitudeToVector3(0, 0).x;
    const centerPoint = threeLayer.coordinateToVector3([center.x, center.y], z);
    const realZ = center.z ?? 0;
    const mtZ = threeLayer.altitudeToVector3(realZ, realZ).x;
    const height = threeLayer.altitudeToVector3(heightRange * 1000, heightRange * 1000).x;
    const newConfig = {
      ...options,
      center,
      bounds: [
        centerPoint.x - rightSideOptions.range * 6.75,
        centerPoint.y - rightSideOptions.range * 6.75,
        centerPoint.x + rightSideOptions.range * 6.75,
        centerPoint.y + rightSideOptions.range * 6.75
      ],
      imgurl: rightSideOptions.imgurl,
      speed: rightSideOptions.speed,
      lineNum: rightSideOptions.count,
      scale: rightSideOptions.size,
      lineLength: rightSideOptions.lineLength,
      height,
      mtZ
    };
    return new SkyFlyLineNode(this.viewer.threeLayer, newConfig);
  }

  /**
   * 更新指定空间特效的属性。
   * @param {string} id - 图层的 ID。
   * @param {string} key - 需要更新的属性名称。
   * @param {*} value - 需要更新的属性值。
   */
  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateMesh(id, key, value) {
    const curLayer = this.effects[id];
    const { threeLayer } = this.viewer;
    const z = threeLayer.altitudeToVector3(0, 0).x;
    if (!curLayer) return;
    if (curLayer.options.layerType === 'SkyFlyLine') {
      if (key === 'maxZoom' || key === 'minZoom') {
        curLayer[key] = value;
      } else {
        const center = value.center?.x ? value.center : this.viewer.map.getCenter();
        const centerPoint = threeLayer.coordinateToVector3(center, z);
        const realZ = value.center.z ? value.center.z : 0;
        const mtZ = threeLayer.altitudeToVector3(realZ, realZ).x;
        const height = threeLayer.altitudeToVector3(
          value.heightRange * 1000,
          value.heightRange * 1000
        ).x;
        const newConfig = {
          ...value,
          center: value.center,
          bounds: [
            centerPoint.x - value.range * 6.75,
            centerPoint.y - value.range * 6.75,
            centerPoint.x + value.range * 6.75,
            centerPoint.y + value.range * 6.75
          ],
          imgurl: value.imgurl,
          speed: value.speed,
          lineNum: value.count,
          lineLength: value.lineLength,
          scale: value.size,
          height,
          mtZ
        };
        curLayer.update(newConfig);
      }
    } else if (curLayer.options.layerType === 'riseNode') {
      let newConfig = null;
      if (value.range) {
        const center = value.center?.x ? value.center : this.viewer.map.getCenter();
        const centerPoint = threeLayer.coordinateToVector3([center.x, center.y], z);
        newConfig = {
          bounds: [
            centerPoint.x - value.range * 6.75,
            centerPoint.y - value.range * 6.75,
            centerPoint.x + value.range * 6.75,
            centerPoint.y + value.range * 6.75
          ],
          maxHeight: center.z + value.height * 1000,
          minHeight: center.z,
          speed: value.speed,
          count: value.count,
          size: value.size
        };
      }
      let curcolor = null;
      if (key === 'colors') {
        const newcolor = Object.keys(value).map((colorkey) => {
          return {
            color: value[colorkey],
            per: colorkey * 100
          };
        });
        curcolor = {
          type: 'linear-gradient',
          angle: '0',
          colors: newcolor
        };
      }
      switch (key) {
        case 'center':
          curLayer.bounds = newConfig.bounds;
          curLayer.minHeight = newConfig.minHeight;
          curLayer.maxHeight = newConfig.maxHeight;
          // 跟接口调试器作区分
          if (curLayer.options.rightSideOptions) {
            curLayer.options.rightSideOptions.center = value.center;
          } else {
            curLayer.options.center = value.center;
          }
          break;
        case 'range':
          curLayer.bounds = newConfig.bounds;
          break;
        case 'height':
          curLayer.minHeight = newConfig.minHeight;
          curLayer.maxHeight = newConfig.maxHeight;
          break;
        case 'size':
          curLayer.size = value;
          break;
        case 'speed':
          curLayer.speed = value;
          break;
        case 'count':
          curLayer.count = value;
          break;
        case 'maxZoom':
          curLayer.maxZoom = value;
          break;
        case 'minZoom':
          curLayer.minZoom = value;
          break;
        case 'fitView':
          curLayer.fitView = value;
          break;
        case 'colors':
          curLayer.color = curcolor;
          this._color = curcolor;
          break;
        default:
          break;
      }
    } else if (curLayer.type === 'particleEmitter') {
      curLayer.update(key, value);
    } else {
      curLayer[key] = value;
    }
  }

  /**
   * 通过配置初始化空间特效。
   * @param {Object} config - 空间特效的配置对象。
   */
  initLayerByConfig(config) {
    const { id, enable, onload } = config;
    this.init(config);
    this.toggle(id, enable);
    if (typeof onload === 'function') {
      onload();
    }
  }

  /**
   * 调整视图以适应空间特效的范围。
   * @param {Object} config - 空间特效的配置对象。
   */
  fitExtent(layer) {
    const curLayer = this.effects[layer.id];
    if (layer.layerType === 'particleEmitter') {
      this._fitExtent(layer);
      return;
    }
    if (curLayer.fitExtent && curLayer.fitExtent()) {
      this.viewer.map.fitExtent(curLayer.fitExtent());
    } else {
      const position = curLayer.options.rightSideOptions
        ? curLayer.options.rightSideOptions.center
        : curLayer.options.center;
      if (!position) return;
      this.viewer.map.setView({
        bearing: -0.9790000000004966,
        center: [position.x, position.y],
        pitch: 45.30000000000015,
        zoom: 15
      });
    }
  }

  /**
   * 调整视图以适应三维模型层的范围。
   * @param {Object} config - 三维模型层的配置对象。
   */
  _fitExtent(config) {
    // 拿到三维物体
    const model = this.effects[config.id];
    const box = new THREE.Box3().setFromObject(model.object3d);
    // 获取包围盒的中心和大小
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    // 计算包围盒的经纬度范围
    const bounds = {
      southwest: [center.x - size.x / 2, center.y - size.y / 2],
      northeast: [center.x + size.x / 2, center.y + size.y / 2]
    };
    const southwestCoord = this.viewer.threeLayer.vector3ToCoordinate(bounds.southwest);
    const northeastCoord = this.viewer.threeLayer.vector3ToCoordinate(bounds.northeast);
    const extent = {
      xmin: southwestCoord.x,
      ymin: southwestCoord.y,
      xmax: northeastCoord.x,
      ymax: northeastCoord.y
    };

    this.viewer.map.setView({
      bearing: -0.9790000000004966,
      pitch: 45.30000000000015,
      zoom: 15
    });
    this.viewer.map.fitExtent(extent, -1);
  }

  /**
   * 更新指定空间特效的属性。
   * @param {string} id - 图层的 ID。
   * @param {string} key - 需要更新的属性名称。
   * @param {*} val - 需要更新的属性值。
   */
  update(id, key, val) {
    this.updateMesh(id, key, val);
  }

  /**
   * 显示或隐藏指定的空间特效。
   * @param {string} id - 图层的 ID。
   * @param {boolean} isBool - 是否显示图层。
   */
  toggle(id, isBool) {
    if (isBool) {
      this.viewer.threeLayer.addMesh(this.effects[id]);
    } else {
      this.viewer.threeLayer.removeMesh(this.effects[id]);
    }
  }

  /**
   * 移除指定的空间特效。
   * @param {string} id - 图层的 ID。
   */
  remove(id) {
    const model = this.effects[id];
    if (!model) return;
    model.dispose();
    this.viewer.threeLayer.removeMesh(model);
    model.getObject3d().traverse((child) => {
      if (child.isMesh) {
        child.geometry.dispose();
        child.material.dispose();
      }
    });
    delete this.effects[id];
  }
}

export default SpaceEffectsLayer;
