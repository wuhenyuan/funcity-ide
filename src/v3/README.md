# FunCity IDE V3 架构使用指南

## 概述

FunCity IDE V3 是一个基于 Vue3 + Three.js 的 3D 地图可视化编辑器架构，采用实体组件系统（ECS）设计模式，支持插件化扩展和资源管理。V3 架构使用 TypeScript 实现，提供了完整的生命周期管理和类型安全。

## 应用启动与生命周期

FunCity IDE V3 的应用启动遵循严格的生命周期管理，包括应用初始化、插件加载、引擎启动与核心组件初始化以及运行时四个阶段。以下是完整的启动流程序列图：

```mermaid
sequenceDiagram
    title fcityApp 应用启动与插件生命周期

    participant Config as 配置
    participant App as fcityApp
    participant Engine as 引擎
    participant Plugin as 插件
    participant Service as 服务
    participant Entity as 实体

    %% 阶段1: 应用初始化
    rect rgb(240, 248, 255)
        Note over Config,Engine: 1. 应用初始化阶段
        Config->>+App: new CityApp(config, dom)
        App->>+Engine: new Engine()
    end

    %% 阶段2: 插件加载
    rect rgb(245, 255, 245)
        Note over App,Service: 2. 插件加载阶段
        App->>+Plugin: 加载并实例化插件
        Plugin->>+Service: 创建插件所需的服务
        Service-->>-Plugin: 返回插件实例
        Plugin-->>-App: 插件创建完成
    end

    %% 阶段3: 引擎启动与核心组件初始化
    rect rgb(255, 248, 220)
        Note over App,Entity: 3. 引擎启动与核心组件初始化
        App->>Engine: engine.use(plugin) <br/>注册插件
        App->>Engine: engine.start() <br/>启动引擎
        activate Engine
        
        Note over Engine,Service: 引擎按顺序初始化已注册的插件和服务
        Engine->>+Plugin: await plugin.init()
        Engine->>Plugin: await plugin.install()
        Plugin->>Engine: engine.register(service) <br/>注册服务到引擎
        deactivate Plugin

        Engine->>+Service: await service.init()
        Engine->>Service: service.start()
        deactivate Service

        Note over Engine,Entity: 初始化场景中已存在的实体
        Engine->>+Entity: entity.init()
        Engine->>Entity: entity.start()
        deactivate Entity
    end
    
    %% 阶段4: 运行时
    rect rgb(250, 240, 230)
        Note over Engine,Entity: 4. 运行时阶段
        loop 新实体加入场景树
            Entity-->>Engine: 实体加入事件
            Engine->>+Entity: entity.init()
            Engine->>Entity: entity.start()
            deactivate Entity
        end
    end

    deactivate Engine
```

### 启动阶段说明

1. **应用初始化阶段**：通过配置创建 `fcityApp` 实例，并初始化引擎核心。
2. **插件加载阶段**：应用加载并实例化所需的插件，插件创建相应的服务。
3. **引擎启动与核心组件初始化**：注册插件到引擎，启动引擎，按顺序初始化插件、服务和现有实体。
4. **运行时阶段**：引擎进入帧循环，处理新实体的动态加入和生命周期管理。

## 核心架构

### 1. 引擎系统 (Engine)

引擎是整个 V3 架构的核心，负责管理实体、组件、插件和服务。

#### 创建引擎

```typescript
import { createDefaultEngine } from '@/v3/defaultEngine';

// 从现有的 viewer 创建引擎
const engine = createDefaultEngine(viewer);

// 启动引擎
engine.start(true); // 参数 true 表示自动开始帧循环
```

#### 引擎生命周期

- `onReadySignal`: 引擎就绪时触发
- `onPreTickSignal`: 每帧更新前触发
- `onPostTickSignal`: 每帧更新后触发
- `onEntityInitedSignal`: 实体初始化完成时触发
- `onEntityStartedSignal`: 实体启动完成时触发

#### 手动帧循环

