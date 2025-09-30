/* eslint-disable no-restricted-properties */

import { BaseObject } from 'maptalks.three';
import {
  SphereGeometry,
  TextureLoader,
  MeshStandardMaterial,
  RepeatWrapping,
  Mesh,
  Group,
  Vector2,
  SRGBColorSpace,
  LinearSRGBColorSpace
} from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';

import Atmosphere from './effects/atmosphere';
import AtmosphereInner from './effects/atmosphereInner';
import EarthCloud from './effects/cloud';
import SphereLine from './effects/sphereLine';
import PointArea from './effects/pointArea';
import MaskMixStandardMaterial from './maskMixStandardMaterial';

// eslint-disable-next-line import/no-unresolved
// import earthPic from '../../../assets/texture/earth.ktx2?url';
import earthPic from '../../../assets/texture/earth1k.jpg';
import normalpic from '../../../assets/texture/earthnormal.jpg';
// import ppp from '../../../assets/texture/level1FoamTexture.png';
// 测试

const LEVEL5X = 32;
const LEVEL5Y = 16;

export default class FtEarth extends BaseObject {
  constructor(config, viewer) {
    super();
    this._initOptions({
      map: viewer.map,
      earthConfig: config,
      bloom: false
    });
    this.effects = {};
    this.viewer = viewer;
    this.config = config;
    // this.clock = new Clock();
    this.normalTexture = this.getloader().load(normalpic);
    this.normalTexture.offset.x = 0.25;
    this.normalTexture.wrapS = RepeatWrapping;
    this.canvas = document.createElement('canvas');
    this.geometry = new SphereGeometry(150000, 64, 32);
    this._createGroup();
    this.initEffects();
    this.getObject3d().position.set(0, 0, -180000);
    this.atmosphereMeshName = ['glowMeshInner', 'glowOutMeshInner', 'glowOutMesh', 'glowMesh'];
    this.rotateOffset = new Vector2(0, 0);
    window.earth = this;
  }

  initEffects() {
    const { effects } = this.config;
    if (effects) {
      effects.forEach((effect, index) => {
        switch (effect.type) {
          case 'pointArea':
            this.initPointArea(effect.config, index);
            break;
          case 'lineArea':
            this.initArea(effect.config, index);
            break;
          case 'cloud':
            this.initCloud(effect.config, index);
            break;
          case 'pic':
            this.initPic(effect.config, index);
            break;
          case 'tile':
            this.initTile(effect.config, index);
            break;
          case 'vec':
            this.initVec(effect.config, index);
            break;
          default:
            break;
        }
      });
    }
    this.initAtmosphere();
  }

  // initEarth() {
  //   switch (this.config.type) {
  //     case 'tile':
  //       this.creatLevel4Mat().then((mat) => {
  //         this.earthMesh.material = mat;
  //         this.earthMesh.material.needsUpdate = true;
  //       });
  //       break;
  //     case 'vec':
  //       this.creatVecMat().then((mat) => {
  //         this.earthMesh.material = mat;
  //         this.earthMesh.material.needsUpdate = true;
  //       });
  //       break;
  //     case 'pic':
  //       this.earthMesh.material = this.creatPicMat();
  //       this.earthMesh.material.needsUpdate = true;
  //       break;
  //     default:
  //       break;
  //   }
  // }

  initPic(effconfig, index) {
    const material = this.creatPicMat(effconfig);
    const mesh = new Mesh(this.geometry, material);
    mesh.material.needsUpdate = true;
    this.effects[`picEffect${index}`] = { type: 'pic', object: mesh };
    this.getObject3d().add(mesh);
  }

  initArea(effconfig, index) {
    if (!this.areaGroup) {
      const group = new Group();
      group.name = 'areaLine';
      this.getObject3d().add(group);
      this.areaGroup = group;
    }
    const line = new SphereLine(effconfig);
    this.effects[`lineArea${index}`] = { type: 'lineArea', object: line };
    this.line = line;
    this.line.line.then((res) => {
      this.areaGroup.add(res);
    });
  }

