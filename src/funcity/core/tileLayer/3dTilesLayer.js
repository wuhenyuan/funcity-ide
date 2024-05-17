/*
 * @Description:
 * @Autor: Liu
 * @Date: 2024-05-11 15:40:35
 * @LastEditors: Liu
 * @LastEditTime: 2024-05-16 15:34:39
 */
import { Geo3DTilesLayer } from '@maptalks/gl-layers';
import '@maptalks/transcoders.draco';
import '@maptalks/transcoders.crn';
import '@maptalks/transcoders.ktx2';
import { generateRandom } from '@/funcity/utils/common';

export const formatColor = (rgb) => {
  if (typeof rgb === 'string') {
    const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
    // eslint-disable-next-line no-unused-vars
    const [_, r, g, b] = match;
    return [Number(r) / 255, Number(g) / 255, Number(b) / 255];
  }
  const [r, g, b] = rgb.map((colorPart) => Math.round(colorPart * 255));
  return `rgb(${r}, ${g}, ${b})`;
};

export default class FTGeo3DTilesLayer {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = JSON.parse(JSON.stringify(options));
    this.opts = null;
    this.layer = null;
    this.initLayer(options);
  }

  initLayer(options, key, value) {
    this.opts = {
      maxGPUMemory: this.options.rightSideOptions.maxGPUMemory,
      offset: this.options.rightSideOptions.offset,
      services: [
        {
          url: this.options.rightSideOptions.url,
          heightOffset: this.options.rightSideOptions.heightOffset,
          ambientLight: this.options.rightSideOptions.ambientLight
        }
      ]
    };
    // 用户手动更改数据
    if (key) {
      if (key.includes('offset')) {
        this.opts.offset[`${key.at(-2)}`] = value;
      } else if (key === 'ambientLight') {
        this.opts.services[0][key] = formatColor(value);
      } else {
        // eslint-disable-next-line no-unused-expressions
        this.opts[key] ? (this.opts[key] = value) : (this.opts.services[0][key] = value);
      }
    }
    console.log(this.opts);
    this.layer = new Geo3DTilesLayer(
      this.options.id ? this.options.id : generateRandom(),
      this.opts
    );
    if (options.onload) {
      options.onload();
    }
    this.layer.addTo(this.viewer.groupLayer);
    this.layer.once('loadtileset', (e) => {
      const extent = this.layer.getExtent(e.index);
      this.map.fitExtent(extent, 0, { animation: false });
    });
  }

  switchVisible(isShow) {
    this.layer.setOptions({
      visible: isShow
    });
  }

  remove() {
    this.viewer.groupLayer.removeLayer(this.layer);
    this.layer = null;
  }

  update(key, value) {
    switch (key) {
      case 'heightOffset':
        this.resetConfig(key, value);
        break;
      case 'offset[0]':
      case 'offset[1]':
      case 'url':
      case 'maxGPUMemory':
      case 'ambientLight':
        this.updateConfig(key, value);
        break;
      default:
        break;
    }
  }

  // eslint-disable-next-line class-methods-use-this
  debounce(fn, delay) {
    let timer;
    // eslint-disable-next-line func-names
    return function () {
      const context = this;
      // eslint-disable-next-line prefer-rest-params
      const args = arguments;
      clearTimeout(timer);
      // eslint-disable-next-line func-names
      timer = setTimeout(function () {
        fn.apply(context, args);
      }, delay);
    };
  }

  // eslint-disable-next-line class-methods-use-this
  resetConfig(key, value) {
    this.layer.updateService(0, {
      heightOffset: value
    });
  }

  updateConfig(key, value) {
    this.remove();
    this.initLayer(this.options, key, value);
  }

  // eslint-disable-next-line class-methods-use-this
  reload(value) {
    const laborIndex = this.viewer.funcity.layerHandler.labor.tilelayers.findIndex(
      (v) => v.options.id === this.options.id
    );
    this.viewer.funcity.layerHandler.labor.tilelayers.splice(laborIndex, 1);
    let tileData = value;
    if (!value.id) {
      this.options.rightSideOptions = JSON.parse(JSON.stringify(tileData));
      tileData = this.options;
    }
    this.layer.on('remove', () => {
      this.layer = null;
      this.viewer.funcity.layerHandler.loadTiles(tileData);
    });
    this.remove();
  }
}
