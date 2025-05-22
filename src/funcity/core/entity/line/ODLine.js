// eslint-disable-next-line import/no-cycle
import * as THREE from 'three';
import FlowODLine from '../../../effects/flowODline';
import { setMinioUrl } from '../../../config';

/**
 * ODLine 类用于在地图中创建和管理飞线的渲染。
 */
class ODLine {
  /**
   * 构造函数，初始化 ODLine 实例。
   * @param {Object} lyr - 地图图层对象，用于添加线条的图层。
   * @param {Object} options - 配置项，用于设置线条的属性。
   * @example
   * {
   *   lineStrings: [],                      // 线条坐标数组
   *   config: {
   *     rightSideOptions: {
   *       maxZoom: 18,                      // 最大缩放级别
   *       minZoom: 3,                       // 最小缩放级别
   *       style_od: {                       // OD线样式配置
   *         color: '#ffffff',               // 线条颜色
   *         lineWidth: 500,                 // 线条宽度
   *         odFill: 'path/to/texture.png',  // 线条填充纹理
   *         repeatX: 1,                     // 纹理 X 轴重复
   *         repeatY: 1,                     // 纹理 Y 轴重复
   *         speed: 0.2,                     // 动画速度
   *         curveNum: 20,                   // 曲线数量
   *         height: 10000,                  // 线条高度
   *         altitude: 1                     // 线条的高度
   *       },
   *       enable: true                      // 是否启用线条
   *     }
   *   }
   * }
   * @param {Object} eventBus - 事件总线，用于触发和监听自定义事件,可选项。
   */
  constructor(lyr, options, eventBus) {
    this.lyr = lyr;
    this.eventBus = eventBus;
    this.lineStrings = options.lineStrings;
    this.layerconfig = options.config;
    this.configs = {
      maxZoom: options.config.rightSideOptions.maxZoom,
      minZoom: options.config.rightSideOptions.minZoom,
      config: options.config
    };
    this.create(this.lineStrings, this.configs.config);
    this.toggle(options.config.enable);
  }

  // 创建普通线
  // eslint-disable-next-line sonarjs/cognitive-complexity
  create(LineStrings, configs) {
    const config = configs.rightSideOptions.style_od;
    let texture;
    if (config.odFill) {
      texture = new THREE.TextureLoader().load(
        setMinioUrl(
          config.odFill,
          window.viewer ? window.viewer.baseUrl : window.threeMgr.viewer.app.viewer.baseUrl
        )
      );
      texture.anisotropy = 16;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.setX(config.repeatX || 1);
      texture.repeat.setY(config.repeatY || 1);
    }
    this.meshes = [];
    this.geoLine = new FlowODLine({
      lineWidth: config.lineWidth || 1,
      color: config.color || '#fff',
      height: config.height || 10,
      isClose: config.isClose || false,
      speed: config.speed / 5 || 0.2,
      curveNum: config.curveNum || 20,
      altitude: config.altitude || 1,
      isRandom: config.random || false,
      texture,
      path: LineStrings,
      layer: this.lyr
    });
    this.geometry = this.geoLine;
    this.material = this.geoLine.material;
    this.geoLine.name = configs.name;
    this.geoLine.on('click', (e) => {
      if (this.eventBus) {
        this.eventBus.activeInfo = {
          layer: e.target.layer,
          name: e.target.name,
          options: e.target.options,
          coordinate: e.coordinate
        };
        this.eventBus.pointLineChose();
      }
    });
    this.meshes.push(this.geoLine);
    this.lyr.addMesh(this.meshes);
    this.setAltitude(config.altitude);
    this.added = true;
    if (config.bloom) {
      this.setOptions({ key: 'bloom', value: config.bloom });
    }
  }

  /**
   * 设置线条的缩放级别。
   * @param {String} type - 缩放类型（'maxZoom' 或 'minZoom'）。
   * @param {Number} value - 缩放值。
   */
  setZoom(type, value) {
    if (this.meshes && this.meshes.length > 0) {
      this.meshes.forEach((mesh) => {
        // eslint-disable-next-line no-param-reassign
        mesh.options[type] = value;
      });
    }
    this.lyr.map.fire('zoomend');
  }

