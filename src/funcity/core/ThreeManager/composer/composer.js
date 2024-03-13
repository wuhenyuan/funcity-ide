/* eslint-disable import/extensions */
/*
 * @Author: wenrongz 2920356983@qq.com
 * @Date: 2022-05-07 15:08:52
 * @LastEditors: cy
 * @LastEditTime: 2024-03-13 15:26:15
 * @FilePath: \ftthree\src\Postprocessing\composer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { PlaneGeometry, Vector2, WebGLRenderTarget } from 'three';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { GammaCorrectionShader } from 'three/examples/jsm/shaders/GammaCorrectionShader.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
// import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass';
// import { SAOPass } from 'three/examples/jsm/postproessing/SAOPass';
// import { OutlinePass } from 'three/examples/jsm/postprocessing/OutlinePass';
import { SSRPass } from 'three/examples/jsm/postprocessing/SSRPass.js';
import { ReflectorForSSRPass } from 'three/examples/jsm/objects/ReflectorForSSRPass.js';
// import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader';
import { SSAOPass } from 'three/examples/jsm/postprocessing/SSAOPass.js';
// import { FocusShader } from 'three/examples/jsm/shaders/FocusShader';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { createBloomPass } from './unrealBloom';

/**
 * @description 后期处理类
 * @param {object} opts -  后处理参数
 * @param {boolean} opts.ssrEnabled - 是否开启环境反射
 * @param {number} opts.ssrDistance - 环境反射距离
 * @param {number} opts.ssrThickness - 环境反射强度
 * @param {boolean} opts.ssaoEnabled - 全局阴影
 * @param {number} opts.ssaoRadius - 全局投影半径c
 * @param {number}  opts.ssaoMinDistance - 全局投影最小距离
 * @param {number} opts.ssaoMaxDistance - 全局投影最大距离
 * @param {boolean} opts.dofEnabled -  是否开启景深模糊
 * @param {number} opts.dofFocus -  景深焦距
 * @param {number} opts.dofAperture -  景深孔径
 * @param {number} opts.dofMaxblur -  景深最大模糊程度
 * @param {boolean} opts.unrealBloomEnabled - 是否开启泛光
 * @param {number} opts.bloomRadius -  泛光半径
 * @param {number} opts.bloomStrength -  泛光强度
 * @param {number} opts.bloomThreshold - 泛光线性衰减程度
 * @param {boolean} opts.lutEnabled -  是否开启
 * @param {number} opts.lutIntensity - lut强度
 * @param {number} opts.lutType - lut滤镜类型
 * @param {string} opts.lutUrl - lut滤镜素材地址
 * @param {boolean} opts.outlineEnabled -  是否泛光
 * @param {boolean} opts.gammaEnabled - 是否开启颜色校正
 * @param {boolean} opts.smaaEnabled -  是否开启smaa抗锯齿
 * @param {boolean} opts.distortEnabled - 是否开启色差
 * @param {boolean} opts.distortIntensity -  色差强度
 */
class Composer {
  constructor(sceneObj, opts) {
    this.sceneObj = sceneObj;
    Object.assign(this, sceneObj);
    this.composer = null;
    this.setPostProcessing(opts);
    this.samples = 4; // 重采样次数
  }

  /**
   * @description 是否开启后处理效果合成器
   * @param {boolean} enable
   */
  enableComposer(enable) {
    if (enable && !this.composer) {
      this.composer = new EffectComposer(this.renderer);
      this.renderPass = new RenderPass(this.scene, this.camera);
      this.composer.addPass(this.renderPass);
    }
  }

  /**
   * @description 是否开启颜色校正
   * @param {*} enable
   */
  enableGammaCorrect(enable) {
    if (enable && !this.gammaPass && this.composer) {
      const pass = new ShaderPass(GammaCorrectionShader);
      this.composer.addPass(pass);
      this.gammaPass = pass;
    } // 是否gamma校正
    if (this.gammaPass) {
      this.gammaPass.enabled = enable;
    }
  }

