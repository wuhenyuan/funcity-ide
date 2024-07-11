import { GLTFLayer, MultiGLTFMarker } from '@maptalks/gl-layers';
import * as maptalks from 'maptalks';
import { setMinioUrl } from '@/funcity/config';

export default class ModelPoint {
  constructor(viewer, geojson, options, eventBus) {
    this.viewer = viewer;
    this.geojson = geojson;
    this.map = viewer.map;
    this.eventBus = eventBus;
    this.marker = null;
    this.modelConfig = [];
    this.layer = this.create(options.config, options.options);
  }

  create(config, options) {
    const {
      maxZoom,
      minZoom,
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
    this.marker.on('click', (e) => {
      this.eventBus.activeInfo = {
        name: e.target.properties?.name,
        layer: e.target.layer,
        type: e.target.type,
        options: e.target.options.symbol
      };
      console.log(this.eventBus.activeInfo);
      this.eventBus.pointLineChose();
    });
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

  toggle(isBool) {
    this.layer[isBool ? 'show' : 'hide']();
  }

  destroy() {
    this.layer.remove();
  }

  fitExtent() {
    if (!this.extent) return;
    this.map.fitExtent(this.extent);
  }

  setResUrl(url) {
    if (!url) return '';
    return this.viewer.baseUrl ? this.viewer.baseUrl + url : setMinioUrl(url, this.viewer.baseUrl);
  }
}
