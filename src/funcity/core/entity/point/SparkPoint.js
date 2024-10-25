import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';
import * as THREE144 from '../../../lib/three144';
// import SparkPointMesh from '../../../effects/SparkPointMesh';
import SparkPointMesh from '../../../effects/_SparkPointMesh';

const keyMap = {
  color: 'uColor',
  size: 'size',
  heightFloat: 'uHeight',
  cycle: 'uCycle',
  HCycle: 'uHCycle',
  minR: 'uMinR',
  opacity: 'uOpacity',
  blur: 'uBlur',
  timeDiff: 'uTimeDiff',
  sizeAttenuation: 'sizeAttenuation',
  isRdSFloat: 'isRdSFloat',
  isRdHFloat: 'isRdHFloat'
};
/**
 * SparkPoint 类，用于在地图上渲染 3D 模型点。
 */
class SparkPoint {
  /**
   * 构造函数，初始化 SparkPoint。
   * @param {Object} viewer - Viewer 对象，包含地图实例和其他视图相关信息。
   * @param {Object} options - 配置选项，包括以下属性：
   * @param {Object} options.config - 模型点的配置选项。
   * @param {Object} options.options - 模型点的其他选项，包括以下属性：
   * @param {Array} options.options.data - 需要展示的 GeoJSON 数据数组。
   * @param {Object} eventBus - 用于事件传递的事件总线，可选项。
   */
  constructor(viewer, options, eventBus) {
    this.viewer = viewer;
    this.geojson = options.options.data;
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.create(options.config, options.options);
  }

  create(config, options) {
    const { maxZoom, minZoom, altitude } = config.rightSideOptions;
    const {
      color,
      size, // 大小
      heightFloat, // 上下浮动 0-50
      cycle, // 缩放浮动周期 0 - Math.PI * 2
      HCycle, // 上下浮动周期 0 - Math.PI * 2
      minR, // 最小缩放值 0-1
      opacity, // 透明度 0-1
      blur, // 模糊度 0-1
      sizeAttenuation, // 随视角变化
      isRdSFloat, // 随机尺寸浮动
      isRdHFloat, // 随机上下浮动
      bloom // 泛光
    } = config.rightSideOptions.sparkStyle;
    const markerList = maptalks.GeoJSON.toGeometry(options.data);
    this.computeExtent(markerList);
    this.dataProps = Object.keys(markerList[0].properties);
    this.center = this.extent.getCenter();
    this.layer = new SparkPointMesh(
      options.data,
      {
        maxZoom,
        minZoom,
        center: this.center,
        altitude,
        color,
        speed: 0.01,
        size,
        heightFloat: this.viewer.threeLayer.altitudeToVector3(heightFloat, heightFloat).x,
        cycle,
        HCycle,
        minR,
        opacity,
        blur,
        timeDiff: 0,
        sizeAttenuation,
        isRdSFloat,
        isRdHFloat,
        bloom
      },
      this.viewer.threeLayer
    );
    this.viewer.threeLayer.addMesh(this.layer);
    this.toggle(config.enable);
  }

  computeExtent(markers) {
    if (markers.length === 0) return;
    let extent = new maptalks.Extent(markers[0].getCoordinates(), markers[0].getCoordinates());
    markers.slice(1).forEach((marker) => {
      extent = extent.combine(marker.getCoordinates());
    });
    this.extent = extent;
  }

  updateMaterial(key, value) {
    if (!keyMap[key]) return;
    let val = value;
    if (key === 'color') {
      val = new THREE144.Color(value);
    }
    if (key === 'heightFloat') {
      val = this.viewer.threeLayer.altitudeToVector3(value, value).x;
    }
    this.layer.material.uniforms[keyMap[key]].value = val;
  }

  /**
   * 更新模型点的样式。
   * @param {string} key - 要更新的样式属性名称。
   * @param {any} value - 要更新的样式属性值。
   */
  updateFtSymbol(key, value) {
    const val = value;
    if (keyMap[key]) {
      this.updateMaterial(key, val);
      return;
    }
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.layer.setZoom(key, val);
        break;
      case 'altitude':
        this.layer.setAltitude(val);
        break;
      case 'bloom':
        this.layer.options.bloom = val;
        break;
      default:
        break;
    }
  }

  /**
   * 切换模型点的显示状态。
   * @param {boolean} isBool - `true` 表示显示模型点，`false` 表示隐藏模型点。
   */
  toggle(isBool) {
    this.layer[isBool ? 'show' : 'hide']();
  }

  /**
   * 销毁模型图层并清理相关资源。
   */
  destroy() {
    this.viewer.threeLayer.removeMesh(this.layer);
  }

  /**
   * 调整地图视图以适应模型点的范围。
   */
  fitExtent() {
    if (!this.extent) return;
    this.map.fitExtent(this.extent);
  }

  setResUrl(url) {
    if (!url) return '';
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}

export default SparkPoint;
