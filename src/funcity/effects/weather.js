/* eslint-disable no-param-reassign */
/*
 * @Author: wenrongz 2920356983@qq.com
 * @Date: 2022-07-27 11:08:25
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-10-22 18:35:32
 * @FilePath: \ftthree\src\Entity\Other\weather.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import { BaseObject } from 'maptalks.three';
import cloud from '../data/map/cloud.png';
import rain from '../data/map/rain.png';
import snow1 from '../data/map/1.png';
import snow2 from '../data/map/2.png';
import snow3 from '../data/map/3.png';
import snow4 from '../data/map/4.png';
import snow5 from '../data/map/5.png';

const SNOWCOUNT = 5;
/**
 * @description 降雨天气或者降雪天气
 * @returns {Weather} -返回降雨天气或者降雪天气
 * @version 1.0.0
 */
class Weather extends BaseObject {
  /**
   * @description 粒子特效
   * @param {object} options - 参数
   * @param {string} options.dataType - 粒子类型
   * @param {number} options.count - 粒子数量
   * @param {number} options.area - 粒子范围
   * @param {number} options.speed - 粒子速度
   * @param {boolean} options.isThunder - 是否打雷
   * @param {Array} options.position - 粒子位置
   * @param {number} options.size - 粒子大小
   * @param {number} options.sizeAttenuation - 粒子是否近大远小  (雪)
   */
  constructor(options, layer) {
    const baseOpt = {
      type: 'rain',
      name: 'rain',
      count: 15000,
      area: 1000,
      speed: 0.1,
      isThunder: true,
      isCloud: false,
      position: [],
      size: 8,
      width: 8 / 90,
      height: 8,
      sizeAttenuation: false,
      enable: true
    };

    super();
    const p = layer.coordinateToVector3(
      options.position || [114.05430127922068, 22.541505031612218, 400]
    );
    let alt = (options.position ? options.position[2] : 400) * 1000;
    alt = layer.altitudeToVector3(alt, alt).x;
    this.position = [0, 0, alt];
    // this.position = options.position;
    options = maptalks.Util.extend({}, baseOpt, options, {
      layer
    });

    // 适配场景大小
    options.area *= 13.5;
    options.width /= 10;
    // Initialize internal configuration
    // https://github.com/maptalks/maptalks.three/blob/1e45f5238f500225ada1deb09b8bab18c1b52cf2/src/BaseObject.js#L135
    this._initOptions(options);
    this.layerconfig = options;
    // 纹理对应路径
    this.texturePath = {
      // rain,
      snow: [snow1, snow2, snow3, snow4, snow5]
    };
    this.time = 0;
    this.clock = new THREE.Clock();

    this._createGroup();
    this.getObject3d().name = 'Weather';
    this.entities = [];
    this.power = 50000;
    this.elapseTime = 0;
    this.add();
    this.getObject3d().position.set(p.x, p.y, 0);
    this.getObject3d().renderOrder = 100;

    if (options.onload) {
      options.onload();
    }
  }

  addCloud() {
    this.cloudParticles = [];
    const loader = new THREE.TextureLoader();
    loader.load(cloud, (texture) => {
      const cloudGeometry = new THREE.PlaneBufferGeometry(this.options.area, this.options.area);

      const cloudMaterial = new THREE.MeshLambertMaterial({
        map: texture,
        transparent: true,
        depthTest: false
      });
      for (let i = 0; i < 25; i += 1) {
        // eslint-disable-next-line no-shadow
        const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
        cloud.position.set(
          this.position[0] + Math.random() * this.options.area - this.options.area / 2,
          this.position[1],
          this.position[2] + Math.random() * this.options.area - 450
        );
        cloud.rotation.x = 1.16;
        cloud.rotation.y = -0.12;
        cloud.rotation.z = Math.random() * 360;
        cloud.material.opacity = 0.6;
        this.cloudParticles.push(cloud);
        this.entities.push(cloud);
        this.getObject3d().add(cloud);
      }
    });
  }

