async function getThreeLayerSceneAsync(threeLayer) {
  return new Promise((resolve) => {
    const scene = threeLayer.getScene();
    if (scene) {
      resolve(scene);
    } else {
      threeLayer.once("renderstart", () => {
        resolve(threeLayer.getScene());
      });
    }
  });
}
export {
  getThreeLayerSceneAsync
};
