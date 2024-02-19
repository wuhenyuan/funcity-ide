/* eslint-disable sonarjs/no-identical-functions */

// import * as maptalks from 'maptalks';
import { setMinioUrl } from '../../../config';
import * as meshline from '../../../effects/meshline/main';
import SpriteLine from '../../../effects/SpriteLine';
import GeoSpriteLine from '../../../effects/GeoSpriteLine';

const { THREE } = window;

export default class NormalLine {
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
        center: configs.center
      },
      this.material,
      this.lyr
    );
    this.meshes.push(geoLine);
    this.lyr.addMesh(this.meshes);
    this.setAltitude(config.altitude);
    this.added = true;
  }

  _mergeLine(lines) {
    const counters = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      return [...prev, ...geometry.getAttribute('counters').array];
    }, []);
    const next = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      return [...prev, ...geometry.getAttribute('next').array];
    }, []);
    const position = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      return [...prev, ...geometry.getAttribute('position').array];
    }, []);
    const previous = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      return [...prev, ...geometry.getAttribute('previous').array];
    }, []);
    const side = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      return [...prev, ...geometry.getAttribute('side').array];
    }, []);
    const uv = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      return [...prev, ...geometry.getAttribute('uv').array];
    }, []);
    const width = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      return [...prev, ...geometry.getAttribute('width').array];
    }, []);
    let count = 0;
    const index = lines.reduce((prev, cur) => {
      const { geometry } = cur.getObject3d().children[0];
      const arr = geometry.index.array.map((v) => v + count);
      count += Math.max(...geometry.index.array);
      return [...prev, ...arr];
    }, []);
    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setAttribute(
      'counters',
      new THREE.BufferAttribute(new Float32Array(counters), 1)
    );
    bufferGeometry.setAttribute('next', new THREE.BufferAttribute(new Float32Array(next), 3));
    bufferGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(position), 3)
    );
    bufferGeometry.setAttribute(
      'previous',
      new THREE.BufferAttribute(new Float32Array(previous), 3)
    );
    bufferGeometry.setAttribute('side', new THREE.BufferAttribute(new Float32Array(side), 1));
    bufferGeometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
    bufferGeometry.setAttribute('width', new THREE.BufferAttribute(new Float32Array(width), 2));
    bufferGeometry.setIndex(new THREE.BufferAttribute(new Float32Array(index), 1));
    bufferGeometry.computeBoundingBox();
    bufferGeometry.computeVertexNormals();
    const line = new THREE.Mesh(bufferGeometry, this.material);
    line.name = 'testline';

    this.lyr.getScene().add(line);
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
      lineWidth: config.lineWidth || 5,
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
      const texture = new THREE.TextureLoader().load(
        setMinioUrl(val, window.viewer ? window.viewer.baseUrl : window.funcity.viewer.baseUrl)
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
      console.log(1);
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
    this.highlightmaterial = null;
  }
}
