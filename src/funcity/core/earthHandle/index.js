import FtEarth from './ftearth';
import FtEarthViewControl from './viewControl';

export default class FtEarthHandle {
  constructor(viewer, config) {
    this.viewer = viewer;
    this.config = config;
    this.map = viewer.map;
    this.initEarth(config);
    this.initViewControl();
  }

  initEarth(config) {
    // const tileInfo = {
    //   tileurl:
    //     'http://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
    //   texturl:
    //     'https://t0.tianditu.gov.cn/cia_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
    //   showText: true
    // };
    const earth = new FtEarth(config, this.viewer);
    this.earth = earth;
    this.viewer.threeLayer.addMesh(earth);
  }

  initViewControl() {
    this.viewControl = new FtEarthViewControl(this.viewer, this.earth);
  }
}
