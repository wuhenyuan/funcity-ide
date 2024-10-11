import { Vector2 } from 'three';
// eslint-disable-next-line import/no-cycle
import MaterialPluginBase from './MaterialPluginBase';

const _v2 = new Vector2();
const _v22 = new Vector2();

export default class Water extends MaterialPluginBase {
  static type = `Water`;

  constructor(app, material) {
    super(app, material, `WaterPlugin`, 998, {
      WATER: !1
    });
    // 渐变纹理，用于控制水的颜色变化
    this.rampTexture = undefined;
    // 深度效果因子，控制水的深浅效果强度
    this.depthEffectFactor = 0.5;
    // 是否启用水效果
    this.isEnabled = true;
  }
  /**
   * 准备着色器的预处理定义
   * @param {Object} defines - 着色器预处理定义对象
   */
  prepareDefines(defines) {
    // 根据 isEnabled 属性设置 WATER 宏定义
    // 如果 isEnabled 为 true，则启用水效果相关的着色器代码
    // 如果 isEnabled 为 false，则禁用水效果相关的着色器代码
    defines.WATER = this.isEnabled;
  }

  getUniforms() {
    return {
      ubo: [
        {
          name: 'iTime_Water',
          size: 1,
          value: () => {
            return this.scene.secondsSinceCreated; // 返回场景创建以来的秒数
          }
        },
        {
          name: 'iResolution_Water',
          size: 2,
          value: () => {
            return this.renderer.getSize(_v2); // 获取渲染器的尺寸
          }
        },
        {
          name: 'cameraNearFar_Water',
          size: 2,
          value: () => {
            return _v22.set(this.camera.near, this.camera.far); // 设置相机的近平面和远平面
          }
        },
        {
          name: 'foamWidth_Water',
          size: 1,
          value: () => {
            return this._material.metadata.foamWidth; // 返回材质元数据中的泡沫宽度
          }
        },
        {
          name: 'depthEffectFactor_Water',
          size: 1,
          value: () => {
            return this.depthEffectFactor; // 返回深度效果因子
          }
        },
        {
          name: 'deltaZSampler_Water',
          size: 455,
          value: () => {
            return this.scene.deltaZTexture; // 返回场景的deltaZ纹理
          }
        },
        {
          name: 'level0FoamSampler_Water',
          size: 455,
          value: () => {
            return this._material.level0FoamTexture; // 返回材质的level0泡沫纹理
          }
        },
        {
          name: 'level1FoamSampler_Water',
          size: 455,
          value: () => {
            return this._material.level1FoamTexture; // 返回材质的level1泡沫纹理
          }
        },
        {
          name: 'rampTexture_Water',
          size: 455,
          value: () => {
            return this._material.rampTexture; // 返回材质的渐变纹理
          }
        }
      ],
      fragment: true // 指示这些uniform变量用于片段着色器
    };
  }

  getCustomCode(shaderType) {
    if (shaderType === 'vertex')
      return {
        CUSTOM_DEFINITIONS: `  
          #ifdef WATER
            varying vec4 vPositionC_Water;
            varying vec4 vPositionW_Water;
          #endif
        `,
        CUSTOM_MAIN_END: `  
          #ifdef WATER
            vPositionC_Water = gl_Position;
            vPositionW_Water = modelMatrix * vec4( position, 1.0 );
          #endif
        `
      };
    if (shaderType === 'fragment')
      return {
        CUSTOM_DEFINITIONS: ` 
          #ifdef WATER
            const float level0FoamUVScale_Water = 50.0;
            const float foamPerturbedStrength_Water = 5.0;

            varying vec4 vPositionC_Water;
            varying vec4 vPositionW_Water;

            vec2 shift_Water( vec2 p, float iTime ) {
              float d = iTime * 0.2;
              vec2 f = 2.0 * ( p + d );
              vec2 q = cos( vec2( cos( f.x - f.y ) * cos( f.y ), sin( f.x + f.y ) * sin( f.y ) ) );
              return q;
            }
          #endif
        `,

        CUSTOM_FRAGMENT_AFTER_UPDATE_MAP: ` 
          #ifdef WATER
            diffuseColor.xyz =  texture2D( rampTexture_Water, vec2( 0.5, 0.5 ) ).xyz;
          #endif
        `
      };

    return null;
  }
}
