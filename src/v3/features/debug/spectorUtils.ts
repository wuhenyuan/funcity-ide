import { Material, Mesh, PlaneGeometry, WebGLRenderer } from 'three';

const _geometry = new PlaneGeometry(1, 1, 1, 1);

/**
 * 用来处理debug字符串的插入和替换
 */
class SpectorStringProcessor {
  startMarker: any;
  markerRegex: any;
  endMarker: any;

  constructor(startMarker = '// start three Debug', endMarker = '// end three Debug') {
    this.startMarker = startMarker;
    this.endMarker = endMarker;

    const escapeRegex = (str) => {
      return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    };

    this.markerRegex = new RegExp(
      `(${escapeRegex(this.startMarker)})([\\s\\S]*?)(${escapeRegex(this.endMarker)})`,
      'g'
    );
  }

  modifyContent(sourceCode, newContent) {
    this.markerRegex.lastIndex = 0;
    if (!this.markerRegex.test(sourceCode)) {
      // 重置正则表达式的 lastIndex，因为 .test() 会影响它
      this.markerRegex.lastIndex = 0;
      return sourceCode; // 如果不存在，直接返回原文
    }

    // 重置 lastIndex 以确保 replace 从头开始
    this.markerRegex.lastIndex = 0;

    const safeNewContent = newContent.replace(/\$/g, '$$$$');
    return sourceCode.replace(this.markerRegex, `$1\n${safeNewContent}\n$3`);
  }

  insertBlockIntoMain(sourceCode, blockContent) {
    this.markerRegex.lastIndex = 0; // 重置
    if (this.markerRegex.test(sourceCode)) {
      return sourceCode; // 如果已存在，什么都不做
    }

    // 2. 构造要插入的完整代码块
    const blockToInsert = `
${this.startMarker}
${blockContent}
${this.endMarker}`;

    // 3. 查找 main 函数并准备插入
    const mainFuncRegex = /(main\s*\(\)\s*\{[\s\S]*?)(\s*\})$/;

    if (mainFuncRegex.test(sourceCode)) {
      // 在 main 函数的最后一个 '}' 前插入代码块
      return sourceCode.replace(mainFuncRegex, `$1${blockToInsert}$2`);
    } else {
      return sourceCode;
    }
  }

  getMarkedContent(sourceCode) {
    // 重置正则表达式的 lastIndex，因为它带有 'g' 标志，是有状态的
    this.markerRegex.lastIndex = 0;

    const match = this.markerRegex.exec(sourceCode);

    // exec() 方法返回一个匹配结果数组，或者在没有匹配时返回 null
    // match[0] 是整个匹配的字符串 (从开始标记到结束标记)
    // match[1] 是第一个捕获组 (开始标记)
    // match[2] 是第二个捕获组 (我们想要的内容)
    // match[3] 是第三个捕获组 (结束标记)
    if (match && match[2] !== undefined) {
      return match[2].trim(); // 使用 trim() 去除内容两端可能存在的换行符和空格
    }

    return ''; // 如果没有找到匹配项，则返回 null
  }

  injectContent(sourceCode, content) {
    // 同样，因为 test() 会改变 lastIndex, 我们需要重置它
    this.markerRegex.lastIndex = 0;

    if (this.markerRegex.test(sourceCode)) {
      // 标记已存在，则调用修改函数
      return this.modifyContent(sourceCode, content);
    } else {
      // 标记不存在，则调用插入函数
      return this.insertBlockIntoMain(sourceCode, content);
    }
  }
}

/**
 *
 */
export namespace SpectorUtils {
  const spectorStringProcessor = new SpectorStringProcessor();

  export function injectMaterial(material: Material, renderer: WebGLRenderer, camera) {
    // @ts-ignore
    let spector = window.spector as any;
    if (!spector) return;

    setTimeout(() => {
      const attachRebuildToProgram = (program) => {
        program.__SPECTOR_rebuildProgram = (vertex, fragment, onCompile, onError) => {
          temp_vertex = spectorStringProcessor.getMarkedContent(vertex);
          temp_fragment = spectorStringProcessor.getMarkedContent(fragment);
          temp_onCompile = onCompile;
          material.needsUpdate = true;
        };
      };

      const properties = renderer.properties.get(material) as any;
      const program = properties.currentProgram.program;
      attachRebuildToProgram(program);

      let temp_vertex = '';
      let temp_fragment = '';
      let temp_onCompile = (program) => {};

      material.customProgramCacheKey = () => {
        return temp_vertex + temp_fragment;
      };

      const sourceBeforeCompile = material.onBeforeCompile;
      material.onBeforeCompile = (shader, renderer) => {
        sourceBeforeCompile?.call(material, shader, renderer);
        const markerVertex = temp_vertex;
        const markerFragment = temp_fragment;

        shader.vertexShader = spectorStringProcessor.injectContent(
          shader.vertexShader,
          markerVertex
        );
        shader.fragmentShader = spectorStringProcessor.injectContent(
          shader.fragmentShader,
          markerFragment
        );

        setTimeout(() => {
          // @ts-ignore
          temp_onCompile(renderer.properties.get(material).currentProgram.program);
          // @ts-ignore
          attachRebuildToProgram(renderer.properties.get(material).currentProgram.program);
        }, 32);
      };
    }, 1000);
  }

  export function setMarker(marker: string) {
    // @ts-ignore
    let spector = window.spector as any;
    if (!spector) return;

    spector.setMarker(marker);
  }

  export function clearMarker() {
    // @ts-ignore
    let spector = window.spector as any;
    if (!spector) return;

    spector.clearMarker();
  }
}
