import FtEarth from './ftearth';
import FtEarthViewControl from './viewControl';

export default class FtEarthHandle {
  constructor(viewer) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.initEarth();
    this.initViewControl();
  }

  initEarth() {
    const earth = new FtEarth(
      'http://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729'
    );
    this.earth = earth;
    this.viewer.threeLayer.addMesh(earth);
  }

  initViewControl() {
    this.viewControl = new FtEarthViewControl(this.map, this.earth);
  }
}
