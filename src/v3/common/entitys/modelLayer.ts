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
  constructor() {
    super();
  }
  static {
    setClassName(this, getClassnameByType('modelLayer', ''));
  }

  onInit(jsonData: any) {
    this.jsonData = jsonData;
    const { rightSideOptions } = jsonData;
    this.ensure(GeoPositionComponent).setCoordinate(rightSideOptions.position);
    this._addModel(jsonData);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  private async _addModel(jsonData: any) {
    const gltf = await resourceLoader.load(jsonData.url, GltfRes).instance();
    console.log(gltf);
    const model = gltf.scene;
    this.mesh = model;
    this.add(model);
    model.rotation.set(
      ...jsonData.rightSideOptions.rotation.map((v: number) => MathUtils.degToRad(v))
    );
  }

  onStart() {}

  onTick(deltaTime: number) {}

  onDispose() {
    this.remove(this.mesh);
  }

  onSave() {
    // return;
  }
}
