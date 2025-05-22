/* eslint-disable sonarjs/no-identical-functions */

// import * as maptalks from 'maptalks-gl';
import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import { setMinioUrl } from '../../../config';
import * as meshline from '../../../effects/meshline/main';
import SpriteLine from '../../../effects/SpriteLine';
import GeoSpriteLine from '../../../effects/GeoSpriteLine';

/**
 * NormalLine 类用于在地图中创建和管理普通线的渲染。
 */
class NormalLine {
  /**
   * 构造函数，初始化 NormalLine 实例。
   * @param {Object} lyr - 地图图层对象，用于添加线条的图层。
   * @param {Object} options - 配置项，用于设置线条的属性。
   * @example
   * {
   *   lineStrings: [],                      // 线条坐标数组
   *   config: {
   *     rightSideOptions: {
   *       maxZoom: 18,                      // 最大缩放级别
   *       minZoom: 3,                       // 最小缩放级别
   *       style: {                          // 线条样式配置
   *         color: '#ffffff',               // 线条颜色
   *         lineWidth: 5,                   // 线条宽度
   *         fill: 'path/to/texture.png',    // 线条填充纹理
   *         repeatX: 1,                     // 纹理 X 轴重复
   *         repeatY: 1,                     // 纹理 Y 轴重复
   *         speed: 0.002,                   // 动画速度
   *         bloom: false,                   // 是否启用泛光效果
   *         altitude: 0                     // 线条的高度
   *       },
   *       enable: true                      // 是否启用线条
   *     }
   *   }
   * }
   * @param {Object} eventBus - 事件总线，用于触发和监听自定义事件, 可选项
   */
  constructor(lyr, options, eventBus) {
    this.lyr = lyr;
    this.layerconfig = options.config;
    this.eventBus = eventBus;
    this.configs = {
      maxZoom: options.config.rightSideOptions.maxZoom,
      minZoom: options.config.rightSideOptions.minZoom
    };
    this.create(options.lineStrings, options.config);
    this.toggle(options.config.enable);
  }

  // 解决隐藏问题
  fixVisible(lineStrings) {
    if (lineStrings.length === 0) return;
    let extent = null;
    lineStrings.forEach((line) => {
      if (!extent) {
        extent = line.getExtent();
      } else {
        extent = extent.combine(line.getExtent());
      }
    });
    const lineString = new maptalks.LineString([
      [extent.xmin, extent.ymax],
      [extent.xmax, extent.ymax],
      [extent.xmin, extent.ymin],
      [extent.xmax, extent.ymin]
    ]);
    const mt = new meshline.MeshLineMaterial({
      useMap: false,
      color: '#00ffff',
      lineWidth: 1,
      opacity: 0,
      sizeAttenuation: false,
      transparent: true
    });
    // eslint-disable-next-line consistent-return
    return new GeoSpriteLine(
      [lineString],
      // lineStrings.slice(0, 1),
      {
        speed: 0,
        bloom: false
      },
      mt,
      this.lyr
    );
  }