  addThunder() {
    this.point = new THREE.PointLight(0xffffff, 3000, this.options.area, 1.7);
    const position = this.options.layer.coordinateToVector3(this.options.position);
    // const alt =
    //   this.options.layer.altitudeToVector3(this.options.position[2], this.options.position[2]).x ||
    //   1000;
    this.point.position.set(position.x, position.y, 100);
    this.options.layer.getScene().add(this.point);
    this.entities.push(this.point);
  }

  createSnowGeometry(colorAttr, typeNum) {
    // 通过自定义几何体设置粒子位置
    const geoms = [];
    for (let k = 0; k < typeNum; k += 1) {
      const geometry = new THREE.BufferGeometry();
      const vertices = [];
      this.positions = [];
      // const colors = [];
      const velocities = [];
      for (let i = 0; i < this.options.count; i += 1) {
        vertices.push(
          this.position[0] + Math.random() * this.options.area - this.options.area / 2,
          this.position[1] + Math.random() * this.options.area - this.options.area / 2,
          this.position[2] * Math.random()
          // this.position[2] + Math.random() * this.options.area
        );
        velocities.push(Math.random() - 0.5 / 3, this.options.speed + Math.random() / 5);

        // // 颜色随机明暗度
        // const color = new THREE.Color(colorAttr);
        // const asHSL = {};
        // color.getHSL(asHSL);
        // color.setHSL(asHSL.h, asHSL.s, asHSL.l * Math.random());
        // colors.push(color.r, color.g, color.b);
      }
      this.positions = vertices;
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      // geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('velocity', new THREE.Float32BufferAttribute(velocities, 2)); // xy两个方向上的偏移量
      geoms.push(geometry);
    }

    return geoms;
  }

  createSnowMaterial(texturePath, typeNum) {
    // 使用图片纹理材质
    const materials = [];
    for (let i = 0; i < typeNum; i += 1) {
      const texture = new THREE.TextureLoader().load(texturePath[i]);
      const material = new THREE.PointsMaterial({
        size: this.options.size,
        map: texture, // 纹理
        transparent: true, // 透明
        opacity: 0.6, // 透明度
        depthTest: true, // 可以去掉texture的黑色背景
        depthWrite: true, // 可以去掉texture的黑色背景
        blending: THREE.AdditiveBlending, // 融合模式
        sizeAttenuation: this.options.fitView, // 粒子远小近大
        alphaTest: 0.1
      });
      materials.push(material);
    }
    return materials;
  }

  addSnow(texturePath, typeNum) {
    this.snowGeometrys = this.createSnowGeometry(0xcccccc, typeNum);
    if (!this.snowMaterial) {
      this.snowMaterial = this.createSnowMaterial(texturePath, typeNum);
    }
    // 点云
    // eslint-disable-next-line sonarjs/no-unused-collection
    this.snow = [];
    for (let i = 0; i < typeNum; i += 1) {
      const points = new THREE.Points(this.snowGeometrys[i], this.snowMaterial[i]);
      this.snow.push(points);
      this.entities.push(points);
      this.getObject3d().add(points);
    }
  }

