/* eslint-disable sonarjs/no-identical-functions */
import { setMinioUrl } from '@/config';
import RippleWall from '../../../effects/RippleWall';

const { THREE, maptalks } = window;
export default class RippleWallLine {
  constructor(lyr, options) {
    this.lyr = lyr;
    this.configs = {
      maxZoom: options.config.rightSideOptions.maxZoom,
      minZoom: options.config.rightSideOptions.minZoom
    };
    this.create(options.lineStrings, options.config);
    this.toggle(options.config.enable);
    this.initZoomHandle();
  }

  // 创建普通线
  create(LineStrings, configs) {
    const config = configs.rightSideOptions.style;
    let meshes = [];
    // eslint-disable-next-line no-restricted-syntax
    for (const multiLineString of LineStrings) {
      let lines = null;
      if (multiLineString instanceof maptalks.MultiLineString) {
        lines = multiLineString._geometries.map((lineString) => {
          return this.createLine(lineString, config);
        });
      } else {
        lines = this.createLine(multiLineString, config);
      }
      this.lyr.addMesh(lines);
      meshes = meshes.concat(lines);
    }
    this.meshes = meshes;
    this.setAltitude(config.altitude);
    this.added = true;
  }

  createLine(lineString, config) {
    return new RippleWall(
      lineString.getCoordinates().map((v) => [v.x, v.y]),
      {
        height: config.height || 0.01,
        altitude: config.altitude || 0,
        speed: config.speed || 0.015,
        opacity: config.opacity || 1.5,
        num: config.num || 3,
        hiz: config.hiz || 0.15,
        color: config.color || '#9999FF'
      },
      this.lyr
    );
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
      } else if (this.added) {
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

  // 更新normalLine的样式
  updateFtSymbol(key, val) {
    if (['minZoom', 'maxZoom'].includes(key)) {
      this.configs[key] = val;
      this.zoomHandle();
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
      const texture = new THREE.TextureLoader().load(setMinioUrl(val));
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
      this.setOptions({ key: 'speed', value: val / 1000 });
    } else if (key === 'enable') {
      console.log(1);
    } else {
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
    this.meshes.forEach((mesh) => {
      mesh.setAltitude(alt);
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
    window.map.off('zoomend', this.zoomHandle);
    this.meshes = null;
    this.material = null;
  }
}
