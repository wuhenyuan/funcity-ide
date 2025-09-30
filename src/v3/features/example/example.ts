import { GeoPositionComponent } from '@/v3/common/components/GeoPositionComponent';
import { setClassName } from '@/v3/core/classDB';
import { EntityComponent } from '@/v3/core/component';
import { own } from '@/v3/core/disposable';
import { Entity } from '@/v3/core/entity';
import { useMaptalks, useThree } from '@/v3/core/plugins';
import { useLoadingTracker } from '@/v3/core/plugins/loadingTracker';
import { Signal } from '@/v3/core/signal';
import {
  BoxGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  TextureLoader
} from 'three';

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
    const { scene, renderer, camera } = useThree();
    const geoPosition = this.entity.ensure(GeoPositionComponent);

    geoPosition.setCoordinate(map.getCenter());
  }
}

// 虚假的加载进度上报组件
class FakeLoadingProgress extends EntityComponent {
  onStart(): void {
    const loadingTracker = useLoadingTracker(); //
    loadingTracker.reportProgress(this.entity.uuid, 10, 100);
    setTimeout(() => {
      loadingTracker.reportProgress(this.entity.uuid, 100, 100);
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
  onClick = new Signal();

  onInit(jsonData: any) {
    // const { scene, renderer, camera } = useThree();
    // const map = useMaptalks();
    this.getComponent(FakeLoadingProgress);
    this.getComponentByName('FakeLoadingProgress');
    this.getComponentByClass(FakeLoadingProgress);
    this.ensure(FakeLoadingProgress);

    this.addComponent(new AutoRotationComponent());
    this.addComponent(new MapCenterAnchor());
    this.addComponent(new FakeLoadingProgress());

    this.ensure(MapCenterAnchor);

    this._addBox();

    this.onClick.emit();

    let handler = this.onClick.addOnce(() => {});
    handler.dispose();
  }

  onStart() {}

  onTick(deltaTime: number) {}

  private _addBox() {
    const geometry = new SphereGeometry();
    const material = new MeshStandardMaterial({
      color: 0xffffff,
      map: new TextureLoader().load('/images/404.png')
    });

    let box = new Mesh(geometry, material);
    box.castShadow = true;
    box.scale.setScalar(300);
    box.position.z = 100;
    this.add(box);

    // 声明所有权关系,
    own(this, geometry);
    own(this, material);

    // 调用这个可以自动销毁this通过own声明的所有依赖.
    // 同时销毁geometry和material
    // dispose(this);
  }

  onSave() {
    // return;
  }
}