  // /**
  //  * @description sao开关
  //  * @param {boolean}enable
  //  */
  // enableSaoPass(enable) {
  //   if (enable && !this.saoPass && this.composer) {
  //     const pass = new SAOPass(
  //       this.scene,
  //       this.camera,
  //       false,
  //       true,
  //       new Vector2(1 / this.canvas.clientWidth, 1 / this.canvas.clientHeight)
  //     );
  //     pass.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
  //     pass.params.output = 0;
  //     // pass.params.saoBias = 0.5; // -1 - 1
  //     // pass.params.saoIntensity = 0.000836; // 0 - 1
  //     pass.params.saoScale = 5000; // 0 - 10
  //     pass.params.saoKernelRadius = 6; // 1 - 100
  //     // pass.params.saoMinResolution = 0; // 0 - 1
  //     this.composer.addPass(pass);
  //     this.saoPass = pass;
  //   }
  //   if (this.saoPass) {
  //     this.saoPass.enabled = enable;
  //   }
  // }

  // /**
  //  * @description 是否开启外轮廓高亮
  //  * @param  {boolean}enable
  //  */
  // enableOutlinePass(enable) {
  //   if (enable && !this.outlinePass && this.composer) {
  //     const pass = new OutlinePass(
  //       new Vector2(this.canvas.clientWidth, this.canvas.clientHeight),
  //       this.scene,
  //       this.camera
  //     );
  //     pass.edgeStrength = 3;
  //     pass.edgeGlow = 0.1;
  //     pass.edgeThickness = 0.2;
  //     pass.pulsePeriod = 0; // 0: don't pulse
  //     pass.visibleEdgeColor.set(0xff9600);
  //     pass.hiddenEdgeColor.set(0x2b0d00);
  //     this.composer.addPass(pass);
  //     this.outlinePass = pass;
  //   }
  //   if (this.outlinePass) {
  //     this.outlinePass.enabled = enable;
  //   }
  // }

  /**
   * @description 镜面反射开关
   * @param {boolean} enable -是否开启镜面反射
   * @param {number} radius - 反射直径
   * @param {Array} position - 反射平面位置
   */
  enableSsrPass(enable, radius, position = [0, 0, 0]) {
    if (enable && !this.ssrPass && this.composer) {
      const geometry = new PlaneGeometry(radius || 6000, radius || 6000);
      this.groundReflector = new ReflectorForSSRPass(geometry, {
        clipBias: 0.0003,
        textureWidth: this.canvas.clientWidth,
        textureHeight: this.canvas.clientHeight,
        color: 0x888888,
        useDepthTexture: true
      });
      this.groundReflector.position.set(...position);
      this.groundReflector.material.depthWrite = false;
      this.groundReflector.visible = false;
      this.groundReflector.rotation.x = -Math.PI / 2;
      this.groundReflector.name = 'groundReflector';

      this.scene.add(this.groundReflector);

      const pass = new SSRPass({
        renderer: this.renderer,
        scene: this.scene,
        camera: this.camera,
        width: this.canvas.clientWidth,
        height: this.canvas.clientHeight,
        groundReflector: this.groundReflector,
        selects: []
      });
      pass.infiniteThick = false;
      pass.opacity = 1;
      pass.maxDistance = 10;
      this.composer.addPass(pass);
      this.ssrPass = pass;
    }
    if (this.ssrPass) {
      this.ssrPass.enabled = enable;
    }
  }

  /**
   * @description 设置全局镜面反射开关
   * @param {boolean} enable -  - 是否开启
   */
  setSsrEnabled(enable) {
    if (this.ssrPass) {
      this.ssrPass.enabled = enable;
    }
  }

  /**
   *  @description 镜面反射距离
   *  @param {number} maxDistance -距离
   */
  setSsrDistance(maxDistance) {
    if (this.ssrPass) {
      this.ssrPass.maxDistance = maxDistance;
      this.ssrPass.groundReflector.maxDistance = this.ssrPass.maxDistance;
    }
  }

  /**
   * @description 镜面反射强度
   * @param {number} thickness -强度
   */
  setSsrThickness(thickness) {
    if (this.ssrPass) {
      this.ssrPass.thickness = thickness;
    }
  }

  /**
   * @description 开启泛光
   * @param {boolean} unrealBloomEnabled -是否开启泛光
   * @param {number} bloomRadius - 泛光半径
   * @param {number} bloomStrength - 泛光强度
   * @param {number}  bloomThreshold - 泛光线性衰减程度
   */
  enableBloom(unrealBloomEnabled, bloomRadius, bloomStrength, bloomThreshold) {
    if (unrealBloomEnabled && !this.unrealBloomPass && this.composer) {
      const { bloomComposer, bloomPass, shaderPass } = createBloomPass(this.sceneObj, {
        bloomRadius,
        bloomStrength,
        bloomThreshold
      });
      bloomPass.needsSwap = true;
      bloomComposer.addPass(this.renderPass);
      this.composer.addPass(shaderPass);
      bloomComposer.addPass(bloomPass);
      this.unrealBloomPass = bloomPass;
      this.bloomComposer = bloomComposer;
      this.outputUnrealBloomPass = shaderPass;
    }
    if (this.unrealBloomPass) {
      this.unrealBloomPass.enabled = unrealBloomEnabled;
      this.outputUnrealBloomPass.enabled = unrealBloomEnabled; // 同时关闭输出泛光通道
    }
  }

