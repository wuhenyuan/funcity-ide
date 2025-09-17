export class Resource<T = any> {
  currentInstance: T;
  sourceUrl: string;
  _dataPromise: any;
  _url: string;

  static resourceType?: string = 'arraybuffer';
  constructor(dataPromise, sourceUrl: string) {
    this._dataPromise = dataPromise;
    this.sourceUrl = sourceUrl;
  }

  async parse(data: any, sourceUrl: string): Promise<T> {
    // 子类实现这个方法
    throw new Error('Method not implemented.');
  }

  dispose() {}

  async clone() {
    return await this.parse(await this._dataPromise, this.sourceUrl);
  }

  async current() {
    if (!this.currentInstance) {
      this.currentInstance = await this.parse(await this._dataPromise, this.sourceUrl);
    }
    return this.currentInstance;
  }

  data() {
    return this._dataPromise;
  }
}
