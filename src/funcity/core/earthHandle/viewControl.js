import { Spherical } from 'three';

export default class FtEarthViewControl {
  constructor(viewer, earth) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.earth = earth;
    this.ismoving = false;
    this.isdragging = false;
    this.rotateSpeed = 0.01;
    this.curstate = 'earth';
    this.initViewControl();
    this.initEarthEvent();
    this.spherical = new Spherical();
  }

  initViewControl() {
    this.map.on('zooming', (e) => {
      // console.log(e.to);
      this.curZoom = e.to;
      this.updateView();
      this.setPitch(e.from, e.to);
    });
    this.map.on('zoomend', (e) => {
      this.curZoom = e.to;
      this.updateView();
    });
    this.map.on('zoomstart', (e) => {
      if (e.from > 6) {
        this.curPosition = this.map.getCenter();
      } else {
        this.curPosition = this.earth.curPosition;
      }
    });
  }

  setPitch(zoomfrom, zoomto) {
    if (zoomto - zoomfrom > 0 || zoomto > 9 || zoomfrom < 6) return;
    const curpitch = this.map.getPitch();
    const curbearing = this.map.getBearing();
    const targetScale = (zoomto - 6) / (zoomfrom - 6);
    const targetPitch = curpitch * targetScale;
    const targrtBearing = curbearing * targetScale;
    this.map.setPitch(targetPitch);
    this.map.setBearing(targrtBearing);
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateView() {
    const curzoom = this.curZoom;
    this.earth.updateEffectByZoom(curzoom);
    const tiles = this.viewer.funcity.layerHandler.labor.tilelayers;

    if (curzoom > 6) {
      this.map.setView({ center: this.curPosition });
      if (this.curstate === 'earth') {
        // this.map.setView({ center: this.curPosition });
        // 获取底图并显示
        if (tiles) {
          tiles.forEach((t) => {
            const curt = t;
            if (curt.options.tileType === 'baseMap') {
              curt.tileLayer.group.visible = true;
            }
          });
        }

        this.map.setOptions({
          draggable: true
        });
        this.curstate = 'tile';
      }
    } else {
      // 需要进入地球视角
      this.map.setView({ center: [0, 0] });
      // 获取底图并隐藏

      if (tiles) {
        tiles.forEach((t) => {
          const curt = t;
          if (curt.options.tileType === 'baseMap') {
            curt.tileLayer.group.visible = false;
          }
        });
      }

      this.map.setOptions({
        draggable: false
      });
      this.map.setBearing(0);
      this.map.setPitch(0);
      if (this.curstate === 'tile') {
        this.curstate = 'earth';
        this.earth.show();
        const curcenter = this.curPosition;
        const curEarthRotate = [(Math.PI / 180) * curcenter.y, -(Math.PI / 180) * curcenter.x];
        this.earth.setRotate(curEarthRotate);
      }
    }
  }

  initEarthEvent() {
    this.map.getContainer().addEventListener('mousemove', (e) => {
      if (this.ismoving && this.earth.getObject3d() && this.curstate === 'earth') {
        const canvas = this.map.getContainer();
        const xmove = (e.clientX - this.clientX) / canvas.clientWidth;
        const ymove = (e.clientY - this.clientY) / canvas.clientHeight;
        this.earth.rotateTo({ x: xmove, y: ymove, time: e.timeStamp });
        this.clientX = e.clientX;
        this.clientY = e.clientY;
      }
      // if (this.isdragging && this.earth.getObject3d() && this.curstate === 'earth') {
      //   const curPitch = this.curEarthPitch;
      //   this.curEarthPitch = curPitch - e.movementY * 2;

      //   // const curzoom = this.map.getZoom();
      //   // const xmove = (e.movementX * this.rotateSpeed * 5) / curzoom;
      //   // const ymove = (e.movementY * this.rotateSpeed * 5) / curzoom;
      //   // this.earth.rotateTo({ x: xmove, y: ymove, time: e.timeStamp });
      // }
    });
    this.map.getContainer().addEventListener('mousedown', (e) => {
      if (e.button === 0 && this.curstate === 'earth') {
        this.clientX = e.clientX;
        this.clientY = e.clientY;
        this.ismoving = true;
      }
      // if (e.button === 2 && this.curstate === 'earth') {
      //   this.isdragging = true;
      //   this.spherical.setFromVector3(
      //     new Vector3(...this.map.cameraPosition).sub(new Vector3(0, 0, -30000))
      //   );
      // }
    });
    this.map.getContainer().addEventListener('mouseup', (e) => {
      if (e.button === 0 && this.curstate === 'earth') {
        console.log(this.count);
        this.ismoving = false;
      }
      // if (e.button === 2 && this.curstate === 'earth') {
      //   this.isdragging = false;
      // }
    });
  }
}
