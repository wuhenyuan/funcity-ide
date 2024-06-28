/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-12-01 15:40:35
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-05-20 11:29:48
 */
/* eslint-disable sonarjs/no-identical-functions */
import * as maptalks from 'maptalks';
import { GUI } from 'dat.gui';
import { generateRandom } from '../../utils/common';
import Tools from '../../utils/Tools';

// 滤镜-canvas
const tempCanvas = document.createElement('canvas');
const getCanvas = () => {
  return tempCanvas;
};
export const getBase64Image = (img, filterString) => {
  const canvas = getCanvas();
  canvas.width = img.width;
  canvas.height = img.height;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.filter = filterString || '';
  ctx.drawImage(img, 0, 0);

  // canvas.toBlob((blob) => {
  //   const url = URL.createObjectURL(blob);
  //   callback(url);
  // }, 'image/png');
  return canvas.toDataURL('image/jpg', 0.7);
};

const wParams = {
  blur: 'px',
  brightness: '%',
  contrast: '%',
  grayscale: '%',
  'hue-rotate': 'deg',
  invert: '%',
  opacity: '%',
  saturate: '%',
  sepia: '%'
};
export default class FTTileLayer {
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = JSON.parse(JSON.stringify(options));
    this.tileLayer = null;
    this.added = false;
    this.initlayer(options);
    // this.initGui();
  }

  initGui() {
    const gui = new GUI({
      name: '地图颜色',
      width: 400
    });
    gui.domElement.style.zIndex = 999999;
    gui.domElement.style.pointerEvents = 'all';
    const params = {
      blur: 0,
      brightness: 100,
      contrast: 100,
      grayscale: 0,
      'hue-rotate': 0,
      invert: 0,
      opacity: 100,
      saturate: 100,
      sepia: 0
    };
    const cParams = {
      color: '#ffffff'
    };
    const resetLoad = () => {
      this.cssFilter = Object.keys(params).reduce((prev, cur) => {
        return `${prev} ${cur}(${params[cur]}${wParams[cur]})`;
      }, '');
      this.tileLayer.getRenderer().loadTileImage = this.loadImage(this.cssFilter);
      this.tileLayer.forceReload();
    };
    gui.add(params, 'blur', 0, 360).onFinishChange(function () {
      resetLoad();
    });
    gui.add(params, 'brightness', 0, 500).onFinishChange(function () {
      resetLoad();
    });
    gui.add(params, 'contrast', 0, 500).onFinishChange(function () {
      resetLoad();
    });
    gui.add(params, 'grayscale', 0, 500).onFinishChange(function () {
      resetLoad();
    });
    // eslint-disable-next-line sonarjs/no-duplicate-string
    gui.add(params, 'hue-rotate', 0, 500).onFinishChange(function () {
      resetLoad();
    });
    gui.add(params, 'invert', 0, 500).onFinishChange(function () {
      resetLoad();
    });
    gui.add(params, 'opacity', 0, 100).onFinishChange(function () {
      resetLoad();
    });
    gui.add(params, 'saturate', 0, 500).onFinishChange(function () {
      resetLoad();
    });
    gui.add(params, 'sepia', 0, 500).onFinishChange(function () {
      resetLoad();
    });
    gui.addColor(cParams, 'color').onFinishChange((val) => {
      FTTileLayer.createSvgElm(val);
      this.cssFilter = `url(#ft-filter)`;
      this.tileLayer.getRenderer().loadTileImage = this.loadImage(this.cssFilter);
      this.tileLayer.forceReload();
    });
    return this;
  }

  resetLoad(params) {
    this.generateCssFilter(params);
    this.tileLayer.clear();
    // this.tileLayer.forceReload();
    this.tileLayer.getRenderer().loadTileImage = this.loadImage(this.cssFilter);
  }

  // svg滤镜
  static createSvgElm(color) {
    const ctn = document.getElementById('ft-filter-ctn');
    if (ctn) {
      document.body.removeChild(ctn);
    }
    const colorArray = Tools.hexToRgb(color);

    const svgEl = document.createElement('div');
    svgEl.id = 'ft-filter-ctn';
    svgEl.style.position = 'absolute';
    const str = `
      <svg>
        <filter id="ft-filter">
          <feColorMatrix type="matrix" values="${colorArray[0]} 0 0 0 0, 0 ${colorArray[1]} 0 0 0, 0 0 ${colorArray[2]} 0 0, 0 0 0 1 0"/>
        </filter>
      </svg>
    `;
    svgEl.innerHTML = str;
    document.body.appendChild(svgEl);
  }

  update(key, value) {
    switch (key) {
      case 'crs':
      case 'layerType':
      case 'url':
      case 'zIndex':
        this.reload(value);
        break;
      case 'token':
        break;
      case 'brightness':
      case 'contrast':
      case 'hue-rotate':
      case 'invert':
      case 'saturate':
      case 'sepia':
        this.resetLoad(value);
        break;
      case 'enable':
        if (value) {
          this.tileLayer.getRenderer().loadTileImage = this.loadImage(this.cssFilter);
        } else {
          this.tileLayer.getRenderer().loadTileImage = this.originLoadTileImage;
        }
        this.tileLayer.clear();
        break;
      default:
        break;
    }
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
    this.tileLayer.on('remove', () => {
      this.tileLayer = null;
      this.viewer.funcity.layerHandler.loadTiles(tileData);
    });
    this.tileLayer.clear();
    this.remove();
  }

  initlayer(options) {
    const opts = {
      ...this.options.rightSideOptions,
      repeatWorld: false,
      cascadeTiles: true,
      urlTemplate: this.options.rightSideOptions.url,
      spatialReference: {
        projection: this.options.rightSideOptions.crs
      },
      maxAvailableZoom: 16,
      // // 解决透明图像隐藏threeLayer的bug
      // depthMask: false,
      zIndex: (this.options.zIndex ?? this.options.rightSideOptions.zIndex) || 0,
      visible: this.options.enable
    };
    this.tileLayer = new maptalks.TileLayer(
      this.options.id ? this.options.id : generateRandom(),
      opts
    );

    this.tileLayer.getTileUrl = function (x, y, z) {
      // replace with your own
      // e.g. return a url pointing to your sqlite database
      return maptalks.TileLayer.prototype.getTileUrl.call(this, x, y, z);
    };

    this.generateCssFilter(this.options.rightSideOptions.maskOptions);
    this.loadImage = (csf) => {
      return (img, url) => {
        const remoteImage = new Image();
        remoteImage.crossOrigin = 'anonymous';
        remoteImage.onload = function () {
          const base64 = getBase64Image(remoteImage, csf);
          // eslint-disable-next-line no-param-reassign
          img.src = base64;
          // getBase64Image(remoteImage, csf, (blobUrl) => {
          //   // eslint-disable-next-line no-param-reassign
          //   img.src = blobUrl;
          //   // eslint-disable-next-line no-param-reassign
          //   setTimeout(() => {
          //     URL.revokeObjectURL(blobUrl);
          //   }, 1000);
          // });
        };
        remoteImage.src = url;
      };
    };
    this.tileLayer.on('renderercreate', (e) => {
      this.originLoadTileImage = e.renderer.loadTileImage;
      // this.svgCsf = 'url(#ft-filter)';
      if (this.options.rightSideOptions.maskOptions.enable && !this.added) {
        e.renderer.loadTileImage = this.loadImage(this.cssFilter, this.svgCsf);
      }
      if (options.onload) {
        options.onload();
      }
      this.added = true;
    });

    this.tileLayer.addTo(this.viewer.groupLayer);
  }

  generateCssFilter(params) {
    // if (params) {
    //   this.cssFilter = Object.keys(params).reduce((prev, cur) => {
    //     if (cur === 'enable') return prev;
    //     return `${prev} ${cur}(${params[cur]}${wParams[cur]})`;
    //   }, '');
    // }
    // 修改为固定的顺序；
    if (params) {
      this.cssFilter = `sepia(${params.sepia}%) brightness(${params.brightness}%) invert(${params.invert}%) saturate(${params.saturate}%) hue-rotate(${params['hue-rotate']}deg) contrast(${params.contrast}%)`;
    }
  }

  switchVisible(isShow) {
    this.tileLayer.setOptions({
      visible: isShow
    });
  }

  remove() {
    this.tileLayer.remove();
    this.added = false;
  }
}
