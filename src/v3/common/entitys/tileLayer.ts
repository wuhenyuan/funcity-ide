import { Entity } from '../../core/entity';
import { setClassName } from '../../core/classDB';
import { useMaptalks, useGroupLayer, useScene } from '../../core/plugins';
import { getClassnameByType, generateRandom } from '../../utils/index';
import { ThreeTileLayer } from 'maptalks-three-proxy';
import { LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three';
import { CloudShadowReceiver } from '../service/atmosphere/cloudShadowReceiver';

export class TileLayer extends Entity {
  constructor() {
    super();
  }
  tileLayer?: ThreeTileLayer;
  static {
    setClassName(this, getClassnameByType('TileLayer', 'wmts'));
  }

  onInit(jsonData: any) {
    // const { scene, renderer, camera } = useThree();

    this._addlayer(jsonData);

    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  onStart() {}

  onTick(deltaTime: number) {}

  private _addlayer(jsonData) {
    const opts = {
      ...jsonData.rightSideOptions,
      // repeatWorld: false,
      urlTemplate: jsonData.rightSideOptions.url,
      spatialReference: {
        projection: jsonData.rightSideOptions.crs
      },
      format: jsonData.rightSideOptions.layerFormat,
      // maxAvailableZoom: 16,
      zIndex: (jsonData.zIndex ?? jsonData.rightSideOptions.zIndex) || 0,
      visible: jsonData.enable,
      renderer: 'gl'
    };
    if (jsonData.rightSideOptions.crs.includes('4326')) {
      opts.tileSystem = [1, -1, -180, 90];
    }
    // 初始化Layer
    this.tileLayer = new ThreeTileLayer(jsonData.id ? jsonData.id : generateRandom(), opts);
    this.tileLayer.addTo(useGroupLayer());
    this.tileLayer.group.name = 'BaseTileLayerMesh';
    this.tileLayer.group.userData.cid = jsonData.id;
    // 目前Layer在threeLayer初始化之后创建，所以可以直接添加
    this.add(this.tileLayer.group);
    // 设置默认材质
    // this.tileLayer.getRenderer().defaultMaterial = new MeshBasicMaterial({
    //   color: 0xffffff,
    //   transparent: true
    // });

    this.tileLayer.getRenderer().overrideTileMaterialFunc = (e) => {
      e.texture.colorSpace = 'srgb';
      // 设置贴图过滤以兼容mipmap
      e.texture.minFilter = LinearMipmapLinearFilter;
      e.texture.anisotropy = 4;

      e.texture.generateMipmaps = true;
      e.texture.needsUpdate = true;
      const mat = new MeshStandardMaterial({
        map: e.texture,
        color: 0xffffff,
        transparent: true
      });
      CloudShadowReceiver.instance.patchMaterial(mat);
      return mat;
    };
  }

  onSave() {
    // return;
  }
}

// TileLayer.registerClass();
