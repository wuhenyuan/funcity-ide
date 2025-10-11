/* eslint-disable */

import { Spherical } from 'three';

export default class FtEarthViewControl {
  constructor(viewer, earth) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.earth = earth;
    this.curstate = 'tile';
    this.curZoom = this.map.getZoom ? this.map.getZoom() : 0;

    this.curPosition = this.map.getCenter ? this.map.getCenter() : { x: 0, y: 0 };
    this.curprjPosition = this.map.getCenter ? this.map._getPrjCenter() : { x: 0, y: 0 };
    this.isResetCenter = true;
    this.ismoving = false;
    this._progZoom = false; // 程序内触发缩放的小旗子

    this.initViewControl();
    this.initEarthEvent();
  }

  setZoomSafely(z) {
    this._progZoom = true;
    this.map.setZoom(z);
    requestAnimationFrame(() => {
      this._progZoom = false;
    });
  }

  initViewControl() {
    // 记录缩放前的中心点（用于回到 tile 模式）
    this.map._zoomTo = (nextZoom, origin) => {
      this.map._zoomLevel = nextZoom;
      this.map._calcMatrices();
      if (origin && this.map._startZoomCoord) {
        const p = this.map._containerPointToPoint(origin);

        const offset = p._sub(this.map._prjToPoint(this.map._getPrjCenter()));
        console.log(this.map._startZoomCoord, offset);
        // const movingPoint = this._containerPointToPoint(origin, undefined, undefined, this._startZoomCoord.z);
        // const point = this._prjToPoint(this._pointToPrj(movingPoint));
        // const offset = point._sub(this._prjToPoint(this._getPrjCenter()));
        let coord = this.map._startZoomCoord;
        if (this.curstate === 'tile' && this.map._startZoomCoord.x === 0) {
          coord = this.map.getProjection().project(this.curPosition);
        }
        if (this.curstate === 'earth') {
          coord.x = 0;
          coord.y = 0;
        }
        this.map._setPrjCoordAtOffsetToCenter(coord, offset);
      }
    };

    this.map._animateTo = (view, options = {}, step) => {
      if (this.map._mapAnimPlayer) {
        this.map._stopAnim(this.map._mapAnimPlayer);
      }
      this.map._isInternalAnimation = true;

      console.log('animateTo', view, options, step);

      this.map._mapAnimPlayer = this.map.animateTo(view, options, step);
      delete this.map._isInternalAnimation;
      return this.map._mapAnimPlayer;
    };
    this.map.on('zoomstart', (e) => {
      if (this._progZoom) return;
      this.curPosition = e.from > 6 ? this.map.getCenter() : this.earth.curPosition;
      this.curprjPosition = this.map._getPrjCenter();
    });

    // 缩放进行中：只更新数值/特效，不去 setView / setPitch / setBearing
    this.map.on('zooming', (e) => {
      if (this._progZoom) return;
      this.curZoom = e.to;
      // if (this.curstate === 'earth') {
      //   this.map.setCenter([0, 0]);
      // }
      if (this.earth.updateEffectByZoom) this.earth.updateEffectByZoom(this.curZoom);
    });

    // 缩放结束：再统一改视图和姿态
    this.map.on('zoomend', (e) => {
      this.curZoom = e.to;
      if (this._progZoom) return;
      this.updateView();
      this.setPitchSafely(e.from, e.to);
    });
  }

  // 避免在阈值 6 处除以 0；只在“缩小且处于 6~9 内”时按比例回正
  setPitchSafely(zoomfrom, zoomto) {
    if (zoomto - zoomfrom > 0 || zoomto > 9 || zoomfrom <= 6) return;
    const denom = zoomfrom - 6;
    if (Math.abs(denom) < 1e-6) return; // 防止除以 0

    const curpitch = this.map.getPitch();
    const curbearing = this.map.getBearing();
    const targetScale = (zoomto - 6) / denom;

    this.map.setPitch(curpitch * targetScale);
    this.map.setBearing(curbearing * targetScale);
  }

  toggleLayerSafely(layerId, visible) {
    try {
      const lh = this.viewer?.funcity?.layerHandler;
      if (!lh?.toggleLayer) {
        console.warn('[FtEarthViewControl] layerHandler.toggleLayer 不可用');
        return;
      }
      lh.toggleLayer({ id: layerId }, visible);
    } catch (err) {
      console.error('[FtEarthViewControl] 切换图层出错:', err);
    }
  }

  // 只在“跨过阈值 6”时切换模式并批量改视图，避免每一帧重复改动
  updateView() {
    const curzoom = this.curZoom;
    const tiles = this.viewer.funcity?.layerHandler?.labor?.tilelayers || [];
    const nextState = curzoom > 6 ? 'tile' : 'earth';
    if (nextState === this.curstate) return;
    const curLayers = this.viewer.funcity?.layerHandler?.curLayers || {};

    if (nextState === 'tile') {
      this.viewer.funcity.envManager.skyCloud.enabled = true;

      // 进入瓦片地图模式
      if (this.isResetCenter) {
        this.map.setView({ center: this.curPosition });
      } else {
        this.isResetCenter = true;
      }
      tiles.forEach((t) => {
        if (t?.options?.tileType === 'baseMap') t.tileLayer.group.visible = true;
      });
      const keys = Object.keys(curLayers);

      // 把第一个和 slice(2) 合并
      [keys[0], ...keys.slice(2)].forEach((id) => {
        if (id !== undefined) {
          const visible = curLayers[id].enable === false ? false : true;

          this.toggleLayerSafely(Number(id), visible);
        }
      });

      this.map.setOptions({ draggable: true, zoomInCenter: false });
      this.curstate = 'tile';
    } else {
      // 回到地球模式
      this.map.setView({ center: [0, 0] });
      this.viewer.funcity.envManager.skyCloud.enabled = false;

      tiles.forEach((t) => {
        if (t?.options?.tileType === 'baseMap') t.tileLayer.group.visible = false;
      });
      this.map.setOptions({ draggable: false, zoomInCenter: true });
      this.map.setBearing(0);
      this.map.setPitch(0);

      this.earth.show();
      Object.keys(curLayers)
        .slice(2)
        .forEach((id) => {
          this.toggleLayerSafely(Number(id), false); // 逐个关闭
        });
      const curcenter = this.curPosition;
      if (curcenter) {
        const lon = curcenter.x ?? curcenter.lng ?? curcenter[0];
        const lat = curcenter.y ?? curcenter.lat ?? curcenter[1];
        const curEarthRotate = [(Math.PI / 180) * lat, -(Math.PI / 180) * lon];
        this.earth.setRotate(curEarthRotate);
        console.log('setRotate', curEarthRotate);
      } else {
        this.earth.setRotate([0.5587921309751918, -1.9854104889876962]);
      }

      this.curstate = 'earth';
    }
  }

  initEarthEvent() {
    const container = this.map.getContainer();

    container.addEventListener('mousemove', (e) => {
      if (
        this.ismoving &&
        this.earth.getObject3d &&
        this.earth.getObject3d() &&
        this.curstate === 'earth'
      ) {
        const xmove = (e.clientX - this.clientX) / container.clientWidth;
        const ymove = (e.clientY - this.clientY) / container.clientHeight;
        this.earth.rotateTo({ x: xmove, y: ymove, time: e.timeStamp });
        this.clientX = e.clientX;
        this.clientY = e.clientY;
      }
    });

    container.addEventListener('mousedown', (e) => {
      if (e.button === 0 && this.curstate === 'earth') {
        this.clientX = e.clientX;
        this.clientY = e.clientY;
        this.ismoving = true;
      }
    });

    container.addEventListener('mouseup', (e) => {
      if (e.button === 0 && this.curstate === 'earth') {
        this.ismoving = false;
      }
    });
  }
}
