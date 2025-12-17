// FeaNormalPass.ts
import {
  WebGLRenderTarget,
  RGBAFormat,
  FloatType,
  MeshNormalMaterial,
  Scene,
  Camera,
  WebGLRenderer,
  Texture,
  BufferGeometry,
  Material,
  Mesh,
  Group,
  CanvasTexture
} from 'three';
import { Pass } from 'postprocessing';
import maskService from '../../../mask';

export interface FeaNormalPassOptions {
  width?: number;
  height?: number;
  renderTarget?: WebGLRenderTarget;
}

export class FeaNormalPass extends Pass {
  declare scene: Scene;
  declare camera: Camera;
  public renderTarget: WebGLRenderTarget;
  public normalMaterial: MeshNormalMaterial;
  whiteMask: Texture;

  constructor(scene: Scene, camera: Camera, options: FeaNormalPassOptions = {}) {
    super();
    (this as any).name = 'FeaNormalPass';

    this.scene = scene;
    this.camera = camera;

    const width = options.width ?? window.innerWidth;
    const height = options.height ?? window.innerHeight;

    this.renderTarget =
      options.renderTarget ??
      new WebGLRenderTarget(width, height, {
        format: RGBAFormat,
        type: FloatType
      });

    this.needsSwap = false;

    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1, 1);
    this.whiteMask = new CanvasTexture(canvas);

    this.normalMaterial = this._createNormalMaterial();
  }

  private _createNormalMaterial(): MeshNormalMaterial {
    const mat = new MeshNormalMaterial({
      flatShading: false
    });

    // 1. shader patch：加 feauvs + mask 丢弃逻辑
    mat.onBeforeCompile = (shader) => {
      (mat.userData as any).shader = shader;
      (mat.userData as any).__patched = true;

      shader.uniforms.uMaskTexture = { value: null as Texture | null };
      shader.uniforms.uMaskEnabled = { value: true };

      shader.vertexShader =
        `
        attribute vec2 feauvs;
        varying vec2 vMaskUV;
      ` +
        shader.vertexShader.replace(
          'void main() {',
          `
        void main() {
          vMaskUV = feauvs;
      `
        );

      shader.fragmentShader =
        `
        uniform sampler2D uMaskTexture;
        uniform bool uMaskEnabled;
        varying vec2 vMaskUV;
      ` +
        shader.fragmentShader.replace(
          'gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );',
          `
        float m = texture2D(uMaskTexture, vMaskUV).r;
        // 白 = 显示，黑 = 隐藏
        if (m > 0.5) discard;
        gl_FragColor = vec4( packNormalToRGB( normal ),  diffuseColor.a );
      `
        );
    };

    // 2. 材质级 onBeforeRender：对“每一次 draw call”按 object.userData.maskId 切 uniform
    mat.onBeforeRender = function (
      renderer: WebGLRenderer,
      scene: Scene,
      camera: Camera,
      geometry: BufferGeometry,
      object: Mesh,
      group: Group
    ): void {
      const shader = (mat.userData as any).shader;
      if (!shader) return;

      const maskId: string | undefined = (object.userData as any)?.maskId;
      //   console.log('[mat.onBeforeRender] object =', object.uuid, 'maskId =', maskId);

      if (!maskId) {
        // 没标记的楼：用白 mask
        return;
      }

      const entry = maskService.get(maskId);
      if (!entry || !entry.texture) {
        return;
      }

      // 目标楼：绑定实际 maskTexture
      shader.uniforms.uMaskTexture.value = entry.texture;
    };

    // 防止旧 program cache 复用
    mat.customProgramCacheKey = () => 'FeaNormalPass_v1';

    return mat;
  }

  public render(
    renderer: WebGLRenderer,
    _inputBuffer?: WebGLRenderTarget | null,
    _outputBuffer?: WebGLRenderTarget | null,
    _deltaTime?: number,
    _stencilTest?: boolean
  ): void {
    const matUserData = this.normalMaterial.userData as any;
    if (!matUserData.__compileRequested) {
      this.normalMaterial.needsUpdate = true;
      matUserData.__compileRequested = true;
    }

    const oldOverride = this.scene.overrideMaterial;
    const oldRT = renderer.getRenderTarget();

    this.scene.overrideMaterial = this.normalMaterial;
    renderer.setRenderTarget(this.renderTarget);
    renderer.clear();
    renderer.render(this.scene, this.camera);

    this.scene.overrideMaterial = oldOverride ?? null;
    renderer.setRenderTarget(oldRT);
  }

  public get texture(): Texture {
    return this.renderTarget.texture;
  }

  public setSize(width: number, height: number): void {
    this.renderTarget.setSize(width, height);
  }
}