  initPointArea(effconfig, index) {
    const pointarea = new PointArea(effconfig);
    this.effects[`pointArea${index}`] = { type: 'pointArea', object: pointarea };
    this.getObject3d().add(pointarea.mesh);
  }

  initAtmosphere() {
    const atmosphere = new Atmosphere();
    const atmosphereinner = new AtmosphereInner();
    if (this.config.atmosphere === 'both' || this.config.atmosphere === 'outside') {
      atmosphere
        .createAtmoSphere({
          radius: 156500,
          color: '#1D77F8',
          opacity: 1
        })
        .forEach((mesh) => {
          this.getObject3d().add(mesh);
        });
    }
    if (this.config.atmosphere === 'both' || this.config.atmosphere === 'inside') {
      atmosphereinner
        .createAtmosphereInner({
          radius: 210000,
          color: '#ffffff',
          opacity: 0.5
        })
        .forEach((mesh) => {
          this.getObject3d().add(mesh);
        });
    }
  }

  initCloud(effconfig, index) {
    const cloud = new EarthCloud({
      radius: effconfig.radius,
      cloudUrl: effconfig.cloudUrl,
      speed: effconfig.speed,
      opacity: effconfig.opacity,
      direction: effconfig.direction || 0
    });
    this.effects[`cloud${index}`] = { type: 'cloud', object: cloud };
    this.getObject3d().add(cloud.cloud);
  }

  initTile(effconfig, index) {
    this.creatLevel4Mat(effconfig).then((mat) => {
      const mesh = new Mesh(this.geometry, mat);
      mesh.material.needsUpdate = true;
      this.effects[`tileEffect${index}`] = { type: 'tile', object: mesh };
      this.getObject3d().add(mesh);
    });
  }

  initVec(effconfig, index) {
    const mat = this.creatVecMat(effconfig);
    const mesh = new Mesh(this.geometry, mat);
    const scale = (effconfig.height + 150000) / 150000;
    mesh.scale.set(scale, scale, scale);
    mesh.material.needsUpdate = true;
    this.effects[`vecEffect${index}`] = { type: 'vec', object: mesh };
    this.getObject3d().add(mesh);
  }

  creatVecMat(effconfig) {
    const maskTex = this.getloader().load(earthPic); // 黑白
    maskTex.offset.x = 0.25;
    maskTex.colorSpace = LinearSRGBColorSpace;

    const blackTex = this.getloader().load(effconfig.sea.url); // 黑侧
    const whiteTex = this.getloader().load(effconfig.land.url); // 白侧
    // 如果有 sRGB 贴图，记得：
    // blackTex.encoding = THREE.sRGBEncoding;
    // whiteTex.encoding = THREE.sRGBEncoding;

    return new MaskMixStandardMaterial({
      maskMap: maskTex,
      maskChannel: 'r',
      threshold: 0.5,
      softness: 0.03,
      invert: false,

      blackMap: effconfig.sea.url ? blackTex : null, // 若不传则用 blackColor
      blackColor: effconfig.sea.color,
      blackOpacity: effconfig.sea.opacity,
      blackSRGB: true,

      whiteMap: effconfig.land.url ? whiteTex : null, // 若不传则用 whiteColor
      whiteColor: effconfig.land.color,
      whiteOpacity: effconfig.land.opacity,
      whiteSRGB: true,

      roughness: 0.7,
      metalness: 0.0, // 其它标准材质属性照常用
      transparent: true
    });
    // return new MeshStandardMaterial({
    //   map: maskTex,
    //   roughness: 0.7,
    //   metalness: 0.0 // 其它标准材质属性照常用
    // });

    // 运行时切换：颜色 / 贴图
    // mat.blackMap = null; // 改成只用颜色
    // mat.setBlackColor('#445566');
    // mat.whiteMap = whiteTex;
  }

