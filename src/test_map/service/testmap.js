import { Geo3DTilesLayer, GroupGLLayer, GLTFMarker, GLTFLayer, Map, TileLayer } from 'maptalks-gl';
import '@maptalks/transcoders.draco';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@maptalks/transcoders.crn';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@maptalks/transcoders.ktx2';
import * as reshader from '@maptalks/reshader.gl';
import { ThreeLayer } from 'maptalks.three';
import FTHeatmap from '../../funcity/core/entity/point/ftHeatmap';
import SkyFlyLineNode from '../../funcity/effects/SkyFlyLineNode';
import EffectPlane from '../../funcity/effects/effcetPlane';
import SkyManager from '../../funcity/core/skyManager';
// import { get } from '../../utils/http';
import points from '../data/points.json';
import GeoPolygon from '../../funcity/core/entity/polygon/GeoPolygont';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import png01 from '../../funcity/data/map/01.png';
import FtEarthHandle from './../../funcity/core/earthHandle';
import SkyBox from '../../funcity/core/skybox/SkyBox';
import { workerManager } from '../../funcity/workerPools/WorkerManager';
import { threeLayer } from './../../views/build/config/layerOption';
import BackgroundImg from '../../assets/texture/background.jpg';
import { config1, config2, config3 } from './testconfig';
import { log } from 'three/src/nodes/TSL.js';
const {
  Group,
  HemisphereLight,
  AmbientLight,
  SpotLight,
  SpotLightHelper,
  PointLight,
  PointLightHelper,
  DirectionalLight,
  DirectionalLightHelper
} = THREE;

const vertexShader = [
  THREE.ShaderChunk['common'],
  THREE.ShaderChunk['bsdfs'],
  THREE.ShaderChunk['shadowmap_pars_vertex'],
  'void main() {',
  THREE.ShaderChunk['beginnormal_vertex'],
  THREE.ShaderChunk['defaultnormal_vertex'],

  THREE.ShaderChunk['begin_vertex'],
  THREE.ShaderChunk['project_vertex'],
  THREE.ShaderChunk['worldpos_vertex'],
  THREE.ShaderChunk['shadowmap_vertex'],
  '}'
].join('\n');

const fragmentShader = [
  THREE.ShaderChunk['common'],
  THREE.ShaderChunk['packing'],
  THREE.ShaderChunk['bsdfs'],
  THREE.ShaderChunk['lights_pars_begin'],
  THREE.ShaderChunk['shadowmap_pars_fragment'],
  THREE.ShaderChunk['shadowmask_pars_fragment'],
  'uniform float opacity;',
  'void main() {',
  '	vec4 ambient = vec4(0.3, 0.3, 0.3, 1.0);',
  '	vec3 col = vec3(1.0, 1.0, 1.) * getShadowMask();',
  '	vec4 colors = ambient + vec4(col, opacity);',
  '	gl_FragColor = vec4(colors.xyz,1.-colors.x);',
  '}'
].join('\n');

const sceneConfig = {
  environment: {
    enable: true, // 是否开启环境天空盒绘制
    mode: 1, // 天空盒模式： 0: 氛围模式， 1: 实景模式
    level: 0, // 实景模式下的模糊级别，0-3
    brightness: 1 // 天空盒的明亮度，-1 - 1， 默认为0
  },
  shadow: {
    type: 'esm', // 阴影模式，固定为esm
    enable: true, // 是否开启
    quality: 'high', // 阴影质量，可选的值：high, medium, low
    opacity: 1, // 阴影的透明度，0 - 1
    color: [0, 0, 0], // 阴影的颜色，归一化三位rgb颜色值
    blurOffset: 1 // 阴影模糊偏移量，值越高阴影越模糊
  },
  ground: {
    enable: false, // 是否开启地面绘制
    renderPlugin: {
      // 地面的绘制插件，取值范围 lit 或者 fill
      type: 'fill'
    },
    symbol: {
      // ssr: true, // 是否开启ssr，屏幕空间反射
      // material: {
      //   baseColorFactor: [1, 1, 1, 1],
      //   materialShiness: 24
      // }, // 如果绘制插件为lit，设置pbr材质
      polygonFill: '#f00',
      polygonOpacity: 1
    }
  },
  postProcess: {
    enable: false,
    bloom: {
      enable: false, // 是否开启泛光
      factor: 0.2, // 强度因子 0.1 - 5
      threshold: 0.3, // 最小阈值（亮度低于阈值的区域不发光） 0 - 1
      radius: 0.2 // 泛光半径 0.1 - 4
    },
    antialias: {
      enable: true, // 是否开启FXAA后处理
      taa: true // 是否开启taa后处理
    },
    ssr: {
      enable: true // 是否开启屏幕空间反射
    }
  }
};

