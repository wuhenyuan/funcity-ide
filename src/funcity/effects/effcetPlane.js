import { BaseObject } from 'maptalks.three';
import { Extent } from 'maptalks-gl';
import {
  // Mesh,
  // Vector3,
  // Clock,
  PlaneGeometry,
  VideoTexture,
  MeshBasicMaterial,
  RepeatWrapping,
  TextureLoader,
  DoubleSide,
  AdditiveBlending
  // MeshLambertMaterial,
  // PointLight,
  // Color,
  // Float32BufferAttribute,
  // PointsMaterial,
  // Points,
  // Box3,
  // BufferAttribute,
  // RGBAFormat,
  // Group,
  // SRGBColorSpace
} from 'three';
import { setMinioUrl } from '../config';
// import lightSpot from '../data/texture/lightSpot1.png';
// import { MathTool } from '../utils';
// import { de } from 'element-plus/es/locale/index.mjs';

export default class EffectPlane extends BaseObject {
  constructor(viewer, config) {
    super();
    this.viewer = viewer;
    this._initOptions({
      layer: this.viewer.threeLayer,
      ...config,
      maxZoom: config.maxZoom,
      minZoom: config.minZoom
    });
    this.isSpaceEffectNode = true; // 标识
    this.geometry = undefined;
    this._range = config.range ? config.range : 10;
    this.center = config.center?.x ? config.center : this.viewer.map.getCenter();
    this._type = config.type || 'img';
    this.videoUrl = config.videoUrl || '';
    this.imgurl = config.imgurl || '';
    this._opacity = config.opacity || config.opacity === 0 ? config.opacity : 1;
    this._imgRepeat = config.imgRepeat || 1;

    this.createGeometry();
    this.createMat();
    this._createMesh(this.geometry, this.material);
    this.getObject3d().renderOrder = -2;
    this.getObject3d().position.set(...this.center);
    this.getObject3d().type = 'effectPlane';
  }

  get maxZoom() {
    return this.options.maxZoom;
  }

  set maxZoom(value) {
    this.options.maxZoom = value;
    this.options.layer.map.fire('zoomend');
  }

  get minZoom() {
    return this.options.minZoom;
  }

  set minZoom(value) {
    this.options.minZoom = value;
    this.options.layer.map.fire('zoomend');
  }

  get center() {
    return this._center;
  }

  set center(value) {
    this.options.center = value;
    const z = this.options.layer.altitudeToVector3(value.z, value.z).x;
    const center = value.x ? value : this.viewer.map.getCenter();
    this._center = this.options.layer.coordinateToVector3(center, z);
    if (this.getObject3d()) {
      this.getObject3d().position.set(...this._center);
    }
  }

  get range() {
    return this._range;
  }

  set range(value) {
    this._range = value;
    this.options.range = value;
    this.createGeometry();
    if (this.getObject3d()) {
      this.getObject3d().geometry = this.geometry;
    }
  }

  get imgRepeat() {
    return this._imgRepeat;
  }

  set imgRepeat(value) {
    this._imgRepeat = value;
    if (this.material) {
      this.material.map.repeat.set(value, value);
      this.material.needsUpdate = true;
    }
  }

  get videoUrl() {
    return this._videoUrl;
  }

  set videoUrl(value) {
    this._videoUrl = setMinioUrl(
      value,
      window.viewer ? window.viewer.baseUrl : window.threeMgr.viewer.app.viewer.baseUrl
    );
    if (this.type === 'video' && this.getObject3d()) {
      this.createMat();
      this.getObject3d().material = this.material;
    }
  }

  get imgurl() {
    return this._imgurl;
  }

  set imgurl(value) {
    this._imgurl = setMinioUrl(
      value,
      window.viewer ? window.viewer.baseUrl : window.threeMgr.viewer.app.viewer.baseUrl
    );
    if (this.type === 'img' && this.getObject3d()) {
      this.createMat();
      this.getObject3d().material = this.material;
    }
  }

  get opacity() {
    return this._opacity;
  }

  set opacity(value) {
    this._opacity = value;
    if (this.getObject3d()) {
      this.getObject3d().material.opacity = value;
    }
  }

  get type() {
    return this._type;
  }

  set type(value) {
    if (this._type !== value) {
      this._type = value;
      this.createMat();
      this.getObject3d().material = this.material;
      this.getObject3d().material.needsUpdate = true;
    }
  }

  createGeometry() {
    if (this.geometry) this.geometry.dispose();
    const widthHeight = this._range * 13.5;
    this.geometry = new PlaneGeometry(widthHeight, widthHeight);
  }

  createMat() {
    if (this.material) {
      this.material.dispose();
    }
    if (this.type === 'img') {
      const textureLoader = new TextureLoader();
      const texture = textureLoader.load(this._imgurl);
      texture.wrapS = RepeatWrapping;
      texture.wrapT = RepeatWrapping;

      // 设置重复次数
      texture.repeat.set(this.imgRepeat, this.imgRepeat);
      this.material = new MeshBasicMaterial({
        map: texture, // 使用纹理贴图
        side: DoubleSide, // 两面都渲染
        transparent: true,
        opacity: this.opacity,
        depthWrite: false
      });
    } else {
      const video = document.createElement('video');
      video.style.pointerEvents = 'none';
      video.crossOrigin = 'anonymous';
      video.src = this.videoUrl;
      video.autoplay = 'autoplay'; // 要设置播放
      video.loop = 'loop';
      video.muted = 'muted';
      video.load();
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            video.play();
          })
          .catch(() => {
            // eslint-disable-next-line no-console
            console.log('视频材质未缓存');
          });
      }
      const texture = new VideoTexture(video);
      texture.anisotropy = 0.5;
      this.material = new MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: this.opacity,
        blending: AdditiveBlending,
        depthWrite: false
      });
    }
  }

  // // 动画更新
  // update() {
  //   /* todo  之后可能出现的跑UV*/
  // }

  // _animation() {
  //   // this.update();
  // }

  fitExtent() {
    const { center } = this.options;
    const range = this.options.range * 0.011;
    return new Extent(center.x - range, center.y - range, center.x + range, center.y + range);
  }

  dispose() {
    this.geometry.dispose();
    this.material.map.dispose();
    this.material.dispose();
  }
}
