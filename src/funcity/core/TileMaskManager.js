import * as turf from '@turf/turf';
import * as maptalks from 'maptalks-gl';
import GeoJsonDecryptor from '../utils/GeoJsonDecryptor';
import { setMinioUrl } from '../config';

export default class TileMaskManager {
  constructor(viewer, layerhandle) {
    this.viewer = viewer;
    this.layerhandle = layerhandle;
    this._enable = false;
    this.decryptor = new GeoJsonDecryptor();
  }

  set enable(val) {
    this._enable = val;
    this.viewer.groupLayer.removeMask();
    if (val) {
      this.setMaskPolygon();
    }
  }

  get enable() {
    return this._enable;
  }

  update() {
    this.setMaskPolygon();
  }

  setMaskPolygon() {
    if (this.layerhandle.citys.lenght === 0) return;
    const requestarr = this.layerhandle.citys.map((city) => {
      return new Promise((reslove) => {
        this.decryptor.loadFile(setMinioUrl(city.data.url, this.viewer.baseUrl)).then((res) => {
          reslove(res.decrypte.features);
        });
      });
    });
    Promise.all(requestarr).then((resarr) => {
      let features = [];
      resarr.foreach((res) => {
        features = [...features, ...res];
      });
      let mergedPolygon = features[0];
      for (let i = 1; i < features.length; i += 1) {
        mergedPolygon = turf.union(mergedPolygon, features[i]);
      }
      const mask = new maptalks.MultiPolygon(mergedPolygon.geometry.coordinates, {
        smoothness: 1,
        enableClip: false,
        symbol: [
          {
            lineColor: '#404040',
            lineWidth: 106
          }
        ]
      });
      this.viewer.groupLayer.setMask(mask);
    });
    // return new maptalks.Polygon(boundary, {
    //   smoothness: 1,
    //   enableClip: false,
    //   symbol: [
    //     {
    //       lineColor: '#404040',
    //       lineWidth: 106
    //     }
    //   ]
    // });
  }
}
