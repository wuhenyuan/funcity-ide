import { MeshStandardMaterial, RepeatWrapping, CanvasTexture, Color, TextureLoader } from 'three';
// import { TGALoader } from 'three/examples/jsm/loaders/TGALoader';
// eslint-disable-next-line import/no-cycle
import RegisterMaterialPlugin from '../materialPlugin';
import defaultFlowMap from '../../../assets/texture/defaultFlowMap.png';
import level0FoamTexture from '../../../assets/texture/level0FoamTexture.jpg';
import level1FoamTexture from '../../../assets/texture/level1FoamTexture.png';

// import snowCoverNoise from '../assets/texture/snowCoverNoise.tga';
// import waterMap from '../assets/texture/waterMap.png';
// import waterNormal from '../assets/texture/waterNormal.jpg';

export default class MeshWaterMaterial extends MeshStandardMaterial {
  constructor(parameters, app) {
    super(parameters);
    this.isMeshWaterMaterial = true;

    const textureLoader = new TextureLoader();
    // const tagLoader = new TGALoader();
    // 加载默认流动贴图和泡沫纹理
    this.defaultFlowMap = textureLoader.load(defaultFlowMap);
    // 用于不同的水深或波浪强度
    this.level0FoamTexture = textureLoader.load(level0FoamTexture);
    this.level1FoamTexture = textureLoader.load(level1FoamTexture);
    // this.noiseSampler = tagLoader.load(snowCoverNoise);
    // eslint-disable-next-line no-multi-assign
    // 设置纹理的重复方式
    this.defaultFlowMap.wrapS = RepeatWrapping;
    this.defaultFlowMap.wrapT = RepeatWrapping;
    this.level0FoamTexture.wrapS = RepeatWrapping;
    this.level0FoamTexture.wrapT = RepeatWrapping;
    this.level1FoamTexture.wrapS = RepeatWrapping;
    this.level1FoamTexture.wrapT = RepeatWrapping;
    // this.noiseSampler.wrapS = this.noiseSampler.wrapT = RepeatWrapping;
    this.rainStrength = 0; // 雨水强度，初始值为0
    this.secondsSinceCreated = 0; // 自创建以来的秒数计数

    // this.map = textureLoader.load(waterMap);
    // this.normalMap = textureLoader.load(waterNormal);
    // this.normalMap.wrapS = RepeatWrapping;
    // this.normalMap.wrapT = RepeatWrapping;
    // this.map.wrapS = RepeatWrapping;
    // this.map.wrapT = RepeatWrapping;
    // 创建一个画布用于生成渐变纹理
    const canvas = document.createElement(`canvas`);
    canvas.width = 32;
    canvas.height = 1;
    this.ctx = canvas.getContext(`2d`);
    this.rampTexture = new CanvasTexture(canvas);
    // 设置粗糙度
    this.roughness = 0;
    // 设置初始渐变颜色
    this.setRampColor(0x262627);

    // 材质的元数据，用于存储其他相关信息
    this.metadata = {
      albedoStrength: 1, // 反照率强度
      foamWidth: 0, // 泡沫宽度
      glowIntensity: 1, // 发光强度
      waterPluginName: `WaterFlow` // 水流插件名称
    };

    // 注册材质插件
    // 这段代码注册了多个插件来扩展水材质的功能:
    // - Core: 提供基本的材质功能
    // - ChannelColorStrength: 控制颜色通道的强度
    // - WaterFlow: 实现水流动效果
    // - WaterRippling: 添加水面波纹效果
    // - Water: 提供通用的水面渲染功能
    // 这些插件共同工作，为水材质提供丰富的视觉效果和交互能力
    RegisterMaterialPlugin.register(
      this,
      ['Core', 'ChannelColorStrength', 'WaterFlow', 'WaterRippling', 'Water'],
      app
    );
  }

  // 设置渐变颜色
  setRampColor(color) {
    if (!this.ctx || !color) return; // 确保上下文和颜色有效
    this.ctx.clearRect(0, 0, 32, 32); // 清空画布
    const canvasGradient = this.ctx.createLinearGradient(0, 0, 32, 0); // 创建线性渐变
    const gradient = {
      angle: '90', // 渐变角度
      colors: [
        {
          color: color.isColor ? color : new Color().set(color), // 确保颜色有效
          position: '0' // 渐变位置
        }
      ]
    };

    // 添加颜色停靠点
    Object.keys(gradient.colors).forEach((el) => {
      const b = gradient.colors[el];
      canvasGradient.addColorStop(b.position / 100, b.color.getStyle());
    });
    this.ctx.fillStyle = canvasGradient; // 设置填充样式为渐变
    this.ctx.fillRect(0, 0, 32, 32); // 填充画布

    this.rampTexture.needsUpdate = true; // 标记纹理需要更新
  }
}
