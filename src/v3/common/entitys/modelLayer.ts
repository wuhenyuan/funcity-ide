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
import { Mesh, Group, MathUtils } from 'three';

export class ModelLayer extends Entity {
  public jsonData!: any;
  public center!: any;
  public centerPt!: Coordinate;
  mesh: Mesh | Group;
  private _rawJsonData: any; // 用于存储原始 jsonData，避免代理循环

  constructor() {
    super();
  }
  static {
    setClassName(this, getClassnameByType('modelLayer', ''));
  }

  onInit(jsonData: any) {
    this._rawJsonData = jsonData; // Store original data
    this.jsonData = new Proxy(this._rawJsonData, {
      set: (target, property, value, receiver) => {
        const result = Reflect.set(target, property, value, receiver);
        // 仅在 rightSideOptions 或其他需要立即反映到模型上的属性发生变化时更新模型
        if (property === 'rightSideOptions' || property === 'name' || property === 'visible') {
          this.updateModelProperties();
        }
        return result;
      }
    });
    const { rightSideOptions } = this.jsonData; // Use the proxied jsonData
    this.ensure(GeoPositionComponent).setCoordinate(rightSideOptions.position);
    this._addModel(this.jsonData);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  private async _addModel(jsonData: any) {
    const gltf = await resourceLoader.load(jsonData.url, GltfRes).instance();
    console.log(gltf);
    const model = gltf.scene;
    this.mesh = model;
    (this as any).add(model);
    this.updateModelProperties(); // Initial update after model is added
  }

  private updateModelProperties() {
    if (this.mesh && this.jsonData && this.jsonData.rightSideOptions) {
      const { rotation, position } = this.jsonData.rightSideOptions;
      if (rotation) {
        this.mesh.rotation.set(
          ...rotation.map((v: number) => MathUtils.degToRad(v))
        );
      }
      // 更新缩放
      if (this.jsonData.rightSideOptions.scale) {
        const { scale } = this.jsonData.rightSideOptions;
        this.mesh.scale.set(scale[0], scale[1], scale[2]);
      }
      // 更新可见性
      if (this.mesh instanceof Group && this.jsonData.visible !== undefined) {
        this.mesh.visible = this.jsonData.visible;
      }
      // 你可以在这里添加更多需要更新的属性 (例如 position, scale)
      // 例如:
      // if (position) {
      //   this.ensure(GeoPositionComponent).setCoordinate(position);
      // }
    }
  }

  onStart() {}

  onTick(deltaTime: number) {}

  onDispose() {
    (this as any).remove(this.mesh);
  }

  onSave() {
    // return;
  }
}
