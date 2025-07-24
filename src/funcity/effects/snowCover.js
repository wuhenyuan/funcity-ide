/* eslint-disable */

import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import { BaseObject } from 'maptalks.three';
import { Pane } from 'tweakpane';
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  GridHelper,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  RepeatWrapping,
  Texture,
  Vector3,
  Vector4
} from 'three';
import { TGALoader } from 'three/examples/jsm/loaders/TGALoader.js';
import GPUParticleSystem from './GPUParticleSystem/GPUParticleSystem';
import { AccelerationModifier } from './GPUParticleSystem/modifiers/AccelerationModifier';
import { SimplexNoiseModifier } from './GPUParticleSystem/modifiers/SimplexNoise';
import MaterialUtils from '../../engine/utils/MaterialUtils.js';
import { Emitter } from './GPUParticleSystem/Emitter';
import { BoxDistribution } from './GPUParticleSystem/distributions/BoxDistribution';
import { SnowRenderer } from './GPUParticleSystem/renderers/SnowRenderer';
import { DragModifier } from './GPUParticleSystem/modifiers/DragModifier';

class snowCover extends BaseObject {
  constructor(viewer, options) {
    GPUParticleSystem;
    super();
    this._initOptions(options);
    this._createGroup();
    this.viewer = viewer;

    this.gpuParticleSystem = null;
    this.emitter = null;
    this.pointsRenderer = null;
    // this.getTextureByName = getTextureByName;
    this.accelerationModifier = null;
    this.snowCoverParams = null;
    this.me = [];
    this.previousTime = 0;
    this.manualTime = 0;
    this.frameNumber = 0;
    this.noiseSampler_SnowCover = options.noise;
    this.bumpSampler_SnowCover = options.bump;
    this.initGlobleMaterail();
    this.initGPGPUPartcles();
    this.initPane();
    console.log('this.getObject3d()', this.getObject3d());
  }