  creatLevel4Mat(config) {
    const effectConfig = config || this.config;
    return new Promise((reslove) => {
      this.drawCavans(effectConfig).then((url) => {
        const texture = this.getloader().load(url);
        texture.colorSpace = SRGBColorSpace;
        texture.offset.x = 0.25;
        texture.wrapS = RepeatWrapping;
        const mat = new MeshStandardMaterial({
          map: texture,
          transparent: true
          // emissiveMap: texture
        });
        if (effectConfig.isaddNormal) {
          console.log(this.normalTexture);
          mat.normalMap = this.normalTexture;
        }
        reslove(mat);
      });
    });
  }

  creatPicMat(config) {
    const texture = this.getloader().load(config.sourceUrl);
    texture.colorSpace = SRGBColorSpace;
    texture.offset.x = 0.25;
    texture.wrapS = RepeatWrapping;
    const mat = new MeshStandardMaterial({
      map: texture,
      transparent: true
      // emissiveMap: texture
    });

    if (config.isaddNormal) {
      mat.normalMap = this.normalTexture;
    }
    return mat;
  }

  drawCavans(config) {
    const effectConfig = config || this.config;

    return new Promise((reslove) => {
      // 检查sourceUrl是否存在
      if (!effectConfig.sourceUrl) {
        console.warn('No sourceUrl provided for tile earth');
        const curCanvas = this.canvas;
        curCanvas.width = 256 * LEVEL5X;
        curCanvas.height = 256 * LEVEL5Y;
        const ctx = curCanvas.getContext('2d');
        ctx.clearRect(0, 0, curCanvas.width, curCanvas.height);
        reslove(curCanvas.toDataURL('image/jpg', 1));
        return;
      }

      const tilePromiseList = [];
      for (let xindex = 0; xindex < LEVEL5X; xindex += 1) {
        for (let yindex = 0; yindex < LEVEL5Y; yindex += 1) {
          const url = effectConfig.sourceUrl
            .replace('{x}', xindex)
            .replace('{y}', yindex)
            .replace('{z}', 5);
          const tileinfo = {
            width: 256,
            height: 256,
            url,
            xindex,
            yindex
          };
          tilePromiseList.push(FtEarth.loadTile(tileinfo));
        }
      }
      const curCanvas = this.canvas;
      curCanvas.width = 256 * LEVEL5X;
      curCanvas.height = 256 * LEVEL5Y;
      const filterString =
        effectConfig.canvasFilter ||
        'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)';
      Promise.all(tilePromiseList).then((res) => {
        const ctx = curCanvas.getContext('2d');
        ctx.globalAlpha = 1;
        ctx.filter = filterString || '';
        ctx.clearRect(0, 0, curCanvas.width, curCanvas.height);
        res.forEach((tile) => {
          ctx.drawImage(tile.img, tile.xindex * 256, tile.yindex * 256);
        });
        if (effectConfig.showText && effectConfig.texturl) {
          FtEarth.addText(4, effectConfig.texturl).then((textres) => {
            textres.forEach((texttile) => {
              // const props = [
              //   texttile.img,
              //   0,
              //   0,
              //   texttile.width,
              //   texttile.height,
              //   texttile.xindex * texttile.width * imgscale,
              //   texttile.yindex * texttile.height * imgscale,
              //   texttile.width * imgscale,
              //   texttile.height * imgscale
              // ];
              // console.log(props);
              ctx.drawImage(
                texttile.img,
                texttile.xindex * texttile.width,
                texttile.yindex * texttile.height
              );
            });
            reslove(curCanvas.toDataURL('image/jpg', 1));
          });
        } else {
          reslove(curCanvas.toDataURL('image/jpg', 1));
        }

        // ctx.filter = filterString || '';
      });
    });
  }

  static addText(level, texturl) {
    return new Promise((reslove) => {
      const curlevelx = LEVEL5X / Math.pow(2, 5 - level);
      const curlevely = LEVEL5Y / Math.pow(2, 5 - level);
      const tilePromiseList = [];
      for (let xindex = 0; xindex < curlevelx; xindex += 1) {
        for (let yindex = 0; yindex < curlevely; yindex += 1) {
          const url = texturl.replace('{x}', xindex).replace('{y}', yindex).replace('{z}', level);
          const tileinfo = {
            width: 256,
            height: 256,
            zoom: level,
            url,
            xindex,
            yindex
          };
          tilePromiseList.push(FtEarth.loadTile(tileinfo));
        }
      }
      Promise.all(tilePromiseList).then((res) => {
        reslove(res);
      });
    });
  }

