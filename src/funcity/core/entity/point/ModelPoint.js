import { MultiGLTFMarker, GLTFLayer } from 'maptalks-gl';
import * as maptalks from 'maptalks-gl';
import { setMinioUrl } from '../../../config';

/**
 * ModelPoint 类，用于在地图上渲染 3D 模型点。
 */
class ModelPoint {
  /**
   * 构造函数，初始化 3D 模型点。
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
    this.marker = null;
    this.modelConfig = [];
    this.layer = this.create(options.config, options.options);
  }

  create(config, options) {
    const { maxZoom, minZoom } = config.rightSideOptions;
    const {
      url,
      shadow,
      rotation,
      scale,
      translation,
      bloom,
      isAnimationLoop,
      isAnimationPlay,
      size
    } = config.rightSideOptions.modelStyle;
    const { features } = options.data;
    const markerList = maptalks.GeoJSON.toGeometry(options.data);
    this.computeExtent(markerList);
    this.dataProps = Object.keys(markerList[0].properties);
    const gltfLayer = new GLTFLayer(config.id, {
      maxZoom,
      minZoom,
      visible: config.enable
    });
    features.forEach((feature) => {
      this.modelConfig.push({
        coordinates: feature.geometry.coordinates,
        scale,
        translation,
        rotation
      });
    });
    this.marker = new MultiGLTFMarker(this.modelConfig, {
      symbol: {
        url: this.setResUrl(url),
        shadow,
        bloom,
        animation: isAnimationPlay,
        loop: isAnimationLoop,
        modelHeight: size
      }
    }).addTo(gltfLayer);
    // 模型点击事件
    // this.ftClickHandler = (e) => {
    //   if (!e.event.gltfPickingInfo) return;
    //   const markers = Object.values(e.event.gltfPickingInfo);
    //   const position = new Vector3(...markers[0].point);
    //   const distance = this.viewer.threeLayer.getCamera().position.distanceTo(position);
    //   const { data } = markers[0];
    //   const activeInfo = {
    //     name: data.properties?.name,
    //     layer: data.layer,
    //     type: data.type,
    //     options: data.options.symbol,
    //     coordinate: markers[0].coordinate,
    //     distance
    //   };
    // eventEmit('layerClick', { payload: activeInfo, distance, position: activeInfo.coordinate });
    // };
    // this.viewer.map.removeEventListener('ft-click', this.ftClickHandler);
    // this.viewer.map.addEventListener('ft-click', this.ftClickHandler);
    gltfLayer.addTo(this.map.getLayer('group'));
    return gltfLayer;
  }

  computeExtent(markers) {
    if (markers.length === 0) return;
    let extent = new maptalks.Extent(markers[0].getCoordinates(), markers[0].getCoordinates());
    markers.slice(1).forEach((marker) => {
      extent = extent.combine(marker.getCoordinates());
    });
    this.extent = extent;
  }

  /**
   * 更新模型点的样式。
   * @param {string} key - 要更新的样式属性名称。
   * @param {any} value - 要更新的样式属性值。
   */
  updateFtSymbol(key, value) {
    let val = value;
    if (key === 'url') {
      val = this.setResUrl(value);
    }
    switch (key) {
      case 'maxZoom':
      case 'minZoom':
        this.layer.setOptions({ [key]: val });
        break;
      case 'url':
        this.marker.setUrl(val);
        break;
      case 'size':
        this.marker.options.symbol.modelHeight = val;
        break;
      case 'rotation':
      case 'scale':
      case 'translation':
        this.marker.updateAllData(key, Array(this.marker.getCount()).fill(val));
        break;
      case 'bloom':
      case 'shadow':
        this.marker.updateSymbol({ [key]: val });
        break;
      case 'isAnimationPlay':
        this.marker.setAnimation(val);
        break;
      case 'isAnimationLoop':
        this.marker.setAnimationLoop(val);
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
    this.layer.remove();
  }

  /**
   * 调整地图视图以适应模型点的范围。
   */
  fitExtent() {
    if (!this.extent) return;
    if (this.viewer.viewcontrol) {
      this.viewer.viewcontrol.setToExtent(this.extent);
    }
    // this.map.fitExtent(this.extent);
  }

  setResUrl(url) {
    if (!url) return '';
    return setMinioUrl(url, this.viewer.baseUrl);
  }
}

export default ModelPoint;
