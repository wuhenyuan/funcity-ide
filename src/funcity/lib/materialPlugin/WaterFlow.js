import { Matrix4 } from 'three';
// eslint-disable-next-line import/no-cycle
import MaterialPluginBase from './MaterialPluginBase';

export default class WaterFlow extends MaterialPluginBase {
  static type = `WaterFlow`;

  static defaultTextureMatrix = new Matrix4();

  /**
   * 构造函数
   * @param {Object} app 应用程序对象
   * @param {Object} material 材质对象
   */
  constructor(app, material) {
    // 调用父类的构造函数，传入必要的参数
    super(app, material, `WaterFlowPlugin`, 200, {
      WATERFLOW: false,
      USEFLOWMAP: false
    });
    // 初始化水流速度
    this._speed = 0.003; // 可以调整的水流速度值
    // 初始化是否使用流动贴图的标志
    this._useFlowMap = false;
    // 初始化流动贴图和流动贴图矩阵
    this.flowMap = undefined;
    this.flowMapMatrix = undefined;
    // 初始化法线混合等级
    this._normalMixLevel = 0.6;
    // 初始化动画对象和动画观察者
    this._animatable = undefined;
    this._animation = undefined;
    this._bumpTextureObserver = undefined;
    // 初始化插件的启用和动画启用状态
    this.isEnabled = true;
    this.enableAnimation = true;
  }

  onEnabledChangedObservable() {
    this.onBindObservableFromBumpMap();
    if (this._useFlowMap || !this.isEnabled) {
      this._stopAnimation(this._material.normalMap);
    } else {
      this._beginAnimation();
    }
  }

  onBindObservableFromBumpMap() {
    if (this.isEnabled) {
      if (!this._useFlowMap) {
        if (!this.enableAnimation && this._material.normalMap) {
          this._stopAnimation(this._material.normalMap);
          this._beginAnimation();
        }
      }
    }
  }

  get speed() {
    return this._speed;
  }

  set speed(value) {
    this._speed = value;
    if (this.isEnabled && this._animatable) {
      this._animatable.speedRatio = value;
    }
  }

  get useFlowMap() {
    return this._useFlowMap;
  }

  set useFlowMap(value) {
    this._useFlowMap = value;
    if (this.isEnabled) {
      if (value) {
        this._stopAnimation(this._material.normalMap);
      } else {
        this._beginAnimation();
      }
    }
  }

  // 法线混合等级
  get normalMixLevel() {
    return this._normalMixLevel;
  }

  set normalMixLevel(value) {
    this._normalMixLevel = Math.min(Math.max(value, 0.5), 1);
  }

  animationLoop() {
    if (this.enableAnimation && this._material.normalMap) {
      this._material.normalMap.offset.x -= (1 / 30) * this.speed;
      // this._material.normalMap.offset.x -= 0.00005 * this.speed;
    }
  }

  _beginAnimation() {
    this.enableAnimation = true;
  }

  _stopAnimation() {
    this.enableAnimation = false;
  }

  prepareDefines(defines) {
    const r = this.isEnabled;
    defines.WATERFLOW = r;
    defines.USEFLOWMAP = r && this.useFlowMap;
  }

  getValues(props) {
    return this[props] !== undefined ? this[props] : 1;
  }

  getUniforms() {
    return {
      ubo: [
        {
          name: 'normalMixLevel_WaterFlow',
          size: 1,
          value: () => {
            return this._normalMixLevel;
          }
        },
        {
          name: 'iTime_WaterFlow',
          size: 1,
          value: () => {
            return this.scene.secondsSinceCreated;
          }
        },
        {
          name: 'speed_WaterFlow',
          size: 1,
          value: () => {
            return this.speed;
          }
        },
        {
          name: 'vFlowTextureMatrix_WaterFlow',
          size: 16,
          value: () => {
            return this.flowMapMatrix || this.constructor.defaultTextureMatrix;
          }
        },
        {
          name: 'flowmap_WaterFlow',
          size: 455,
          value: () => {
            return this.flowMap || this._material.defaultFlowMap;
          }
        }
      ],
      fragment: true
    };
  }

