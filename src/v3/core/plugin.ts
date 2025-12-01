// #region types
export interface PluginMeta {
  name: string;
  version?: string;
}

export type PluginLifecycleFn<Context> = (context: Context) => void | Promise<void>;

export interface Plugin<Context> extends PluginMeta {
  install: PluginLifecycleFn<Context>;
  uninstall?: PluginLifecycleFn<Context>;
  [K: string]: any;
}
export type PluginFactory<Context, Options = unknown> = (options?: Options) => Plugin<Context>;
// #endregion

/**
 * 插件管理器
 */
export class PluginManager<Context> {
  private _plugins: Plugin<Context>[] = [];

  use(plugin: Plugin<Context>): this {
    this._plugins.push(plugin);
    return this;
  }

  getPlugin(name: string): Plugin<Context> | undefined;
  getPlugin<T>(name: string, factory: () => T): T | undefined;
  getPlugin<T>(name: string, type: T): T | undefined;
  getPlugin<T>(name: string, arg?: (() => T) | T): Plugin<Context> | T | undefined {
    return this._plugins.find((p) => p.name === name);
  }

  async installAll(context: Context) {
    for (const p of this._plugins) {
      console.log(`正在初始化插件，名称：${p.name}`);
      await p.install(context);
      console.log(`插件初始化完成，名称：${p.name}`);
    }
  }

  uninstallAll(context: Context) {
    for (const p of this._plugins) {
      if (p.uninstall) {
        p.uninstall(context);
      }
    }
  }

  get plugins(): Plugin<Context>[] {
    return this._plugins.slice();
  }

  has(name: string) {
    return this._plugins.some((p) => p.name === name);
  }
}

/**
 * 插件定义工厂
 */
export function definePluginFactory<Context>() {
  return function definePlugin<F extends PluginFactory<Context, any>>(factory: F): F {
    return factory;
  };
}