  // 更新某个层级的style
  setStyle() {
    // 如果当前renderType不一样，需要找到相应的纹理（后面做）
    const curRightOption = this.configs.rightSideOptions.style_od;
    const { style } = curRightOption;
    Object.keys(style).forEach((key) => {
      const val = style[key];
      this.updateLineSymbol(key, val);
    });
  }

  /**
   * 更新 ODLine 的样式。
   * @param {String} key - 样式属性键。
   * @param {Any} val - 样式属性值。
   */
  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateFtSymbol(key, val) {
    if (['minZoom', 'maxZoom'].includes(key)) {
      this.setZoom(key, val);
      return;
    }
    const curMaterial = this.material;
    this.configs.config.rightSideOptions.style_od[key] = val;
    if (key === 'altitude') {
      this.setAltitude(Number(val));
    } else if (key === 'height' || key === 'curveNum') {
      this.destroy();
      this.create(this.lineStrings, this.configs.config);
    } else if (key === 'color') {
      this.geoLine.object3d.children.forEach((item) => {
        // eslint-disable-next-line no-param-reassign
        item.material.uniforms[key].value = new THREE.Color(val);
      });
    } else if (key === 'odFill') {
      if (!val) {
        this.geoLine.object3d.children.forEach((item) => {
          // eslint-disable-next-line no-param-reassign
          item.material.uniforms.map.value = null;
          // eslint-disable-next-line no-param-reassign
          item.material.uniforms.useMap.value = false;
        });
      }
      this.destroy();
      this.create(this.lineStrings, this.configs.config);
    } else if (key === 'repeatX') {
      this.geoLine.object3d.children.forEach((item) => {
        // eslint-disable-next-line no-param-reassign
        item.material.uniforms.repeat.value.x = val;
      });
    } else if (key === 'repeatY') {
      this.geoLine.object3d.children.forEach((item) => {
        // eslint-disable-next-line no-param-reassign
        item.material.uniforms.repeat.value.y = val;
      });
    } else if (key === 'lineWidth') {
      this.geoLine.object3d.children.forEach((item) => {
        // eslint-disable-next-line no-param-reassign
        item.material.uniforms[key].value = val;
      });
    } else if (key === 'bloom') {
      this.setOptions({ key: 'bloom', value: val });
    } else if (key === 'speed') {
      this.setOptions({ key: 'speed', value: val / 5 });
    } else if (key === 'random') {
      this.setOptions({ key: 'random', value: val });
      this.destroy();
      this.create(this.lineStrings, this.configs.config);
    } else if (key === 'enable') {
      this.added = val;
    } else if (curMaterial.uniforms[key]) {
      curMaterial.uniforms[key].value = val;
    }
  }

  /**
   * 设置线条的选项（如 bloom、speed）。
   * @param {Object} params - 选项参数对象。
   */
  setOptions(params) {
    this.meshes.forEach((mesh) => {
      if (params.key === 'speed') {
        mesh.object3d.children.forEach((child) => {
          // eslint-disable-next-line no-param-reassign,no-multi-assign
          child.speed = params.value === 0 ? 0 : params.value / 200;
        });
      } else {
        // eslint-disable-next-line no-param-reassign
        mesh.options[params.key] = params.value;
      }
    });
  }

  /**
   * 设置线条的高度。
   * @param {Number} alt - 高度值。
   */
  setAltitude(alt) {
    const altitude = alt < 1 ? 1 : alt;
    this.meshes.forEach((child) => {
      child.setAltitude(altitude);
    });
  }

  /**
   * 切换线条的可见性。
   * @param {Boolean} isBool - 是否显示线条。
   */
  toggle(isBool) {
    if (isBool) {
      this.lyr.addMesh(this.meshes);
      return;
    }
    this.lyr.removeMesh(this.meshes);
  }

  /**
   * 销毁 ODLine 实例，移除线条和事件监听。
   */
  destroy() {
    this.lyr.removeMesh(this.meshes);
    this.lyr.map.off('zoomend', this.zoomHandle);
    this.meshes = null;
    this.material = null;
  }
}

export default ODLine;