export default class TestMap {
  constructor(containerId) {
    this.map = this.createMap(containerId);
    window.reshader = reshader;
    this.threeLayer = new ThreeLayer('threeLayer', {
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: true,
      // geometryEvents: false,
      // hitDetect: false,
      fps: 60,
      zIndex: -1
    });
    this.threeLayer.reshader = reshader;
    this.map.on('click', (e) => {
      const z = this.threeLayer.distanceToVector3(0, 0).x;
      const centetpoint = this.threeLayer.coordinateToVector3([e.coordinate.x, e.coordinate.y], z);
      console.log(centetpoint);
    });
    // this.map.getContainer().addEventListener('mousemove', (e) => {
    //   console.log(e.movementX, e.movementY);
    // });
    this.map.getContainer().addEventListener('mousedown', (e) => {
      console.log(e);
    });
    this.map.getContainer().addEventListener('mouseup', (e) => {
      console.log(e);
    });

    this.threeLayer.prepareToDraw = () => {
      const scene = this.threeLayer.getScene();
      // const backgroundtexture = new THREE.TextureLoader().load(BackgroundImg);
      // backgroundtexture.colorSpace = THREE.SRGBColorSpace;
      // scene.background = backgroundtexture;
      window.scenee = scene;
      const camera = this.threeLayer.getCamera();
      const renderder = this.threeLayer.getThreeRenderer();
      const controls = new OrbitControls(camera, renderder.domElement);
      controls.minPolarAngle = 0;
      controls.maxDistance = 14000;
      controls.update();
      const helper = new THREE.CameraHelper(camera);
      scene.add(helper);
      // const planeMaterial = new THREE.MeshBasicMaterial({
      //   map: renderTarget.texture,
      //   opacity: 1,
      //   transparent: true,
      //   depthWrite: false
      // });
      this.threeLayer.getThreeRenderer().shadowMap.enabled = true;
      // this.threeLayer.cameracontrol = controls;
      // this.addRiseCloud(this.threeLayer);
      // this.addSky(this.threeLayer);
      // this.addEffectPlane(this.threeLayer);
      // this.addEarth(this.threeLayer);
      const bgeometry = new THREE.BoxGeometry(1, 1, 1);
      const bmaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
      const cube = new THREE.Mesh(bgeometry, bmaterial);
      cube.castShadow = true;
      cube.receiveShadow = true;
      cube.position.set(165097.69224533334, 34662.44330692385, 3);
      scene.add(cube);
      // this.map.fire('zooming', {
      //   from: 2,
      //   to: 2.001
      // });
      // const threePosition = this.threeLayer.coordinateToVector3([113.56923176, 23.1237926], 100);
      // console.log(threePosition);
      // const geometry = new THREE.PlaneGeometry(100, 100);
      // const material = new THREE.MeshBasicMaterial({
      //   color: 0xffff00,
      //   side: THREE.DoubleSide,
      //   map: new THREE.TextureLoader().load('./images/test.webp')
      // });
      // const plane = new THREE.Mesh(geometry, material);
      // plane.position.set(threePosition.x, threePosition.y, threePosition.z);
      // scene.add(plane);
      this.addLights();
      // this.skyboxLayer = new SkyBox({ map ,baseUrl: null}, {
      //   backgroundType: '天空盒',
      //   backgroundUrl: './images/skybox.jpg',
      //   enable: true,
      //   isOpen: true
      // });
      this.addBuilding();
    };
    window.testmap = this;
    // const terrain = {
    //   type: 'mapbox',
    //   tileSize: 256,
    //   debug: true,
    //   urlTemplate: `http://localhost:4580/tile/{z}/{x}/{y}.png`
    // };
    const tileLayer = this.createBaseLayer();
    // setTimeout(() => {
    //   tileLayer.setOptions({ opacity: 0 });
    // }, 1000);
    this.map.tilelayer = tileLayer;
    const groupLayer = new GroupGLLayer('group', [this.threeLayer], {
      // terrain,
      onlyWebGL1: false,
      sceneConfig
    });
    // groupLayer.on('postprocessstart', () => {
    //   console.log('开始后处理。。。。。。。。。');
    // });
    groupLayer.addTo(this.map);
    this.groupLayer = groupLayer;
    const glrender = groupLayer.getRenderer();

    // setInterval(() => {
    //   const groundmesh = glrender._groundPainter.getRenderMeshes();
    //   if (groundmesh) {
    //     this.threeLayer.groundmesh = groundmesh;
    //   }
    // }, 200);
    // // this.add3dtiles();
    // this.addGltfMaker();
    // this.addGltfMaker();
    // let st = 0;
    // let et = 0;
    // fetch('../../assets/tianhejianzhu.zst', { cache: 'no-cache' })
    //   .then((res) => {
    //     if (!res.ok) throw new Error('HTTP ' + res.status);
    //     st = new Date();
    //     return res.arrayBuffer();
    //   })
    //   .then((buf) => {
    //     // 初始化 WASM（只需一次；多次调用也会复用内部实例）
    //     return initZstd().then(() => new Uint8Array(buf));
    //   })
    //   .then((zst) => {
    //     const raw = decompress(zst); // Uint8Array（解压后 JSON 文本）
    //     const text = new TextDecoder('utf-8').decode(raw); // 转字符串
    //     et = new Date();
    //     console.log('解压时间', et.getTime() - st.getTime());
    //     return JSON.parse(text); // 解析为对象
    //   });
  }

