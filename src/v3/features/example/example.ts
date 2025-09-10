import { GeoPositionComponent } from '@/v3/common/components/GeoPositionComponent';
import { setClassName } from '@/v3/core/classDB';
import { EntityComponent } from '@/v3/core/component';
import { dispose, own } from '@/v3/core/disposable';
import { Engine } from '@/v3/core/engine';
import { Entity } from '@/v3/core/entity';
import { LoadingTrackerService, useLoadingTracker } from '@/v3/core/loader/loadingProgressTracker';
import { useMaptalks, useService, useThree } from '@/v3/utils/contextUtils';
import { el, tr } from 'element-plus/es/locale/index.mjs';
import { Coordinate } from 'maptalks-gl';
import { Object3D } from 'three';
import { BoxGeometry, Mesh, MeshBasicMaterial } from 'three';
import { lerp } from 'three/src/math/MathUtils.js';

// 自动旋转
class AutoRotationComponent extends EntityComponent {
  onTick(deltaTime: number): void {
    this.entity.rotation.z += deltaTime * 0.001 * Math.PI * 0.5;
  }
}

// 自动居中到地图中心
class MapCenterAnchor extends EntityComponent {
  onStart(): void {
    this.entity.ensure(GeoPositionComponent).setCoordinate(useMaptalks().getCenter());
  }

  onTick(deltaTime: number): void {
    const map = useMaptalks();
    const geoPosition = this.entity.ensure(GeoPositionComponent);

    geoPosition.setCoordinate(map.getCenter());
  }
}

// 虚假的加载进度上报组件
class FakeLoadingProgress extends EntityComponent {
  onStart(): void {
    const loadingTracker = useLoadingTracker();
    loadingTracker.reportProgress(this.entity.uuid, 10);
    setTimeout(() => {
      // loadingTracker.reportProgress(this.entity.uuid, 100);
    }, 1000);
  }
  onDispose(): void {
    console.log('dispose fake loading progress');
  }
}

// 测试实体
export class TestEntity extends Entity {
  static {
    setClassName(this, 'TestEntity');
  }

  onInit(jsonData: any) {
    // const { scene, renderer, camera } = useThree();
    // const map = useMaptalks();
    this.addComponent(new AutoRotationComponent());
    this.addComponent(new MapCenterAnchor());
    this.addComponent(new FakeLoadingProgress());
    this._addBox();
  }

  onStart() {}

  onTick(deltaTime: number) {}

  private _addBox() {
    const geometry = new BoxGeometry();
    const material = new MeshBasicMaterial({
      color: 0xff0000
    });

    let box = new Mesh(geometry, material);
    box.scale.setScalar(500);
    this.add(box);

    // 声明所有权关系,
    own(this, geometry);
    own(this, material);

    // 调用这个可以自动销毁this通过own声明的所有依赖.
    // 同时销毁geometry和material
    // dispose(this);
  }
}