  initGlobleMaterail() {
    this.snowCoverParams = {
      snowCoverStrength: { value: 0.28 },
      snowCoverMeshBounding: { value: 100.0 },
      // 积雪贴图
      snowCoverNoiseSampler: {
        value: this.noiseSampler_SnowCover
      },
      snowCoverBumpSampler: {
        value: this.bumpSampler_SnowCover
      },
      snowStrength: { value: 1.0 }
    };

    const noise = this.snowCoverParams.snowCoverNoiseSampler.value;
    const bump = this.snowCoverParams.snowCoverBumpSampler.value;
    console.log('noise', noise);
    console.log('bump', bump);
    noise.wrapS = noise.wrapT = RepeatWrapping;
    bump.wrapS = bump.wrapT = RepeatWrapping;

    Material.prototype.snowCover = true;

    MaterialUtils.utilsRegisterMaterialOnBeforeCompile((shader) => {
      // console.log('Shader 对象:', shader);
      // console.log('Material 对象:', material);
      // console.log('Shader 类型:', shader.shaderType);
      // console.log('Material 类型:', material.type);
      if (
        shader.shaderName !== 'GPUComputationShader' &&
        shader.shaderType !== 'SpriteMaterial' &&
        shader.shaderType !== 'ShaderMaterial'
      ) {
        shader.uniforms.snowCoverStrength = this.snowCoverParams.snowCoverStrength;
        shader.uniforms.snowCoverMeshBounding = this.snowCoverParams.snowCoverMeshBounding;
        shader.uniforms.snowCoverNoiseSampler = this.snowCoverParams.snowCoverNoiseSampler;
        shader.uniforms.snowCoverBumpSampler = this.snowCoverParams.snowCoverBumpSampler;

        shader.vertexShader = this.modifyVertexShader(shader.vertexShader);
        shader.fragmentShader = this.modifyFragmentShader(shader.fragmentShader);

        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <lights_physical_fragment>',
          `
          #include <lights_physical_fragment>
          // 修改金属度和粗糙度
          // metalnessFactor = mix(metalnessFactor, .8, pondingStrength_Ponding);
          // material.roughness = mix(material.roughness, 0.0, pondingStrength_Ponding);
          `
        );
      }
    });
  }

  // eslint-disable-next-line class-methods-use-this
  modifyVertexShader(vertexShader) {
    return vertexShader
      .replace(
        '#include <fog_pars_vertex>',
        `
        #include <fog_pars_vertex>
        varying vec3 vCoverWorldPosition;
        varying vec3 vCoverNormal;
        `
      )
      .replace(
        '#include <fog_vertex>',
        `
        #include <fog_vertex>
      vCoverWorldPosition = vec3(modelMatrix * vec4(position.xyz + normal * 0.001, 1.0));
        vCoverNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
        `
      );
  }

  // eslint-disable-next-line class-methods-use-this
  modifyFragmentShader(fragmentShader) {
    return fragmentShader
      .replace(
        '#include <fog_pars_fragment>',
        `
        #include <fog_pars_fragment>
        varying vec3 vCoverWorldPosition;
        varying vec3 vCoverNormal;

        uniform sampler2D snowCoverNoiseSampler;
        uniform sampler2D snowCoverBumpSampler;
        uniform float snowCoverStrength;
        uniform float snowCoverMeshBounding;

        vec4 bilinearWrapRepeat(sampler2D tex, vec2 uv) {
          vec2 texSize = vec2(textureSize(tex, 0));
          vec2 wrappedUV = fract(uv);
          vec2 pixelCoord = wrappedUV * texSize - 0.5;
          vec2 iuv = floor(pixelCoord);
          vec2 fuv = fract(pixelCoord);

          vec2 p00 = mod(iuv, texSize);
          vec2 p10 = mod(iuv + vec2(1.0, 0.0), texSize);
          vec2 p01 = mod(iuv + vec2(0.0, 1.0), texSize);
          vec2 p11 = mod(iuv + vec2(1.0, 1.0), texSize);

          vec2 uv00 = (p00 + 0.5) / texSize;
          vec2 uv10 = (p10 + 0.5) / texSize;
          vec2 uv01 = (p01 + 0.5) / texSize;
          vec2 uv11 = (p11 + 0.5) / texSize;

          vec4 c00 = textureLod(tex, uv00, 0.0);
          vec4 c10 = textureLod(tex, uv10, 0.0);
          vec4 c01 = textureLod(tex, uv01, 0.0);
          vec4 c11 = textureLod(tex, uv11, 0.0);

          vec4 cx0 = mix(c00, c10, fuv.x);
          vec4 cx1 = mix(c01, c11, fuv.x);
          return mix(cx0, cx1, fuv.y);
        }

        float computeNoise_SnowCover(vec2 noiseUV) {
          vec4 noiseColor = bilinearWrapRepeat(snowCoverNoiseSampler, noiseUV);
          return (0.625 * noiseColor.g + 0.25 * noiseColor.b + 0.125 * noiseColor.a) * noiseColor.r;
        }

        vec3 blendColors(vec3 baseColor, vec3 overlayColor, float blendFactor) {
          return mix(baseColor, overlayColor, blendFactor);
        }
        `
      )
      .replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        // vec2 noiseUV_SnowCover = mod(vCoverWorldPosition.xz * vec2(1.0, 0.0), 6.0) / 6.0;
        vec2 noiseUV_SnowCover = mod(vCoverWorldPosition.xy * vec2(1.0, 1.0), 6.0) / 6.0;

        // vec2 noiseUV_SnowCover = mod(vCoverWorldPosition.xz, 60.0) / 60.0;
        float noise_SnowCover = computeNoise_SnowCover(noiseUV_SnowCover);
      // diffuseColor.rgb = vec3(noise_SnowCover); // 这样可以看到噪声的黑白效果
      // 直接显示噪声贴图的采样结果
      // vec4 noiseColor = bilinearWrapRepeat(snowCoverNoiseSampler, noiseUV_SnowCover);
      // diffuseColor.rgb = noiseColor.rgb;
        float snowCoverStrength = snowCoverStrength;
        if (snowCoverStrength < 0.9) {
          snowCoverStrength = 0.3 + snowCoverStrength / 0.9 * (0.75 - 0.3);
        } else {
          snowCoverStrength = 0.75 + (snowCoverStrength - 0.9) / 0.1 * (1.0 - 0.75);
        }

        float snowCoverTotalStrength_SnowCover = vCoverNormal.z * snowCoverStrength * 3.0 + noise_SnowCover;
        float snowCoverStrength_SnowCover = smoothstep(1.8, 2.2, snowCoverTotalStrength_SnowCover);
        float snowCoverStrength2_SnowCover = smoothstep(1.9, 2.3, snowCoverTotalStrength_SnowCover);

        vec3 snowColor_SnowCover = mix(vec3(0.3), vec3(1.0), pow(snowCoverStrength2_SnowCover, 0.99));
        diffuseColor.rgb = mix(diffuseColor.rgb, snowColor_SnowCover * 1.8, snowCoverStrength_SnowCover);
        `
      );
  }

  getParams() {
    return this.snowCoverParams;
  }

  initGPGPUPartcles() {
    this.gpuParticleSystem = new GPUParticleSystem(this.viewer.threeLayer.getThreeRenderer());
    // 1. 获取当前视图中心点的坐标
    const center = this.viewer.map.getCenter();
    // 2. 创建完整的坐标对象
    const coordinate = new maptalks.Coordinate(center.x, center.y, 0);
    console.log('coordinate:', coordinate);
    // 3. 转换为场景坐标
    const centerCoord = this.viewer.threeLayer.coordinateToVector3(coordinate);
    console.log('centerCoord', centerCoord);
    console.log('center', center);
    this.emitter1 = new Emitter(80000, 1, 5);
    this.emitter1.positionInitial.origin = new Vector3(0, 15, 0);
    // 雪的范围、稀疏
    this.emitter1.positionInitial.distribution = new BoxDistribution(
      new Vector3(-50, 50, -50),
      new Vector3(50, 50, 50)
    );
    window.dispatchEvent = this.emitter1.positionInitial.distribution;
    // // 创建一个包围盒几何体
    // const boxGeometry = new THREE.BoxGeometry(100, 100, 100); // 100是根据distribution的范围
    // const boxMaterial = new THREE.MeshBasicMaterial({
    //   color: 0xff0000,
    //   wireframe: true // 线框模式
    // });
    // const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
    // boxMesh.position.set(0, 15, 0); // 设置到发射器的原点位置

    // // 添加包围盒到场景
    // this.getObject3d().add(boxMesh);

    // 添加坐标轴辅助器
    // const axesHelper = new THREE.AxesHelper(100);
    // this.getObject3d().add(axesHelper);
    this.emitter1.velocityInitial.origin = new Vector3(0, 0, -4);
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      '/images/weather/snow.png', // ✅ 注意路径，详情见下方
      (texture) => {
        this.snowTexture = texture;
        this.snowTexture.premultiplyAlpha = true; // ✅ 强烈建议加上
        console.log('snowTexture', this.snowTexture);
        console.log('Emitter', this.emitter1);

        this.gpuParticleSystem.addEmitter(this.emitter1);
        this.gpuParticleSystem.setPositionBufferAttribute();
        this.gpuParticleSystem.setUVBufferAttribute();

        console.log('gpuParticleSystem', this.gpuParticleSystem);

        this.pointsRenderer = new SnowRenderer(this.gpuParticleSystem, this.snowTexture);
        const geometry1 = new THREE.BoxGeometry(10, 10, 10); // 宽高深为 10 米的立方体
        const material1 = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const testBox = new THREE.Mesh(geometry1, material1);
        testBox.scale.set(200, 200, 200);
        testBox.position.set(0, 0, 0);
        // this.me.push(this.pointsRenderer.mesh);
        window.pointsRenderer = this.pointsRenderer.mesh;
        // this.viewer.threeLayer.getScene().add(this.pointsRenderer.mesh);
        const boundingBox = new THREE.Box3().setFromObject(this.pointsRenderer.mesh);

        const helper = new THREE.Box3Helper(boundingBox, 0xff0000);
        this.getObject3d().add(helper);
        console.log('包围盒大小:', boundingBox);
        // this.getObject3d().add(this.me[0]);
        this.getObject3d().add(this.pointsRenderer.mesh);
        this.getObject3d().renderOrder = 100;
        this.accelerationModifier = new AccelerationModifier(new Vector3(1, 0, 0));
        const noiseModifier = new SimplexNoiseModifier(
          new Vector4(4, 20, 4, 0.3),
          new Vector3(1, 1, 1)
        );
        const dragModifier = new DragModifier(0.9);

        console.log('accelerationModifier', this.accelerationModifier);
        console.log('noiseModifier', noiseModifier);
        console.log('dragModifier', dragModifier);

        this.emitter1.addVelocityModifier(noiseModifier, this.gpuParticleSystem);
        this.emitter1.addVelocityModifier(this.accelerationModifier, this.gpuParticleSystem);

        console.log('emitter', this.emitter1);

        const geometry = new PlaneGeometry(1, 1, 1, 1);
        const material = new MeshBasicMaterial({
          side: DoubleSide,
          map: this.snowTexture,
          transparent: true,
          opacity: 0.2,
          blending: AdditiveBlending,
          depthTest: true,
          depthWrite: false
        });

        const plane = new Mesh(geometry, material);
        plane.position.set(0, 3, 0);
        // this.viewer.threeLayer.getScene().add(plane);
      },
      undefined, // 可选，加载进度
      (err) => {
        console.error('贴图加载失败', err);
      }
    );
  }

  initPane() {
    // const { viewer } = this;
    const { snowCoverParams } = this;
    const { accelerationModifier } = this;

    const pane = new Pane({
      title: 'configuration',
      expanded: false
    });

    pane.element.parentElement.style.width = '280px';

    // Viewer
    const viewerFolder = pane.addFolder({ title: 'viewer', expanded: false });
    const rendererMangerFolder = viewerFolder.addFolder({
      title: 'rendererManger',
      expanded: false
    });
    const rendererMangerParams = {
      RenderScale: 1.25
    };

    rendererMangerFolder
      .addBinding(rendererMangerParams, 'RenderScale', {
        min: 0.5,
        max: 2.0,
        label: 'RenderScale'
      })
      .on('change', (e) => {
        this.viewer.renderer.getWebGLRendererInstance().setPixelRatio(e.value);
        this.viewer.threeLayer.getThreeRenderer();
      });

    const rootSceneFolder = viewerFolder.addFolder({ title: 'rootScene', expanded: false });
    const rootSceneParams = {
      backgroundColor: '#000000'
    };

    rootSceneFolder.addBinding(rootSceneParams, 'backgroundColor').on('change', (value) => {
      this.viewer.threeLayer.getScene().background = new Color(value.value);
      this.viewer.threeLayer.getThreeRenderer();
    });

    // Light & Shadow
    const lightShadowPARAMS = {
      directionalLight: true,
      ambientLight: true
    };

    const lightShadow = pane.addFolder({ title: 'lightShadow', expanded: false });
    lightShadow.addBinding(lightShadowPARAMS, 'directionalLight').on('change', (e) => {
      this.viewer.renderer.dirLight.visible = e.value;
      this.viewer.threeLayer.getThreeRenderer();
    });

    lightShadow.addBinding(lightShadowPARAMS, 'ambientLight').on('change', (e) => {
      this.viewer.renderer.ambientLight.visible = e.value;
      this.viewer.threeLayer.getThreeRenderer();
    });

    // Helper
    const helperPARAMS = {
      axes: false,
      pointLightHelper: false,
      spotLightHelper: false,
      directionalLightHelper: false,
      hemiLightHelper: false
    };

    const helper = pane.addFolder({ title: 'helper', expanded: false });
    helper.addBinding(helperPARAMS, 'axes').on('change', (e) => {
      this.viewer.renderer.setAxesHelper(e.value);
      this.viewer.threeLayer.getThreeRenderer();
    });

    // Camera
    const cameraPARAMS = {
      autoRotate: false
    };

    const camera = pane.addFolder({ title: 'camera', expanded: false });
    camera.addBinding(cameraPARAMS, 'autoRotate').on('change', (e) => {
      // viewer3d.orbitCtrl.getOribitControl().autoRotate = e.value;
      this.viewer.threeLayer.getThreeRenderer();
    });

    // GUI Config
    const guiConfig = {
      globalWindSpeed: 0,
      globalWindDirection: 0,
      weatherType: ' ',
      rainStrength: 5,
      rainCoverStrength: 0.4,
      lightningFrequency: 0.5,
      snowStrength: 5,
      snowCoverStrength: 0.5
    };

    const snowCoverFolder = pane.addFolder({ title: 'snowCover' });
    snowCoverFolder
      .addBinding(
        {
          snowRange: 100 // 初始值设为100
        },
        'snowRange',
        {
          min: 5,
          max: 100,
          step: 1,
          label: '雪的分布范围'
        }
      )
      .on('change', (e) => {
        const range = e.value;
        console.log('准备更新范围:', range);

        // 1. 创建新的分布
        const newDistribution = new BoxDistribution(
          new Vector3(-range, range, -range),
          new Vector3(range, range, range)
        );

        // 2. 打印更新前的值
        console.log('更新前的分布:', this.emitter1.positionInitial.distribution);

        // 3. 更新分布
        this.emitter1.positionInitial.distribution = newDistribution;

        // 4. 打印更新后的值
        console.log('更新后的分布:', this.emitter1.positionInitial.distribution);

        // 5. 强制更新粒子系统
        if (this.gpuParticleSystem) {
          // this.gpuParticleSystem.removeEmitter(this.emitter1);
          // 更新发射器的位置属性
          this.gpuParticleSystem.emitterStore.store.forEach((emitter) => {
            if (emitter === this.emitter1) {
              emitter.positionInitial.distribution = newDistribution;
              // this.emitter1 = new Emitter(80000, 1, 5); // 这里的参数分别是粒子数量、生命周期和大小
            }
          });

          // 重新计算位置
          this.gpuParticleSystem.setPositionBufferAttribute();
          // 强制更新
          this.gpuParticleSystem.initialise();
          // 重新添加发射器
          this.gpuParticleSystem.addEmitter(this.emitter1);
        }

        // 6. 强制渲染更新
        this.viewer.threeLayer.getThreeRenderer();
      });
    snowCoverFolder
      .addBinding(snowCoverParams.snowCoverStrength, 'value', {
        min: 0,
        max: 1,
        label: '积雪强度'
      })
      .on('change', (e) => {
        snowCoverParams.snowCoverStrength.value = e.value;
        this.viewer.threeLayer.getThreeRenderer();
      });

    snowCoverFolder
      .addBinding(snowCoverParams.snowCoverMeshBounding, 'value', {
        min: 0,
        max: 3000,
        label: '范围'
      })
      .on('change', (e) => {
        snowCoverParams.snowCoverMeshBounding.value = e.value;
        this.viewer.threeLayer.getThreeRenderer();
      });

    snowCoverFolder
      .addBinding(snowCoverParams.snowStrength, 'value', {
        min: 0,
        max: 1,
        label: '雪量大小'
      })
      .on('change', (e) => {
        snowCoverParams.snowStrength.value = e.value;
        console.log('雪量大小', e.value);
      });

    snowCoverFolder
      .addBinding(guiConfig, 'globalWindSpeed', {
        min: 0,
        max: 50,
        label: '全局风速'
      })
      .on('change', (e) => {
        console.log('全局风速', e.value);
        const normalizedSpeed = e.value / 50;
        this.accelerationModifier.uniforms.uModAcceleration.value.setY(normalizedSpeed);
      });

    snowCoverFolder
      .addBinding(guiConfig, 'globalWindDirection', {
        min: 0,
        max: 360,
        label: '全局风向'
      })
      .on('change', (e) => {
        console.log('全局风向', e.value);
        const radians = e.value * (Math.PI / 180);
        const x = Math.cos(radians);
        const z = Math.sin(radians);
        this.accelerationModifier.uniforms.uModAcceleration.value.setX(x);
        this.accelerationModifier.uniforms.uModAcceleration.value.setZ(z);
      });
  }

  animateFunc(time) {
    if (!this.gpuParticleSystem || !this.pointsRenderer) return;
    const t = time * 0.001;
    const dt = t - this.previousTime;
    this.previousTime = t;
    this.manualTime += dt;

    this.gpuParticleSystem.update(dt, this.manualTime);
    this.pointsRenderer.update(dt, this.manualTime, this.snowCoverParams.snowStrength.value);
    // 在第一帧更新后计算包围盒
    if (this.frameNumber === 1) {
      const boundingBox = new THREE.Box3().setFromObject(this.pointsRenderer.mesh);
      const helper = new THREE.Box3Helper(boundingBox, 0xff0000);
      this.getObject3d().add(helper);
      console.log('更新后的包围盒大小:', boundingBox);
    }
    this.frameNumber += 1;
  }

  _animation() {
    const time = performance.now(); // 获取当前时间
    this.animateFunc(time); // 每帧调用的更新逻辑
  }
}
export default snowCover;
