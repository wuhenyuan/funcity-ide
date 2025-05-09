import {
  MeshBasicMaterial,
  Mesh,
  PlaneGeometry,
  Texture,
  LinearFilter,
  SRGBColorSpace,
  DoubleSide,
  UniformsUtils,
  UniformsLib,
  ShaderMaterial,
  CanvasTexture
} from 'three';
import Heatmap from 'heatmap.js';
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks-gl';
import { BaseObject } from 'maptalks.three';

const vertexShader = `
        varying vec2 vUv;
        varying vec3 pos;
        void main() {
			    vUv = vec2(uv.x,1.-uv.y);
			      pos = position;
		        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		    }
      `;

const fragmentShader = `
      uniform sampler2D heightMap;
      uniform float time; 
      uniform float step; 
      uniform float hdw; 
      uniform float mscRadius;
      uniform float opacity; 
      varying vec3 cl;
      varying vec3 pos;
      varying vec2 vUv;
      void main() {
        vec2 uv = vUv;
        vec4 color = vec4(0.0);
        uv = vec2(uv.x*step,uv.y*step*hdw);
        float pct= distance(uv,vec2(floor(uv.x)+0.5,floor(uv.y)+0.5)) * mscRadius;
        color = vec4(1.-clamp(pct,0.,.6));
        vec4 colors = texture2D(heightMap, vec2(vUv.x * 1.,vUv.y * 1.));
        gl_FragColor = vec4(colors.rgb * color.rgb, opacity * colors.a * color.a * clamp(time,0.,1.));
      }
    `;

const colorSpace = {
  '.1': '#00008B',
  '.25': '#00FF00',
  '.5': '#00FF00',
  '.55': '#FFFF33',
  // '.75': '#FF6600',
  '.8': '#FF3333'
};

export default class FtThreeHeatmap extends BaseObject {
  //   static type = 'FTHeatmap';

  constructor(viewer, geojson, options) {
    const opts = maptalks.Util.extend(
      {},
      {
        layer: viewer.threeLayer,
        viewer,
        points: geojson,
        options,
        interactive: false
      }
    );
    super();
    this.pixelratio = 1080;

    this._initOptions(opts);
    const { rightSideOptions } = options.config;
    const style = rightSideOptions.heatmapStyle;
    this.ismsc = style.gridPattern;
    this.step = 10000 / style.gridSize;
    this.calcPoints(opts.points, style);
    this.creatHeatMap({ ...opts, rightSideOptions });

    this.options.minZoom = rightSideOptions.minZoom;
    this.options.maxZoom = rightSideOptions.maxZoom;
  }

  creatHeatMap(options) {
    const { rightSideOptions } = options;
    const style = rightSideOptions.heatmapStyle;
    const heatMapData = {
      max: this.maxValue ? this.maxValue : 1,
      min: 1,
      data: this.heatmappoint
    };
    console.log(style);
    this.style = { ...style };
    const resultBlur = style.blur / style.radius > 1 ? 1 : style.blur / style.radius;
    const curgra = style.gradient ? style.gradient : style.colors;
    const heatmapInstance = Heatmap.create({
      container: this.heatmapCanvans,
      blur: style ? resultBlur : '.8',
      radius: style ? style.radius : 28,
      valueField: 'value',
      gradient: curgra ? curgra : colorSpace
    });
    heatmapInstance.setData(heatMapData);
    heatmapInstance.repaint();
    this.heatmapInstance = heatmapInstance;
    const texture = new CanvasTexture(heatmapInstance._renderer.canvas);
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    texture.colorSpace = SRGBColorSpace;
    const { material, geometry } = this.getShaderMesh(texture);
    texture.needsUpdate = true;
    texture.dispose();
    this._createMesh(geometry, material);
    this.object3d.__parent = this;
    this.object3d.renderOrder = -1;
    this.getObject3d().position.copy(this.getCenterPoint(style.altitude ? style.altitude : 5));
  }

  getCenterPoint(height = 5) {
    const z = this.options.layer.altitudeToVector3(height, height).x;
    return this.options.layer.coordinateToVector3(
      new maptalks.Coordinate(this.centerPt.geometry.coordinates),
      z
    );
  }

