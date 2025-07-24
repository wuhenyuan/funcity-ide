/* eslint-disable */

import * as maptalks from 'maptalks-gl';
import * as THREE from 'three';
import { BaseObject } from 'maptalks.three';
import { Pane } from 'tweakpane';
import { Vector3, Vector4 } from 'three';
import GPUParticleSystem from './GPUParticleSystem/GPUParticleSystem';
import { Emitter } from './GPUParticleSystem/Emitter';
import { BoxDistribution } from './GPUParticleSystem/distributions/BoxDistribution';
import { RainRenderer } from './GPUParticleSystem/renderers/RainRenderer';
import { AccelerationModifier } from './GPUParticleSystem/modifiers/AccelerationModifier';
import { SimplexNoiseModifier } from './GPUParticleSystem/modifiers/SimplexNoise';
import MaterialUtils from '../../engine/utils/MaterialUtils.js';
import vertexShader from './vertexShader.glsl';
import fragmentShader from './fragmentShader.glsl';

class rainCover extends BaseObject {
  constructor(viewer, options) {
    super();
    this._initOptions(options);
    this._createGroup();
    this.viewer = viewer;
    this.activeGroundCrackles = []; // ✅ 添加这一行
    this.previousTime = 0;
    this.manualTime = 0;
    this.frameNumber = 0;
    this.me = [];
    this.rainCoverNoiseSampler = options.noise; // 用于积水噪声采样
    this.clock = new THREE.Clock(); // 添加时钟
    // 注册 Shader hook，积水效果修改
    this.initGlobleMaterail();
    // GPU 雨粒子系统构建 RainRenderer
    this.initGPGPUPartcles();
    this.initPane();
    this.setupClickToUV(); // 初始化点击事件
    console.log('this.getObject3d()', this.getObject3d());
  }