```typescript
// 不自动开始帧循环
engine.start(false);

// 手动控制帧循环
function render() {
  engine.tick();
  requestAnimationFrame(render);
}
render();
```

### 2. 实体系统 (Entity)

实体继承自 Three.js 的 `Object3D`，是场景中的基本单元，可以包含多个组件。

#### 创建实体

```typescript
import { Entity } from '@/v3/core/entity';
import { setClassName } from '@/v3/core/classDB';

class MyEntity extends Entity {
  static {
    setClassName(this, 'MyEntity'); // 注册类名，用于序列化
  }

  onInit(jsonData: any) {
    // 初始化逻辑
  }

  onStart() {
    // 启动逻辑
  }

  onTick(deltaTime: number) {
    // 每帧更新逻辑
  }

  onDispose() {
    // 销毁逻辑
  }
}

// 创建并添加实体
const entity = new MyEntity();
engine.root.add(entity);
```

#### 实体标签系统

```typescript
import { Tags } from '@/v3/core/plugins/tagSystem/tagSystemPlugin';

// 添加标签
Tags.add(entity, 'building');
Tags.add(entity, 'interactive');

// 检查标签
if (Tags.has(entity, 'building')) {
  // 处理建筑逻辑
}

// 查找带标签的对象
const firstBuilding = Tags.find('building');
const allBuildings = Tags.findAll('building');

// 在特定子树下查找
const buildingInGroup = Tags.treeFind(groupEntity, 'building');
```

### 3. 组件系统 (Component)

组件是附加到实体上的功能模块，具有完整的生命周期。

#### 创建组件

```typescript
import { EntityComponent } from '@/v3/core/component';

class MyComponent extends EntityComponent {
  onInit() {
    // 组件初始化
  }

  onStart() {
    // 组件启动
  }

  onTick(deltaTime: number) {
    // 每帧更新
  }

  onDispose() {
    // 组件销毁
  }
}
```

#### 组件操作

```typescript
// 添加组件
entity.addComponent(new MyComponent());

// 获取组件
const component = entity.getComponent(MyComponent);
const componentByName = entity.getComponent('MyComponent');

// 确保组件存在（不存在则创建）
const ensuredComponent = entity.ensure(MyComponent);

// 检查组件是否存在
if (entity.hasComponent(MyComponent)) {
  // 处理逻辑
}

// 移除组件
entity.removeComponent(component);
```

### 4. 插件系统 (Plugin)

插件用于扩展引擎功能，可以注入外部依赖和添加新功能。在应用启动的插件加载阶段，插件被实例化并在引擎启动阶段完成初始化和安装。

#### 使用内置插件

```typescript
import { maptalksPlugin, threePlugin, tagSystemPlugin } from '@/v3/core/plugins';

engine
  .use(maptalksPlugin({ map })) // 注入地图依赖
  .use(threePlugin({ threeLayer })) // 注入 Three.js 依赖
  .use(tagSystemPlugin()); // 启用标签系统
```

#### 创建自定义插件

```typescript
import { defineEnginePlugin } from '@/v3/core/engine';

const myPlugin = defineEnginePlugin((options) => {
  return {
    name: 'MyPlugin',
    version: '1.0.0',
    install(engine) {
      // 插件安装逻辑
      console.log('MyPlugin installed');
    },
    uninstall(engine) {
      // 插件卸载逻辑
      console.log('MyPlugin uninstalled');
    }
  };
});

// 使用插件
engine.use(myPlugin());
```

### 5. 资源系统 (Resource)

资源系统提供统一的资源加载、解析和缓存管理。

#### 加载资源

使用全局单例 `resourceLoader` 来加载资源。

```typescript
import { resourceLoader } from '@/v3/core/resource/resourceLoader';
import { GltfRes } from '@/v3/core/resource/definitions';

async function loadModel() {
  const gltfRes = resourceLoader.load('path/to/model.glb', GltfRes);

  // 获取解析后的实例
  const gltf = await gltfRes.instance();

  // 将模型添加到实体
  entity.add(gltf.scene);
}
```