  createRainGeometry() {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i < this.options.count; i += 1) {
      const pos = new THREE.Vector3();
      pos.x = this.position[0] + Math.random() * this.options.area - this.options.area / 2;
      pos.y = this.position[1] + Math.random() * this.options.area - this.options.area / 2;
      pos.z = Math.random() * this.position[2];
      //  const height = (box.max.y - box.min.y) / this.options.size;
      const { height, width } = this.options;

      vertices.push(
        pos.x + width,
        pos.y,
        pos.z + height / 2,
        pos.x - width,
        pos.y,
        pos.z + height / 2,
        pos.x - width,
        pos.y,
        pos.z - height / 2,
        pos.x + width,
        pos.y,
        pos.z - height / 2
      );

      normals.push(
        pos.x,
        pos.y,
        pos.z,
        pos.x,
        pos.y,
        pos.z,
        pos.x,
        pos.y,
        pos.z,
        pos.x,
        pos.y,
        pos.z
      );

      uvs.push(1, 1, 0, 1, 0, 0, 1, 0);

      indices.push(i * 4 + 0, i * 4 + 1, i * 4 + 2, i * 4 + 0, i * 4 + 2, i * 4 + 3);
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(normals), 3));
    geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2));
    geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(indices), 1));

    return geometry;
  }

  createRainMaterial() {
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.8,
      map: new THREE.TextureLoader().load(rain),
      depthWrite: true,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      sizeAttenuation: this.options.sizeAttenuation
    });
    material.format = THREE.RGBAFormat;

    material.onBeforeCompile = (shader) => {
      const getFoot = `
          uniform float top;
          uniform float bottom;
          uniform float time;
          varying vec3 pp;
          #include <common>
          float angle(float x, float y){
            return atan(y, x);
          }
          vec2 getFoot(vec2 camera,vec2 normal,vec2 pos){
              vec2 position;

              float distanceLen = distance(pos, normal);

              float a = angle(camera.x - normal.x, camera.y - normal.y);

              if(pos.x > normal.x){
                a -= 0.785;
              }
              else{
                a += 0.785;
              }

              position.x = cos(a) * distanceLen;
              position.y = sin(a) * distanceLen;

              return position + normal;
          }
          `;
      const beginVertex = `
          vec2 foot = getFoot(vec2(cameraPosition.x, cameraPosition.y),  vec2(normal.x, normal.y), vec2(position.x, position.y));
          float height = top-bottom;
          float y = normal.z - bottom - height*time;
          if(y < 0.0) y += height;
          float ratio = (1.0 - y /height) * (1.0 - y /height);
          y = height * (1.0 - ratio);
          y += bottom;
          y += position.z - normal.z;
          vec3 transform1 = vec3( foot.x,foot.x, foot.x);
          // vec3 transformed = vec3( foot.x, foot.y, y);
          vec3 transformed = vec3( position.x, position.y, y );
          pp = transform1;
          `;
      // const frag = `
      //     varying vec3 pp;
      //     #include <common>
      //   `;
      // const frag1 = `
      //     gl_FragColor = vec4(pp, 1.0);
      // `;
      shader.vertexShader = shader.vertexShader.replace('#include <common>', getFoot);
      // shader.fragmentShader = shader.fragmentShader.replace('#include <common>', frag);
      // shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', frag1);
      // eslint-disable-next-line no-param-reassign
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', beginVertex);

      // eslint-disable-next-line no-param-reassign
      shader.uniforms.cameraPosition = {
        value: new THREE.Vector3(0, 0, 200)
      };
      // eslint-disable-next-line no-param-reassign
      shader.uniforms.top = {
        value: this.position[2]
      };
      // eslint-disable-next-line no-param-reassign
      shader.uniforms.bottom = {
        value: 0
      };
      // eslint-disable-next-line no-param-reassign
      shader.uniforms.time = {
        value: 0
      };
      material.uniforms = shader.uniforms;
    };
    return material;
  }

  addRain() {
    const rainGeometry = this.createRainGeometry();
    const material = this.createRainMaterial();
    const mesh = new THREE.Mesh(rainGeometry, material);
    this.rain = mesh;
    this.entities.push(mesh);
    // mesh.position.z = this.options.layer.altitudeToVector3(
    //   this.options.position[2],
    //   this.options.position[2]
    // ).x;
    this.getObject3d().add(mesh);
  }

  add() {
    switch (this.options.dataType) {
      case 'rain':
        // if (this.options.isCloud) this.addCloud();
        if (this.options.isThunder) this.addThunder();
        this.addRain();
        break;
      case 'snow':
        this.options.isThunder = false;
        this.addSnow(this.texturePath[this.options.dataType], SNOWCOUNT);
        break;
      default:
        break;
    }
  }

  remove() {
    for (let i = 0; i < this.entities.length; i += 1) {
      if (this.entities[i].type === 'PointLight') {
        this.options.layer.getScene().remove(this.entities[i]);
        // eslint-disable-next-line no-continue
        continue;
      }
      this.getObject3d().remove(this.entities[i]);
      this.entities[i].geometry.dispose();
      this.entities[i].material.dispose();
    }
    this.entities = [];
  }

  updateRainGeometry() {
    if (!this.rain) {
      console.error('当前无雨实体');
    }
    const { geometry } = this.rain;
    // 创建包围盒设置范围
    const box = new THREE.Box3(
      new THREE.Vector3(
        this.position[0] - this.options.area,
        this.position[1] - this.options.area,
        -this.position[2]
      ),
      new THREE.Vector3(
        this.position[0] + this.options.area,
        this.position[1] + this.options.area,
        this.position[2]
      )
    );
    const vertices = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i < this.options.count; i += 1) {
      const pos = new THREE.Vector3();
      pos.x = Math.random() * (box.max.x - box.min.x) + box.min.x;
      pos.y = Math.random() * (box.max.y - box.min.y) + box.min.y;
      pos.z = Math.random() * (box.max.z - box.min.z) + box.min.z;
      //  const height = (box.max.y - box.min.y) / this.options.size;
      const { height, width } = this.options;

      vertices.push(
        pos.x + width,
        pos.y,
        pos.z + height / 2,
        pos.x - width,
        pos.y,
        pos.z + height / 2,
        pos.x - width,
        pos.y,
        pos.z - height / 2,
        pos.x + width,
        pos.y,
        pos.z - height / 2
      );

      normals.push(
        pos.x,
        pos.y,
        pos.z,
        pos.x,
        pos.y,
        pos.z,
        pos.x,
        pos.y,
        pos.z,
        pos.x,
        pos.y,
        pos.z
      );

      uvs.push(1, 1, 0, 1, 0, 0, 1, 0);

      indices.push(i * 4 + 0, i * 4 + 1, i * 4 + 2, i * 4 + 0, i * 4 + 2, i * 4 + 3);
    }

    // eslint-disable-next-line no-param-reassign
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(normals), 3));
    geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2));
    geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(indices), 1));
    // eslint-disable-next-line no-param-reassign
    geometry.needsUpdate = true;
  }

  updateSnowGeometry() {
    const geoms = this.createSnowGeometry(0xcccccc, SNOWCOUNT);
    this.snow.forEach((mesh, i) => {
      mesh.geometry.setAttribute('position', geoms[i].getAttribute('position'));
      mesh.geometry.setAttribute('velocity', geoms[i].getAttribute('velocity'));
      mesh.geometry.needsUpdate = true;
    });
  }

  updateGeometry() {
    if (this.options.dataType === 'rain') {
      this.updateRainGeometry();
    } else {
      this.updateSnowGeometry();
    }
  }

  setPosition(position) {
    const p = this.options.layer.coordinateToVector3(position);
    this.getObject3d().position.set(p.x, p.y, 0);
  }

  switchThunder(isShow) {
    if (isShow) {
      this.addThunder();
    } else {
      const scene = this.options.layer.getScene();
      scene.remove(this.point);
    }
  }

  update(key, value) {
    // 更新位置：
    if (key === 'position') {
      const p = this.options.layer.coordinateToVector3(value);
      const alt = this.options.layer.altitudeToVector3(value[2] * 1000, value[2] * 1000).x;
      this.position = [0, 0, alt];
      if (value[2] !== this.options.position[2]) {
        this.options.position = JSON.parse(JSON.stringify(value));
        this.remove();
        this.add();
      }
      // if (this.options.dataType === 'rain') {
      //   this.rain.position.z = alt;
      // }
      this.getObject3d().position.set(p.x, p.y, 0);
      this.options.position = JSON.parse(JSON.stringify(value));
      return;
    }
    // eslint-disable-next-line no-prototype-builtins
    if (this.options.hasOwnProperty(key)) {
      // 适配场景大小
      switch (key) {
        case 'area':
          this.options[key] = value * 13.5;
          break;
        case 'width':
          this.options[key] = value / 10;
          break;
        default:
          this.options[key] = value;
          break;
      }
    }
    switch (key) {
      case 'type':
        this.remove();
        this.add();
        break;
      case 'count':
      case 'area':
      case 'width':
      case 'height':
        this.updateGeometry();
        break;
      case 'size':
        this.updateSnowMaterial('size');
        break;
      case 'fitView':
        this.updateSnowFitView();
        break;
      case 'isThunder':
        this.switchThunder(value);
        break;
      case 'maxZoom':
      case 'minZoom':
        this.options.layer.map.fire('zoomend');
        break;
      default:
        break;
    }
  }

  updateSnowFitView() {
    this.snowMaterial.forEach((v) => {
      v.dispose();
    });
    this.snowMaterial = this.createSnowMaterial(this.texturePath[this.options.dataType], SNOWCOUNT);
    this.snow.forEach((v, i) => {
      v.material = this.snowMaterial[i];
    });
  }

  updateSnowMaterial(type) {
    this.snowMaterial.forEach((material) => {
      material[type] = this.options[type];
    });
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  _animation() {
    // if (!this.options.enable) return;
    if (this.options.dataType === 'rain') {
      // if (this.options.isCloud) {
      //   this.cloudParticles.forEach((i) => {
      //     const j = i;
      //     j.rotation.z -= 0.002;
      //   });
      // }
      // eslint-disable-next-line sonarjs/no-collapsible-if
      const delta = this.clock.getDelta();
      this.elapseTime += delta;
      // const elapseTime = this.clock.getElapsedTime();
      if (this.options.isThunder) {
        if (this.elapseTime % 10 > 3 * Math.random()) {
          this.point.visible = false;
        } else {
          this.point.visible = true;
        }
        if ((Math.random() > 0.93 || this.point.power > this.power * 1.5) && this.point.visible) {
          if (this.point.power < this.power + 300) {
            const p = this.options.layer.coordinateToVector3(this.options.position);
            this.point.position.set(
              p.x + (Math.random() - 0.5) * this.options.area,
              p.y + (Math.random() - 0.5) * this.options.area,
              100 - 30 + (Math.random() - 0.5) * 20
            );
          }
          this.point.power = this.power + (Math.random() - 0.5) * this.power;
        }
      }

      this.time = (this.time + delta * this.options.speed) % 1;
      this.rain.material.cameraPosition = this.options.layer.map.cameraPosition;

      if (this.rain.material.uniforms) {
        this.rain.material.uniforms.cameraPosition.value = this.options.layer.map.cameraPosition;
        this.rain.material.uniforms.time.value = this.time;
      }
    }
    if (this.options.dataType === 'snow') {
      this.snow.forEach((points) => {
        const { geometry } = points;
        const postBufferAttr = geometry.getAttribute('position');
        const velBufferAttr = geometry.getAttribute('velocity');
        for (let i = 0; i < postBufferAttr.count; i += 1) {
          // let posX = postBufferAttr.getX(i);
          let posY = postBufferAttr.getZ(i);

          // let velX = velBufferAttr.getX(i);
          const velY = velBufferAttr.getY(i);

          // posX -= velX;
          posY -= velY * this.options.speed;

          // if (posX <= -20 || posX >= 20) velX *= -1;
          // eslint-disable-next-line prefer-destructuring
          if (posY <= 0) posY = this.position[2];

          // postBufferAttr.setX(i, posX);
          postBufferAttr.setZ(i, posY);
          // velBufferAttr.setX(i, velX);
        }
        postBufferAttr.needsUpdate = true;
        velBufferAttr.needsUpdate = true;
      });
    }
  }

  destroy() {
    this.object3d.traverse((v) => {
      if (v.geometry) {
        v.geometry.dispose();
      }
      if (v.material) {
        v.material.dispose();
      }
    });
  }
}

export default Weather;
