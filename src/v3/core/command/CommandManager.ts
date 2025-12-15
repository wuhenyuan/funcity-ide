/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-12-11 11:40:14
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-12-15 11:02:46
 * @FilePath: \funcity-ide\src\v3\core\command\CommandManager.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { CommandDefinition, ParameterDefinition, CommandProxy } from './types';
import { Engine } from '../engine';

export class CommandManager {
  private readonly engine: Engine;
  private commands: Map<string, CommandDefinition> = new Map();
  private proxy: Record<string, CommandProxy> = {};

  constructor(engine: Engine) {
    this.engine = engine;
    this.createProxy();
  }

  // 注册命令
  register(def: CommandDefinition): void {
    this.commands.set(def.name, def);
    this.updateProxy();
  }

  // 批量注册
  registerBatch(commands: CommandDefinition[]): void {
    commands.forEach(cmd => this.register(cmd));
  }

  // 执行命令
  async execute(name: string, ...args: any[]): Promise<any> {
    const command = this.commands.get(name);
    if (!command) {
      throw new Error(`Command '${name}' not found`);
    }
    this.validateParameters(command, args); // 添加参数验证
    return command.execute(this.engine, ...args);
  }

  // 获取命令列表
  list(): CommandDefinition[] {
    return Array.from(this.commands.values());
  }

  // 创建和更新代理对象
  private createProxy(): void {
    this.updateProxy();
  }

  private updateProxy(): void {
    this.proxy = {};
    this.commands.forEach((def, name) => {
      this.proxy[name] = this.createCommandProxy(def);
    });
  }

  private createCommandProxy(def: CommandDefinition): CommandProxy {
    // 生成参数描述字符串
    const parameters = this.formatParameters(def.parameters);


    const commandFunction = (...args: any[]) => this.execute(def.name, ...args);


    commandFunction.parameters = parameters;
    commandFunction.description = def.description;
    commandFunction.execute = commandFunction;

    return commandFunction as CommandProxy;
  }

  private formatParameters(params?: ParameterDefinition[]): string {
    if (!params || params.length === 0) return '()';

    const paramList = params.map(p => {
      const name = p.name;
      const optional = p.required === false ? '?' : '';
      const defaultValue = p.defaultValue !== undefined ? ` = ${JSON.stringify(p.defaultValue)}` : '';
      return `${name}${optional}${defaultValue}`;
    });

    return `(${paramList.join(', ')})`;
  }

  // 获取代理对象
  getProxy(): Record<string, CommandProxy> {
    return this.proxy;
  }

  private validateParameters(command: CommandDefinition, args: any[]): boolean {
    if (!command.parameters) return true;

    const expectedCount = command.parameters.length;
    const actualCount = args.length;

    // 检查必需参数数量
    let requiredCount = 0;
    command.parameters.forEach(param => {
      if (param.required !== false) {
        requiredCount++;
      }
    });

    if (actualCount < requiredCount) {
      throw new Error(`Command '${command.name}' requires at least ${requiredCount} arguments, got ${actualCount}`);
    }

    return true;
  }
}
