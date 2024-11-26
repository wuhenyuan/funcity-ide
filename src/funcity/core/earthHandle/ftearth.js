import { BaseObject } from 'maptalks.three';
import {
  SphereGeometry,
  TextureLoader,
  MeshBasicMaterial,
  RepeatWrapping,
  Mesh
} from '../../lib/three144';
import Atmosphere from './effects/atmosphere';
import AtmosphereInner from './effects/atmosphereInner';
import EarthCloud from './effects/cloud';
// 测试
import skycloud from '../../../assets/texture/skycloud.png';

export default class FtEarth extends BaseObject {
  constructor(tileurl, threelayer) {
    super();
    this._initOptions({
      layer: threelayer,
      tileurl
    });
    this.tileurl = tileurl;
    this.canvas = document.createElement('canvas');
    this.geometry = new SphereGeometry(150000, 64, 32);
    this._createGroup();
    this._createMesh(this.geometry, this.material);
    this.earthMesh = new Mesh(this.geometry, this.material);
    this.getObject3d().add(this.earthMesh);
    this.getObject3d().position.set(0, 0, -180000);
    this.creatLevel4Mat().then((mat) => {
      this.earthMesh.material = mat;
      this.earthMesh.material.needsUpdate = true;
    });
    this.initAtmosphere();
    this.initCloud();
  }

  initAtmosphere() {
    const atmosphere = new Atmosphere();
    const atmosphereinner = new AtmosphereInner();
    atmosphere
      .createAtmoSphere({
        radius: 156500,
        color: '#3DB7F8',
        opacity: 1
      })
      .forEach((mesh) => {
        this.getObject3d().add(mesh);
      });
    atmosphereinner
      .createAtmosphereInner({
        radius: 223000,
        color: '#ffffff',
        opacity: 0.5
      })
      .forEach((mesh) => {
        this.getObject3d().add(mesh);
      });
  }

  initCloud() {
    const cloud = new EarthCloud({
      radius: 150500,
      cloudUrl: skycloud,
      speed: 1
    });
    this.cloud = cloud;
    this.getObject3d().add(cloud.cloud);
  }

  creatLevel4Mat() {
    return new Promise((reslove) => {
      this.drawCavans().then((url) => {
        const texture = new TextureLoader().load(url);
        texture.offset.x = 0.25;
        texture.wrapS = RepeatWrapping;
        reslove(
          new MeshBasicMaterial({
            map: texture
            // emissiveMap: texture
          })
        );
      });
    });
  }

  drawCavans() {
    return new Promise((reslove) => {
      const tilePromiseList = [];
      for (let xindex = 0; xindex < 32; xindex += 1) {
        for (let yindex = 0; yindex < 16; yindex += 1) {
          const url = this.tileurl.replace('{x}', xindex).replace('{y}', yindex).replace('{z}', 5);
          const tileinfo = {
            width: 256,
            height: 256,
            url,
            xindex,
            yindex
          };
          tilePromiseList.push(FtEarth.loadTile(tileinfo));
        }
      }
      const curCanvas = this.canvas;
      curCanvas.width = 256 * 32;
      curCanvas.height = 256 * 16;
      Promise.all(tilePromiseList).then((res) => {
        const ctx = curCanvas.getContext('2d');
        ctx.globalAlpha = 0.7;
        ctx.clearRect(0, 0, curCanvas.width, curCanvas.height);
        res.forEach((tile) => {
          ctx.drawImage(tile.img, tile.xindex * 256, tile.yindex * 256);
        });
        // ctx.filter = filterString || '';
        reslove(curCanvas.toDataURL('image/jpg', 0.7));
      });
    });
  }

  rotateTo(rotateinfo) {
    const earthmesh = this.getObject3d();
    const { x, y } = rotateinfo;
    const formerroatate = earthmesh.rotation.clone();
    let rotateX = formerroatate.x + y;
    let rotateY = formerroatate.y + x;
    // 计算X轴
    if (formerroatate.x + y > Math.PI / 2) {
      rotateX = Math.PI / 2;
    } else if (formerroatate.x + y < -Math.PI / 2) {
      rotateX = -Math.PI / 2;
    }
    // 计算Y轴
    if (formerroatate.y + x > Math.PI) {
      rotateY = -2 * Math.PI + formerroatate.y + x;
    } else if (formerroatate.y + x < -Math.PI) {
      rotateY = 2 * Math.PI + formerroatate.y + x;
    }
    earthmesh.rotation.set(rotateX, rotateY, 0);
    const cureuler = earthmesh.rotation;
    this.curPosition = { x: (-cureuler.y * 180) / Math.PI, y: (cureuler.x * 180) / Math.PI };
    // earthmesh.matrixWorld.copy(
    //   earthmesh.matrixWorld.makeRotationFromEuler(new Euler(x * 0.01, y * 0.01, 0, 'XYZ'))
    // );
    // const targetQua = new Quaternion().setFromRotationMatrix(earthmesh.matrixWorld);
    // earthmesh.quaternion.slerp(targetQua, 1);
  }

  setRotate(rotate) {
    const earthmesh = this.getObject3d();
    earthmesh.rotation.set(rotate[0], rotate[1], 0);
    const cureuler = earthmesh.rotation;
    this.curPosition = { x: (-cureuler.y * 180) / Math.PI, y: (cureuler.x * 180) / Math.PI };
  }

  // _animation() {
  //   this.getObject3d().rotateY(0.01);
  // }

  static loadTile(tile) {
    return new Promise((reslove) => {
      const curimg = new Image();
      curimg.setAttribute('crossOrigin', 'anonymous');
      curimg.width = tile.width;
      curimg.height = tile.height;
      curimg.src = tile.url;
      curimg.onload = () => {
        reslove({ img: curimg, ...tile });
      };
    });
  }

  _animation() {
    if (this.cloud) {
      this.cloud.texture.offset.x += 0.00002 * this.cloud.options.speed;
    }
  }
}
