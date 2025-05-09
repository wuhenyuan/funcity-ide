import {
  MeshBasicMaterial,
  Mesh,
  PlaneGeometry,
  Texture,
  LinearFilter,
  SRGBColorSpace,
  DoubleSide,
  FrontSide,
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

        uniform sampler2D heightMap;
        uniform float time; 
        uniform float mscstep; 
        uniform float colHeight;
        uniform float hdw;
        varying vec2 vUv;

        float box(vec2 _st, vec2 _size, float _smoothEdges){
          _size = vec2(0.5)-_size*0.5;
          vec2 aa = vec2(_smoothEdges*0.5);
          vec2 uv = smoothstep(_size,_size+aa,_st);
          uv *= smoothstep(_size,_size+aa,vec2(1.0)-_st);
          return uv.x*uv.y;
        }

        void main() {
			    vUv = vec2(uv.x,1.-uv.y);
            vec3 pos1 = position;
            vec2 puv = vec2(vUv.x*mscstep,vUv.y*mscstep*hdw);
            vec3 color = vec3(box(vec2(fract(puv.x),fract(puv.y)),vec2(0.55),0.));
            vec2 newuv = vec2(floor(puv.x) / mscstep,floor(puv.y) / mscstep / hdw);
            vec4 heatcolor = texture2D(heightMap, newuv);
            vec4 resultcolor = vec4( color * heatcolor.rgb, color.r * heatcolor.a* clamp(time,0.,1.));
		        gl_Position = projectionMatrix * modelViewMatrix * vec4( pos1.x ,pos1.y,color.r *  pow(resultcolor.a *2.,2.7) * colHeight, 1. );
		    }
      `;
//		        gl_Position = projectionMatrix * modelViewMatrix * vec4( pos1.x ,pos1.y, resultcolor.a * step(0.3, ccc.r) *2., 1. );

const fragmentShader = `
      uniform sampler2D heightMap;
      uniform float time; 
      uniform float mscstep; 
      uniform float hdw; 
      uniform float opacity; 
      varying vec2 vUv;

      float box(vec2 _st, vec2 _size, float _smoothEdges){
        _size = vec2(0.5)-_size*0.5;
        vec2 aa = vec2(_smoothEdges*0.5);
        vec2 uv = smoothstep(_size,_size+aa,_st);
        uv *= smoothstep(_size,_size+aa,vec2(1.0)-_st);
        return uv.x*uv.y;
      }

      void main() {
        vec2 uv = vUv;

        uv = vec2(uv.x*mscstep,uv.y*mscstep*hdw);

        vec3 color = vec3(box(vec2(fract(uv.x),fract(uv.y)),vec2(0.75),0.));
        vec2 newuv = vec2(floor(uv.x) / mscstep,floor(uv.y) / mscstep / hdw);
        vec4 heatcolor = texture2D(heightMap, newuv);
        gl_FragColor = vec4( color * heatcolor.rgb, opacity *heatcolor.a* color.r* clamp(time,0.,1.));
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

export default class FtColHeatmap extends BaseObject {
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
    this.pixelratio = 2048;

    this._initOptions(opts);
    const { rightSideOptions } = options.config;
    const style = rightSideOptions.colHeatmapStyle;
    this.colHeight = style.colHeight;
    this.step = 1000 / style.gridSize;
    this.calcPoints(opts.points, style);
    this.creatHeatMap({ ...opts, rightSideOptions });

    this.options.minZoom = rightSideOptions.minZoom;
    this.options.maxZoom = rightSideOptions.maxZoom;
  }

  creatHeatMap(options) {
    const { rightSideOptions } = options;
    const style = rightSideOptions.colHeatmapStyle;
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
      //   valueField: style ? style.valueField : 'value',
      gradient: curgra ? curgra : colorSpace
    });
    heatmapInstance.setData(heatMapData);
    heatmapInstance.repaint();
    this.heatmapInstance = heatmapInstance;
    const texture = new Texture(heatmapInstance._renderer.canvas);
    // texture.minFilter = LinearFilter;
    // texture.magFilter = LinearFilter;
    // texture.encoding = sRGBEncoding;
    const { material, geometry } = this.getShaderMesh(texture);
    texture.needsUpdate = true;
    texture.dispose();
    this._createMesh(geometry, material);
    this.object3d.__parent = this;
    this.getObject3d().position.copy(
      this.getCenterPoint(rightSideOptions.altitude ? rightSideOptions.altitude : 5)
    );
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
    console.log(this.centerPt);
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
      mscstep: { type: 'f', value: this.step },
      hdw: { type: 'f', value: this.meshHeight / this.meshWidth },
      colHeight: { type: 'f', value: this.colHeight ? this.colHeight : 1 },
      opacity: { type: 'f', value: this.style.opacity }
    };
    const material = new ShaderMaterial({
      side: DoubleSide,
      uniforms: UniformsUtils.merge([UniformsLib.fog, UniformsLib.lights, uniforms]),
      vertexShader,
      fragmentShader,
      transparent: true,
      uniformsNeedUpdate: true,
      fog: false
    });
    const geometry = new PlaneGeometry(this.meshWidth, this.meshHeight, 3000, 3000);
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
        heatmap.material.uniforms.mscstep.value = 1000 / value;
        heatmap.material.uniforms.time.value = 0;
        this.step = 1000 / value;
        break;
      case 'colHeight':
        heatmap.material.uniforms.colHeight.value = value ? value : 1;
        heatmap.material.uniforms.time.value = 0;
        this.colHeight = value;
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
        heatmap.material.uniforms.time.value = 0;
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
      //   valueField: style ? style.valueField : 'value',
      gradient: curgra ? curgra : colorSpace
    });
    heatmapInstance.setData(heatMapData);
    heatmapInstance.repaint();
    this.heatmapInstance = heatmapInstance;
    const texture = new CanvasTexture(this.heatmapInstance._renderer.canvas);
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    texture.colorSpace = SRGBColorSpace;
    const uniforms = {
      heightMap: { value: texture },
      time: { type: 'f', value: 0 },
      mscstep: { type: 'f', value: this.step },
      hdw: { type: 'f', value: this.meshHeight / this.meshWidth },
      colHeight: { type: 'f', value: this.colHeight ? this.colHeight : 1 },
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
