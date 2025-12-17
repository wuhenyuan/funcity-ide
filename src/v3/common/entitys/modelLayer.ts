import { Coordinate } from 'maptalks-gl';
import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import {
  useMaptalks,
  useGroupLayer,
  useScene,
  useRenderer,
  useThreeLayer
} from '../../core/plugins';
import { resourceLoader } from '../../core/resource/resourceLoader.ts';
import { getClassnameByType, generateRandom } from '../../utils/index';
import { GltfRes } from '../../core/resource/definitions/gltfRes.ts';
import { GeoPositionComponent } from '../components/GeoPositionComponent';
import { Resource } from './../../core/resource/resource';
import { Mesh, Group, MathUtils, AnimationMixer, AnimationClip, LoopRepeat, LoopOnce } from 'three';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';
import { HdrService } from '../service/hdrService';

export class ModelLayer extends Entity {
  public jsonData!: any;
  public center!: any;
  public centerPt!: Coordinate;
  mesh: Mesh | Group;
  loadingTracker: LoadingTrackerService;

  animationPlayer?: AnimationClip;
  private _rawJsonData: any; // 用于存储原始 jsonData，避免代理循环

  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
  }
  static {
    setClassName(this, getClassnameByType('modelLayer', ''));
  }

  get roPosition() {
    return this.jsonData.rightSideOptions.position;
  }
  set roPosition(v: Array<number>) {
    this.jsonData.rightSideOptions.position = v;
    this.ensure(GeoPositionComponent).setCoordinate(this.jsonData.rightSideOptions.position, v[2])
  }

  get roRotation() {
    return this.jsonData.rightSideOptions.rotation;
  }
  set roRotation(v: Array<number>) {
    this.jsonData.rightSideOptions.rotation = v;
    this.mesh.rotation.set(
      ...this.jsonData.rightSideOptions.rotation.map((v: number) => MathUtils.degToRad(v))
    );
  }

  get roScale() {
    return this.jsonData.rightSideOptions.scale;
  }
  set roScale(v: Array<number>) {
    this.jsonData.rightSideOptions.scale = v;
    this.mesh.scale.set(...this.jsonData.rightSideOptions.scale);
  }

  get isAnimationLoop() {
    return this.jsonData.rightSideOptions.isAnimationLoop;
  }
  set isAnimationLoop(v: boolean) {
    this.jsonData.rightSideOptions.isAnimationLoop = v;
    if (this.animationPlayer) {
      this.animationPlayer.loop = v ? LoopRepeat : LoopOnce;
    }
  }

  get isAnimationPlay() {
    return this.jsonData.rightSideOptions.isAnimationPlay;
  }
  set isAnimationPlay(v: boolean) {
    this.jsonData.rightSideOptions.isAnimationPlay = v;
    this.toggleAnimationPlay(v);
  }

  onInit(jsonData: any) {
    this.jsonData = jsonData; // Store original data
    this.loadingTracker.reportProgress(this.jsonData.id, 10, 100);

    const { rightSideOptions } = this.jsonData; // Use the proxied jsonData
    this.ensure(GeoPositionComponent).setCoordinate(rightSideOptions.position);
    this._addModel(this.jsonData);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  private async _addModel(jsonData: any) {
    const gltf = await resourceLoader.load(jsonData.url, GltfRes).instance();
    console.log(gltf);
    const { animations, scene } = gltf;

    const model = scene;
    const envmap = useScene().envMap;
    // 获取 HDR 服务配置的强度值
    const hdrService = this.getEngine()?.getService<HdrService>('hdr') || HdrService.instance;
    const hdrIntensity = hdrService?.config?.intensity ?? 0.22; // 如果配置中没有值，使用默认值 0.22
    model.traverse((obj: any) => {
      if (obj.isMesh) {
        obj.layertype = 'modelLayer';
        obj.material.transparent = false;
        obj.material.depthWrite = true;
        obj.material.depthTest = true;
        obj.castShadow = true;
        obj.receiveShadow = true;
        if (envmap) {
          // 处理单个材质
          if (obj.material && obj.material.envMap !== undefined) {
            obj.material.envMap = envmap;
            // 使用接口配置的强度值
            obj.material.envMapIntensity = hdrIntensity;
            obj.material.needsUpdate = true;
          }
          // 处理材质数组
          if (Array.isArray(obj.material)) {
            obj.material.forEach((mat: any) => {
              if (mat && mat.envMap !== undefined) {
                mat.envMap = envmap;
                // 使用接口配置的强度值
                mat.envMapIntensity = hdrIntensity;
                mat.needsUpdate = true;
              }
            });
          }
          // v.material.envMapRotation.set(0, 0, Math.PI / 2, 'XYZ');
        }
      }
    });
    this.mesh = model;
    this.roRotation = jsonData.rightSideOptions.rotation;
    this.roScale = jsonData.rightSideOptions.scale;
    if (animations.length > 0) {
      const mixer = new AnimationMixer(scene);
      this.animationPlayer = mixer.clipAction(animations[0]);
      this.animationPlayer.loop = jsonData.rightSideOptions.isAnimationLoop ? LoopRepeat : LoopOnce;
      this.toggleAnimationPlay(jsonData.rightSideOptions.isAnimationPlay);
    }
    (this as any).add(model);
    this.loadingTracker.reportProgress(this.jsonData.id, 100, 100);
  }

  toggleAnimationPlay(isBool: boolean) {
    if (!this.animationPlayer) return;
    if (isBool) {
      this.animationPlayer.play();
    } else {
      this.animationPlayer.stop();
    }
  }

  onStart() { }

  onTick(deltaTime: number) { }

  onDispose() {
    (this as any).remove(this.mesh);
  }

  onSave() {
    // return;
  }
}
