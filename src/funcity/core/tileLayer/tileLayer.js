/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-12-01 15:40:35
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-11-04 10:12:57
 */
/* eslint-disable sonarjs/no-identical-functions */
import * as maptalks from 'maptalks-gl';
import { GUI } from 'dat.gui';
import { generateRandom } from '../../utils/common';
import Tools from '../../utils/Tools';
// import { TileLayerThreeRenderer } from '../../lib/ft/maptalks-tilelayer-three';

// maptalks.TileLayer.registerRenderer('three', TileLayerThreeRenderer);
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

/**
 * FTTileLayer 类，用于管理地图的瓦片图层，并支持自定义图层样式。
 *
 * @class
 * @param {Object} viewer - 地图的 viewer 对象。
 * @param {Object} options - 图层的配置选项。
 * @param {string} [options.id] - 图层的唯一标识符。
 * @param {Object} [options.rightSideOptions] - 图层的附加配置选项。
 * @param {string} [options.rightSideOptions.url] - 瓦片图层的 URL 模板。
 * @param {string} [options.rightSideOptions.crs] - 瓦片图层的投影坐标参考系。
 * @param {Object} [options.rightSideOptions.maskOptions] - 图层的遮罩选项。
 * @param {boolean} [options.enable=true] - 图层是否可见。
 * @param {number} [options.zIndex=0] - 图层的 Z 轴顺序。
 * @param {function} [options.onload] - 图层加载完成后的回调函数。
 */
class FTTileLayer {
  /**
   * 构造函数
   * @param {Object} viewer - 地图的 Viewer 对象
   * @param {Object} options - 图层的配置选项
   */
  constructor(viewer, options) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = JSON.parse(JSON.stringify(options));
    this.layerconfig = this.options;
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

  /**
   * 重新加载瓦片图层，并应用新的样式设置。
   * @param {Object} params - 图层样式参数
   */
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

  /**
   * 更新图层设置，根据指定的键值对更新图层的属性。
   * @param {string} key - 要更新的属性名称
   * @param {*} value - 要设置的属性值
   */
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

  /**
   * 重新加载图层，根据新的数据重新加载瓦片图层。
   * @param {Object} data - 新的图层数据
   */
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

  /**
   * 初始化瓦片图层，使用提供的配置选项创建并添加图层到地图中。
   * @param {Object} options - 图层的配置选项
   */
  initlayer(options) {
    const opts = {
      ...this.options.rightSideOptions,
      // repeatWorld: false,
      cascadeTiles: true,
      urlTemplate: this.options.rightSideOptions.url,
      spatialReference: {
        projection: this.options.rightSideOptions.crs
      },
      // background: false,
      maxAvailableZoom: 16,
      alphaTest: 0.5,
      // // 解决透明图像隐藏threeLayer的bug
      // depthMask: false,
      zIndex: (this.options.zIndex ?? this.options.rightSideOptions.zIndex) || 0,
      visible: this.options.enable
      // renderer: 'three'
    };
    if (this.options.rightSideOptions.crs.includes('4326')) {
      opts.tileSystem = [1, -1, -180, 90];
    }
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

    // threeload测试
    // const threescene = this.viewer.threeLayer.getScene();
    // const tileThreeRenderer = this.tileLayer.getRenderer();
    // threescene.add(tileThreeRenderer.group);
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

  /**
   * 切换图层的可见性。
   * @param {boolean} isShow - 是否显示图层
   */
  switchVisible(isShow) {
    this.tileLayer.setOptions({
      visible: isShow
    });
  }

  /**
   * 移除图层，将其从地图中删除。
   */
  remove() {
    this.tileLayer.remove();
    this.added = false;
  }
}

export default FTTileLayer;