#### 监听加载进度

可以监听全局加载进度，用于实现加载条等功能。

```typescript
resourceLoader.onDownloadProgress.add((progress) => {
  console.log(
    `URL: ${progress.url}, Status: ${progress.status}, Loaded: ${progress.loaded}, Total: ${progress.total}`
  );
});
```

#### 定义自定义资源

可以方便地定义新的资源类型。

```typescript
import { defineResource } from '@/v3/core/resource/definitions/common';
import { TextureLoader, Texture } from 'three';

export const TextureRes = defineResource({
  responseType: 'blob', // 指定网络请求的数据类型
  parse(data: Blob, sourceUrl: string) {
    return new Promise<Texture>((resolve) => {
      const url = URL.createObjectURL(data);
      new TextureLoader().load(url, (texture) => {
        URL.revokeObjectURL(url);
        resolve(texture);
      });
    });
  }
});

// 使用自定义资源
const textureRes = resourceLoader.load('path/to/image.png', TextureRes);
const texture = await textureRes.instance();
```

### 6. 信号系统 (Signal)

信号系统提供了一种类型安全的事件发布/订阅机制。

```typescript
import { Signal } from '@/v3/core/signal';

// 定义信号
const onPlayerJump = new Signal<number>(); // number 代表跳跃高度

// 订阅信号
const handler = onPlayerJump.add((height) => {
  console.log(`Player jumped ${height} meters!`);
});

// 发布信号
onPlayerJump.emit(10);

// 移除订阅
handler.dispose();

// 订阅一次性事件
onPlayerJump.addOnce((height) => {
  console.log('This will only be logged once.');
});

// 将信号转换为 Promise
async function waitForJump() {
  const height = await onPlayerJump.toPromise();
  console.log(`Jump detected with height: ${height}`);
}
```

### 7. 服务系统 (Service)

服务是引擎范围内的单例对象，用于管理全局状态或功能。有两种注册和使用服务的方式。在引擎启动阶段，服务会被初始化并启动。

#### 方式一：手动注册和获取

```typescript
import { Service } from '@/v3/core/service';

// 1. 定义服务
class PlayerStateService extends Service {
  health = 100;

  onStart(engine) {
    console.log('PlayerStateService started');
  }

  takeDamage(amount: number) {
    this.health -= amount;
  }
}

// 2. 注册服务
engine.registerService('PlayerState', new PlayerStateService());

// 3. 获取和使用服务
const playerState = engine.getService('PlayerState') as PlayerStateService;
playerState.takeDamage(10);

// 也可以通过类来获取
const playerStateByClass = engine.getServiceByClass(PlayerStateService);
```

#### 方式二：使用 `defineService` 工具函数

`defineService` 提供了一种更声明式的方式来定义和使用服务，它会自动处理服务的实例化和注册，并返回一个 `useService` 钩子函数。

```typescript
import { defineService, Service } from '@/v3/core/service';

// 1. 定义服务类
class GameStateService extends Service {
  score = 0;

  addScore(points: number) {
    this.score += points;
  }
}

// 2. 使用 defineService 创建 useService 钩子
export const useGameState = defineService('GameState', (engine) => new GameStateService());

// 3. 在组件或实体中使用钩子获取服务实例
// 必须在引擎上下文中使用（即 engine.start() 调用之后）
function someGameLogic() {
  const gameState = useGameState();
  gameState.addScore(100);
  console.log(`Current score: ${gameState.score}`);
}
```

### 8. 上下文系统 (SceneContext)

上下文系统允许在场景树中传递依赖，子节点可以访问父节点提供的上下文。`maptalksPlugin` 和 `threePlugin` 就是通过它来提供 `map` 和 `threeLayer` 等核心对象的。

```typescript
import { SceneContext } from '@/v3/core/sceneContext';

// 在父实体上提供上下文
SceneContext.provide(parentEntity, 'gameMode', 'survival');

// 在任何子实体中获取上下文
const gameMode = SceneContext.get(childEntity, 'gameMode'); // 'survival'
