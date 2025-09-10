import { GeoPosition } from '@/v3/common/components/GeoPositionComponent';
import { setClassName } from '@/v3/core/classDB';
import { own } from '@/v3/core/disposable';
import { Entity } from '@/v3/core/entity';
import { useThree, useMaptalks } from '@/v3/utils/contextUtils';
import { BoxGeometry, MeshBasicMaterial, Mesh } from 'three';

export class TestEntity extends Entity {
  static {
    setClassName(this, 'TestEntity');
  }

  onInit(jsonData: any) {
    console.log('init');
  }

  onStart() {
    const { scene, renderer, camera } = useThree(this);
    const map = useMaptalks(this);

    const geometry = new BoxGeometry();
    const material = new MeshBasicMaterial({
      color: 0xff0000
    });

    let box = new Mesh(geometry, material);
    box.scale.setScalar(500);
    this.add(box);

    own(this, geometry);
    own(this, material);
  }

  onTick(deltaTime: number) {
    const map = useMaptalks(this);
    this.ensure(GeoPosition).setCoordinate(map.getCenter());
  }
}
