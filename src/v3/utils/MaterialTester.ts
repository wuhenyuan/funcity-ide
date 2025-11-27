import * as THREE from 'three';

interface TextureTestOptions {
  size?: number;
  segments?: number;
  normalScale?: number;
  roughness?: number;
  metalness?: number;
}

export class MaterialTester {
  /**
   * 测试 HDR 环境贴图 - 使用球体
   * @param scene THREE.Scene
   * @param envMap HDR 环境贴图
   * @param intensity 环境贴图强度
   */
  static testHDREnvironment(
    scene: THREE.Scene,
    envMap: THREE.Texture | null = null,
    intensity: number = 1.0
  ): THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial> {
    // 创建球体几何体
    const geo = new THREE.SphereGeometry(50, 64, 64);

    // 材质配置：重点测试环境反射
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9, // 高金属度增强反射
      roughness: 0.1, // 低粗糙度增强反射
      envMap: envMap ?? undefined, // 可为 null，所以用 ?? 保护一下
      envMapIntensity: intensity
    });

    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    mesh.position.set(0, 0, 100);

    console.log('HDR环境测试球体已创建', envMap);
    return mesh;
  }

  /**
   * 测试漫反射贴图和法线贴图 - 使用平面
   * @param scene THREE.Scene
   * @param diffuseMap 漫反射贴图
   * @param normalMap 法线贴图
   * @param options 额外配置
   */
  static testTextureMaps(
    scene: THREE.Scene,
    diffuseMap: THREE.Texture | null = null,
    normalMap: THREE.Texture | null = null,
    options: TextureTestOptions = {}
  ): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial> {
    const {
      size = 100,
      segments = 64,
      normalScale = 1.0,
      roughness = 0.5,
      metalness = 0.3
    } = options;

    // 创建平面几何体
    const geo = new THREE.PlaneGeometry(size, size, segments, segments);

    // 材质配置：重点测试表面纹理
    const matConfig: THREE.MeshStandardMaterialParameters = {
      map: diffuseMap ?? undefined, // 允许为 null
      roughness,
      metalness,
      color: 0xffffff
    };

    // 如果有法线贴图，添加到配置中
    if (normalMap) {
      matConfig.normalMap = normalMap;
      matConfig.normalScale = new THREE.Vector2(normalScale, normalScale);
    }

    const mat = new THREE.MeshStandardMaterial(matConfig);
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    // 旋转平面使其可见（看需求要不要）
    // mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(150, 0, 0); // 放在球体旁边

    console.log('纹理测试平面已创建', { diffuseMap, normalMap });
    return mesh;
  }
}
