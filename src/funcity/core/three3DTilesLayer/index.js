// import { GlobeControls, TilesRenderer } from '3d-tiles-renderer';
// import {
//   TilesFadePlugin,
//   UpdateOnChangePlugin,
//   TileCompressionPlugin,
//   UnloadTilesPlugin,
//   GLTFExtensionsPlugin
// } from '3d-tiles-renderer/plugins';
// // eslint-disable-next-line import/no-extraneous-dependencies
// import { DRACOLoader } from 'three-stdlib';
// // import TileCreasedNormalsPlugin from './plugins/TileCreasedNormalsPlugin';
// import * as THREE from 'three';

// export default class Three3DTilesLayer {
//   constructor(scene, camera, renderer, disableControls = false) {
//     this.scene = scene;
//     this.camera = camera;

//     this.renderer = renderer;
//     this.tiles = new TilesRenderer('http://resource.dvgis.cn/data/3dtiles/dayanta/tileset.json');
//     // this.tiles.setResolutionModifier(2); // 精度提升一倍
//     window.tiles = this.tiles;
//     this.tiles.errorTarget = 6;

//     this.tiles.registerPlugin(
//       new GLTFExtensionsPlugin({
//         dracoLoader: new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/v1/decoders/')
//       })
//     );
//     this.tiles.registerPlugin(new TileCompressionPlugin());
//     this.tiles.registerPlugin(new UpdateOnChangePlugin());
//     this.tiles.registerPlugin(new UnloadTilesPlugin());
//     this.tiles.registerPlugin(new TilesFadePlugin());
//     // this.tiles.registerPlugin(
//     //   new TileCreasedNormalsPlugin({
//     //     creaseAngle: 30
//     //   })
//     // );

//     this.tiles.setResolutionFromRenderer(this.camera, this.renderer);
//     this.tiles.setCamera(this.camera);

//     this.scene.add(new THREE.AxesHelper(10000000));

//     this.controls = new GlobeControls(
//       this.scene,
//       this.camera,
//       this.renderer.domElement,
//       this.tiles
//     );
//     this.controls.enableDamping = true;
//     this.controls.enabled = !disableControls;

//     this.scene.add(this.tiles.group);

//     if (disableControls) {
//       const activateControlsAndRedispatch = (event) => {
//         if (this._initialInteractionPerformed) {
//           return;
//         }

//         this.controls.enabled = true;
//         this._initialInteractionPerformed = true; // Set flag after enabling controls

//         let newEventToRedispatch;
//         if (event instanceof PointerEvent) {
//           newEventToRedispatch = new PointerEvent(event.type, event);
//         } else if (event instanceof WheelEvent) {
//           newEventToRedispatch = new WheelEvent(event.type, event);
//         } else {
//           // Should not happen with correctly typed event listeners
//           console.warn('Globe: Unknown event type for control activation:', event);
//           return;
//         }

//         this.renderer.domElement.dispatchEvent(newEventToRedispatch);
//         console.log(`Globe controls enabled; ${event.type} event re-dispatched.`);
//       };

//       // Add one-time listeners for pointerdown and wheel events
//       this.renderer.domElement.addEventListener('pointerdown', activateControlsAndRedispatch, {
//         once: true
//       });
//       this.renderer.domElement.addEventListener('wheel', activateControlsAndRedispatch, {
//         once: true
//       });
//     }
//   }

//   update() {
//     this.controls.update();
//     this.camera.updateMatrixWorld();
//     this.tiles.setResolutionFromRenderer(this.camera, this.renderer);
//     this.tiles.setCamera(this.camera);

//     this.tiles.update();
//   }
// }