  addGltfMaker() {
    const gltfMarker = new GLTFMarker([113.36911863, 23.14496049, 100], {
      symbol: {
        url: '/model/camera.gltf',
        scale: [1000, 1000, 1000],
        translation: [0, 50, 0]
      }
    });
    const gltfLayer = new GLTFLayer('gltfLayer');
    gltfLayer.addTo(this.groupLayer);
    gltfLayer.addGeometry(gltfMarker);
  }

  addSky(layer) {
    const skym = new SkyManager(layer);
    this.sky = skym;
    layer.addMesh(skym);
  }

  addRiseCloud(layer) {
    const riseCloud = new SkyFlyLineNode({ threeLayer: layer });
    layer.addMesh(riseCloud);
  }

  addEarth(layer) {
    const viewer = {
      threeLayer: layer,
      map: this.map
    };
    const earth = new FtEarthHandle(viewer, config2);
    window.earth = earth;
    // const earth = new FtEarth(
    //   'http://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729'
    // );

    // layer.addMesh(earth);
  }

  addEffectPlane(layer) {
    const riseCloud = new EffectPlane(layer, {
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      center: { x: 113.56907999, y: 23.12427328, z: 1000 },
      range: 10, // 0-3000 单位公里
      type: 'img', // img: 图片， video：视频
      videoUrl: 'version-test/cityScene/1407970254/0d36d961-137c-414b-a41e-48f610dd97ff.png',
      imgurl: png01,
      opacity: 0.5,
      imgRepeat: 10
    });
    window.effp = riseCloud;
    layer.addMesh(riseCloud);
    const riseClou1d = new EffectPlane(layer, {
      minZoom: 0, // 最小缩放层级显示
      maxZoom: 22, // 最大缩放层级显示
      center: { x: 113.56907999, y: 23.12427328, z: 1500 },
      range: 5, // 0-3000 单位公里
      type: 'img', // img: 图片， video：视频
      videoUrl: 'version-test/cityScene/1407970254/0d36d961-137c-414b-a41e-48f610dd97ff.png',
      imgurl: png01,
      opacity: 0.5,
      imgRepeat: 10
    });
    layer.addMesh(riseClou1d);
  }

