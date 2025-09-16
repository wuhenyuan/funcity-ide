// import fs from 'fs';

export default function RollupFtPlugin() {
  return {
    name: 'rollup-ft-plugin',
    transform(code, id) {
      if (id.endsWith('GeoPolygont.js')) {
        let aftercode = code.replace(
          `// import BuildingWorker from 'web-worker:../../../workerPools/workers/buildingBuffer.worker.js';`,
          `import BuildingWorker from 'web-worker:../../../workerPools/workers/buildingBuffer.worker.js';`
        );
        aftercode = aftercode.replace(`const isrollup = false;`, `const isrollup = true;`);
        aftercode = aftercode.replace(
          `// buildingWorker = new BuildingWorker();`,
          `buildingWorker = new BuildingWorker();`
        );
        // 在这里编写你的修改逻辑
        // 例如，添加版权声明或其他前缀
        const modifiedCode = `/* 版权所有 © 2024 ft */\n${aftercode}`;

        // 返回修改后的代码
        return {
          code: modifiedCode,
          map: { mappings: '' } // 如果需要source map，可以提供它
        };
      }
    }
  };
}
