/* eslint-disable */
import { GlobeControls, TilesRenderer } from '3d-tiles-renderer';
import {
  TilesFadePlugin,
  UpdateOnChangePlugin,
  TileCompressionPlugin,
  UnloadTilesPlugin,
  GLTFExtensionsPlugin,
  ImplicitTilingPlugin,
  GoogleCloudAuthPlugin,
  CesiumIonAuthPlugin,
  DebugTilesPlugin
} from '3d-tiles-renderer/plugins';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { Box3, Sphere, Scene, PerspectiveCamera, WebGLRenderer, Group, BoxGeometry } from 'three';
// import { TileCreasedNormalsPlugin } from '../plugins/TileCreasedNormalsPlugin';
/**
 * Globe 类：加载 3D Tiles 场景，支持插件、交互控制、渐隐处理等功能
 */
export class Globe {
  /**
   * @param {Scene} scene
   * @param {PerspectiveCamera} camera
   * @param {WebGLRenderer} renderer
   * @param {boolean} disableControls
   */
  constructor(scene, camera, renderer, disableControls = false, modelMesh) {
    // super();
    // this._initOptions({}); // 你可以传 name/interactive 等参数
    // this._createGroup(); // 👈 创建 this._group 供 getObject3d() 返回
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this._initialInteractionPerformed = false;
    this.offsetParent = new Group();
    this.scene.add(this.offsetParent);
    this.geospatialRotationParent = new Group();
    this.offsetParent.add(this.geospatialRotationParent);
    this.box = new Box3();
    this.sphere = new Sphere();
    const hashUrl = window.location.hash.replace(/^#/, '');
    const urlParams = new URLSearchParams(window.location.search);
    this.params = {
      enableUpdate: true,
      raycast: DebugTilesPlugin.ColorModes.NONE,
      enableCacheDisplay: false,
      enableRendererStats: false,
      orthographic: false,
      up: urlParams.get('up') ?? hashUrl ? '+Z' : '+Y',
      errorTarget: 6,
      maxDepth: 15,
      displayActiveTiles: false,
      resolutionScale: 1.0
    };
    // 设置 TilesRenderer
    this.tiles = new TilesRenderer('http://10.7.11.95:9003/model/ExbqUMev/tileset.json');
    this.tiles.errorTarget = 6;
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://unpkg.com/three@0.153.0/examples/jsm/libs/draco/gltf/');
    const ktx2loader = new KTX2Loader();
    ktx2loader.setTranscoderPath('https://unpkg.com/three@0.153.0/examples/jsm/libs/basis/');
    ktx2loader.detectSupport(renderer);
    // 注册插件
    this.tiles.registerPlugin(
      new GLTFExtensionsPlugin({
        rtc: true,
        dracoLoader: dracoLoader,
        ktxLoader: ktx2loader
      })
    );
    this.tiles.registerPlugin(new DebugTilesPlugin());
    this.tiles.registerPlugin(new ImplicitTilingPlugin());
    // 在每个 3D Tiles 模型加载后，自动遍历所有 Mesh，并重建缺失或错误的法线数据，确保模型能正确受光照影响
    this.tiles.addEventListener('load-model', (e) => {
      e.scene.traverse((e) => {
        console.log(e);
        if (e instanceof THREE.Mesh) {
          e.geometry?.computeVertexNormals();
        }
      });
    });
    this.camera.updateMatrix();
    this.tiles.setResolutionFromRenderer(this.camera, this.renderer);
    this.tiles.setCamera(this.camera);
    this.tiles.update();
    const modelAlignGroup = new THREE.Group();
    modelAlignGroup.rotation.set(
      1.03044239037745, // 绕 X 轴
      0.263893782901543, // 绕 Y 轴
      -0.201061929829747 // 绕 Z 轴
    );
    modelAlignGroup.add(this.tiles.group);

    this.geospatialRotationParent.add(modelAlignGroup);
    const cubeGeometry = new THREE.BoxGeometry(1, 1, 1); // 立方体：宽高深 = 100
    const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 }); // 绿色
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
    this.modelMesh = modelMesh;
    cube.position.copy(this.modelMesh); // 📍 设置 x = 100，y/z = 0
    modelAlignGroup.add(cube);
    modelAlignGroup.position.copy(this.modelMesh);
  }

  update() {
    this.camera.updateMatrixWorld(); // ✅ 必须在读取前

    // console.log(camera.matrixWorld.elements)

    this.tiles.setCamera(this.camera);
    this.tiles.setResolutionFromRenderer(this.camera, this.renderer);
    this.tiles.errorTarget = this.params.errorTarget;
    this.tiles.displayActiveTiles = this.params.displayActiveTiles;
    this.tiles.maxDepth = this.params.maxDepth;
    if (this.tiles.root && this.tiles.root.boundingVolume.region) {
      // console.log('tiles root', tiles.root)
      this.tiles.getOrientedBoundingBox(this.box, geospatialRotationParent.matrix);
      this.geospatialRotationParent.matrix.decompose(
        this.geospatialRotationParent.position,
        this.geospatialRotationParent.quaternion,
        this.geospatialRotationParent.scale
      );
      this.geospatialRotationParent.position.set(0, 0, 0);
      this.geospatialRotationParent.quaternion.invert();
      this.geospatialRotationParent.scale.set(1, 1, 1);
    }
    this.offsetParent.updateMatrixWorld(false);
    if (this.tiles.getBoundingBox(this.box)) {
      // console.log(11)
      this.box.getCenter(this.tiles.group.position);
      this.tiles.group.position.multiplyScalar(-1);
    } else if (this.tiles.getBoundingSphere(this.sphere)) {
      this.tiles.group.position.copy(this.sphere.center);
      this.tiles.group.position.multiplyScalar(-1);
    }
    if (this.params.enableUpdate) {
      this.tiles.update();
    }
    if (this.tiles.root && this.tiles.root.boundingVolume.region) {
      this.tiles.getOrientedBoundingBox(this.box, this.geospatialRotationParent.matrix);
      this.geospatialRotationParent.matrix.decompose(
        this.geospatialRotationParent.position,
        this.geospatialRotationParent.quaternion,
        this.geospatialRotationParent.scale
      );
      this.geospatialRotationParent.position.set(0, 0, 0);
      this.geospatialRotationParent.quaternion.invert();
      this.geospatialRotationParent.scale.set(1, 1, 1);
    }
  }
}