  createMap(containerId) {
    console.log(Map);
    return new Map(containerId, {
      center: [113.36606111, 23.14090321],
      zoom: 16.37,
      zoomable: true,
      zoomInCenter: true
      // draggable: false
    });
  }

  // addGltfMaker() {
  //   const gltfMarker = new GLTFMarker([113.36911863, 23.14496049, 100], {
  //     symbol: {
  //       url: '/model/camera.gltf',
  //       scale: [1000, 1000, 1000],
  //       translation: [0, 50, 0]
  //     }
  //   });
  //   const gltfMarker1 = new GLTFMarker([113.36911863, 23.14496049, -20], {
  //     symbol: {
  //       url: '/model/camera.gltf',
  //       scale: [100000, 100000, 100000],
  //       translation: [0, 50, 0]
  //     }
  //   });
  //   const gltfLayer = new GLTFLayer('gltfLayer');
  //   gltfLayer.addTo(this.groupLayer);
  //   gltfLayer.addGeometry(gltfMarker);
  //   gltfLayer.addGeometry(gltfMarker1);
  // }

  createBaseLayer() {
    return new TileLayer('base', {
      debug: false,
      urlTemplate:
        'http://t{s}.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
      subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    });
  }

  addLights() {
    this.lightGroup = new THREE.Group();
    const scene = this.threeLayer.getScene();
    scene.add(this.lightGroup);
    const spotLight = new SpotLight('#ffffff', 3);
    spotLight.name = '212';
    spotLight.cid = 123;

    // const threePosition = this.threeLayer.coordinateToVector3([113.56923176, 23.1237926], 100);
    spotLight.position.set(-220000, 0, 200000);

    // spotLight.angle = 0.28; // 光锥末端的宽度，以弧度为单位
    // spotLight.penumbra = 0.62; // 光锥形状边缘的锐度，1 最锐利
    spotLight.decay = 0; // 光线在远处变暗的速度，通常设置为 1 让距离决定光线衰减
    // spotLight.distance = 600; // 光线从亮到暗的范围
    // spotLight.castShadow = true;
    // // eslint-disable-next-line no-param-reassign
    // spotLight.shadow.mapSize.width = 16384;
    // spotLight.shadow.mapSize.height = 16384;
    // spotLight.shadow.bias = -0.0002;
    // spotLight.shadow.camera.near = 60;
    // spotLight.shadow.camera.far = 600;
    // spotLight.shadow.focus = 1;
    // // 为解决暗影问题 0.00 <---> 0.05 最好的区间
    // spotLight.shadow.normalBias = 0; // 圆形表面，缩小受影响的网格，使其不会在自身上投射阴影
    // spotLight.shadow.radius = 1;
    // spotLight.decay = 0;
    // // spotLight.shadow.decay = decay;
    // spotLightHelper = new SpotLightHelper(spotLight);
    // spotLightHelper.name = 'spotLightHelper';
    // spotLightHelper.cid = `${123}-helper`;
    this.lightGroup.add(spotLight);
    window.spotLight = spotLight;
    // const targetObject = spotLight.target;
    // targetObject.name = 'spotLightTarget';
    // const z = this.threeLayer.altitudeToVector3(0, 0).x;
    // console.log(z);
    // const targetThreePosition = this.threeLayer.coordinateToVector3([113.37044, 23.142219], z);
    // const geometry = new THREE.PlaneGeometry(100, 100);
    // const uniforms = {
    //   time: { type: 'f', value: 0 }
    // };
    // const material = new THREE.ShaderMaterial({
    //   side: THREE.DoubleSide,
    //   uniforms: THREE.UniformsUtils.merge([
    //     THREE.UniformsLib.fog,
    //     THREE.UniformsLib.lights,
    //     uniforms
    //   ]),
    //   vertexShader,
    //   fragmentShader,
    //   transparent: true,
    //   uniformsNeedUpdate: true,
    //   fog: true,
    //   lights: true
    // });
    // // const material = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    // const plane = new THREE.Mesh(geometry, material);
    // setInterval(() => {
    //   material.uniforms.time.value += 0.01;
    // }, 100);
    // plane.castShadow = false;
    // plane.receiveShadow = true;
    // plane.position.set(targetThreePosition.x, targetThreePosition.y, targetThreePosition.z);
    // scene.add(plane);

    // const bgeometry = new THREE.BoxGeometry(10, 10, 10);
    // const bmaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
    // const cube = new THREE.Mesh(bgeometry, bmaterial);
    // cube.castShadow = true;
    // cube.receiveShadow = true;
    // cube.position.set(165037.69224533334, 34642.44330692385);
    // scene.add(cube);
    // targetObject.position.set(targetThreePosition.x, targetThreePosition.y, targetThreePosition.z);
    // targetObject.updateMatrix();
    // // targetObject.cid = `${index}-target`;
    // // this.lightGroup.add(targetObject);
    // // spotLight.target = targetObject;
    // if (spotLightHelper) {
    //   setTimeout(() => {
    //     spotLightHelper.update();
    //   }, 200);
    // }
    // this.lightGroup.add(spotLight);
    // // this.map.setLights(spotLight);
    // window.spotLight = spotLight;

    const ambientLight = new AmbientLight('#ffffff'); // soft white light
    ambientLight.cid = 321;
    ambientLight.name = 'ambientLight';
    ambientLight.intensity = 1;
    window.ambientLight = ambientLight;
    this.lightGroup.add(ambientLight);
    // const shadowcamera = spotLight.shadow.camera;
    // shadowcamera.position.set(threePosition.x, threePosition.y, threePosition.z);
    // const mtx = new THREE.Matrix4();
    // mtx.lookAt(
    //   new THREE.Vector3(threePosition.x, threePosition.y, threePosition.z),
    //   new THREE.Vector3(targetThreePosition.x, targetThreePosition.y, targetThreePosition.z),
    //   new THREE.Vector3(0, 1, 0)
    // );
    // const toRot = new THREE.Quaternion().setFromRotationMatrix(mtx);
    // shadowcamera.quaternion.copy(toRot);
    // return shadowcamera;
  }

