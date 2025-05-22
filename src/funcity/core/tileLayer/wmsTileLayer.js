/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-12-01 15:40:35
 * @LastEditors: Liu
 * @LastEditTime: 2024-06-18 10:54:23
 */
import * as maptalks from 'maptalks-gl';
import { getBase64Image } from './tileLayer';
import { generateRandom } from '../../utils/common';

export default class FTWmsTileLayer {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = options;
    this.layerconfig = options;
    this.layer = null;
    this.initOpts();
    this.initLayer();
  }

  initOpts(options) {
    const { crs, format, layers, style, transparent, urlTemplate, version, maskOptions } =
      options ?? this.options.rightSideOptions;
    this.opts = {
      crs,
      format,
      layers,
      style,
      transparent,
      urlTemplate,
      version,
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
    this.layer = new maptalks.WMSTileLayer(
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

  switchVisible(isShow) {
    this.layer.setOptions({
      visible: isShow
    });
  }

  resetMaskOptions(params) {
    this.generateCssFilter(params);
    this.layer.clear();
    this.layer._renderer.loadTileImage = this.loadImage(this.cssFilter);
  }

  update(key, value) {
    switch (key) {
      case 'rightSideOptions':
        this.initOpts(value);
        break;
      case 'crs':
      case 'zIndex':
      case 'format':
      case 'layers':
      case 'style':
      case 'transparent':
      case 'urlTemplate':
      case 'version':
        this.remove();
        this.initLayer(key, value);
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
          this.layer._renderer.loadTileImage = this.loadImage(this.cssFilter);
        } else {
          this.layer._renderer.loadTileImage = this.originLoadTileImage;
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
