import {
  MeshBasicMaterial,
  Mesh,
  PlaneGeometry,
  Texture,
  LinearFilter,
  sRGBEncoding,
  DoubleSide,
  UniformsUtils,
  UniformsLib,
  ShaderMaterial
} from 'three';
import Heatmap from 'heatmap.js';
import * as turf from '@turf/turf';
import * as maptalks from 'maptalks';
import { BaseObject } from 'maptalks.three';

const vertexShader = `
        varying vec2 vUv;
        varying vec3 pos;
        void main() {
			    vUv = uv;
			      pos = position;
		        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		    }
      `;

// const fragmentShader = `
//   uniform sampler2D heightMap;
//   uniform float time;
//   varying vec3 cl;
//   varying vec3 pos;
//   varying vec2 vUv;
//   vec2 tile(vec2 _st, float _zoom){
//     _st *= _zoom;
//     return fract(_st);
//   }
//   void main() {
//     vec2 uv = vUv;
//     vec4 colors = texture2D(heightMap, uv);
//     gl_FragColor = vec4(colors.rgb, colors.a * clamp(time,0.,1.));
//   }
// `;

const fragmentShader = `
      uniform sampler2D heightMap;
      uniform float time; 
      varying vec3 cl;
      varying vec3 pos;
      varying vec2 vUv;
      void main() {
        vec2 uv = vUv;
        vec4 color = vec4(0.0);
        float step = 80.;
        uv *= step;
        float pct= distance(uv,vec2(floor(uv.x)+0.5,floor(uv.y)+0.5)) *1.5;
        color = vec4(1.-clamp(pct,0.,.7));
        vec4 colors = texture2D(heightMap, vec2(vUv.x * 1.,vUv.y * 1.));
        gl_FragColor = vec4(colors.rgb * color.rgb, colors.a * color.a * clamp(time,0.,1.));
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

export default class FTHeatmap extends BaseObject {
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
    this.pixelratio = 2048;

    this._initOptions(opts);
    const { rightSideOptions } = options.config;
    const style = rightSideOptions.heatmapStyle;
    this.calcPoints(opts.points, style);
    this.creatHeatMap({ ...opts, style });

    this.options.minZoom = this.options.options.minZoom;
    this.options.maxZoom = this.options.options.maxZoom;
  }

  creatHeatMap(options) {
    const { style } = options;
    const heatMapData = {
      max: style.valueField ? style.valueField : 1,
      min: 0,
      data: this.heatmappoint
    };
    console.log(style);
    const heatmapInstance = Heatmap.create({
      container: this.heatmapCanvans,
      blur: style ? style.blur : '.8',
      radius: style ? style.radius : 28,
      valueField: 'value',
      //   valueField: style ? style.valueField : 'value',
      gradient: style ? style.gradient : colorSpace
    });
    heatmapInstance.setData(heatMapData);
    heatmapInstance.repaint();
    this.heatmapInstance = heatmapInstance;
    const texture = new Texture(heatmapInstance._renderer.canvas);
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    texture.encoding = sRGBEncoding;
    const { material, geometry } = this.get3DMesh(texture);
    texture.needsUpdate = true;
    texture.dispose();
    this._createMesh(geometry, material);
    this.object3d.__parent = this;
    this.getObject3d().position.copy(this.centerPt);
  }

  calcPoints(points) {
    const bbox = turf.bbox(points);
    this.bbox = bbox;
    const center = turf.center(points);
    this.centerPt = this.options.layer.coordinateToVector3(
      new maptalks.Coordinate(center.geometry.coordinates),
      0
    );
    const LeftTopPoint = this.options.layer.coordinateToVector3(
      new maptalks.Coordinate([bbox[0], bbox[1]]),
      0
    );
    const rightBottomPoint = this.options.layer.coordinateToVector3(
      new maptalks.Coordinate([bbox[2], bbox[3]]),
      0
    );
    this.heatmapCanvans = document.createElement('canvas');
    this.heatmapCanvans.id = 'myCanvas';
    this.heatmapCanvans.style.visibility = 'none';
    this.meshWidth = (rightBottomPoint.x - LeftTopPoint.x) * 2;
    this.meshHeight = rightBottomPoint.y - LeftTopPoint.y + (rightBottomPoint.x - LeftTopPoint.x);
    document.body.appendChild(this.heatmapCanvans);
    const canvaswidth = this.pixelratio + this.pixelratio;
    const canvasheight =
      (this.pixelratio / (bbox[2] - bbox[0])) * (bbox[3] - bbox[1]) + this.pixelratio;
    this.heatmapCanvans.width = canvaswidth;
    this.heatmapCanvans.height = canvasheight;
    console.log(this.heatmapCanvans);
    const resPoints = [];
    points.features.forEach((item) => {
      resPoints.push({
        x:
          ((item.geometry.coordinates[0] - bbox[0]) / (bbox[2] - bbox[0])) * this.pixelratio +
          this.pixelratio / 2,
        y:
          ((item.geometry.coordinates[1] - bbox[1]) / (bbox[3] - bbox[1])) *
            ((this.pixelratio / (bbox[2] - bbox[0])) * (bbox[3] - bbox[1])) +
          this.pixelratio / 2,
        value: 1
      });
    });
    console.log(resPoints);
    this.heatmappoint = resPoints;
  }

  get2DMesh(texture) {
    const material = new MeshBasicMaterial({
      map: texture,
      side: DoubleSide,
      // color: new THREE.Color('#00ff00'),
      transparent: true,
      opacity: 1
    });
    const geometry = new PlaneGeometry(this.meshWidth, this.meshHeight);
    return { material, geometry };
  }

  get3DMesh(texture) {
    // const material = new MeshBasicMaterial({
    //   map: texture,
    //   side: DoubleSide,
    //   // color: new THREE.Color('#00ff00'),
    //   transparent: true,
    //   opacity: 1
    // });
    // const geometry = new PlaneGeometry(this.meshWidth, this.meshHeight);
    const uniforms = {
      heightMap: { value: texture },
      time: { type: 'f', value: 0 }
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
    const geometry = new PlaneGeometry(this.meshWidth, this.meshHeight);
    return { material, geometry };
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
    heatmap.material.uniforms.time.value += 0.01;
  }
}