  addBuilding() {
    const config =
      '{"createdBy":"caoyang","createdTime":"2024-08-07 17:56:52","updatedBy":"caoyang","updatedTime":"2024-08-08 11:18:28","id":87896,"userId":88,"sortNo":null,"parentId":87895,"name":"建筑","historyName":"图层编辑","type":"building","moduleId":"1407969557","config":null,"minioIds":"[]","dataJson":"{}","versionCode":null,"activeStatus":true,"dataType":"system","styleType":"1","parentAreaCode":"440100","areaCode":"440106","areaName":"天河区","area":"31453","minioUrl":"bi-city/guangdong/440106/building.geojson","enable":true,"cityAreaCode":null,"areaCodeArr":null,"styleCode":null,"rightSideOptions":"{\\"planStyle\\":{\\"altitudeAddkey\\":\\"\\",\\"altitude\\":0,\\"AOMap\\":{\\"intensity\\":1,\\"enable\\":false,\\"AOMapUrl\\":\\"\\"},\\"heightKey\\":\\"height\\",\\"fill\\":{\\"0\\":{\\"colorFilter\\":{\\"fieldType\\":\\"number\\",\\"filterArr\\":{\\"0\\":{\\"color\\":\\"rgb(252, 192, 46)\\"}}},\\"opacity\\":1},\\"1\\":{\\"ColorAdd\\":false,\\"fillByKey\\":\\"\\",\\"UVType\\":\\"拉伸\\",\\"lightAdd\\":false,\\"opacity\\":1,\\"uvFilter\\":{\\"fieldType\\":\\"number\\",\\"filterArr\\":{\\"0\\":{\\"sideUrl\\":\\"\\",\\"topUrl\\":\\"\\",\\"alphaUrl\\":\\"\\"},\\"7\\":{\\"sideUrl\\":\\"\\",\\"topUrl\\":\\"\\",\\"alphaUrl\\":\\"\\"},\\"13\\":{\\"sideUrl\\":\\"\\",\\"topUrl\\":\\"\\",\\"alphaUrl\\":\\"\\"}}}},\\"ftMarkerType\\":0},\\"heightVal\\":1,\\"windowFill\\":{\\"lightIntensity\\":10,\\"fillByKey\\":\\"\\",\\"UVroll\\":[1,1],\\"enable\\":false,\\"windowColor\\":\\"rgb(233,133,233)\\",\\"UVOffset\\":[0,0],\\"UVscale\\":[1,1],\\"uvFilter\\":{\\"fieldType\\":\\"number\\",\\"filterArr\\":{\\"0\\":{\\"winodwUrl\\":\\"\\"},\\"7\\":{\\"winodwUrl\\":\\"\\"},\\"13\\":{\\"winodwUrl\\":\\"\\"}}}}},\\"maxZoom\\":22,\\"waterStyle\\":{\\"altitudeAddkey\\":\\"无\\",\\"waterColor\\":\\"rgb(40,180,233)\\",\\"altitude\\":0,\\"refractionMap\\":\\"\\",\\"waterScale\\":1,\\"reflectionNormal\\":\\"\\",\\"waterDirection\\":0,\\"opacity\\":1,\\"reflectionMap\\":\\"\\",\\"waterSpeed\\":0.1,\\"refractionNormal\\":\\"\\"},\\"minZoom\\":0,\\"renderType\\":\\"建筑效果\\",\\"buildingStyle\\":{\\"altitudeAddkey\\":\\"无\\",\\"altitude\\":1,\\"AOMap\\":{\\"intensity\\":1.5,\\"enable\\":true,\\"AOMapUrl\\":\\"version-test/cityScene/1407967924/060c1590-f801-49db-8d39-dbed5ae93001.png\\"},\\"heightKey\\":\\"height\\",\\"opacity\\":1,\\"fill\\":{\\"0\\":{\\"fillByKey\\":\\"\\",\\"colorFilter\\":{\\"fieldType\\":\\"number\\",\\"filterArr\\":{\\"0\\":{\\"color\\":\\"rgb(233,133,233)\\"}}},\\"opacity\\":1},\\"1\\":{\\"ColorAdd\\":false,\\"UVHeight\\":20,\\"fillByKey\\":\\"height\\",\\"UVType\\":\\"平铺\\",\\"lightAdd\\":false,\\"opacity\\":0.8,\\"UVOffset\\":[0,0],\\"uvFilter\\":{\\"fieldType\\":\\"number\\",\\"filterArr\\":{\\"0\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/bd61b1bd-2059-46e3-aa52-0863a73e7509.png\\",\\"topUrl\\":\\"\\",\\"alphaUrl\\":\\"\\"},\\"13\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/7ff9a7db-67c9-4ff9-848a-1448973332d1.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/b90eabf3-c844-476d-9d2f-db4cb26d64ea.jpg\\"},\\"20\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/a7f025b2-f256-423f-b07a-c564fd7ec1a3.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/d8960899-593c-422c-9a40-bd3e0d28b532.jpg\\",\\"alphaUrl\\":\\"\\"},\\"40\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/bdaa766a-df7b-451c-ba5e-c87d9076be43.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/480ca93b-3b76-4d5b-9e53-6970a5e60f62.jpg\\",\\"alphaUrl\\":\\"\\"},\\"50\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/62547ffa-d544-4be9-bce4-e4d05c6175cd.png\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/23b8b68f-4093-4e48-b3e8-029d6910b496.jpg\\",\\"alphaUrl\\":\\"\\"},\\"80\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/1afc0d82-d819-4b52-845f-0af17127fa89.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/b90eabf3-c844-476d-9d2f-db4cb26d64ea.jpg\\",\\"alphaUrl\\":\\"\\"},\\"100\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/7ff9a7db-67c9-4ff9-848a-1448973332d1.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/4c13b730-555c-45f2-8be1-aa81d10ead02.jpg\\",\\"alphaUrl\\":\\"\\"},\\"150\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/24869356-c9a3-474c-8fdb-f4f738f4f020.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/44517544-edcb-42cc-9eac-8daea55e83b7.jpg\\",\\"alphaUrl\\":\\"\\"},\\"200\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/9bd9a911-56ad-4a1c-9a45-d829731983cd.png\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/23648321-f319-4d9a-a5b4-0f845b158d8c.jpg\\",\\"alphaUrl\\":\\"version-test/cityScene/1407967924/ae8fcef0-d0a5-4143-a785-4c4a3d840fa2.png\\"},\\"210\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/d0f9bff0-466a-4108-bb77-469f7b067828.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/d7000027-4288-41ff-a5c4-37bda0eeb5ff.jpg\\",\\"alphaUrl\\":\\"version-test/cityScene/1407967924/5eb96422-6dd7-40d1-b929-fbb1943b05b5.jpg\\"},\\"250\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/3aed76d2-8c1c-4d01-a72e-bb47d3f4c06e.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/51e6b32f-fbd1-41a7-9ca6-3835974a7c05.jpg\\",\\"alphaUrl\\":\\"version-test/cityScene/1407967924/b5b6626a-f190-4e33-b641-466f607bb638.jpg\\"},\\"300\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/c6671b2d-0734-48ea-b1b6-a2a91c034ed8.jpg\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/f1e35bba-603e-423e-8489-29da56a530b8.jpg\\",\\"alphaUrl\\":\\"version-test/cityScene/1407967924/016afacb-b0b3-4501-ad53-2ea156e66eec.jpg\\"},\\"500\\":{\\"sideUrl\\":\\"version-test/cityScene/1407967924/183f64fb-b0fa-49ea-9a73-bce98544cc8e.png\\",\\"topUrl\\":\\"version-test/cityScene/1407967924/be61b604-a950-4f1c-9ecf-e8ef5398377e.jpg\\",\\"alphaUrl\\":\\"version-test/cityScene/1407967924/bfe7d041-c6a1-477e-86d8-7ec4038c7d4a.png\\"}}}},\\"ftMarkerType\\":1},\\"heightVal\\":1,\\"windowFill\\":{\\"lightIntensity\\":5,\\"fillByKey\\":\\"height\\",\\"UVroll\\":[0,0],\\"UVType\\":\\"环绕\\",\\"enable\\":true,\\"windowColor\\":\\"rgb(255, 255, 255)\\",\\"UVOffset\\":[0.5,0],\\"UVscale\\":[1,1],\\"UVSize\\":[10,10],\\"uvFilter\\":{\\"fieldType\\":\\"number\\",\\"filterArr\\":{\\"0\\":{\\"winodwUrl\\":\\"\\"},\\"13\\":{\\"winodwUrl\\":\\"\\"},\\"200\\":{\\"winodwUrl\\":\\"version-test/cityScene/1407967924/1920e984-12b3-4b13-ab86-a2998244bebc.png\\"},\\"400\\":{\\"winodwUrl\\":\\"version-test/cityScene/1407967924/88827969-d048-47d4-81b9-c8365a9bf303.png\\"}}}}},\\"oceanStyle\\":{\\"waterColor\\":\\"#42a5f6\\",\\"distortionScale\\":3.7,\\"altitude\\":0,\\"textureWidth\\":512,\\"alpha\\":1,\\"textureHeight\\":512,\\"waterSpeed\\":1,\\"sunColor\\":16777215}}","layerType":null,"stateId":null}';
    const configjson = JSON.parse(config);
    configjson.url = `version-test/${configjson.minioUrl}`;
    configjson.rightSideOptions = JSON.parse(configjson.rightSideOptions);
    const building = new GeoPolygon(
      {
        threeLayer: this.threeLayer,
        baseUrl: process.env.VITE_APP_MINIO_BASE_URL,
        workerManager: workerManager
      },
      { ...configjson, onload: () => {} }
    );
    console.log(building);
  }

