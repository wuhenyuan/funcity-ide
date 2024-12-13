import {
  MeshLambertMaterial,
  SphereGeometry,
  Mesh,
  RepeatWrapping,
  TextureLoader,
  SRGBColorSpace
} from '../../../lib/three144';
import earthPic from '../../../../assets/texture/earth4k.png';

// 大气层 泛光
class PointArea {
  constructor(config) {
    const baseConfig = { radius: 160000, color: '#7392EB', opacity: 1, size: 3, interval: 10 }; // 默认参数
    this.config = { ...baseConfig, ...config };
    this.config.radius = this.config.height + 150000;
    this.config.size /= 2;
    this.material = new MeshLambertMaterial({
      color: this.config.color,
      transparent: true,
      depthWrite: false
      // emissiveMap: texture
    });
    this.createPointArea();
  }

  static getInterval(i, ancherCanvas, interval) {
    const heightPercent =
      (i / 4 - ((i / 4) % ancherCanvas.width)) / ancherCanvas.width / ancherCanvas.height;
    const curscale = Math.sin((heightPercent / Math.PI) * 180);
    if (curscale === 0) {
      return [ancherCanvas.width, interval / ancherCanvas.width];
    }
    return [interval / curscale, 1 / curscale];
  }

  initMaterial() {
    const { config } = this;
    const earthImg = new Image();
    earthImg.src = earthPic;
    earthImg.onload = () => {
      const earthtexture = earthImg;
      const ancherCanvas = document.createElement('canvas');
      console.log(earthtexture.width, earthtexture.height);
      ancherCanvas.width = earthtexture.width;
      ancherCanvas.height = earthtexture.height;
      const anchorcontext = ancherCanvas.getContext('2d');
      anchorcontext.drawImage(earthtexture, 0, 0, earthtexture.width, earthtexture.height);
      const data = anchorcontext.getImageData(0, 0, ancherCanvas.width, ancherCanvas.height);
      const { interval } = config;
      const samplingPoint = [];
      const columnlenght = Math.floor(ancherCanvas.height / interval);
      for (let i = 0; i < columnlenght; i += 1) {
        const heightPercent = (i * interval) / ancherCanvas.height;
        const curscale = Math.sin(heightPercent * Math.PI);
        if (curscale === 0) {
          samplingPoint.push({
            point: [i * interval, parseInt(ancherCanvas.width / 2, 10)],
            widthscale: interval / ancherCanvas.width
          });
        } else {
          const newinterval = interval / curscale;
          const rowlenght = Math.floor(ancherCanvas.width / newinterval);
          if (rowlenght === 0) {
            samplingPoint.push({
              point: [i * interval, parseInt(ancherCanvas.width / 2, 10)],
              widthscale: interval / ancherCanvas.width
            });
          } else {
            const offset = (ancherCanvas.width % newinterval) / 2;

            for (let j = 0; j < rowlenght; j += 1) {
              samplingPoint.push({
                point: [i * interval, j * newinterval + offset],
                widthscale: newinterval / interval
              });
            }
          }
        }
      }

      const degreeList = [];
      samplingPoint.forEach((point) => {
        const newpoint = [point.point[0], parseInt(point.point[1], 10)];
        const pointcolorR = newpoint[0] * 4 * ancherCanvas.width + newpoint[1] * 4;
        if (data.data[pointcolorR + 1] > 127) {
          degreeList.push({
            point: newpoint,
            scale: point.widthscale
          });
        }
      });
      console.log(degreeList);
      anchorcontext.clearRect(0, 0, ancherCanvas.width, ancherCanvas.height);
      degreeList.forEach((point) => {
        const dreeinfo = point;
        anchorcontext.beginPath();
        anchorcontext.ellipse(
          dreeinfo.point[1],
          dreeinfo.point[0],
          config.size * dreeinfo.scale,
          config.size,
          0,
          0,
          2 * Math.PI
        );
        anchorcontext.fillStyle = this.config.color;
        anchorcontext.fill();
      });
      console.log(ancherCanvas.toDataURL('image/jpg', 1));
      const texture = new TextureLoader().load(ancherCanvas.toDataURL('image/jpg', 1));
      texture.colorSpace = SRGBColorSpace;
      texture.offset.x = 0.25;
      texture.wrapS = RepeatWrapping;
      this.material.map = texture;
      this.material.needsUpdate = true;
    };
    //   degreeList.forEach((point) => {
    //     const sprite = new THREE.Sprite(spriteMaterial);
    //     sprite.position.set(point[0], point[1], point[2]);
    //     sprite.scale.set(option.pointsize, option.pointsize, option.pointsize);
    //     pointSphere.add(sprite);
    //   });
    // const material = new MeshLambertMaterial({
    //   map: texture,
    //   side: DoubleSide,
    //   transparent: true,
    //   fog: false
    // });
    // return material;
  }

  createPointArea() {
    this.initMaterial();
    const geometry = new SphereGeometry(this.config.radius, 64, 64);
    const pointAreaMesh = new Mesh(geometry, this.material);
    this.mesh = pointAreaMesh;
  }

  setOpacity(opacity) {
    this.mesh.material.opacity = opacity * this.config.opacity;
  }
}

export default PointArea;
