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
import { JsonRes } from '../../core/resource/definitions/builtinResources';
import { EncryptedGeoJsonRes } from '../../core/resource/definitions/encryptedGeoJsonRes.ts';
import TextureArrayToData3D from '../../utils/TextureArrayToData3D';
import { GeoPositionComponent } from '../components/GeoPositionComponent';
import { Resource } from './../../core/resource/resource';
import { OceanComponent } from '../components/polygonComponent';
import { SpaceAreaComponent } from '../components/polygonComponent';
import * as turf from '@turf/turf';
import { useLoadingTrackerService, LoadingTrackerService } from '../../core/plugins/loadingTracker';

export class PolygonLayer extends Entity {
  textureBuilder!: TextureArrayToData3D;
  public jsonRes!: Resource;
  public jsonData!: any;
  public center!: any;
  public centerPt!: Coordinate;
  loadingTracker: LoadingTrackerService;

  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
  }
  static {
    setClassName(this, getClassnameByType('geojsonLayer', 'polygon'));
  }

  onInit(jsonData: any) {
    this.textureBuilder = new TextureArrayToData3D(useRenderer(), {
      width: 512, // 目标切片宽
      height: 512, // 目标切片高
      fit: 'cover', // cover / containEdge / stretch
      storeSRGB: true // 输出是否保存为 sRGB 编码（颜色贴图时建议 true）
    });
    this.jsonData = jsonData;
    this.loadingTracker.reportProgress(this.jsonData.id, 10, 100);

    this._addlayer(jsonData);
    // let handler = this.onClick.addOnce(() => {});
    // handler.dispose(jsonData);
  }

  private async _addlayer(jsonData: any) {
    const url = jsonData.url?.trim();
    const sourceType = url?.toLowerCase().endsWith('.ftg') ? 'minio' : 'origin';
    const ResourceCtor = sourceType === 'minio' ? EncryptedGeoJsonRes : JsonRes;
    const encRes = resourceLoader.load(url, ResourceCtor);
    this.jsonRes = encRes;
    const geojson = await this.jsonRes.instance();
    // const bbox = turf.bbox(geojson);
    const center = turf.center(geojson);
    this.center = center.geometry.coordinates;
    this.ensure(GeoPositionComponent).setCoordinate(this.center);
    // this.jsonData.
    if (jsonData.rightSideOptions.renderType === 'building') {
      this.ensure(SpaceAreaComponent);
    } else {
      this.ensure(OceanComponent);
    }
    this.loadingTracker.reportProgress(this.jsonData.id, 100, 100);
  }

  onStart() {}

  onTick(deltaTime: number) {}

  onSave() {
    // return;
  }
}

// TileLayer.registerClass();
