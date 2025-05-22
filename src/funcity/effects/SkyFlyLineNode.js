import {
  Mesh,
  PlaneGeometry,
  DoubleSide,
  AdditiveBlending,
  MeshBasicMaterial,
  RepeatWrapping,
  Group,
  TextureLoader
} from 'three';
import { MathTool } from '../utils';
import { BaseObject } from 'maptalks.three';
import skyFlyLine from '../data/texture/skyFlyLine.png';
import { setMinioUrl } from '../config';

export default class SkyFlyLineNode extends BaseObject {
  /**
   * @description 上升飞线
   * @param {object} options - 飞线参数
   * @param {number} options.bounds - 飞线随机范围
   * @param {number} options.count - 单条飞线内的个数(speed)
   * @param {number} options.lineNum -随机飞线数量
   * @param {number} options.scale - 飞线大小
   * @param {number} options.height - 动画到达最高的高度
   * @param {string} options.imgurl - 贴图相对路径
   */

  constructor(threelayer, options) {
    const baseOpt = {
      type: 'skyFlyLine',
      bounds: [113.32239, 23.1318, 113.4157, 23.17487],
      imgurl: skyFlyLine,
      count: 2,
      lineNum: 200,
      scale: 50,
      height: 0
    };
    const curOpt = {
      ...baseOpt,
      ...options,
      layer: threelayer,
      maxZoom: options.rightSideOptions?.maxZoom ?? options.maxZoom,
      minZoom: options.rightSideOptions?.minZoom ?? options.minZoom
    };
    super(curOpt);
    this.isSpaceEffectNode = true; // 标识
    this._imgUrl = curOpt.imgurl;
    this._entities = [];
    this._numMap = [];
    this._initOptions(curOpt);
    this._createGroup();

    this.createLineGroup(curOpt).forEach((mesh) => {
      this.getObject3d().add(mesh);
    });
    this.getObject3d().position.set(0, 0, options.mtZ + options.height / 2);
  }

  get entities() {
    return this._entities;
  }

  set entities(value) {
    this._entities = value;
  }

  get lineGroup() {
    return this._lineGroup;
  }

  set lineGroup(value) {
    this._lineGroup = value;
    if (value) {
      // this.add(value);
      this._isReady = true;
    }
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

  get app() {
    return this._app;
  }

  set app(value) {
    this._app = value;
  }

  get bounds() {
    return this._bounds;
  }

  set bounds(value) {
    this._bounds = value;
  }

  get count() {
    return this._count;
  }

  set count(value) {
    this._count = value;
  }

  get lineNum() {
    return this._lineNum;
  }

  set lineNum(value) {
    this._lineNum = value;
  }

  get numMap() {
    return this._numMap;
  }

  set numMap(value) {
    this._numMap = value;
  }

  get lineScale() {
    return this._lineScale;
  }

  set lineScale(value) {
    this._lineScale = value;
  }

  get lineHeight() {
    return this._lineHeight;
  }

  set lineHeight(value) {
    this._lineHeight = value;
  }
  get imgUrl() {
    return this._imgUrl;
  }

  set imgUrl(value) {
    this._imgUrl = value || '';
  }

  /**
   *  序列化方法
   */
  serialize() {} //

  /**
   * 反序列化方法
   *
   * @param data
   */
  deserialize(data) {
    super.deserialize(data);
  }

  setNumMap(i) {
    this.numMap[i] = new TextureLoader().load(this.imgUrl);
    this.numMap[i].wrapS = RepeatWrapping;
    this.numMap[i].wrapT = RepeatWrapping;
    this.numMap[i].repeat.set(1, 150 / this.lineLenght);
    this.numMap[i].offset.y = Math.random();
  }

  getMaterial(index) {
    this.setNumMap(index);
    const material = new MeshBasicMaterial({
      map: this.numMap[index],
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide
    });
    return material;
  }

  createLineGroup(data) {
    const { count, lineNum, scale, imgurl, height, lineLength } = data;
    this.count = count;
    this.lineNum = lineNum;
    this.lineScale = scale;
    this.lineLenght = lineLength;
    this.imgUrl = setMinioUrl(
      imgurl,
      window.viewer ? window.viewer.baseUrl : window.threeMgr.viewer.app.viewer.baseUrl
    );
    this.numMap = new Array(this.lineNum);

    const linearr = [];
    for (let i = 0; i < this.lineNum; i += 1) {
      const geometry = new PlaneGeometry(0.01, height);
      const material = this.getMaterial(i);
      const [x1, y1, x2, y2] = this.options.bounds;
      const positionx = MathTool.randomNum(x1, x2, 6);
      const positionz = MathTool.randomNum(y1, y2, 6);
      const mesh = new Mesh(geometry, material);
      mesh.rotation.set(Math.PI / 2, 0, 0);
      const z = this.options.layer.distanceToVector3(0, 0).x;
      mesh.position.set(positionx, positionz, z); // 相机y轴
      mesh.scale.set(this.lineScale * 30, 1, 1);
      mesh.renderOrder = 1;
      mesh.layers.enable(1);
      linearr.push(mesh);
    }
    return linearr;
  }

  update(data) {
    // dispose
    this.getObject3d().clear();
    this.numMap = null;
    // create
    if (data) {
      this.options = { ...this.options, ...data };
      this.options.rightSideOptions = data;
      this.createLineGroup(this.options).forEach((mesh) => {
        this.getObject3d().add(mesh);
      });
      this.getObject3d().position.set(0, 0, data.mtZ + data.height / 2);
    }
  }

  dispose() {
    this.getObject3d().traverse((child) => {
      if (child.isMesh) {
        child.geometry.dispose();
        child.material.dispose();
      }
    });
  }

  _animation() {
    if (this.numMap && this.numMap.length === this.lineNum) {
      for (let i = 0; i < this.lineNum; i += 1) {
        this.numMap[i].offset.y += -(0.01 * this.options.speed);
      }
    }
  }
}
