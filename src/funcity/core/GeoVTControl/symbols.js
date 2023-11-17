const polygon = {
  color: {
    baseColorFactor: [1, 1, 1, 1],
    roughnessFactor: 1,
    metallicFactor: 1
  },
  maps: {
    baseColorTexture: `${window.location.origin}/images/maps/b_side.png`,
    baseColorFactor: [1, 1, 1, 1],
    roughnessFactor: 1,
    metallicFactor: 1,
    uvScale: [1, 1],
    uvOffset: [0, 0],
    uvRotation: 0
  }
};

const line = {
  color: {},
  line: {}
};

export default { line, polygon };
