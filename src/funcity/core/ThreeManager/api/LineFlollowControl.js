/*
 * @Author: chris.c Chris.C@frontop.cn
 * @Date: 2024-04-11 17:23:06
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-17 14:14:56
 * @FilePath: \funcity-ide\src\funcity\core\ThreeManager\api\Bar.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks';

class LineFollowControl {
  constructor(options, viewer) {
    this.options = options;
    this.viewer = viewer;
    this.initEntity();
  }

  initEntity() {
    const { coordinate, lineWidth, lineColor, markerFile, markerSize } = this.options;
    if (!coordinate && !Array.isArray(coordinate)) throw new Error('数据格式不对');

    const line = new maptalks.LineString(coordinate, {
      symbol: {
        lineWidth: lineWidth || 5,
        lineColor: lineColor || 'yellow'
      },
      properties: {
        altitude: coordinate.map((v) => v.z || 0)
      }
    });
    let layer = this.viewer.map.getLayer('vectorLayer');
    if (!layer) {
      layer = new maptalks.VectorLayer('vectorLayer', [], {
        enableAltitude: true
      }).addTo(this.viewer.map);
    }
    layer.setOptions({ enableAltitude: true });
    line.addTo(layer);

    this.viewer.map.setCenter(line.getCoordinates()[0]);

    this.layer = layer;
    this.line = line;

    if (markerFile) {
      this.point = new maptalks.Marker(coordinate[0], {
        symbol: {
          markerFile,
          markerWidth: markerSize || 50,
          markerHeight: markerSize || 50
        }
      }).addTo(layer);
    }
  }

  getBearing(c1, c2) {
    const p1 = turf.point(c1.toArray());
    const p2 = turf.point(c2.toArray());
    const bearing = turf.bearing(p1, p2);
    if (Math.abs(this.viewer.map.getBearing() - bearing) < 30) {
      return this.viewer.map.getBearing();
    }
    return bearing;
  }

  start() {
    this.player = this.line.animateShow(
      {
        duration: this.options.duration || 5000,
        easing: 'linear'
      },
      (frame, c) => {
        this.currentCoordinate = c.copy();
        if (c.z !== undefined) {
          this.curZ = c.z;
        }
        if (this.point) {
          this.point.setCoordinates(this.currentCoordinate);
          this.point.setAltitude(this.curZ || 0);
        }
        // eslint-disable-next-line sonarjs/no-collapsible-if
        if (this.preCoordinate) {
          if (!this.viewer.map.isInteracting()) {
            const bearing = this.getBearing(this.preCoordinate, this.currentCoordinate);
            this.viewer.map.setCenter(this.currentCoordinate);
            this.viewer.map.setBearing(bearing);
          }
        }
        this.preCoordinate = c.copy();
      }
    );
  }

  pause() {
    if (!this.player) return;
    this.player.pause();
  }

  play() {
    if (!this.player) return;
    this.player.play();
  }

  finish() {
    if (!this.player) return;
    this.player.finish();
  }

  cancel() {
    if (!this.player) return;
    this.player.cancel();
  }

  remove() {
    this.player = null;
    this.line.remove();
    if (this.point) this.point.remove();
  }
}

export default LineFollowControl;