  /**
   * @description 是否开启泛光
   * @param {boolean} unrealBloomEnabled - 是否开启
   */
  setBloomPassEnabled(unrealBloomEnabled) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.enabled = unrealBloomEnabled;
      this.outputUnrealBloomPass.enabled = unrealBloomEnabled; // 同时关闭输出泛光通道
    }
  }

  /**
   * @description 设置泛光半径
   * @param {number} bloomRadius - 泛光半径
   */
  setBloomRadius(bloomRadius) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.radius = bloomRadius;
    }
  }

  /**
   * @description 设置泛光线性衰减程度
   * @param {number} bloomThreshold - 泛光线性衰减程度
   */
  setBloomThreshold(bloomThreshold) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.threshold = bloomThreshold;
    }
  }

  /**
   * @description 设置泛光强度
   * @param {number} bloomStrength - 泛光强度
   */
  setBloomStrength(bloomStrength) {
    if (this.unrealBloomPass) {
      this.unrealBloomPass.strength = bloomStrength;
    }
  }

  /**
   * @description 全局投影是否开启
   * @param {boolean} ssaoEnabled - 全局投影开关
   * @param {number} ssaoRadius - 全局投影半径
   * @param {number}  ssaoMinDistance - 全局投影最小距离
   * @param {number} ssaoMaxDistance - 全局投影最大距离
   */
  enableSsaoPass(ssaoEnabled, ssaoRadius = 12.32, ssaoMinDistance = 0.001, ssaoMaxDistance = 0.3) {
    if (ssaoEnabled && !this.ssaoPass && this.composer) {
      const ssaoPass = new SSAOPass(
        this.scene,
        this.camera,
        this.canvas.clientWidth,
        this.canvas.clientHeight
      );
      ssaoPass.kernelRadius = ssaoRadius;
      ssaoPass.maxDistance = ssaoMaxDistance;
      ssaoPass.minDistance = ssaoMinDistance;
      this.composer.addPass(ssaoPass);
      this.ssaoPass = ssaoPass;
      this.ssaoPass.beautyRenderTarget.dispose();
      const size = this.renderer.getDrawingBufferSize(new Vector2());
      this.ssaoPass.beautyRenderTarget = new WebGLRenderTarget(size.width, size.height, {
        samples: this.samples
      });
    }
    if (this.ssaoPass) {
      this.ssaoPass.enabled = ssaoEnabled;
    }
  }

  /**
   * @Description 设置全局阴影是否开启
   * @param {boolean} ssaoEnabled - 全局阴影是否开启
   */
  setSSAOEnabled(ssaoEnabled) {
    if (this.ssaoPass) {
      this.ssaoPass.enabled = ssaoEnabled;
    }
  }

  /**
   * @Description 设置全局投影半径
   * @param {number} ssaoRadius - 全局阴影半径
   */
  setSSAORadius(ssaoRadius) {
    if (this.ssaoPass) {
      this.ssaoPass.kernelRadius = ssaoRadius;
    }
  }

  /**
   * @Description 设置全局投影最大距离
   * @param {number} ssaoMaxDistance - 全局投影最大距离
   */
  setSsaoMaxDistance(ssaoMaxDistance) {
    if (this.ssaoPass) {
      this.ssaoPass.maxDistance = ssaoMaxDistance;
    }
  }

  /**
   * @Description 设置全局投影最小距离
   * @param {number} ssaoMinDistance - 全局投影最小距离
   */
  setSsaoMinDistance(ssaoMinDistance) {
    if (this.ssaoPass) {
      this.ssaoPass.minDistance = ssaoMinDistance;
    }
  }

  /**
   * @description 是否开启smaa抗锯齿
   * @param {boolean} enable
   */
  enableSmaaPass(enable) {
    if (enable && !this.smaaPass && this.composer) {
      const pass = new SMAAPass(
        this.canvas.clientWidth * this.renderer.getPixelRatio(),
        this.canvas.clientHeight * this.renderer.getPixelRatio()
      );
      pass.enabled = true;
      this.composer.addPass(pass);
      this.smaaPass = pass;
    }
    if (this.smaaPass) {
      this.smaaPass.enabled = enable;
    }
  }

  /**
   * @description 设置后处理参数
   * @param {object} opts -  后处理参数
   * @param {boolean} opts.ssrEnabled - 是否开启镜面反射
   * @param {Array} opts.ssrPosition - 镜面坐标数组
   * @param {number} opts.ssrRadius - 镜面反射范围
   * @param {number} opts.ssrDistance - 镜面反射距离
   * @param {number} opts.ssrThickness - 镜面反射强度
   * @param {boolean} opts.ssaoEnabled - 全局阴影
   * @param {number} opts.ssaoRadius - 全局投影半径
   * @param {number}  opts.ssaoMinDistance - 全局投影最小距离
   * @param {number} opts.ssaoMaxDistance - 全局投影最大距离
   * @param {boolean} opts.dofEnabled -  是否开启景深模糊
   * @param {number} opts.dofFocus -  景深焦距
   * @param {number} opts.dofAperture -  景深孔径
   * @param {number} opts.dofMaxblur -  景深最大模糊程度
   * @param {boolean} opts.unrealBloomEnabled - 是否开启泛光
   * @param {number} opts.bloomRadius -  泛光半径
   * @param {number} opts.bloomStrength -  泛光强度
   * @param {number} opts.bloomThreshold - 泛光线性衰减程度
   * @param {boolean} opts.lutEnabled -  是否开启
   * @param {number} opts.lutIntensity - lut强度
   * @param {number} opts.lutType - lut滤镜类型
   * @param {string} opts.lutUrl - lut滤镜素材地址
   * @param {boolean} opts.outlineEnabled -  是否泛光
   * @param {boolean} opts.gammaEnabled - 是否开启颜色校正
   * @param {boolean} opts.smaaEnabled -  是否开启smaa抗锯齿
   * @param {boolean} opts.distortEnabled - 是否开启色差
   * @param {boolean} opts.distortIntensity -  色差强度
   */
  setPostProcessing(opts) {
    const {
      // outlineEnabled, // 是否开启外轮廓高亮
      bloomRadius, // 泛光半径
      bloomStrength, // 泛光强度
      unrealBloomEnabled, // 是否开启泛光
      ssaoEnabled, // 环境光遮蔽
      ssaoRadius,
      ssaoMinDistance,
      ssaoMaxDistance,
      ssrEnabled, // 是否开启环境反射
      ssrPosition,
      ssrRadius,
      ssrDistance,
      ssrThickness,
      gammaEnabled,
      enabled,
      smaaEnabled,
      bloomThreshold
    } = opts;
    this.composerEnabled = enabled || false;
    this.enableComposer(this.composerEnabled);
    // this.enableToneMapping(
    //   toneMappingEnabled,
    //   toneMappingBrightness,
    //   toneMappingContrast,
    //   toneMappingHue,
    //   toneMappingSaturation
    // ); // 设置色调
    // this.enableFxaaPass(fxaaEnabled);
    // this.enableSaoPass(saoEnabled);
    this.enableSsaoPass(ssaoEnabled, ssaoRadius, ssaoMinDistance, ssaoMaxDistance);
    // this.enableOutlinePass(outlineEnabled);
    this.enableBloom(unrealBloomEnabled, bloomRadius, bloomStrength, bloomThreshold);
    this.enableSsrPass(ssrEnabled, ssrRadius, ssrPosition);
    if (ssrEnabled) {
      this.ssrPass.thickness = ssrThickness;
      this.ssrPass.maxDistance = ssrDistance;
      this.groundReflector.maxDistance = ssrDistance;
    }
    this.enableGammaCorrect(gammaEnabled);
    this.enableSmaaPass(smaaEnabled);

    // 增加重采样
    // eslint-disable-next-line sonarjs/no-collapsible-if
    if (enabled && this.composer) {
      if (this.composer.renderTarget1.samples !== this.samples) {
        const size = this.renderer.getDrawingBufferSize(new Vector2());
        const renderTarget = new WebGLRenderTarget(size.width, size.height, {
          samples: this.samples
        });
        this.composer.reset(renderTarget);
      }
    }
  }
}

export default Composer;