  addHeatmap() {
    const config =
      '{"fileName":"南沙摄像头.geojson","rightSideOptions":{"maxZoom":22,"minZoom":0,"renderType":"热力图","markerFillOpacity":1,"altitude":0,"ftMarkerType":0,"style":{"0":{"markerType":"ellipse","markerFill":[0.53,0.77,0.94,1],"markerWidth":20,"markerHeight":20,"markerLineWidth":1,"markerLineColor":[0.2,0.29,0.39,1],"markerBloom":false,"fitView":false,"bringToTop":false},"1":{"markerFile":"","markerWidth":20,"markerHeight":20,"markerFill":[0.53,0.77,0.94,1],"markerBloom":false,"fitView":false,"bringToTop":false}},"normalStyle":{"markerFile":"version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png","markerWidth":40,"markerHeight":40,"collision":false,"fitView":false},"clusterStyle":{"baseMarkerFile":"version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png","baseMarkerWidth":40,"baseMarkerHeight":40,"maxClusterZoom":18,"markerFile":"version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png","markerWidth":40,"markerHeight":40,"textDx":0,"textDy":0,"textSize":12,"textWeight":500,"textFill":"#fff"},"heatmapStyle":{"radius":100,"colors":{"1":"red","0.4":"blue","0.6":"cyan","0.7":"lime","0.8":"yellow"},"valuefield":"","blur":100,"opacity":1,"gridPattern":true,"gridSize":21},"modelStyle":{"url":"","size":100,"rotation":[0,0,0],"scale":[1,1,1],"translation":[0,0,0],"shadow":true,"bloom":false,"isAnimationPlay":true,"isAnimationLoop":true},"heatmap3DStyle":{"size":5,"gridScale":10,"opacity":0.5,"height":1,"countProperty":"","gradient":{"1":"rgb(255,0,0)","0.25":"rgb(0,1,200)","0.55":"rgb(0,255,0)","0.85":"yellow"},"wireframe":false}},"enable":true,"dataType":"point","name":"南沙摄像头.geojson","dropList":[""],"id":93501,"type":"geojson","url":"version-test/cityScene/1407969626/c2139f8c-96e2-445f-8308-dec71321cf8e.geojson","fileType":"geojson","index":"0-0","updatedTime":"2024-08-28 16:57:04"}';
    const configjson = JSON.parse(config);
    console.log(configjson);
    const heatmap = new FTHeatmap({ threeLayer: this.threeLayer }, points, { config: configjson });
    this.threeLayer.addMesh([heatmap]);
  }

