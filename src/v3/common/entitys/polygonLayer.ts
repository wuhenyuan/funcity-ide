/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-12-03 18:15:18
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-04 11:01:46
 * @FilePath: \funcity-ide\src\v3\common\entitys\polygonLayer.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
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
  bbox: any[] = [];
  private _geojson: any | null = null;
  loadingTracker: LoadingTrackerService;

  constructor() {
    super();
    this.loadingTracker = useLoadingTrackerService();
  }
  static {
    setClassName(this, getClassnameByType('geojsonLayer', 'polygon'));
  }

  onInit(jsonData: any) {
    this.textureBuilder = new TextureArrayToData3D({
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
    const geojson = await encRes.instance();
    this.jsonRes = encRes;
    this._geojson = geojson;
    const center = turf.center(geojson);
    this.bbox = turf.bbox(geojson);
    console.log(this.bbox);

    this.center = center.geometry.coordinates;
    this.ensure(GeoPositionComponent).setCoordinate(this.center);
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
