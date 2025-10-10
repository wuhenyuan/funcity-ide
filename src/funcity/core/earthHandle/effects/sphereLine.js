import * as THREE from 'three';
import * as BufferGeometryUtils from '../../../lib/examples/jsm/utils/BufferGeometryUtils';
// import * as maptalks from 'maptalks-gl';
import * as meshline from '../../../effects/meshline/main';
import { GeoUtil } from '../../../effects/geoutil/index';
import GeoJsonDecryptor from '../../../utils/GeoJsonDecryptor';

export default class SphereLine {
  constructor(option) {
    const baseConfig = {
      color: '#ff0000',
      lineWidth: 3,
      opacity: 1,
      fill: null,
      repeatX: 1,
      repeatY: 1,
      url: null,
      data: null,
      canvasHeight: 1080,
      canvasWidth: 1920
    };
    this.config = { ...baseConfig, ...option };
    this.geoutil = new GeoUtil();

    this.line = this.initLine(option);
  }

  async initLine(option) {
    const { data, url } = option;
    let geojson = null;
    if (data) {
      geojson = data;
    } else {
      // const startTime = performance.now();
      const decryptor = new GeoJsonDecryptor();
      try {
        // 使用 await 等待 loadFile 方法完成;
        const { decrypte, decryptTime } = await decryptor.loadFile(url);
        geojson = decrypte;
        window.totalDecryptTime += decryptTime;
      } catch (error) {
        console.error('处理文件时发生错误:', error);
        // 可以选择处理错误的情况，例如设置 geojson 为一个默认值
        geojson = {};
      }
    }
    const meshes = [];
    geojson.features.forEach((elem) => {
      // 新建一个省份容器：用来存放省份对应的模型和轮廓线
      const { coordinates } = elem.geometry;
      coordinates.forEach((multiPolygon) => {
        multiPolygon.forEach((polygon) => {
          const positions = [];
          const percent = [];
          const linGeometry = new THREE.BufferGeometry();
          for (let i = 0; i < polygon.length; i += 1) {
            const pos = this.degreeToEArth([polygon[i][0], polygon[i][1]]);
            positions.push(pos.x, pos.y, pos.z);
            percent.push(i / polygon.length);
          }
          linGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
          linGeometry.setAttribute('percent', new THREE.Float32BufferAttribute(percent, 1));
          const meshLine = new meshline.MeshLine();
          meshLine.setGeometry(linGeometry);
          meshes.push(meshLine);
        });
      });
    });
    const bufferGeometry = BufferGeometryUtils.mergeGeometries(meshes.map((g) => g.geometry));
    const material = this.getNormalMaterial(option);
    const line = new THREE.Mesh(bufferGeometry, material);

    line.rotateX(Math.PI / 2);
    this.line = line;

    return line;
  }

  degreeToEArth(degrees) {
    const earthDegree = [degrees[0], -degrees[1]];
    return this.geoutil.degreeToXYZ(earthDegree, 150000 + this.config.height);
  }

  // 创建普通线纹理
  getNormalMaterial(config) {
    if (this.material) return this.material;
    // 创建纹理
    let texture = null;
    if (config.fill) {
      texture = new THREE.TextureLoader().load(config.fill);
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
      lineWidth: config.lineWidth || 3,
      resolution: new THREE.Vector2(this.config.canvasWidth, this.config.canvasHeight),
      sizeAttenuation: false,
      transparent: true,
      opacity: config.opacity
    });
    return this.material;
  }

  update(delta) {
    if (this.material && this.material.uniforms.offset.value) {
      const speed = this.config.speed ? this.config.speed : 1;
      this.material.uniforms.offset.value.x += speed * delta * 0.005;
    }
  }

  setOpacity(opacity) {
    if (this.line) {
      this.line.material.opacity = opacity * this.config.opacity;
    }
  }

  effectUpdate(key, value) {
    if (typeof key !== 'string') return;
    this.config[key] = value;
    this.applyPropertyUpdate(key, value);
  }

  applyPropertyUpdate(property, value) {
    if (!this.line) {
      return;
    }
    if (property === 'height') {
      this.line = this.initLine(this.config);
      return;
    }
    if (property === 'fill') {
      this.updateMaterial();
      return;
    }
    this.updateMaterialProperty(property, value);
  }

  updateMaterial() {
    if (this.line) {
      const newMaterial = this.getNormalMaterial(this.config);
      if (this.line.material) {
        this.line.material.dispose();
      }
      this.line.material = newMaterial;
    }
  }

  updateMaterialProperty(property, value) {
    if (!this.line || !this.line.material) {
      return;
    }
    const { material } = this.line;
    const { uniforms } = material;
    switch (property) {
      case 'color':
        if (uniforms.color && uniforms.color.value) {
          uniforms.color.value.set(value);
        }
        break;
      case 'lineWidth':
        if (uniforms.lineWidth) {
          uniforms.lineWidth.value = value;
        }
        break;
      case 'opacity':
        if (uniforms.opacity) {
          uniforms.opacity.value = value;
        }
        break;
      case 'repeatX':
        this.updateTextureRepeat('x', value);
        break;
      case 'repeatY':
        this.updateTextureRepeat('y', value);
        break;
      default:
        break;
    }
  }

  // 更新纹理重复
  updateTextureRepeat(axis, value) {
    const { material } = this.line;
    if (material && material.uniforms && material.uniforms.map && material.uniforms.map.value) {
      material.uniforms.map.value.repeat[axis] = value;
    }
  }
}