  /**
   * 创建普通线条。
   * @param {Array} LineStrings - 线条坐标数组。
   * @param {Object} configs - 配置项，用于设置线条的属性。
   */
  create(LineStrings, configs) {
    const config = configs.rightSideOptions.style;
    this.highlightmaterial = new meshline.MeshLineMaterial({
      useMap: false,
      color: '#00ffff',
      lineWidth: 5 * 2,
      sizeAttenuation: false,
      transparent: true
    });
    this.getNormalMaterial(config);

    this.meshes = [];
    const geoLine = new GeoSpriteLine(
      LineStrings,
      {
        speed: config.speed / 5 || 0.002,
        bloom: config.bloom || false,
        center: configs.center,
        maxZoom: configs.rightSideOptions.maxZoom,
        minZoom: configs.rightSideOptions.minZoom
      },
      this.material,
      this.lyr
    );
    // const fixMesh = this.fixVisible(LineStrings);
    geoLine.name = configs.name;
    geoLine.on('click', (e) => {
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
    this.meshes.push(geoLine);
    this.lyr.addMesh(this.meshes);
    this.setAltitude(config.altitude);
    this.added = true;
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

  createLine(lineString, config) {
    const line = new SpriteLine(
      lineString,
      {
        speed: config.speed / 1000 || 0.0001,
        bloom: config.bloom || false
      },
      this.material,
      this.lyr
    );
    ['mouseout', 'mouseover'].forEach((eventType) => {
      const self = this;
      line.on(eventType, function (e) {
        if (e.type === 'mouseout') {
          this.setSymbol(self.material);
        }
        if (e.type === 'mouseover') {
          this.setSymbol(self.highlightmaterial);
        }
      });
    });
    return line;
  }

  // 创建普通线纹理
  getNormalMaterial(config) {
    if (this.material) return this.material;
    // 创建纹理
    let texture = null;
    if (config.fill) {
      texture = new THREE.TextureLoader().load(
        setMinioUrl(
          config.fill,
          window.viewer ? window.viewer.baseUrl : window.threeMgr.viewer.app.viewer.baseUrl
        )
      );
      texture.anisotropy = 16;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.setX(config.repeatX || 1);
      texture.repeat.setY(config.repeatY || 1);
    }
    this.material = new meshline.MeshLineMaterial({
      color: config.color || '#fff',
      map: texture || undefined,
      useMap: !!texture,
      lineWidth: config.lineWidth || 5,
      resolution: new THREE.Vector2(this.lyr.map.width, this.lyr.map.height),
      sizeAttenuation: false,
      transparent: true
    });
    return this.material;
  }

  initZoomHandle() {
    const zoomHandle = () => {
      const zoom = this.lyr.map.getZoom();
      const { maxZoom, minZoom } = this.configs;
      if (zoom <= maxZoom && zoom > minZoom) {
        if (!this.added) {
          this.added = true;
          this.lyr.addMesh(this.meshes);
        }
      } else if ((zoom > maxZoom || zoom < minZoom) && this.added && this.added) {
        this.added = false;
        this.lyr.removeMesh(this.meshes);
      }
    };
    this.zoomHandle = zoomHandle;
    this.lyr.map.off('zoomend', this.zoomHandle);
    this.lyr.map.on('zoomend', this.zoomHandle);
    this.zoomHandle();
  }

  // 更新某个层级的style
  setStyle() {
    // 如果当前renderType不一样，需要找到相应的纹理（后面做）
    const curRightOption = this.configs.rightSideOptions.style;
    const { style } = curRightOption;
    Object.keys(style).forEach((key) => {
      const val = style[key];
      this.updateLineSymbol(key, val);
    });
  }

  /**
   * 更新 NormalLine 的样式。
   * @param {String} key - 样式属性键。
   * @param {Any} val - 样式属性值。
   */
  updateFtSymbol(key, val) {
    if (['minZoom', 'maxZoom'].includes(key)) {
      this.setZoom(key, val);
      return;
    }
    const curMaterial = this.material;
    if (key === 'altitude') {
      this.setAltitude(Number(val));
    } else if (key === 'color') {
      curMaterial.uniforms[key].value = new THREE.Color(val);
    } else if (key === 'fill') {
      if (!val) {
        curMaterial.uniforms.map.value = undefined;
        curMaterial.uniforms.useMap.value = false;
        return;
      }
      const texture = new THREE.TextureLoader().load(
        setMinioUrl(
          val,
          window.viewer ? window.viewer.baseUrl : window.threeMgr.viewer.app.viewer.baseUrl
        )
      );
      texture.anisotropy = 16;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      curMaterial.uniforms.useMap.value = true;
      curMaterial.uniforms.map.value = texture;
    } else if (key === 'repeatX') {
      curMaterial.uniforms.repeat.value.x = val;
    } else if (key === 'repeatY') {
      curMaterial.uniforms.repeat.value.y = val;
    } else if (key === 'bloom') {
      this.setOptions({ key: 'bloom', value: val });
    } else if (key === 'speed') {
      this.setOptions({ key: 'speed', value: val / 5 });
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
      // eslint-disable-next-line no-param-reassign
      mesh.options[params.key] = params.value;
    });
  }

  /**
   * 设置线条的高度。
   * @param {Number} alt - 高度值。
   */
  setAltitude(alt) {
    const altitude = alt < 1 ? 1 : alt;
    this.meshes.forEach((mesh) => {
      mesh.setAltitude(altitude);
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
   * 销毁 NormalLine 实例，移除线条和事件监听。
   */
  destroy() {
    this.lyr.removeMesh(this.meshes);
    this.lyr.map.off('zoomend', this.zoomHandle);
    this.meshes = null;
    this.material = null;
    this.highlightmaterial = null;
  }
}

export default NormalLine;