  add3dtiles() {
    const layer = new Geo3DTilesLayer('3dtiles', {
      maxGPUMemory: 512, //最大缓存数，单位 M bytes
      // loadingLimitOnInteracting : 1, //地图交互过程中瓦片请求最大数量
      // loadingLimit : 0, //瓦片请求最大数量
      services: [
        {
          url: 'http://10.7.11.123:9003/model/tZsQ70K3I/tileset.json',
          // maximumScreenSpaceError值越小，加载的模型越清晰，但加载的数据量会变大
          // 清晰度可以接受的情况下，推荐把这个值设得越大越好，性能会越好
          maximumScreenSpaceError: 68.0,
          // 数据请求的额外参数
          // urlParams: 'v=0.0',
          // fetch请求的额外参数
          // fetchOptions : { credentials : 'include' },
          // 把模型降低指定高度，单位米
          heightOffset: 0
          // 环境光照值，倾斜摄影可以设为[1.0, 1.0, 1.0]获得最清晰的效果，非倾斜摄影可以适当降低，例如设为 [0.2, 0.2, 0.2]
          // 如果不设置，则采用地图上的默认光照值
          //   ambientLight: [1.0, 1.0, 0.3]
          // maxExtent: maxExtent
        }
        // 其他的3dtiles数据源
      ]
    });
    // 添加到GroupGLLayer中
    // GroupGLLayer能实现抗锯齿等后处理，也能加入其他三维图层，让子图层都融合到同一个三维空间中
    console.log(layer);
    const groupLayer = new GroupGLLayer('group', [layer]);
    groupLayer.addTo(this.map);

    layer.once('loadtileset', (e) => {
      console.log(e);
      const extent = layer.getExtent(e.index);
      this.map.fitExtent(extent, 0, { animation: false });
    });
    layer.on('mouseup', (e) => {
      console.log(e);
    });
  }
}
