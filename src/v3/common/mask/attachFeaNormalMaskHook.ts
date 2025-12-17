// core/attachFeaNormalMaskHook.ts
import type { WebGLRenderer, Scene, Camera, BufferGeometry, Material, Group, Mesh } from 'three';
import type { FeaNormalPass } from '../service/atmosphere/system/FTNormalPass';
import maskService from './index';

export function attachFeaNormalMaskHook(mesh: Mesh, feaNormalPass: FeaNormalPass): void {
  const prevOnBeforeRender = mesh.onBeforeRender;
  const normalMat = feaNormalPass.normalMaterial;

  mesh.onBeforeRender = function (
    renderer: WebGLRenderer,
    scene: Scene,
    camera: Camera,
    geometry: BufferGeometry,
    material: Material,
    group: Group
  ): void {
    // 先跑原来的 onBeforeRender（如果有）
    if (prevOnBeforeRender) {
      prevOnBeforeRender.call(this, renderer, scene, camera, geometry, material, group);
    }

    const shader = (normalMat.userData as any).shader;
    if (!shader) return;

    console.log(
      '[hook] onBeforeRender mesh =',
      this.uuid,
      'material.id =',
      (material as any).id,
      'normalMat.id =',
      normalMat.id
    );
    // 只有在 FeaNormalPass 渲染阶段（overrideMaterial = normalMaterial）才处理
    if (material !== normalMat) return;

    const maskId: string | undefined = (this as any).userData?.maskId;
    if (!maskId) {
      shader.uniforms.uMaskEnabled.value = 0.0;
      return;
    }

    const entry = maskService.get(maskId);
    if (!entry || !entry.texture) {
      console.warn('[attachFeaNormalMaskHook] no mask texture for id:', maskId);
      shader.uniforms.uMaskEnabled.value = 0.0;
      return;
    }

    // Debug 一下类型，方便排查“no image data”问题
    if (!(entry.texture as any).isTexture) {
      console.warn('[attachFeaNormalMaskHook] mask is not THREE.Texture:', entry.texture);
      shader.uniforms.uMaskEnabled.value = 0.0;
      return;
    }

    shader.uniforms.uMaskEnabled.value = 1.0;
    shader.uniforms.uMaskTexture.value = entry.texture;
  };
}
