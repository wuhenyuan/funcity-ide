// #region types
export interface PluginMeta {
  name?: string;
  version?: string;
}

export type PluginInstall<Context> = (context: Context) => void | Promise<void>;

export type PluginUninstall<Context> = (context: Context) => void | Promise<void>;

export interface Plugin<Context> extends PluginMeta {
  install: PluginInstall<Context>;
  uninstall?: PluginUninstall<Context>;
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

  installAll(context: Context) {
    for (const p of this._plugins) p.install(context);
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
export function createDefineFactory<Context>() {
  return function definePluginFactory<F extends PluginFactory<Context, any>>(factory: F): F {
    return factory;
  };
}