  initGPGPUPartcles() {
    // 粒子系统初始化（雨滴）
    this.gpuParticleSystemute = new GPUParticleSystem(this.viewer.threeLayer.getThreeRenderer());
    console.log('gpuParticleSystemute', this.gpuParticleSystemute);
    // 创建一个发射器（Emitter）
    this.emitter1 = new Emitter(50000, 1, 2);
    const coord = new maptalks.Coordinate(0, 100);
    const pos = this.viewer.threeLayer.coordinateToVector3(coord, 0);
    // const coord1 = new maptalks.Coordinate(-24.57, -46.21226142);
    // const pos1 = this.viewer.threeLayer.coordinateToVector3(coord, 0);
    // console.log('位置', pos1);
    // 设置发射器的初始位置
    this.emitter1.positionInitial.origin = new Vector3(0, 100, 10);
    this.emitter1.positionInitial.distribution = new BoxDistribution( // 位置分布
      new Vector3(-200, -200, -200),
      new Vector3(200, 200, 200)
    );
    // 计算分布范围
    const { origin } = this.emitter1.positionInitial;
    const distMin = this.emitter1.positionInitial.distribution.min;
    const distMax = this.emitter1.positionInitial.distribution.max;

    // 包围盒大小
    const size = new THREE.Vector3().subVectors(distMax, distMin);

    // 包围盒中心
    const centerOffset = new THREE.Vector3().addVectors(distMax, distMin).multiplyScalar(0.5);
    const center = new THREE.Vector3().addVectors(origin, centerOffset);

    // // 构建包围盒 mesh
    // const boxGeometry = new THREE.BoxGeometry(size.x, size.y, size.z);
    // const boxMaterial = new THREE.MeshBasicMaterial({
    //   color: 0xff00ff, // 粉色
    //   wireframe: true, // 线框模式
    //   transparent: true, // 透明
    //   opacity: 0.5, // 半透明
    //   depthTest: false // 不被地形遮挡
    // });

    // // 设置位置
    // const boundingBox = new THREE.Mesh(boxGeometry, boxMaterial);
    // boundingBox.position.copy(center);
    // boundingBox.name = 'EmitterBoundingBox';

    // // 添加到场景
    // this.viewer.threeLayer.getScene().add(boundingBox);

    // 可以保存引用以便后续操作
    // this.emitterBoundingBox = boundingBox;

    // 雨粒子方向依赖 camera 坐标系
    // 粒子初始速度：雨滴的下落方向
    this.emitter1.velocityInitial.origin = new Vector3(0, 0, -100);
    this.emitter1.velocityInitial.distribution = new BoxDistribution(
      new Vector3(0, 0, -100),
      new Vector3(0, 0, -100)
    );

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      '/images/weather/rain.png', // ✅ 注意路径，详情见下方
      (texture) => {
        const rainTexture = texture;
        this.gpuParticleSystemute.addEmitter(this.emitter1);
        this.gpuParticleSystemute.setPositionBufferAttribute();
        this.gpuParticleSystemute.setUVBufferAttribute();
        this.meshRenderer = new RainRenderer(
          this.gpuParticleSystemute,
          rainTexture,
          this.viewer.threeLayer.getCamera()
          //    this.viewer.map.getLayer(`skyBox`).getCamera()
        );
        // this.viewer.threeLayer.getScene().add(this.meshRenderer.mesh);
        const coord = new maptalks.Coordinate(0, 100);
        // const coord = new maptalks.Coordinate(-24.57, -46.21226142);
        const pos = this.viewer.threeLayer.coordinateToVector3(coord, 10);
        // const rotMatrix = new THREE.Matrix4().makeRotationX(Math.PI / 2);
        // pos.applyMatrix4(rotMatrix);
        // 输入 city 坐标
        // this.meshRenderer.mesh.rotation.x = Math.PI / 2;
        // window.meshRenderer = this.meshRenderer;
        // 关闭自动跟随
        this.meshRenderer.mesh.matrixAutoUpdate = false;
        // const zUpToYUpMatrix = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
        // this.meshRenderer.mesh.applyMatrix4(zUpToYUpMatrix);
        const position = new Vector3(0, 100, 10);
        this.meshRenderer.mesh.position.copy(position);

        // this.meshRenderer.mesh.scale.set(200, 200, 200);
        // console.log('this.meshRenderer.mesh', this.meshRenderer.mesh);
        // 测试用的
        // 1. 创建一个简单的 Box
        const geometry = new THREE.BoxGeometry(10, 10, 10); // 宽高深为 10 米的立方体
        const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const testBox = new THREE.Mesh(geometry, material);
        testBox.scale.set(200, 20, 20);
        testBox.position.set(0, 100, 0);
        // testBox.position.copy(pos);
        // this.getObject3d().position.set(pos);
        this.me.push(testBox);
        this.getObject3d().add(this.meshRenderer.mesh);

        this.getObject3d().renderOrder = 100;
        // 4. 添加到 threeLayer 的场景中
        // this.viewer.threeLayer.getScene().add(testBox);
        // 后面加的方法可以调节发光、透明度
        // this.viewer.threeLayer.addMesh(testBox);
        this.rainAccelerationModifier = new AccelerationModifier(new Vector3(1, 0, 0));
        const noisemodifier = new SimplexNoiseModifier(
          new Vector4(
            4, // uNoiseTime
            20, // uNoisePositionScale // 0.001
            2, // uNoiseVelocityScale
            2 // uNoiseTurbulance
          ),
          new Vector3(1, 1, 1)
        );
        this.emitter1.addVelocityModifier(noisemodifier, this.gpuParticleSystemute);
        this.emitter1.addVelocityModifier(this.rainAccelerationModifier, this.gpuParticleSystemute);
        // 加载完成
        console.log('加载完成:', texture.image); // 现在有值了
        // 你可以在这里将 texture 传入材质
      },
      undefined, // 可选，加载进度
      (err) => {
        console.error('贴图加载失败', err);
      }
    );
  }

  // 下面的图片用空代替了
  initGlobleMaterail() {
    this.rainCoverParams = {
      rainCoverStrength: { value: 0.38 },
      rainStrength: { value: 0.5 },
      rainCoverMeshBounding: { value: 100.0 },
      rainCoverNoiseSampler: {
        value: this.rainCoverNoiseSampler // 用于积水噪声采样
      },
      rainCoverEnvMap: {
        value: null
      },
      specular: { value: '#ffffff' },
      reflectivity: { value: 0.5 },
      lightPosition: { value: new Vector3(1000, 500, 1000) }
    };
    MaterialUtils.utilsRegisterMaterialOnBeforeCompile((shader) => {
      if (
        shader.shaderName !== 'GPUComputationShader' &&
        shader.shaderType !== 'SpriterainCoverStrength' &&
        shader.shaderType !== 'ShaderMaterial'
      ) {
        shader.uniforms.rainCoverStrength = this.rainCoverParams.rainCoverStrength;
        shader.uniforms.rainCoverNoiseSampler = this.rainCoverParams.rainCoverNoiseSampler;
        shader.uniforms.rainCoverEnvMap = this.rainCoverParams.rainCoverEnvMap;
        shader.uniforms.lightPosition = this.rainCoverParams.lightPosition;
        if (this.rainCoverParams.decalPoints?.length === 4) {
          shader.uniforms.p0 = this.rainCoverParams.decalPoints[0];
          shader.uniforms.p1 = this.rainCoverParams.decalPoints[1];
          shader.uniforms.p2 = this.rainCoverParams.decalPoints[2];
          shader.uniforms.p3 = this.rainCoverParams.decalPoints[3];
        }

        shader.vertexShader = this.modifyVertexShader(shader.vertexShader);
        shader.fragmentShader = this.modifyFragmentShader(shader.fragmentShader);

        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <lights_physical_fragment>',
          `
          #include <lights_physical_fragment>
          // 修改金属度和粗糙度
          metalnessFactor  = mix( metalnessFactor , .8, pondingStrength_Ponding );
          material.roughness = mix( material.roughness, 0.0, pondingStrength_Ponding );
          `
        );
      }
    });
  }

  setupClickToUV() {
    // 测试范围代码
    this.selectedPoints = [];
    const rawPoints = [
      { x: 165001.7021101924, y: 34798.43579829808, z: 0 },
      { x: 165207.5021286708, y: 34765.07559096228, z: 0 },
      { x: 165177.9335657831, y: 34583.00274995649, z: 0 },
      { x: 165022.1742097811, y: 34607.90449953237, z: 0 }
    ];
    this.rainCoverParams.decalPoints = rawPoints.map((p) => ({
      value: new THREE.Vector3(p.x, p.y, p.z)
    }));
    const center = new THREE.Vector3();
    rawPoints.forEach((p) => {
      center.add(new THREE.Vector3(p.x, p.y, 10));
    });
    center.divideScalar(4); // 平均值，就是四个点的中心
    // 转为 Vector3 + 包装成 uniform 格式
    this.rainCoverParams.decalPoints = rawPoints.map((p) => ({
      value: new THREE.Vector3(p.x, p.y, p.z)
    }));

    // 然后设置给 Shader 的 uniforms：
    const uniforms = {
      p0: this.rainCoverParams.decalPoints[0],
      p1: this.rainCoverParams.decalPoints[1],
      p2: this.rainCoverParams.decalPoints[2],
      p3: this.rainCoverParams.decalPoints[3]
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true // ← 必须加这个，不然 discard 不生效
      // side: THREE.DoubleSide
    });

    const geometry = new THREE.PlaneGeometry(2000, 2000, 50, 50);

    const cube = new THREE.Mesh(geometry, material);
    // this.getObject3d().add(cube);
    cube.position.copy(center); // 替换 x, y, z 为你的目标位置
    // 绑定点击事件
    this.viewer.map.on('click', (e) => {
      const world = this.viewer.threeLayer.coordinateToVector3(e.coordinate, 0);
      const local = cube.worldToLocal(world.clone()); // 注意用 cube.local 而非 meshRenderer
      console.log(`当前选点数: ${this.selectedPoints.length}/4`);

      if (this.selectedPoints.length < 4) {
        this.selectedPoints.push(world.clone()); // ✅ 用世界坐标
      }
      if (this.selectedPoints.length === 4) {
        console.log('选区完成，四个局部坐标:', this.selectedPoints);
        this.updateShaderUniformsForDecal();
        this.selectedPoints = []; // 清空选区
      }
    });
  }

  updateShaderUniformsForDecal() {
    for (let i = 0; i < 4; i++) {
      this.rainCoverParams.decalPoints[i].value.copy(this.selectedPoints[i]);
    }
  }

  // eslint-disable-next-line class-methods-use-this
  modifyVertexShader(vertexShader) {
    return vertexShader
      .replace(
        `#include <fog_pars_vertex>`,
        `
        #include <fog_pars_vertex>
       varying vec3 vCoverWorldPosition; // 世界空间位置
      varying vec3 vCoverNormal;        // 世界空间法线
      varying vec3 vCoverViewPosition;  // 世界空间中相机方向
        `
      )
      .replace(
        `#include <fog_vertex>`,
        `
        #include <fog_vertex>
        vCoverWorldPosition = vec3(modelMatrix * vec4(position.xyz, 1.0));
        vCoverNormal = normalize( ( modelMatrix * vec4( normal, 0.0) ).xyz );
        vCoverViewPosition = (viewMatrix * vec4(vCoverWorldPosition, 1.0)).xyz; //像素点到相机的方向,镜面反射计算

        `
      );
  }

  // eslint-disable-next-line class-methods-use-this
  modifyFragmentShader(fragmentShader) {
    return fragmentShader
      .replace(
        `#include <fog_pars_fragment>`,
        `
        // 支持雾效计算的 GLSL 代码片段
        #include <fog_pars_fragment>
        // 四边形区域坐标
        uniform vec3 p0;
        uniform vec3 p1;
        uniform vec3 p2;
        uniform vec3 p3;
        // 2. 区域判断函数
        bool isPointInTriangle(vec2 p, vec2 a, vec2 b, vec2 c) {
            vec2 v0 = c - a;
            vec2 v1 = b - a;
            vec2 v2 = p - a;

            float dot00 = dot(v0, v0);
            float dot01 = dot(v0, v1);
            float dot02 = dot(v0, v2);
            float dot11 = dot(v1, v1);
            float dot12 = dot(v1, v2);

            float invDenom = 1.0 / (dot00 * dot11 - dot01 * dot01);
            float u = (dot11 * dot02 - dot01 * dot12) * invDenom;
            float v = (dot00 * dot12 - dot01 * dot02) * invDenom;

            return (u >= 0.0) && (v >= 0.0) && (u + v <= 1.0);
        }

        bool isPointInQuad(vec2 p, vec2 a, vec2 b, vec2 c, vec2 d) {
            return isPointInTriangle(p, a, b, c) || isPointInTriangle(p, a, c, d);
        }

        varying vec3 vCoverWorldPosition;
        varying vec3 vCoverNormal; // 世界空间法线
        varying vec3 vCoverViewPosition;
      // 噪声贴图
        uniform sampler2D rainCoverNoiseSampler; //积水的随机分布
        uniform float rainCoverStrength;
        uniform samplerCube rainCoverEnvMap;
        uniform vec3 rainCoverSpecular;  // 镜面强度
        uniform vec3 lightPosition; 



         vec4 bilinearWrapRepeat(sampler2D tex, vec2 uv) {
                vec2 texSize = vec2(textureSize(tex, 0));
                vec2 wrappedUV = fract(uv); // UV in [0,1)

                vec2 pixelCoord = wrappedUV * texSize - 0.5;
                vec2 iuv = floor(pixelCoord);
                vec2 fuv = fract(pixelCoord);

                // wrap 模拟
                vec2 p00 = mod(iuv, texSize);
                vec2 p10 = mod(iuv + vec2(1.0, 0.0), texSize);
                vec2 p01 = mod(iuv + vec2(0.0, 1.0), texSize);
                vec2 p11 = mod(iuv + vec2(1.0, 1.0), texSize);

                vec2 uv00 = (p00 + 0.5) / texSize;
                vec2 uv10 = (p10 + 0.5) / texSize;
                vec2 uv01 = (p01 + 0.5) / texSize;
                vec2 uv11 = (p11 + 0.5) / texSize;

                // 使用 textureLod 保证 mip 级别一致（避免边缘糊）
                vec4 c00 = textureLod(tex, uv00, 0.0);
                vec4 c10 = textureLod(tex, uv10, 0.0);
                vec4 c01 = textureLod(tex, uv01, 0.0);
                vec4 c11 = textureLod(tex, uv11, 0.0);

                vec4 cx0 = mix(c00, c10, fuv.x);
                vec4 cx1 = mix(c01, c11, fuv.x);
                return mix(cx0, cx1, fuv.y);
        }

        // 4. 计算积水噪声
        float computeNoise_Ponding( sampler2D noiseSampler, vec2 noiseUV ) {
          vec4 noiseColor = bilinearWrapRepeat( noiseSampler, noiseUV );
          float noise = ( 0.625 * noiseColor.g + 0.25 * noiseColor.b + 0.125 * noiseColor.a ) * noiseColor.r;
          return noise * 1.5; // 增强噪声影响
          }

        vec3 inverseTransformDirection2( in vec3 dir, in mat4 matrix ) {

            // dir can be either a direction vector or a normal vector
            // upper-left 3x3 of matrix is assumed to be orthogonal

            return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );

        }

        `
      )
      .replace(
        `#include <color_fragment>`,
        `
        #include <color_fragment>


        // vec3 cameraToFrag = normalize(vCoverWorldPosition - cameraPosition);  // 从片段到相机的方向

        // // 法线变换
        // vec3 worldNormal = inverseTransformDirection2(vCoverNormal, viewMatrix);  // 计算片段世界坐标系下的法线

        // vec3 reflectVec = normalize(reflect(-lightDir, normalize(worldNormal)));
        // vec4 envColor = textureCube(rainCoverEnvMap, vec3(reflectVec.x, reflectVec.yz));  // 环境贴图采样

        // // 镜面反射光泽度调整：增加光泽度使得反射更加锐利
        // float shininess =10.0;  // 更高的 shininess 值会增加反射的锐度
        // float specularFactor = pow(max(dot(reflectVec, cameraToFrag), 0.0), shininess);
        // vec3 specularColor = vec3(.5, .5, .5); //高光颜色
        // vec3 specularHighlight = specularColor * specularFactor * .5;  

        // vec3 refColor;
        // // 调整环境贴图反射影响：降低环境贴图反射的强度
        // refColor += envColor.xyz * 0.1; // ENVMAP_BLENDING_ADD 混合方式


     vec2 fragXY = vCoverWorldPosition.xy;

      vec2 q0 = p0.xy;
      vec2 q1 = p1.xy;
      vec2 q2 = p2.xy;
      vec2 q3 = p3.xy;

      bool inDecalArea = isPointInQuad(fragXY, q0, q1, q2, q3);

      vec2 noiseUV_SnowCover = mod(fragXY, 150.0) / 150.0;

      float noise_Ponding = inDecalArea
        ? computeNoise_Ponding(rainCoverNoiseSampler, noiseUV_SnowCover)
        : 0.0;


        //根据normal.y 叠加随机噪声计算每个片元的积水强度
        float pondingTotalStrength_Ponding = smoothstep( 0.9, 1.0, vCoverNormal.y ) * rainCoverStrength + noise_Ponding;
        float pondingStrength_Ponding = smoothstep( 0.7, 1.5, pondingTotalStrength_Ponding );
        pondingStrength_Ponding = rainCoverStrength == 0.0 ? 0.0 : ( 0.2 + 0.8 * pondingStrength_Ponding );

        // 获取地面基础颜色
        vec3 baseColor = diffuseColor.rgb;

        // 根据积水强度调整基础颜色的亮度
        baseColor *= 1.0 - pondingStrength_Ponding *0.7; // 稍微调暗地面，模拟湿滑效果

        diffuseColor.rgb = baseColor;

        // vReflectivityColor.rg = mix( vReflectivityColor.rg, vec2( 0.0, 0.0 ), pondingStrength_Ponding );
       
        `
      );
  }

  initPane() {
    const pane = new Pane({
      title: 'configuration',
      expanded: false
    });

    pane.element.parentElement.style.width = '280px';

    this.initViewerFolder(pane);
    this.initLightShadowFolder(pane);
    this.initHelperFolder(pane);
    this.initCameraFolder(pane);
    this.initRainFolder(pane);
  }

  animateFunc(time) {
    if (!this.gpuParticleSystemute || !this.meshRenderer) return;

    const t = time * 0.001;
    const dt = t - this.previousTime;
    this.previousTime = t;
    this.manualTime += dt;

    this.gpuParticleSystemute.update(dt, this.manualTime);

    this.meshRenderer.update(dt, this.manualTime, this.rainCoverParams.rainStrength.value);

    this.frameNumber += 1;

    // this.lightningAnimateFunc();
  }

  lightningAnimateFunc() {
    const now = Date.now();
    this.lastFrameTime = now;
    const timeSeconds = now / 1000.0;

    // 更新主闪电：LineSegments 的 uTime
    this.viewer.threeLayer.getScene().traverse((object) => {
      if (
        object.isLineSegments &&
        object.userData &&
        object.userData.material &&
        object.userData.material.uniforms.uTime &&
        !object.userData.drawCompleted
      ) {
        object.userData.material.uniforms.uTime.value =
          timeSeconds - object.userData.startTime / 1000.0;
      }
    });

    // 更新 crackles（地面分支电光）
    const cracklesToRemove = [];

    this.activeGroundCrackles.forEach((crackle) => {
      const { userData } = crackle;
      const { material } = userData;
      const { geometry } = userData;
      const elapsed = now - userData.startTime;
      const { duration } = userData;
      const progress = Math.min(1.0, elapsed / duration);

      if (progress >= 1.0) {
        cracklesToRemove.push(crackle);
        this.viewer.threeLayer.getScene().remove(crackle);
        if (geometry) geometry.dispose();
        if (material) material.dispose();
      } else {
        const drawEndTime = duration * 0.6;
        const drawProgress = Math.min(1.0, elapsed / drawEndTime);
        const targetCount = Math.min(
          userData.totalPoints,
          Math.ceil((userData.totalPoints * drawProgress) / 2) * 2
        );
        geometry.drawRange.count = targetCount;

        const fadeStartTime = duration * 0.5;
        const fadeDuration = duration * 0.5;
        const fadeProgress = Math.min(1.0, Math.max(0.0, (elapsed - fadeStartTime) / fadeDuration));
        material.uniforms.uOpacity.value = (1.0 - fadeProgress) * 0.95;

        material.uniforms.uTime.value = timeSeconds;
      }
    });

    this.activeGroundCrackles = this.activeGroundCrackles.filter(
      (c) => !cracklesToRemove.includes(c)
    );
  }

  initViewerFolder(pane) {
    const viewerFolder = pane.addFolder({ title: 'viewer', expanded: false });
    const rendererMangerFolder = viewerFolder.addFolder({
      title: 'rendererManger',
      expanded: false
    });
    const rendererMangerParams = { RenderScale: 1.25 };
    rendererMangerFolder
      .addBinding(rendererMangerParams, 'RenderScale', { min: 0.5, max: 2.0 })
      .on('change', (e) => {
        this.viewer.renderer.getWebGLRendererInstance().setPixelRatio(e.value);
        this.viewer.threeLayer.getThreeRenderer();
      });

    const rootSceneFolder = viewerFolder.addFolder({ title: 'rootScene', expanded: false });
    const rootSceneParams = { backgroundColor: '#000000' };
    rootSceneFolder.addBinding(rootSceneParams, 'backgroundColor').on('change', (value) => {
      this.viewer.renderer.getScene().background = new Color(value.value);
      this.viewer.threeLayer.getThreeRenderer();
    });
  }

  dispose() {
    // 清除几何体属性缓冲区
    if (this.mesh?.geometry) {
      const geo = this.mesh.geometry;
      for (const key in geo.attributes) {
        const attr = geo.attributes[key];
        if (attr?.array) {
          attr.array = null; // ⚠️ 清除底层 Float32Array 引用
        }
        geo.deleteAttribute(key);
      }
      geo.dispose();
    }

    // 清除材质资源
    if (this.mesh?.material) {
      this.mesh.material.dispose();
    }

    // 从场景中移除 mesh（你在主代码中负责调用 remove）
    if (this.mesh?.parent) {
      this.mesh.parent.remove(this.mesh);
    }

    // 断引用（便于 GC 回收）
    this.mesh = null;
    this.geometry = null;
    this.material = null;
    this.compute = null;
    this.rotationAngles = null;
    this.dummyMatrix = null;
    this.dummyPosition = null;
  }

  initLightShadowFolder(pane) {
    const lightShadowPARAMS = { directionalLight: true, ambientLight: true };
    const lightShadow = pane.addFolder({ title: 'lightShadow', expanded: false });
    lightShadow.addBinding(lightShadowPARAMS, 'directionalLight').on('change', (e) => {
      this.viewer.renderer.dirLight.visible = e.value;
      this.viewer.render();
    });
    lightShadow.addBinding(lightShadowPARAMS, 'ambientLight').on('change', (e) => {
      this.viewer.renderer.ambientLight.visible = e.value;
      this.viewer.render();
    });
  }

  initHelperFolder(pane) {
    const helperPARAMS = { axes: false };
    const helper = pane.addFolder({ title: 'helper', expanded: false });
    helper.addBinding(helperPARAMS, 'axes').on('change', (e) => {
      this.viewer.renderer.setAxesHelper(e.value);
      this.viewer.threeLayer.getThreeRenderer();
    });
  }

  initCameraFolder(pane) {
    const cameraPARAMS = { autoRotate: false };
    const camera = pane.addFolder({ title: 'camera', expanded: false });
    camera.addBinding(cameraPARAMS, 'autoRotate').on('change', (e) => {
      this.viewer.orbitCtrl.getOribitControl().autoRotate = e.value;
      this.viewer.threeLayer.getThreeRenderer();
    });
  }

  initRainFolder(pane) {
    const lightParams = {
      directLightI: 1.5,
      roughness: 0.5,
      metalness: 0.5
    };

    const guiConfig = {
      globalWindSpeed: 0,
      globalWindDirection: 0,
      weatherType: '',
      rainStrength: 5,
      rainCoverStrength: 0.4,
      lightningFrequency: 0.5,
      snowStrength: 5,
      snowCoverStrength: 0.5
    };

    const rainCoverFolder = pane.addFolder({ title: 'rainCoverFolder' });

    rainCoverFolder
      .addBinding(this.rainCoverParams.rainCoverStrength, 'value', {
        min: 0,
        max: 1,
        label: '积雨强度'
      })
      .on('change', (e) => {
        this.rainCoverParams.rainCoverStrength.value = e.value;
        this.viewer.threeLayer.getThreeRenderer();
      });

    rainCoverFolder
      .addBinding(this.rainCoverParams.rainStrength, 'value', {
        min: 0,
        max: 1,
        label: '雨量大小'
      })
      .on('change', (e) => {
        this.rainCoverParams.rainStrength.value = e.value;
        const count = e.value * 3000 * 3;
        const spawnRate = e.value * 3000;
        debugger;
        // 如果也想更新雨粒子效果
        if (this.rainMaterial) {
          console.log('this.rain', this.rainMaterial);
          this.rainMaterial.uniforms.rainStrength.value = e.value;
        }
        if (this.emitter1) this.emitter1.spawnRate = spawnRate;
        if (this.meshRenderer && this.meshRenderer.mesh) {
          this.meshRenderer.mesh.count = count;
        }
        this.viewer.threeLayer.getThreeRenderer();
      });

    // rainCoverFolder
    //   .addBinding(lightParams, 'directLightI', { min: 0.0, max: 10.0, label: '光照强度' })
    //   .on('change', (e) => {
    //     this.viewer.threeLayer.getThreeRenderer().dirLight.intensity = e.value;
    //     this.viewer.threeLayer.getThreeRenderer();
    //   });

    rainCoverFolder
      .addBinding(guiConfig, 'globalWindSpeed', { min: 0, max: 50, label: '全局风速' })
      .on('change', (e) => {
        const normalizedSpeed = e.value / 50;
        this.rainAccelerationModifier.uniforms.uModAcceleration.value.setY(normalizedSpeed * 50);
      });

    rainCoverFolder
      .addBinding(guiConfig, 'globalWindDirection', { min: 0, max: 360, label: '全局风向' })
      .on('change', (e) => {
        const radians = e.value * (Math.PI / 180);
        const x = Math.cos(radians) * 100;
        const z = Math.sin(radians) * 100;
        this.rainAccelerationModifier.uniforms.uModAcceleration.value.setX(x);
        this.rainAccelerationModifier.uniforms.uModAcceleration.value.setZ(z);
      });
  }

  _animation() {
    const time = performance.now(); // 获取当前时间
    this.animateFunc(time); // 每帧调用的更新逻辑
  }
}
export default rainCover;
