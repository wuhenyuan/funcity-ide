import {
  MeshLambertMaterial,
  SphereGeometry,
  Mesh,
  RepeatWrapping,
  TextureLoader,
  SRGBColorSpace,
  Group
} from 'three';
import earthPic from '../../../../assets/texture/earth4k.png';

// 大气层 泛光
class PointArea {
  constructor(config) {
    const baseConfig = {
      land: {
        radius: 160000,
        color: '#7392EB',
        opacity: 1,
        size: 3,
        interval: 10
      },
      sea: {
        radius: 160000,
        color: '#0000FF',
        opacity: 1,
        size: 3,
        interval: 10
      }
    };
    this.config = {
      land: { ...baseConfig.land, ...(config.land || {}) },
      sea: { ...baseConfig.sea, ...(config.sea || {}) }
    };
    if (config.land && config.land.height) {
      this.config.land.radius = config.land.height + 150000;
    }
    if (config.sea && config.sea.height) {
      this.config.sea.radius = config.sea.height + 150000;
    }

    this.config.land.size /= 2;
    this.config.sea.size /= 2;

    this.group = new Group();

    this.createLandPointArea();
    this.createSeaPointArea();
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

  initMaterial(areaType) {
    const config = this.config[areaType];
    const material = new MeshLambertMaterial({
      color: config.color,
      transparent: true,
      depthWrite: false
    });

    const earthImg = new Image();
    earthImg.src = earthPic;
    // eslint-disable-next-line sonarjs/cognitive-complexity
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
        const isLand = data.data[pointcolorR + 1] > 127;
        if ((areaType === 'land' && isLand) || (areaType === 'sea' && !isLand)) {
          degreeList.push({
            point: newpoint,
            scale: point.widthscale
          });
        }
      });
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
        anchorcontext.fillStyle = config.color;
        anchorcontext.fill();
      });
      console.log(ancherCanvas.toDataURL('image/jpg', 1));
      const texture = new TextureLoader().load(ancherCanvas.toDataURL('image/jpg', 1));
      texture.colorSpace = SRGBColorSpace;
      texture.offset.x = 0.25;
      texture.wrapS = RepeatWrapping;
      material.map = texture;
      material.needsUpdate = true;
    };

    return material;
  }

  createLandPointArea() {
    const material = this.initMaterial('land');
    const geometry = new SphereGeometry(this.config.land.radius, 64, 64);
    const landMesh = new Mesh(geometry, material);
    landMesh.name = 'landPointAreaMesh';
    this.landMesh = landMesh;
    this.group.add(landMesh);
  }

  createSeaPointArea() {
    const material = this.initMaterial('sea');
    const geometry = new SphereGeometry(this.config.sea.radius, 64, 64);
    const seaMesh = new Mesh(geometry, material);
    seaMesh.name = 'seaPointAreaMesh';
    this.seaMesh = seaMesh;
    this.group.add(seaMesh);
  }

  get mesh() {
    return this.group;
  }

  setOpacity(opacity) {
    if (this.landMesh && this.landMesh.material) {
      this.landMesh.material.opacity = opacity * this.config.land.opacity;
    }
    if (this.seaMesh && this.seaMesh.material) {
      this.seaMesh.material.opacity = opacity * this.config.sea.opacity;
    }
  }

  effectUpdate(key, value) {
    let newSize;
    let newRadius;
    if (typeof key !== 'string') return;

    const [area, property] = key.split('.');
    if (!area || !property || (area !== 'land' && area !== 'sea')) {
      return;
    }
    switch (property) {
      case 'color':
        this.updateAreaProperty(area, 'color', value);
        break;
      case 'size':
        newSize = value / 2;
        this.updateAreaProperty(area, 'size', newSize, true);
        break;
      case 'interval':
        this.updateAreaProperty(area, 'interval', value, true);
        break;
      case 'height':
        newRadius = value + 150000;
        this.updateAreaGeometry(area, newRadius);
        break;
      case 'opacity':
        this.updateAreaProperty(area, 'opacity', value);
        break;
      default:
        console.warn(`Unknown property: ${property} for area: ${area}`);
    }
  }

  updateAreaGeometry(area, radius) {
    this.config[area].radius = radius;

    const mesh = area === 'land' ? this.landMesh : this.seaMesh;
    if (mesh) {
      const geometry = new SphereGeometry(radius, 64, 64);
      mesh.geometry.dispose();
      mesh.geometry = geometry;
    }

    return this;
  }

  updateAreaMaterial(area) {
    const mesh = area === 'land' ? this.landMesh : this.seaMesh;
    if (mesh) {
      const newMaterial = this.initMaterial(area);
      if (mesh.material) {
        mesh.material.dispose();
      }
      mesh.material = newMaterial;
    }

    return this;
  }

  updateAreaProperty(area, property, value, needUpdateMaterial = false) {
    this.config[area][property] = value;

    const mesh = area === 'land' ? this.landMesh : this.seaMesh;
    if (mesh) {
      if (needUpdateMaterial) {
        this.updateAreaMaterial(area);
      } else if (mesh.material) {
        if (property === 'color') {
          mesh.material.color.set(value);
        } else if (property === 'opacity') {
          mesh.material.opacity = value;
        }
      }
    }

    return this;
  }
}

export default PointArea;
