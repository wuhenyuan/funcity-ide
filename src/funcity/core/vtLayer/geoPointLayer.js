/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2023-11-07 16:07:10
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-11-09 17:08:56
 * @FilePath: \funcity-ide\src\funcity\core\vtLayer\geoPointLayer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

const { maptalks } = window;

class GeoPointLayer {
  constructor(pointLayer) {
    this.pointLayer = pointLayer;
  }

  /**
   * @description 初始化PointLayer
   */
  static _createDefaultLayer(map) {
    const data = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1862434, 30.31784858, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.194314, 30.34644838, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1911453, 30.33728535, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1924787, 30.32657846, 300]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1723801, 30.27646996, 300]
          },
          properties: {}
        }
      ]
    };
    for (let i = 0; i < 100000; i += 1) {
      data.features.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [120.1723801 + Math.random(), 30.27646996 + Math.random(), 300]
        },
        properties: {}
      });
    }
    const layer = new maptalks.GeoJSONVectorTileLayer(`point`, {
      data
    });
    layer.on('dataload', (e) => {
      map.fitExtent(e.extent);
      // map.on('mousemove', (ee) => {
      //   const features = layer.identify(ee.coordinate);
      //   if (!features || !features.length) {
      //     return;
      //   }
      //   const { feature } = features[features.length - 1].data;
      //   console.log(feature);
      // });
    });
    layer.setStyle([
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
      }
    ]);

    layer.addTo(map.getLayer('group'));
    return layer;
  }

  /**
   * @description 初始化PointLayer，marker的方式
   */
  static createDefaultLayer(map) {
    const data = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1862434, 30.31784858, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.194314, 30.34644838, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1911453, 30.33728535, 100]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1924787, 30.32657846, 300]
          },
          properties: {}
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [120.1723801, 30.27646996, 300]
          },
          properties: {}
        }
      ]
    };
    for (let i = 0; i < 5000; i += 1) {
      data.features.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [120.1723801 + Math.random(), 30.27646996 + Math.random(), 300]
        },
        properties: {}
      });
    }
    const layer = new maptalks.PointLayer('point');

    layer.setStyle([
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
      }
    ]);
    layer.config({ altitude: 200 });
    maptalks.GeoJSON.toGeometry(data).forEach((marker) => {
      marker
        .on('mouseenter', (e) => {
          const { target } = e;
          target.updateSymbol({
            markerHeight: target._sizeSymbol.markerHeight * 1.5,
            markerWidth: target._sizeSymbol.markerWidth * 1.5
          });
        })
        .on('mouseout', (e) => {
          const { target } = e;
          target.updateSymbol({
            markerHeight: target._sizeSymbol.markerHeight / 1.5,
            markerWidth: target._sizeSymbol.markerWidth / 1.5
          });
          // 单体自己有symbol，则显示自己的symbol，否则则显示图层style的symbol，所以需要删除；
          delete target._symbol;
          console.log(target);
        });
      marker.addTo(layer);
    });
    layer.on('renderercreate', () => {
      map.fitExtent(layer.getExtent());
    });
    layer.addTo(map.getLayer('group'));
    return layer;
  }

  /**
   * @description 更新
   */
  updateSymbol(updateData) {
    this.pointLayer.updateSymbol(0, updateData);
  }
}

export default GeoPointLayer;
