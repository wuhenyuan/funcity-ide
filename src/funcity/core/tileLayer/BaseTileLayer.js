// eslint-disable-next-line import/no-extraneous-dependencies
import { ThreeTileLayer } from 'maptalks-three-proxy';
import { LinearMipmapLinearFilter, MeshBasicMaterial, MeshStandardMaterial } from 'three';
import { generateRandom } from '../../utils/common';
// import { GUI } from 'dat.gui';

/**
 * BaseTileLayer 类，用于管理地图的瓦片图层，并支持自定义图层样式。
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
class BaseTileLayer {
  /**
   * 构造函数
   * @param {Object} viewer - 地图的 Viewer 对象
   * @param {Object} options - 图层的配置选项
   */
  constructor(viewer, options, skipInitLayer = false) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.options = JSON.parse(JSON.stringify(options));
    this.tileLayer = null;
    this.added = false;
    if (!skipInitLayer) {
      this.initlayer(options);
    }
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
      case 'layerFormat':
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
        this.updateFilter(value);
        break;
      case 'enable':
        this.setFilter();
        break;
      default:
        break;
    }
  }

  // eslint-disable-next-line class-methods-use-this
  updateFilter() {}

  // eslint-disable-next-line class-methods-use-this
  setFilter() {}

  /**
   * 重新加载图层，根据新的数据重新加载瓦片图层。
   * @param {Object} data - 新的图层数据
   */
  reload(data) {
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
   */
  initlayer(options) {
    const opts = {
      ...this.options.rightSideOptions,
      // repeatWorld: false,
      urlTemplate: this.options.rightSideOptions.url,
      spatialReference: {
        projection: this.options.rightSideOptions.crs
      },
      format: this.options.rightSideOptions.layerFormat,
      // maxAvailableZoom: 16,
      zIndex: (this.options.zIndex ?? this.options.rightSideOptions.zIndex) || 0,
      visible: this.options.enable,
      renderer: 'gl'
    };
    if (this.options.rightSideOptions.crs.includes('4326')) {
      opts.tileSystem = [1, -1, -180, 90];
    }
    // 初始化Layer
    this.tileLayer = new ThreeTileLayer(this.options.id ? this.options.id : generateRandom(), opts);
    this.tileLayer.addTo(this.viewer.groupLayer);
    this.tileLayer.group.name = 'BaseTileLayerMesh';
    this.tileLayer.group.userData.cid = this.options.id;
    // 目前Layer在threeLayer初始化之后创建，所以可以直接添加
    this.viewer.threeLayer.getScene().add(this.tileLayer.group);
    // 设置默认材质
    // this.tileLayer.getRenderer().defaultMaterial = new MeshBasicMaterial({
    //   color: 0xffffff,
    //   transparent: true
    // });

    this.tileLayer.getRenderer().overrideTileMaterialFunc = (e) => {
      e.texture.colorSpace = 'srgb';
      // 设置贴图过滤以兼容mipmap
      e.texture.minFilter = LinearMipmapLinearFilter;
      e.texture.anisotropy = 4;

      e.texture.generateMipmaps = true;
      e.texture.needsUpdate = true;
      return new MeshStandardMaterial({
        map: e.texture,
        color: 0xffffff,
        transparent: true
      });
    };

    // this.createColorCorrectMaterial();
    // this.tileLayer.getRenderer().defaultMaterial = new MeshBasicMaterial({
    //   color: 0xffffff,
    //   transparent: true
    // });

    if (options.onload) {
      options.onload();
    }
    this.added = true;
  }

  createColorCorrectMaterial() {
    this.tileLayer.getRenderer().overrideTileMaterialFunc = () => {
      // console.log(data);
      return new MeshBasicMaterial({
        color: 0xffffff,
        transparent: true
      });
    };
  }

  /**
   * 切换图层的可见性。
   * @param {boolean} isShow - 是否显示图层
   */
  switchVisible(isShow) {
    this.tileLayer.group.visible = isShow;
    this.tileLayer.setOptions({
      visible: isShow
    });
  }

  /**
   * 移除图层，将其从地图中删除。
   */
  remove() {
    this.viewer.threeLayer.getScene().remove(this.tileLayer.group);
    this.tileLayer.remove();
    this.added = false;
  }
}

export default BaseTileLayer;
