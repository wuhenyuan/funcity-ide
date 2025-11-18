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
import { Mesh, Group, SphereGeometry, Texture, RepeatWrapping, MeshLambertMaterial } from 'three';
import { TextureRes } from '../../core/resource/definitions/textureRes.js';

export class EarthCloudLayer extends Entity {
  public jsonData!: any;
  texture: Texture;
  mesh: Mesh | Group;
  constructor() {
    super();
  }
  static {
    setClassName(this, getClassnameByType('earthLayer', 'cloud'));
  }

  onInit(jsonData: any) {
    this.jsonData = jsonData;
    const { rightSideOptions } = jsonData;
    this._addCloud(rightSideOptions);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  private async _addCloud(rightSideOptions: any) {
    this.texture = await resourceLoader.load(rightSideOptions.cloudUrl, TextureRes).instance();
    this.texture.wrapS = RepeatWrapping;
    this.texture.wrapT = RepeatWrapping;
    const material = new MeshLambertMaterial({
      map: this.texture,
      transparent: true,
      opacity: rightSideOptions.opacity,
      depthWrite: false
    });
    material.formerOpacity = rightSideOptions.opacity;
    const geometry = new SphereGeometry(rightSideOptions.height + 180000, 64, 64);
    const mesh = new Mesh(geometry, material);
    this.add(mesh);
    this.mesh = mesh;
  }

  onStart() {}

  onTick(deltaTime: number) {
    if (this.mesh && this.mesh.material.map) {
      const directionRad = (this.jsonData.rightSideOptions.direction * Math.PI) / 180;
      const offsetX =
        Math.cos(directionRad) * 0.00002 * this.jsonData.rightSideOptions.speed * deltaTime;
      const offsetY =
        Math.sin(directionRad) * 0.00002 * this.jsonData.rightSideOptions.speed * deltaTime;
      this.mesh.material.map.offset.x += offsetX;
      this.mesh.material.map.offset.y += offsetY;
    }
  }

  onDispose() {
    this.remove(this.mesh);
  }

  onSave() {
    // return;
  }
}
