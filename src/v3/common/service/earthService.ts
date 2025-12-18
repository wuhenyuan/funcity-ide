import { defineService, Service } from '../../core/service';
import type { Engine } from '../../core/engine.ts';
import { Earth } from '../entitys/earth/earth.ts';
import { useEngine } from '../../core/engine.ts';
export class EarthService extends Service {
  mapType: string = 'earth';
  mapZoom: number = 1;
  mapCenter: any = { x: 0, y: 0, z: 0 };
  map: any;
  _timeOfDay: number = 8.5;
  _dayOfYear: number = 180;
  earth?: Earth;
  isServiceZooming: boolean = false;
  curPixelPosition: any = { x: 0, y: 0 };
  constructor(map?: any, earth?: Earth) {
    super();
    this.earth = earth;
    this.map = map;
  }

  static _instance: EarthService;
  static get instance() {
    if (!this._instance) {
      this._instance = new EarthService();
    }
    return this._instance;
  }

  set timeOfDay(value) {
    this._timeOfDay = value;
    this.earth.setDayAndTime(this._dayOfYear, this._timeOfDay);
  }

  get timeOfDay() {
    return this._timeOfDay;
  }

  set dayOfYear(value) {
    this._dayOfYear = value;
    this.earth.setDayAndTime(this._dayOfYear, this._timeOfDay);
  }

  get dayOfYear() {
    return this._dayOfYear;
  }

  onInit(engine: Engine) {
    this.initViewControl();
    this.initEarthEvent();
  }

