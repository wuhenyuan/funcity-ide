/* eslint-disable prefer-destructuring */

import RiseCloudNode from '../../effects/RiseCloudNode';
import SkyFlyLineNode from '../../effects/SkyFlyLineNode';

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
      default:
        break;
    }
    threeLayer.addMesh(semesh);

    this.effects[options.id] = semesh;
  }

  addriseNode(options) {
    const rightSideOptions = options.rightSideOptions;
    const center = rightSideOptions.center;
    const newcolor = Object.keys(rightSideOptions.colors).map((key) => {
      return {
        color: rightSideOptions.colors[key],
        per: key * 100
      };
    });
    const newConfig = {
      ...options,
      bounds: [
        center.x - rightSideOptions.range / 1000,
        center.y - rightSideOptions.range / 1000,
        center.x + rightSideOptions.range / 1000,
        center.y + rightSideOptions.range / 1000
      ],
      maxHeight: center.z + rightSideOptions.height * 1000,
      minHeight: center.z - rightSideOptions.height * 1000,
      speed: rightSideOptions.speed,
      count: rightSideOptions.count,
      size: rightSideOptions.size,
      color: {
        type: 'linear-gradient',
        angle: '0',
        colors: newcolor
      }
    };
    return new RiseCloudNode(this.viewer.threeLayer, newConfig);
  }

  addSkyFlyLine(options) {
    const rightSideOptions = options.rightSideOptions;
    const center = rightSideOptions.center;

    const newConfig = {
      ...options,
      bounds: [
        center.x - rightSideOptions.range / 1000,
        center.y - rightSideOptions.range / 1000,
        center.x + rightSideOptions.range / 1000,
        center.y + rightSideOptions.range / 1000
      ],
      imgurl: rightSideOptions.imgurl,
      speed: rightSideOptions.speed,
      count: rightSideOptions.count,
      size: rightSideOptions.size
    };
    return new SkyFlyLineNode(this.viewer.threeLayer, newConfig);
  }

  /**
   * 更新指定空间特效的属性。
   * @param {string} id - 图层的 ID。
   * @param {string} key - 需要更新的属性名称。
   * @param {*} value - 需要更新的属性值。
   */
  updateMesh(id, key, value) {
    const curLayer = this.effects[id];
    if (!curLayer) return;
    if (curLayer.options.layerType === 'SkyFlyLine') {
      curLayer.update(value);
    } else {
      let newConfig = null;
      const center = value.center;
      if (value.range) {
        newConfig = {
          bounds: [
            center.x - value.range / 1000,
            center.y - value.range / 1000,
            center.x + value.range / 1000,
            center.y + value.range / 1000
          ],
          maxHeight: center.z + value.height * 1000,
          minHeight: center.z - value.height * 1000,
          speed: value.speed,
          count: value.count,
          size: value.size
        };
      }

      let curcolor = null;
      if (key === 'color') {
        const newcolor = Object.keys(value.colors).map((colorkey) => {
          return {
            color: value.colors[key],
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
          break;
        case 'range':
          curLayer.bounds = newConfig.bounds;
          break;
        case 'height':
          curLayer.minHeight = newConfig.minHeight;
          curLayer.maxHeight = newConfig.maxHeight;
          break;
        case 'size':
          curLayer.size = newConfig.size;
          break;
        case 'speed':
          curLayer.speed = newConfig.speed;
          break;
        case 'count':
          curLayer.count = newConfig.count;
          break;
        case 'color':
          curLayer.color = curcolor;
          break;
        default:
          break;
      }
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
    const position = curLayer.options.rightSideOptions.center;
    if (!position) return;
    this.viewer.map.setView({
      bearing: -0.9790000000004966,
      center: [position.x, position.y],
      pitch: 45.30000000000015,
      zoom: 15
    });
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
    this.viewer.threeLayer.removeMesh(model);
    model.getObject3d().children[0].dispose();
    delete this.effects[id];
  }
}

export default SpaceEffectsLayer;
