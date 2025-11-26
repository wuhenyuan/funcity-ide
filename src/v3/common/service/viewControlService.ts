import { defineService, Service } from '../../core/service';
import type { Engine } from '../../core/engine.ts';
import * as maptalks from 'maptalks-gl';

export class ViewControlService extends Service {
  map: any;
  player: any;
  isAutoRotate: boolean = false;
  zoom: [number, number] = [0, 20]; // 缩放
  isRotate: boolean = false; // 旋转角限制
  maxPitch: number = 60;
  viewPoint: any;
  minExtent: [number, number] = [110, 20]; // 最小坐标
  maxExtend: [number, number] = [114, 23]; // 最大坐标
  rotatePlayer: any;
  constructor(map?: any, viewpoint?: any) {
    super();

    this.map = map;
    this.viewPoint = viewpoint;
    return new Proxy(this, {
      get: (target, property) => target[property],
      set: (target: ViewControlService, property: string, value: any) => {
        target[property] = value;

        const handle = {
          
          zoom: () => this.setZoom(...(value as [number, number])),
          isRotate: () => this.lockRotate(value),
          maxPitch: () => this.setMaxPitch(value),
          minExtent: () => this.setMinLonlat(...(value as [number, number])),
          maxExtend: () => this.setMaxLonlat(...(value as [number, number]))
        };
        try {
          handle[property] && handle[property]();
        } catch (error) {
          throw new Error(error);
        }
        return true;
      }
    });
  }

  static _instance: ViewControlService;
  static get instance() {
    if (!this._instance) {
      this._instance = new ViewControlService();
    }
    return this._instance;
  }

  onInit(engine: Engine) { }

  onTick(deltaTime: number): void {
    if (this.isAutoRotate && this.map) {
      this.map.setBearing(this.map.getBearing() + 0.1);
    }
  }

  async flyViews(views) {
    if (views.length === 0) return;
    if (views.length === 1) {
      this.map.setView(views[0]);
      return;
    }
    this.map.setView(views[0]);
    const viewAnimation = (view) => {
      return new Promise((resolve) => {
        const { zoom, center, pitch, bearing, gap, duration } = view;
        this.player = this.map.animateTo(
          {
            zoom,
            center,
            pitch,
            bearing
          },
          {
            duration: duration * 1000,
            easing: 'out'
          },
          function (frame) {
            if (frame.state.playState === 'finished') {
              setTimeout(() => {
                resolve(true);
              }, gap * 1000);
            }
          }
        );
      });
    };
    // eslint-disable-next-line no-restricted-syntax
    for (const view of views) {
      // eslint-disable-next-line no-await-in-loop
      await viewAnimation(view);
    }
  }

  getView() {
    const view = this.map.getView();
    return view;
  }

  /**
   * 设置最大最小缩放
   * @param {number} min 最小值
   * @param {number} max 最大值
   */
  setZoom(min: number, max: number) {
    if (max < min) return new Error('最大值比最小值小');
    // 判断当前Zoom，缩到区间内
    const curZoom = this.map.getZoom();
    if (curZoom < min) this.map.setZoom(min);
    if (curZoom > max) this.map.setZoom(max);
    this.map.setOptions(
      Object.assign(this.map.options, {
        minZoom: min,
        maxZoom: max
      })
    );
    return this.zoom;
  }

  /**
   * 旋转角限制
   * @param {boolean} isLock
   */
  lockRotate(isLock: boolean) {
    this.map.setOptions(
      Object.assign(this.map.options, {
        dragRotate: Boolean(isLock),
        touchRotate: Boolean(isLock)
      })
    );
  }

  /**
   * 最大仰角
   * @param {number} value
   */
  setMaxPitch(value) {
    if (typeof value !== 'number') return new Error(`非法值：${value}`);
    // eslint-disable-next-line no-nested-ternary
    const val = value > 89 ? 89 : value < 1 ? 1 : value;
    this.map.setOptions(
      Object.assign(this.map.options, {
        maxPitch: val
      })
    );
    return this.map.options.maxPitch;
  }

  /**
   * 最小坐标
   * @param {*} x
   * @param {*} y
   */
  setMinLonlat(xmin, ymin) {
    if (!maptalks) return new Error('maptalks 未安装挂载');
    const currentExtent = this.map.getMaxExtent();
    const newExtent = new maptalks.Extent(xmin, ymin, currentExtent.xmax, currentExtent.ymax);
    this.map.setMaxExtent(newExtent);
    this.minExtent = [xmin, ymin];
    return newExtent;
  }

  /**
   * 最大坐标
   * @param {*} x
   * @param {*} y
   */
  setMaxLonlat(xmax, ymax) {
    if (!maptalks) return new Error('maptalks 未安装挂载');
    this.maxExtend = [xmax, ymax];
    const currentExtent = this.map.getMaxExtent();
    const newExtent = new maptalks.Extent(currentExtent.xmin, currentExtent.ymin, xmax, ymax);
    this.map.setMaxExtent(newExtent);
    return newExtent;
  }

  /**
   * 开启自动旋转
   */
  rotatePlay() {
    if (!this.rotatePlayer) {
      this.rotatePlayer = maptalks.animation.Animation.animate(
        {},
        { easing: 'linear', duration: 15 * 1000, repeat: true },
        () => {
          this.map.setBearing(this.map.getBearing() + 0.1);
        }
      );
    }
    this.rotatePlayer.play();
  }

  /**
   * 停止自动旋转
   */
  rotatePause() {
    if (this.rotatePlayer) {
      this.rotatePlayer.pause();
    }
  }

  /**
   * 控制自动旋转
   * @param {boolean} isAutoRotate
   */
  autoRotate(isAutoRotate) {
    isAutoRotate ? this.rotatePlay() : this.rotatePause();
  }
}