  calcPoints(points, style) {
    const formerbbox = turf.bbox(points);
    const z = this.options.layer.altitudeToVector3(5, 5).x;
    this.centerPt = turf.center(points);
    const LeftTopPoint = this.options.layer.coordinateToVector3(
      new maptalks.Coordinate([formerbbox[0], formerbbox[1]]),
      z
    );
    const rightBottomPoint = this.options.layer.coordinateToVector3(
      new maptalks.Coordinate([formerbbox[2], formerbbox[3]]),
      z
    );
    const bbox = [LeftTopPoint.x, LeftTopPoint.y, rightBottomPoint.x, rightBottomPoint.y];
    this.bbox = bbox;
    this.heatmapCanvans = document.createElement('div');
    this.heatmapCanvans.id = 'myCanvas';
    this.heatmapCanvans.style.visibility = 'none';
    this.meshWidth = (rightBottomPoint.x - LeftTopPoint.x) * 2;
    this.meshHeight = rightBottomPoint.y - LeftTopPoint.y + (rightBottomPoint.x - LeftTopPoint.x);
    document.body.appendChild(this.heatmapCanvans);
    const canvaswidth = this.pixelratio + this.pixelratio;
    const canvasheight =
      (this.pixelratio / (bbox[2] - bbox[0])) * (bbox[3] - bbox[1]) + this.pixelratio;
    this.heatmapCanvans.width = canvaswidth;
    this.heatmapCanvans.style.width = `${canvaswidth}px`;
    this.heatmapCanvans.height = canvasheight;
    this.heatmapCanvans.style.height = `${canvasheight}px`;
    console.log(this.heatmapCanvans);
    const resPoints = [];
    let sumValue = 0;
    points.features.forEach((item) => {
      const curValue = item.properties[style.valuefield] ? item.properties[style.valuefield] : 1;
      const curpoint = this.options.layer.coordinateToVector3(
        new maptalks.Coordinate([item.geometry.coordinates[0], item.geometry.coordinates[1]]),
        z
      );
      resPoints.push({
        x: ((curpoint.x - bbox[0]) / (bbox[2] - bbox[0])) * this.pixelratio + this.pixelratio / 2,
        y:
          ((curpoint.y - bbox[1]) / (bbox[3] - bbox[1])) *
            ((this.pixelratio / (bbox[2] - bbox[0])) * (bbox[3] - bbox[1])) +
          this.pixelratio / 2,
        value: curValue
      });
      sumValue += curValue;
    });
    this.maxValue = sumValue / 2;
    console.log(resPoints);
    this.heatmappoint = resPoints;
  }

  getShaderMesh(texture) {
    const uniforms = {
      heightMap: { value: texture },
      time: { type: 'f', value: 0 },
      step: { type: 'f', value: this.step },
      hdw: { type: 'f', value: this.meshHeight / this.meshWidth },
      mscRadius: { type: 'f', value: this.ismsc ? 1.5 : 0.01 },
      opacity: { type: 'f', value: this.style.opacity }
    };
    const material = new ShaderMaterial({
      side: DoubleSide,
      uniforms: uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      uniformsNeedUpdate: true,
      depthTest: false,
      depthWrite: false,
      fog: false
    });
    const geometry = new PlaneGeometry(this.meshWidth, this.meshHeight);
    return { material, geometry };
  }

  setOption(type, value) {
    const heatmap = this.getObject3d();
    if (!heatmap) return;
    switch (type) {
      case 'maxZoom':
      case 'minZoom':
        this.options[type] = value;
        break;
      case 'gridSize':
        heatmap.material.uniforms.step.value = 10000 / value;
        this.step = 10000 / value;
        break;
      case 'gridPattern':
        heatmap.material.uniforms.mscRadius.value = value ? 1.5 : 0.01;
        this.ismsc = value;
        break;
      case 'heatmapradius':
        this.reflashMat('radius', value);
        break;
      case 'heatmapgradient':
        this.reflashMat('gradient', value);
        break;
      case 'heatmapblur':
        this.reflashMat('blur', value);
        break;
      case 'opacity':
        heatmap.material.uniforms.opacity.value = value;
        this.style.opacity = value;
        break;
      case 'altitude':
        heatmap.position.copy(this.getCenterPoint(value));
        break;
      default:
        break;
    }
  }

  reflashMat(type, value) {
    const heatmap = this.getObject3d();
    if (!heatmap) return;
    this.style[type] = value;
    const { style } = this;
    const heatMapData = {
      max: this.maxValue ? this.maxValue : 1,
      min: 1,
      data: this.heatmappoint
    };

    const resultBlur = style.blur / style.radius > 1 ? 1 : style.blur / style.radius;
    const curgra = style.gradient ? style.gradient : style.colors;
    const heatmapInstance = Heatmap.create({
      container: this.heatmapCanvans,
      blur: style ? resultBlur : '.8',
      radius: style ? style.radius : 28,
      valueField: 'value',
      gradient: curgra ? curgra : colorSpace
    });
    heatmapInstance.setData(heatMapData);
    heatmapInstance.repaint();
    this.heatmapInstance = heatmapInstance;
    const texture = new CanvasTexture(this.heatmapInstance._renderer.canvas);
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    texture.encoding = sRGBEncoding;
    const uniforms = {
      heightMap: { value: texture },
      time: { type: 'f', value: 0 },
      step: { type: 'f', value: this.step },
      hdw: { type: 'f', value: this.meshHeight / this.meshWidth },
      mscRadius: { type: 'f', value: this.ismsc ? 1.5 : 0.01 },
      opacity: { type: 'f', value: this.style.opacity }
    };

    const material = new ShaderMaterial({
      side: DoubleSide,
      uniforms: uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      uniformsNeedUpdate: true,
      fog: false
    });
    // heatmap.material = new MeshBasicMaterial({ map: texture });
    heatmap.material = material;
    heatmap.material.needsUpdate = true;
  }

  remove() {
    document.body.removeChild(this.heatmapCanvans);
  }

  /**
   *  序列化方法
   */
  serialize() {} //

  /**
   * 反序列化方法
   *
   * @param data
   */
  deserialize(data) {
    super.deserialize(data);
  }

  _animation() {
    const heatmap = this.getObject3d();
    if (!heatmap.material.uniforms) return;
    heatmap.material.uniforms.time.value += 0.01;
  }
}
