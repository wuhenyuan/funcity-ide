<template>
  <div ref="container" class="monaco-editor-container" :style="{ height: `${height}px` }" />
</template>

<script setup>
import {
  ref,
  onMounted,
  watch,
  onBeforeUnmount,
  defineEmits,
  defineProps,
  defineExpose
} from 'vue';
import * as monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

// 配置 worker
// eslint-disable-next-line no-restricted-globals
self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'typescript' || label === 'javascript') {
      return new TsWorker();
    }
    return new EditorWorker();
  }
};

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  height: {
    type: Number,
    default: 500
  },
  language: {
    type: String,
    default: 'javascript'
  },
  theme: {
    type: String,
    default: 'vs-dark'
  },
  fontSize: {
    type: Number,
    default: 12
  },
  readonly: {
    type: Boolean,
    default: false
  },
  automaticLayout: {
    type: Boolean,
    default: true
  }
});

const emit = defineEmits(['update:modelValue', 'change', 'init', 'error', 'diagnostics']);

const container = ref(null);
let editor = null;

// 添加 ResizeObserver 监听容器大小变化
let resizeObserver = null;

// 配置 JavaScript 诊断选项
const jsDefaults = monaco.languages.typescript.javascriptDefaults;

// 设置编译选项
jsDefaults.setCompilerOptions({
  target: monaco.languages.typescript.ScriptTarget.ESNext,
  allowNonTsExtensions: true,
  moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
  module: monaco.languages.typescript.ModuleKind.ESNext,
  noEmit: true,
  esModuleInterop: true,
  allowJs: true,
  checkJs: true,
  strict: false,
  noImplicitAny: false,
  strictNullChecks: false,
  allowUnreachableCode: true,
  allowUnusedLabels: true,
  noImplicitReturns: false
});

// 添加类型声明文件
jsDefaults.addExtraLib(
  `
interface Window {
  viewer: any;
  contain: any;
}

interface Console {
  log(...data: any[]): void;
  warn(...data: any[]): void;
  error(...data: any[]): void;
  info(...data: any[]): void;
}

declare const console: Console;
declare const window: Window;
declare const viewer: any;
declare const contain: any;

declare function setTimeout(handler: Function, timeout?: number): number;
declare function clearTimeout(handle: number): void;
declare function setInterval(handler: Function, timeout?: number): number;
declare function clearInterval(handle: number): void;

interface Math {
  PI: number;
  abs(x: number): number;
  max(...values: number[]): number;
  min(...values: number[]): number;
  round(x: number): number;
  ceil(x: number): number;
  floor(x: number): number;
}

declare const Math: Math;
`,
  'ts:global.d.ts'
);

// 初始化编辑器
onMounted(() => {
  editor = monaco.editor.create(container.value, {
    value: props.modelValue,
    language: props.language,
    theme: props.theme,
    fontSize: props.fontSize,
    readOnly: props.readonly,
    automaticLayout: true,
    minimap: {
      enabled: false
    },
    scrollbar: {
      useShadows: false,
      verticalScrollbarSize: 4,
      horizontalScrollbarSize: 4
    },
    tabSize: 2,
    scrollBeyondLastLine: false,
    renderLineHighlight: 'none',
    contextmenu: true,
    quickSuggestions: true,
    suggestOnTriggerCharacters: true,
    wordBasedSuggestions: true,
    parameterHints: {
      enabled: true
    },
    fixedOverflowWidgets: true,
    lineHeight: 20,
    letterSpacing: 0,
    fontFamily: 'Monaco, Menlo, "Ubuntu Mono", Consolas, source-code-pro, monospace',
    fontLigatures: false,
    renderWhitespace: 'none',
    formatOnType: true,
    formatOnPaste: true,
    semanticHighlighting: {
      enabled: true
    },
    inlayHints: {
      enabled: true
    },
    suggest: {
      snippetsPreventQuickSuggestions: false,
      showIcons: true,
      showStatusBar: true,
      preview: true
    }
  });

  // 添加 ResizeObserver 监听
  resizeObserver = new ResizeObserver(() => {
    editor?.layout();
  });
  resizeObserver.observe(container.value);

  // 监听内容变化
  editor.onDidChangeModelContent(() => {
    const value = editor.getValue();
    emit('update:modelValue', value);
    emit('change', value);
  });

  // 监听错误和警告
  monaco.editor.onDidChangeMarkers(([uri]) => {
    if (uri.toString() === editor.getModel()?.uri.toString()) {
      const markers = monaco.editor.getModelMarkers({ resource: uri });
      const errors = markers.filter((marker) => marker.severity === monaco.MarkerSeverity.Error);
      if (errors.length > 0) {
        emit('error', errors);
      }
    }
  });

  // 添加诊断信息监听
  editor.onDidChangeModelDecorations(() => {
    const model = editor.getModel();
    if (!model) return;

    const diagnostics = monaco.editor.getModelMarkers({
      resource: model.uri
    });

    // 过滤出不同类型的诊断信息
    const errors = diagnostics.filter((d) => d.severity === monaco.MarkerSeverity.Error);
    const warnings = diagnostics.filter((d) => d.severity === monaco.MarkerSeverity.Warning);
    const infos = diagnostics.filter((d) => d.severity === monaco.MarkerSeverity.Info);

    // 发出诊断事件
    emit('diagnostics', {
      errors,
      warnings,
      infos,
      all: diagnostics
    });
  });

  // 发出初始化完成事件
  emit('init', editor);
});

// 监听属性变化
watch(
  () => props.modelValue,
  (newVal) => {
    if (editor && newVal !== editor.getValue()) {
      editor.setValue(newVal);
    }
  }
);

watch(
  () => props.language,
  (newVal) => {
    if (editor) {
      monaco.editor.setModelLanguage(editor.getModel(), newVal);
    }
  }
);

watch(
  () => props.theme,
  (newVal) => {
    if (editor) {
      monaco.editor.setTheme(newVal);
    }
  }
);

watch(
  () => props.readonly,
  (newVal) => {
    if (editor) {
      editor.updateOptions({ readOnly: newVal });
    }
  }
);

watch(
  () => props.fontSize,
  (newVal) => {
    if (editor) {
      editor.updateOptions({ fontSize: newVal });
    }
  }
);

// 组件销毁时清理
onBeforeUnmount(() => {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (editor) {
    editor.dispose();
    editor = null;
  }
});

// 暴露编辑器实例和方法
defineExpose({
  getEditor: () => editor,
  focus: () => editor?.focus(),
  setValue: (value) => editor?.setValue(value),
  getValue: () => editor?.getValue(),
  formatDocument: () => {
    editor?.getAction('editor.action.formatDocument').run();
  }
});
</script>

<style lang="scss" scoped>
.monaco-editor-container {
  width: calc(100% - 2px);
  height: 100%;
  border: 1px solid #393a3c;
  border-radius: 4px;
  overflow: hidden;
  background-color: #232630;
  position: relative;

  :deep(.monaco-editor) {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    * {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    .cursor {
      transform: translateX(0) !important;
    }
    .view-line {
      letter-spacing: 0;
      text-align: left;
      font-feature-settings: 'liga' 0, 'calt' 0;
    }
    .monaco-scrollable-element {
      .scrollbar {
        .slider {
          background: rgba(144, 147, 153, 0.3) !important;
          &:hover {
            background: rgba(144, 147, 153, 0.5) !important;
          }
        }
      }
    }
  }
  :deep(.monaco-editor .suggest-widget) {
    z-index: 40 !important;
  }
}
</style>
