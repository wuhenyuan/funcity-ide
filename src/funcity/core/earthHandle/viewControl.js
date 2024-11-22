export default class FtEarthViewControl {
  constructor(map, earth) {
    this.map = map;
    this.earth = earth;
    this.ismoving = false;
    this.rotateSpeed = 0.01;
    this.curstate = 'earth';
    this.initViewControl();
    this.initEarthEvent();
  }

  // static isBetween6(a, b) {
  //   const min = Math.min(a, b);
  //   if (min + Math.abs(a - b) > 6) {
  //     return true;
  //   } else {
  //     return false;
  //   }
  // }

  initViewControl() {
    this.map.on('zooming', (e) => {
      this.curZoom = e.to;
      this.updateView();
    });
    this.map.on('zoomend', (e) => {
      this.curZoom = e.to;
      this.updateView('end');
    });
    this.map.on('zoomstart', (e) => {
      // console.log('zoomstart', e.from);
      if (e.from > 6) {
        this.curPosition = this.map.getCenter();
      } else {
        this.curPosition = this.earth.curPosition;
      }
      console.log(e.from, this.curPosition);
    });
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  updateView(zoomtype = 'ing') {
    console.log(this.curPosition);
    const curzoom = this.curZoom;
    if (curzoom > 6) {
      // 进入平面图视角
      if (this.isNextStepShouldChangeView) {
        console.log('secondEnter');
        this.map.setView({ center: this.curPosition });
        if (zoomtype === 'end') {
          this.isNextStepShouldChangeView = false;
        }
      }
      if (this.curstate === 'earth') {
        this.map.setView({ center: this.curPosition });
        if (this.map.tilelayer) {
          this.map.tilelayer.setOptions({ visible: true });
        }
        this.map.setOptions({
          draggable: true
        });
        this.isNextStepShouldChangeView = true;
        this.curstate = 'tile';
      }
    } else {
      // 需要进入地球视角
      if (this.map.tilelayer) {
        this.map.tilelayer.setOptions({ visible: false });
      }
      this.map.setOptions({
        draggable: true,
        dragPan: false
      });
      this.map.setBearing(0);
      this.map.setPitch(0);
      if (this.curstate === 'tile') {
        this.curstate = 'earth';

        this.earth.show();
        const curcenter = this.curPosition;
        const curEarthRotate = [(Math.PI / 180) * curcenter.y, -(Math.PI / 180) * curcenter.x];
        this.earth.setRotate(curEarthRotate);

        console.log('switch');
      }
      this.map.setView({ center: [0, 0] });
    }
  }

  initEarthEvent() {
    this.map.getContainer().addEventListener('mousemove', (e) => {
      if (this.ismoving && this.earth.getObject3d() && this.curstate === 'earth') {
        const curzoom = this.map.getZoom();
        const xmove = (e.movementX * this.rotateSpeed * 5) / curzoom;
        const ymove = (e.movementY * this.rotateSpeed * 5) / curzoom;
        this.earth.rotateTo({ x: xmove, y: ymove, time: e.timeStamp });
      }
    });
    this.map.getContainer().addEventListener('mousedown', (e) => {
      if (e.button === 0 && this.curstate === 'earth') {
        this.ismoving = true;
      }
    });
    this.map.getContainer().addEventListener('mouseup', (e) => {
      if (e.button === 0 && this.curstate === 'earth') {
        this.ismoving = false;
      }
    });
  }
}