  setZoomSafely(z: number) {
    this.isServiceZooming = true;
    this.map.setZoom(z);
    requestAnimationFrame(() => {
      this.isServiceZooming = false;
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
        let coord = this.map._startZoomCoord;
        // 修复在 tile 模式下，缩放后，中心点不在屏幕中心的问题
        if (this.mapType === 'tile' && this.map._startZoomCoord.x === 0) {
          coord = this.map.getProjection().project(this.mapCenter);
        }
        if (this.mapType === 'earth') {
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

      this.map._mapAnimPlayer = this.map.animateTo(view, options, step);
      delete this.map._isInternalAnimation;
      return this.map._mapAnimPlayer;
    };
    this.map.on('zoomstart', (e) => {
      if (this.isServiceZooming) return;
      this.mapCenter = e.from > 6 ? this.map.getCenter() : this.mapCenter;
    });

    // 缩放进行中：只更新数值/特效，不去 setView / setPitch / setBearing
    this.map.on('zooming', (e) => {
      if (this.isServiceZooming) return;
      this.mapZoom = e.to;
      this.setPitchSafely(e.from, e.to);
      // if (this.mapType === 'earth') {
      //   this.map.setCenter([0, 0]);
      // }
      if (this.earth?.updateEffectByZoom) this.earth?.updateEffectByZoom(this.mapZoom);
    });

    // 缩放结束：再统一改视图和姿态
    this.map.on('zoomend', (e) => {
      this.mapZoom = e.to;
      if (this.isServiceZooming) return;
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

  // toggleLayerSafely(layerId, visible) {
  //   try {
  //     const lh = this.viewer?.funcity?.layerHandler;
  //     if (!lh?.toggleLayer) {
  //       console.warn('[FtEarthViewControl] layerHandler.toggleLayer 不可用');
  //       return;
  //     }
  //     lh.toggleLayer({ id: layerId }, visible, false);
  //   } catch (err) {
  //     console.error('[FtEarthViewControl] 切换图层出错:', err);
  //   }
  // }

  // 只在“跨过阈值 6”时切换模式并批量改视图，避免每一帧重复改动
  updateView() {
    const nextState = this.mapZoom > 6 ? 'tile' : 'earth';
    if (nextState === this.mapType) return;
    if (this.earth) {
      this.earth.visible = nextState === 'tile' ? false : true;
      const obj = this.earth;
      obj.layers.enable(10);
      if (obj) {
        obj.traverse((child) => {
          if (child.isMesh) {
            // 默认层照常
            child.layers.enable(0);
            // 额外开启 lighting mask 层
            child.layers.enable(10);
          }
        });
      }
      console.log('log ~ index.js:34 ~ FtEarthHandle ~ initEarth ~ obj:', obj);
    }
    // 切换图层
    this.switchLayerByMapType(nextState);

    // 切换大气
    useEngine()
      .getService('atmosphere')
      .composerService.setCloudVisible(nextState === 'tile');
    // const cityRenderer = useEngine().getService('atmosphere').sky.layers.disable(0)
    // if (cityRenderer) {
    //   // 地球模式：打开大气；瓦片模式：关掉大气
    //   cityRenderer.atmosphereEnabled = nextState === 'tile';
    //   console.log("log ~ earthService.ts:140 ~ EarthService ~ updateView ~ cityRenderer.atmosphereEnabled:", cityRenderer.atmosphereEnabled)
    //   // 如果你想同时关掉云，也可以：
    //   // cityRenderer.cloudsEnabled = nextState === 'tile';
    // }

    if (nextState === 'tile') {
      useEngine().getService('atmosphere').lightingService.sky.layers.disable(10);
      useEngine().getService('atmosphere').lightingService.sky.layers.enable(0);
      const atmosphereService = useEngine().getService('atmosphere') as any;
      const tileExposure = atmosphereService?.options?.atmosphere?.toneMappingExposure ?? 7.8;
      atmosphereService.toneMappingExposure = tileExposure;
      // 打开大气
      // this.viewer.funcity.envManager.skyCloud.enabled = true;

      // 进入瓦片地图模式
      // if (this.isResetCenter) {
      this.map.setView({ center: this.mapCenter });
      // } else {
      //   this.isResetCenter = true;
      // }

      this.map.setOptions({ draggable: true, zoomInCenter: false });
      this.mapType = 'tile';
    } else {
      useEngine().getService('atmosphere').lightingService.sky.layers.disable(0);
      useEngine().getService('atmosphere').lightingService.sky.layers.enable(10);
      useEngine().getService('atmosphere').toneMappingExposure = 2;
      // 回到地球模式
      this.map.setView({ center: [0, 0] });
      // 关闭大气
      // this.viewer.funcity.envManager.skyCloud.enabled = false;

      this.map.setOptions({ draggable: false, zoomInCenter: true });
      this.map.setBearing(0);
      this.map.setPitch(0);
      const curcenter = this.mapCenter;
      if (curcenter) {
        this.earth?.setRotate(this.getRotateByCenter(curcenter));
      } else {
        this.earth?.setRotate([0.5587921309751918, -1.9854104889876962]);
      }

      this.mapType = 'earth';
    }
  }

  switchLayerByMapType(type: string) {
    const isTile = type === 'tile';
    useEngine().forEachEntity((entity) => {
      if (entity.userData.__initData__) {
        if (entity.userData.__initData__.layerType === 'earthLayer') {
          entity.visible = !isTile ? entity.userData.__initData__.enable : false;
        } else {
          entity.visible = isTile ? entity.userData.__initData__.enable : false;
        }
      } else {
        entity.visible = !isTile;
      }
      console.log(entity);
    });
  }

  initEarthEvent() {
    const container = this.map.getContainer();
    let isDraging = false;
    container.addEventListener('mousemove', (e) => {
      if (this.earth && this.mapType === 'earth') {
        if (isDraging) {
          const xmove = (e.clientX - this.curPixelPosition.x) / container.clientWidth;
          const ymove = (e.clientY - this.curPixelPosition.y) / container.clientHeight;
          this.mapCenter = this.earth.rotateTo({ x: xmove, y: ymove, time: e.timeStamp });
          this.curPixelPosition.x = e.clientX;
          this.curPixelPosition.y = e.clientY;
        }
      }
    });

    container.addEventListener('mousedown', (e) => {
      if (e.button === 0 && this.mapType === 'earth') {
        this.curPixelPosition.x = e.clientX;
        this.curPixelPosition.y = e.clientY;
        isDraging = true;
      }
    });

    container.addEventListener('mouseup', (e) => {
      if (e.button === 0 && this.mapType === 'earth') {
        isDraging = false;
      }
    });
  }

  fitEntityExtent(extent: any) {
    const curzoom = this.map.getZoom();

    if (curzoom > 6) {
      this.map.fitExtent(extent, -1);
    } else {
      const zoom = this.map.getFitZoom(extent) - 1;
      let center = extent.getCenter();
      console.log(extent, zoom, center);
      // const zoom = 12;
      const totalzoom = zoom - curzoom;
      const dur = totalzoom * 130;
      const dur1 = ((zoom - 6.2) / (zoom - curzoom)) * dur;
      const dur2 = dur - dur1;

      this.map.animateTo(
        {
          zoom: 6.2,
          center: [0, 0],
          pitch: 0,
          bearing: 0
        },
        {
          duration: dur2,
          easing: '‌linear'
        },
        (frame: any) => {
          console.log(frame);
          const curposition = this.lerpPoint(this.mapCenter, center, frame.state.delta);
          this.earth?.setRotate(this.getRotateByCenter(curposition));
          this.mapCenter = curposition;

          if (frame.state.playState === 'finished') {
            this.map.animateTo(
              {
                bearing: 0,
                center: [center.x, center.y],
                pitch: 0,
                zoom: zoom
              },
              {
                duration: dur1,
                easing: '‌linear'
              },
              (frame: any) => {
                if (frame.state.playState === 'finished') {
                  console.log('animation finished');
                }
              }
            );
          }
        }
      );
    }
  }

  lerpPoint(a: { x: number; y: number }, b: { x: number; y: number }, t: number) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t
    };
  }

  getRotateByCenter(center: any) {
    const lon = center.x ?? center.lng ?? center[0];
    const lat = center.y ?? center.lat ?? center[1];
    const curEarthRotate = [(Math.PI / 180) * lat, -(Math.PI / 180) * lon];
    return curEarthRotate;
  }
}