  getCustomCode(shaderType) {
    if (shaderType === 'vertex')
      return {
        CUSTOM_DEFINITIONS: `  
          #if defined( USE_NORMALMAP_TANGENTSPACE ) && defined( WATERFLOW )
            attribute vec2 waterDirection;
            varying mat3 vBumpMatrix_WaterFlow;
            varying vec2 vUV_WaterFlow;
            varying vec2 vWaterDirection_WaterFlow;
        
          #endif
        `,
        CUSTOM_MAIN_END: `  
          #if defined( USE_NORMALMAP_TANGENTSPACE ) && defined( WATERFLOW )
            vBumpMatrix_WaterFlow = normalMapTransform; // bumpMapTransform bumpMatrix
            vUV_WaterFlow = NORMALMAP_UV;  // BUMPMAP_UV uvUpdated 
            vWaterDirection_WaterFlow = waterDirection;
          #endif
        `
      };
    if (shaderType === 'fragment')
      return {
        CUSTOM_DEFINITIONS: `  
          #if defined(USE_NORMALMAP_TANGENTSPACE) && defined(WATERFLOW)
            varying mat3 vBumpMatrix_WaterFlow;
            varying vec2 vUV_WaterFlow;
            varying vec2 vWaterDirection_WaterFlow;
            
            vec3 perturbNormal(mat3 cotangentFrame,vec3 textureSample,vec2 scale){
                vec3 mapN = textureSample.xyz * 2.0 - 1.0;
                mapN.xy *= scale;
                return normalize( cotangentFrame * mapN );
            }
          #endif
        `,
        CUSTOM_MAIN_BEGIN: `  
          #if defined(USE_NORMALMAP_TANGENTSPACE) && defined(WATERFLOW)
            #ifdef USEFLOWMAP
              vec2 bumpUV_WaterFlow = ( vBumpMatrix_WaterFlow * vec3( vUV_WaterFlow, 1.0 ) ).xy;
              vec2 flowUV_WaterFlow = ( vFlowTextureMatrix_WaterFlow * vec4( vUV_WaterFlow, 1.0, 0.0 ) ).xy;
              vec2 flowDirection_WaterFlow = ( texture2D( flowmap_WaterFlow, flowUV_WaterFlow ).xy - 128. / 255. ) * 2.0;
              float factor0_WaterFlow = fract( iTime_WaterFlow / 10.0 * speed_WaterFlow );
              float factor1_WaterFlow = fract( iTime_WaterFlow / 10.0 * speed_WaterFlow + 0.5 );
              vec2 vUV0_WaterFlow = bumpUV_WaterFlow + flowDirection_WaterFlow * factor0_WaterFlow;
              vec2 vUV1_WaterFlow = bumpUV_WaterFlow + flowDirection_WaterFlow * factor1_WaterFlow;
            #endif
          #endif
        `,
        CUSTOM_FRAGMENT_UPDATE_NORMALMAP_END: `  
          #if defined(USE_NORMALMAP_TANGENTSPACE) && defined(WATERFLOW)
            #ifdef USEFLOWMAP
              vec3 bumpColor = mix( texture( normalMap, vUV1_WaterFlow ), texture( normalMap, vUV0_WaterFlow ), 1.0 - abs( 1.0 - 2.0 * factor0_WaterFlow ) ).xyz;
              normal = perturbNormal( tbn, bumpColor, normalScale );
            #else
              vec2 vBumpUV2 = vec2( vBumpMatrix_WaterFlow * vec3( vUV_WaterFlow.yx * 0.721, 1.0) ).yx;
              vec3 bumpColor = mix(
                texture( normalMap, vNormalMapUv ).xyz,
                texture( normalMap, vBumpUV2 ).xyz,
                1.0 - normalMixLevel_WaterFlow
              );
              normal = perturbNormal(tbn, bumpColor, normalScale);
              // nonPerturbedNormal = normal;
            #endif
          #endif
        `
      };

    return null;
  }
}
