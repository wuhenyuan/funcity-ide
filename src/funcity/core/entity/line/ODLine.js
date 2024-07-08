// eslint-disable-next-line import/no-cycle
import FlowODLine from '../../../effects/flowODline';
import * as THREE from '../../../lib/three144';
import { setMinioUrl } from '../../../config';
import * as meshline from '../../../effects/meshline/main';

export default class ODLine {
  constructor(lyr, options, eventBus) {
    this.lyr = lyr;
    this.eventBus = eventBus;
    this.lineStrings = options.lineStrings;
    this.configs = {
      maxZoom: options.config.rightSideOptions.maxZoom,
      minZoom: options.config.rightSideOptions.minZoom,
      config: options.config
    };
    this.create(this.lineStrings, this.configs.config);
    this.toggle(options.config.enable);
  }

  // 创建普通线
  create(LineStrings, configs) {
    const config = configs.rightSideOptions.style_od;
    this.getODMaterial(config);

    this.meshes = [];
    const geoLine = new FlowODLine({
      lineWidth: config.lineWidth || 500,
      color: config.color || '#fff',
      height: config.height || 10000,
      isClose: config.isClose || false,
      speed: config.speed / 5 || 0.2,
      curveNum: config.curveNum || 20,
      path: LineStrings,
      layer: this.lyr
    });
    this.geometry = geoLine;
    geoLine.name = configs.name;
    geoLine.on('click', (e) => {
      this.eventBus.activeInfo = {
        layer: e.target.layer,
        name: e.target.name,
        options: e.target.options
      };
      this.eventBus.pointLineChose();
    });
    this.meshes.push(geoLine);
    this.lyr.addMesh(this.meshes);
    this.setAltitude(config.altitude);
    this.added = true;
  }

  setZoom(type, value) {
    if (this.meshes && this.meshes.length > 0) {
      this.meshes.forEach((mesh) => {
        // eslint-disable-next-line no-param-reassign
        mesh.options[type] = value;
      });
    }
    this.lyr.map.fire('zoomend');
  }

  // 创建OD线纹理
  getODMaterial(config) {
    if (this.material) return this.material;
    // 创建纹理
    let texture = null;
    if (config.odFill) {
      texture = new THREE.TextureLoader().load(
        setMinioUrl(
          config.odFill,
          window.viewer ? window.viewer.baseUrl : window.funcity.viewer.baseUrl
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
      lineWidth: config.lineWidth * 100 || 500,
      resolution: new THREE.Vector2(this.lyr.map.width, this.lyr.map.height),
      sizeAttenuation: false,
      transparent: true
    });
    return this.material;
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

  // 更新ODLine的样式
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
      curMaterial.uniforms[key].value = new THREE.Color(val);
      this.destroy();
      this.create(this.lineStrings, this.configs.config);
    } else if (key === 'odFill') {
      if (!val) {
        curMaterial.uniforms.map.value = undefined;
        curMaterial.uniforms.useMap.value = false;
        return;
      }
      const texture = new THREE.TextureLoader().load(
        setMinioUrl(val, window.viewer ? window.viewer.baseUrl : window.funcity.viewer.baseUrl)
      );
      texture.anisotropy = 16;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      curMaterial.uniforms.useMap.value = true;
      curMaterial.uniforms.map.value = texture;
      this.destroy();
      this.create(this.lineStrings, this.configs.config);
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

  // bloom/speed
  setOptions(params) {
    this.meshes.forEach((mesh) => {
      // eslint-disable-next-line no-param-reassign
      mesh.options[params.key] = params.value;
    });
  }

  setAltitude(alt) {
    const altitude = alt < 1 ? 1 : alt;
    this.meshes.forEach((mesh) => {
      mesh.setAltitude(altitude);
    });
  }

  toggle(isBool) {
    if (isBool) {
      this.lyr.addMesh(this.meshes);
      return;
    }
    this.lyr.removeMesh(this.meshes);
  }

  destroy() {
    this.lyr.removeMesh(this.meshes);
    this.lyr.map.off('zoomend', this.zoomHandle);
    this.meshes = null;
    this.material = null;
  }
}
