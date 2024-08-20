import fs from 'fs';

export default function RollupFtPlugin() {
  return {
    name: 'rollup-ft-plugin',
    // transform(code, id) {
    //   if (id.endsWith('buildingbuffer.js')) {
    //     code.replace(
    //       `// import BuildingWorker from 'web-worker:../../workers/buildingBuffer.worker.js';`,
    //       `import BuildingWorker from 'web-worker:../../workers/buildingBuffer.worker.js';`
    //     );
    //     code.replace(`const isrollup = false;`, `const isrollup = true;`);
    //     code.replace(
    //       `// buildingWorker = new BuildingWorker();`,
    //       `buildingWorker = new BuildingWorker();`
    //     );
    //     // 在这里编写你的修改逻辑
    //     // 例如，添加版权声明或其他前缀
    //     const modifiedCode = `/* 版权所有 © 2024 ft */\n${code}`;

    //     // 返回修改后的代码
    //     return {
    //       code: modifiedCode,
    //       map: { mappings: '' } // 如果需要source map，可以提供它
    //     };
    //   }
    // },
    // 如果需要在打包前对文件进行物理修改，可以使用buildStart钩子
    buildStart() {
      const filePath = './src/funcity/effects/geoutil/buildingbuffer.js';
      const originalContent = fs.readFileSync(filePath, 'utf-8');
      let newcontent = originalContent.toString();
      newcontent = newcontent.replace(
        `// import BuildingWorker from 'web-worker:../../workers/buildingBuffer.worker.js';`,
        `import BuildingWorker from 'web-worker:../../workers/buildingBuffer.worker.js';`
      );
      newcontent = newcontent.replace(`const isrollup = false;`, `const isrollup = true;`);
      newcontent = newcontent.replace(
        `// buildingWorker = new BuildingWorker();`,
        `buildingWorker = new BuildingWorker();`
      );
      fs.writeFileSync(filePath, newcontent);
    },

    buildEnd() {
      const filePath = './src/funcity/effects/geoutil/buildingbuffer.js';
      const originalContent = fs.readFileSync(filePath, 'utf-8');
      let newcontent = originalContent.toString();
      if (newcontent.indexOf(`// import BuildingWorker from 'web`) === -1) {
        newcontent = newcontent.replace(
          `import BuildingWorker from 'web-worker:../../workers/buildingBuffer.worker.js';`,
          `// import BuildingWorker from 'web-worker:../../workers/buildingBuffer.worker.js';`
        );
        newcontent = newcontent.replace(`const isrollup = true;`, `const isrollup = false;`);
        newcontent = newcontent.replace(
          `buildingWorker = new BuildingWorker();`,
          `// buildingWorker = new BuildingWorker();`
        );
        fs.writeFileSync(filePath, newcontent);
      }
    }
  };
}
