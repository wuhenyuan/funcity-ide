// core/maskService.ts
import type { Texture } from "three";

export interface MaskEntry {
  texture: Texture;
}

class MaskService {
  private _masks = new Map<string, MaskEntry>();

  register(id: string, entry: MaskEntry): void {
    this._masks.set(id, entry);
  }

  get(id: string): MaskEntry | undefined {
    return this._masks.get(id);
  }
}

const maskService = new MaskService();
export default maskService;