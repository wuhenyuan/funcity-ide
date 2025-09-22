export class Resource<T = any> {
  _instance: T;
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

  async create() {
    return await this.parse(await this._dataPromise, this.sourceUrl);
  }

  async instance() {
    if (!this._instance) {
      this._instance = await this.parse(await this._dataPromise, this.sourceUrl);
    }
    return this._instance;
  }

  data() {
    return this._dataPromise;
  }
}
