import * as maptalks from 'maptalks-gl';
import { generateRandom } from '../../utils/common';
import { getBase64Image } from './tileLayer';

export default class FTArcGISLayer {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = options;
    this.layerconfig = options;
    this.layer = null;
    this.initOpts();
    this.initLayer(options);
  }

  initOpts(options) {
    const { urlTemplate, maskOptions } = options ?? this.options.rightSideOptions;
    this.opts = {
      urlTemplate: `${urlTemplate}/tile/{z}/{y}/{x}`,
      maskOptions,
      onload: this.options.onload,
      zIndex: this.options.rightSideOptions.zIndex || 2
    };
    if (options) {
      this.remove();
      this.initLayer();
    }
  }

  initLayer(key, value) {
    if (key) {
      this.opts[key] = value;
    }
    this.layer = new maptalks.TileLayer(
      this.options.id ? this.options.id : generateRandom(),
      this.opts
    );
    this.generateCssFilter(this.options.rightSideOptions.maskOptions);
    this.loadImage = (csf) => {
      return (img, url) => {
        const remoteImage = new Image();
        remoteImage.crossOrigin = 'anonymous';
        remoteImage.onload = function () {
          const base64 = getBase64Image(remoteImage, csf);
          // eslint-disable-next-line no-param-reassign
          img.src = base64;
        };
        remoteImage.src = url;
      };
    };
    this.layer.on('renderercreate', (e) => {
      this.originLoadTileImage = e.renderer.loadTileImage;
      if (this.options.rightSideOptions.maskOptions.enable && !this.added) {
        e.renderer.loadTileImage = this.loadImage(this.cssFilter);
      }
      if (this.opts.onload) {
        this.opts.onload();
      }
      this.added = true;
    });
    this.layer.addTo(this.viewer.groupLayer);
  }

  resetMaskOptions(params) {
    this.generateCssFilter(params);
    this.layer.clear();
    this.layer.getRenderer().loadTileImage = this.loadImage(this.cssFilter);
  }

  switchVisible(isShow) {
    this.layer.setOptions({
      visible: isShow
    });
  }

  reload(data) {
    // eslint-disable-next-line no-case-declarations
    const laborIndex = this.viewer.funcity.layerHandler.labor.tilelayers.findIndex(
      (v) => v.options.id === this.options.id
    );
    this.viewer.funcity.layerHandler.labor.tilelayers.splice(laborIndex, 1);
    let tileData = data;
    if (!data.id) {
      this.options.rightSideOptions = JSON.parse(JSON.stringify(tileData));
      tileData = this.options;
    }
    this.layer.on('remove', () => {
      this.layer = null;
      this.viewer.funcity.layerHandler.loadTiles(tileData);
    });
    this.layer.clear();
    this.remove();
  }

  update(key, value) {
    switch (key) {
      case 'rightSideOptions':
        this.initOpts(value);
        break;
      case 'zIndex':
      case 'urlTemplate':
        this.remove();
        this.initLayer(key, `${value}/tile/{z}/{y}/{x}`);
        break;
      case 'brightness':
      case 'contrast':
      case 'hue-rotate':
      case 'invert':
      case 'saturate':
      case 'sepia':
        this.resetMaskOptions(value);
        break;
      case 'enable':
        if (value) {
          this.layer.getRenderer().loadTileImage = this.loadImage(this.cssFilter);
        } else {
          this.layer.getRenderer().loadTileImage = this.originLoadTileImage;
        }
        this.layer.clear();
        break;
      default:
        break;
    }
  }

  generateCssFilter(params) {
    if (params) {
      this.cssFilter = `sepia(${params.sepia}%) brightness(${params.brightness}%) invert(${params.invert}%) saturate(${params.saturate}%) hue-rotate(${params['hue-rotate']}deg) contrast(${params.contrast}%)`;
    }
  }

  remove() {
    this.viewer.groupLayer.removeLayer(this.layer);
  }
}