  // rotateXY(x, y) {}

  rotateTo(rotateinfo) {
    const earthmesh = this.getObject3d();
    const { x, y } = rotateinfo;
    const container = this.options.map.getContainer();
    const screenTrueHeight =
      2 *
      Math.tan((Math.PI / 180) * (this.options.map.getFov() / 2)) *
      (this.options.map.getFrustumAltitude() + 180000);
    const screenTrueWidth = (container.clientHeight / container.clientWidth) * screenTrueHeight;
    const rotateXdelta = (x * screenTrueHeight) / 150000;
    const rotateYdelta = (y * screenTrueWidth) / 150000;

    const formerroatate = earthmesh.rotation.clone();
    let rotateX = formerroatate.x + rotateYdelta;
    let rotateY = formerroatate.y + rotateXdelta;
    // 计算X轴
    if (formerroatate.x + y > Math.PI / 2) {
      rotateX = Math.PI / 2;
    } else if (formerroatate.x + y < -Math.PI / 2) {
      rotateX = -Math.PI / 2;
    }
    // 计算Y轴
    if (formerroatate.y + x > Math.PI) {
      rotateY = -2 * Math.PI + formerroatate.y + x;
    } else if (formerroatate.y + x < -Math.PI) {
      rotateY = 2 * Math.PI + formerroatate.y + x;
    }
    earthmesh.rotation.set(rotateX, rotateY, 0);
    const cureuler = earthmesh.rotation;
    this.curPosition = { x: (-cureuler.y * 180) / Math.PI, y: (cureuler.x * 180) / Math.PI };
  }

  setRotate(rotate) {
    const earthmesh = this.getObject3d();
    earthmesh.rotation.set(rotate[0], rotate[1], 0);
    const cureuler = earthmesh.rotation;
    this.curPosition = { x: (-cureuler.y * 180) / Math.PI, y: (cureuler.x * 180) / Math.PI };
  }

  updateEffectByZoom(zoom) {
    if (zoom > 6 || zoom < 5) {
      return;
    }
    const curopasity = 6 - zoom;
    const ekeys = Object.keys(this.effects);
    ekeys.forEach((key) => {
      const effect = this.effects[key];
      if (effect.object.setOpacity) {
        effect.object.setOpacity(curopasity);
      }
    });
    // this.cloud.cloud.material.opacity = curopasity * this.cloud.cloud.material.formerOpacity;
    // this.areaGroup.traverse((child) => {
    //   if (child.isMesh) {
    //     child.material.opacity = curopasity;
    //   }
    // });
  }

  // _animation() {
  //   this.getObject3d().rotateY(0.01);
  // }

  static loadTile(tile) {
    return new Promise((reslove) => {
      const curimg = new Image();
      curimg.setAttribute('crossOrigin', 'anonymous');
      curimg.width = tile.width;
      curimg.height = tile.height;
      curimg.src = tile.url;
      curimg.onload = () => {
        reslove({ img: curimg, ...tile });
      };
    });
  }

  getloader(type = 'img') {
    this.loader ??= new TextureLoader();

    if (!this.ktxloader) {
      this.ktxloader = new KTX2Loader()
        .setTranscoderPath('/path/to/basis/') // 包含 basis_transcoder*.wasm / .js
        .detectSupport(this.viewer.threeLayer.getThreeRenderer());
    }

    return type === 'img' ? this.loader : this.ktxloader;
  }

  _animation() {
    // const delta = this.clock.getDelta();
    const ekeys = Object.keys(this.effects);
    ekeys.forEach((key) => {
      const effect = this.effects[key];
      if (effect.object.update) {
        effect.object.update(1);
      }
    });
  }
}
