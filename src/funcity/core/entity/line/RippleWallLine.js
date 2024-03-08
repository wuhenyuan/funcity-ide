/* eslint-disable no-unused-expressions */
/* eslint-disable sonarjs/no-identical-functions */
import * as maptalks from 'maptalks';
import * as THREE from 'three';
import { setMinioUrl } from '../../../config';
import RippleWall from '../../../effects/RippleWall';
import SpriteLine from '../../../effects/SpriteLine';
import * as meshline from '../../../effects/meshline/main';

// const { THREE } = window;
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

  create(LineStrings, configs) {
    const config = configs.rightSideOptions.style_rippleWall;
    const type = configs.rightSideOptions.ftMaterialType;
    let meshes = [];
    const options = RippleWallLine.createMaterialObj(config, type);
    this.material =
      type === 'ripple'
        ? RippleWall.createRippleMaterial(options)
        : RippleWall.createImgMaterial(options);
    // eslint-disable-next-line no-restricted-syntax
    for (const multiLineString of LineStrings) {
      let lines = null;
      if (multiLineString instanceof maptalks.MultiLineString) {
        lines = multiLineString._geometries.map((lineString) => {
          return this.createLine(lineString, options);
        });
      } else {
        lines = this.createLine(multiLineString, options);
      }
      meshes = meshes.concat(lines);
    }
    // 解决RippleWall流动太快问题
    meshes.forEach((mesh, i) => {
      if (i > 0) {
        // eslint-disable-next-line no-param-reassign
        mesh._animation = function () {
          const wall = this.getObject3d();
          // eslint-disable-next-line no-shadow
          wall.material.uniforms.time.value = meshes[0].getObject3d().material.uniforms.time.value;
        };
      }
    });
    this.meshes = meshes;
    if (type === 'img' && options.repeatX === 0) {
      this.updateRepeatX(options.fill, options.height, options);
    }
    this.lyr.addMesh(meshes);
    this.setAltitude(config.altitude);
    this.added = true;
    // this.fixVisible(LineStrings[0]);
  }

  // 解决隐藏问题
  fixVisible(multiLineString) {
    let lines = null;
    if (multiLineString instanceof maptalks.MultiLineString) {
      // eslint-disable-next-line prefer-destructuring
      lines = multiLineString._geometries[0];
      // lines = new maptalks.LineString(multiLineString._geometries[0].getCoordinates().slice(0, 2));
    } else {
      lines = multiLineString;
      // lines = new maptalks.LineString(multiLineString.getCoordinates().slice(0, 2));
    }
    const line = new SpriteLine(
      lines,
      {
        speed: 0,
        bloom: false
      },
      new meshline.MeshLineMaterial({
        color: '#fff',
        map: undefined,
        useMap: false,
        lineWidth: 5,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0
      }),
      this.lyr
    );
    // this.meshes.push(line);
    this.lyr.addMesh(line);
  }

  updateRepeatX(fill, height, val) {
    const image = new Image();
    image.src = setMinioUrl(
      fill,
      window.viewer ? window.viewer.baseUrl : window.funcity.viewer.baseUrl
    );
    image.onload = () => {
      const mesh = this.meshes[0].getObject3d();
      const oheight = this.lyr.distanceToVector3(height, height).x;
      this.material.uniforms.repeatX.value =
        mesh.geometry.trailLength / ((oheight / image.height) * image.width);
      // 保存repeatX
      // eslint-disable-next-line no-param-reassign
      val.repeatX = this.material.uniforms.repeatX.value;
      window.funcity.saveConfig('repeatX', this.material.uniforms.repeatX.value);
    };
  }

  static createMaterialObj(config, type) {
    const obj = {
      altitude: config.altitude || 0,
      opacity: config.opacity || 1.5,
      height: config.height || 0.01,
      type
    };
    Object.assign(obj, config[type]);
    return obj;
  }

  createLine(lineString, options) {
    return new RippleWall(
      lineString.getCoordinates().map((v) => [v.x, v.y]),
      this.material,
      options,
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
      } else if ((zoom > maxZoom || zoom < minZoom) && this.added) {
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

  createMaterialByType(config) {
    const type = config.ftMaterialType;
    const wallStyle = config.style_rippleWall;
    const obj = {
      altitude: wallStyle.altitude || 0,
      opacity: wallStyle.opacity || 1,
      height: wallStyle.height || 0.01,
      type
    };
    Object.assign(obj, wallStyle[type]);
    this.material.dispose();
    this.material = null;
    this.material =
      type === 'ripple' ? RippleWall.createRippleMaterial(obj) : RippleWall.createImgMaterial(obj);
    this.meshes.forEach((v) => {
      const mesh = v;
      Object.assign(mesh.options, obj);
      mesh.getObject3d().material = this.material;
    });
  }

  setHeight(height) {
    this.meshes.forEach((v) => {
      v.setHeight(height);
    });
  }

  // 更新normalLine的样式
  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateFtSymbol(key, val) {
    if (['minZoom', 'maxZoom'].includes(key)) {
      this.configs[key] = val;
      this.zoomHandle();
      return;
    }
    if (key === 'ftMaterialType') {
      this.createMaterialByType(val);
      return;
    }
    const curMaterial = this.material;
    if (key === 'altitude') {
      this.setAltitude(Number(val));
    } else if (key === 'color') {
      if (curMaterial.uniforms) {
        curMaterial.uniforms[key].value = new THREE.Color(val);
      } else {
        curMaterial.color = new THREE.Color(val);
      }
    } else if (key === 'height') {
      this.setHeight(val);
    } else if (key === 'fill') {
      const { fill } = val;
      if (!fill) {
        curMaterial.uniforms.map.value = null;
        return;
      }
      const texture = new THREE.TextureLoader().load(
        setMinioUrl(fill, window.viewer ? window.viewer.baseUrl : window.funcity.viewer.baseUrl)
      );
      texture.anisotropy = 16;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      curMaterial.uniforms.map.value = texture;
      this.updateRepeatX(fill, this.meshes[0].getHeight(), val);
    } else if (key === 'bloom') {
      this.setOptions({ key: 'bloom', value: val });
    } else if (key === 'speed') {
      this.setOptions({ key: 'speed', value: val });
    } else if (key === 'enable') {
      this.toggle(val);
    } else {
      curMaterial.uniforms ? (curMaterial.uniforms[key].value = val) : (curMaterial[key] = val);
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
    this.lyr.map.off('zoomend', this.zoomHandle);
    this.meshes = null;
    this.material = null;
  }
}
