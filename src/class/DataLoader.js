/* eslint-disable class-methods-use-this */
import { generateRandom } from '@/utils/util';

const { maptalks } = window;
export default class DataLoader {
  constructor(map) {
    if (!map) {
      return new Error('map未初始化');
    }
    this.map = map;
    return this;
  }

  loadWMTS() {}

  loadGeoJson(url, name) {
    const layer = new maptalks.GeoJSONVectorTileLayer(
      name || `geojson_${generateRandom().slice(0, 5)}`,
      {
        data: url
      }
    );
    layer.setStyle([
      // 点
      {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'point'
          },
          sceneConfig: {
            collision: true,
            fading: false,
            depthFunc: 'always'
          },
          type: 'icon'
        },
        symbol: {
          markerType: 'ellipse',
          markerFill: '#1bbc9b',
          markerHeight: 21,
          markerWidth: 21
        }
      },
      // 线
      {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'line'
          },
          sceneConfig: {},
          type: 'line'
        },
        symbol: {
          lineColor: '#E2E2E2',
          lineOpacity: 1,
          lineWidth: 2
        }
      },
      // 面
      {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'fill'
          },
          type: 'fill'
        },
        symbol: {
          polygonFill: '#577570'
        }
      }
    ]);

    return layer;
  }

  fetchGeoJson(url, handle) {
    return fetch(url)
      .then((res) => res.json())
      .then((result) => {
        return maptalks.GeoJSON.toGeometry(result, (geometry) => {
          // TODO 针对单个图形进行处理
          if (handle) handle(geometry);
          console.log('geometry', geometry);
        });
      });
  }
}
