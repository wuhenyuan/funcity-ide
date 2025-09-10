type CoordLike = { x: number; y: number } | [number, number];

export function copyCoordToArray(coord: CoordLike, outArray: number[]): void {
  if (Array.isArray(coord)) {
    outArray[0] = coord[0] ?? 0;
    outArray[1] = coord[1] ?? 0;
  } else {
    outArray[0] = coord.x ?? 0;
    outArray[1] = coord.y ?? 0;
  }
}

export function copyCoordToVector(coord: CoordLike, outVec: { x: number; y: number }) {
  if (Array.isArray(coord)) {
    outVec.x = coord[0] ?? 0;
    outVec.y = coord[1] ?? 0;
  } else {
    outVec.x = coord.x ?? 0;
    outVec.y = coord.y ?? 0;
  }
}
