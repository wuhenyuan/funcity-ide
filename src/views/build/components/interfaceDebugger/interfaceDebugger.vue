<template>
  <div class="interface-debugger">
    <el-drawer
      v-model="state.drawerShow"
      :modal="false"
      :modal-append-to-body="false"
      :close-on-click-modal="false"
      :before-close="handleClose"
      :show-close="true"
      size="780px"
      direction="ltr"
      custom-class="interface-debugger-drawer"
      @open="openDrawer"
    >
      <template #header>
        <div class="flex flex-align-center debugger-title">
          <div>接口调试器</div>
          <div class="btn-list flex">
            <div
              :class="`debugger-btn ${testType === 'single' ? 'active' : ''}`"
              @click="handleTestTypeChange('single')"
            >
              单体测试
            </div>
            <div
              :class="`debugger-btn ${testType === 'synthesis' ? 'active' : ''}`"
              @click="handleTestTypeChange('synthesis')"
            >
              综合测试
            </div>
          </div>
        </div>
      </template>
      <div class="interface-debugger-container flex">
        <div class="option-tabs">
          <el-tabs v-if="testType === 'single'" v-model="activeName" :stretch="true">
            <!-- 场景对象 图层对象 全局控制 -->
            <el-tab-pane
              v-for="({ label, list }, index) in state.interfaceTree"
              :key="index"
              :label="label"
              :name="index"
            >
              <!-- 场景列表 -->
              <ft-collapse-item
                v-if="index === 0"
                v-model:disabled="contain.sceneObjListShow"
                title="场景"
                switch-show
                class="scene-collapse"
              >
                <!-- 新增场景列表渲染，移除多余的滚动容器 -->
                <div class="scene-list-container">
                  <div
                    v-for="(scene, idx) in state.sceneLayerList"
                    :key="idx"
                    class="scene-item"
                    :class="{ 'scene-item-active': selectedSceneIndex === idx }"
                    @click="handleSceneClick(scene, idx)"
                  >
                    <div class="scene-item-content">
                      <span class="scene-name">{{ scene.name }}</span>
                      <div v-show="selectedSceneIndex === idx" class="scene-operations">
                        <i
                          :class="[scene.visible ? 'iconfont-yanjing' : 'iconfont-biyanjing']"
                          @click.stop="toggleSceneVisibility(scene, idx)"
                        ></i>
                      </div>
                    </div>
                  </div>
                </div>
              </ft-collapse-item>
              <!-- 操作列表 -->
              <div class="collapse-list">
                <!-- tab下的操作总览 -->
                <ft-collapse-item
                  v-for="({ label, detail }, index) in list"
                  :key="index"
                  :title="label"
                  :name="label"
                >
                  <div class="collapse-item">
                    <!-- 具体操作 -->
                    <div
                      v-for="({ label, value }, detailIndex) in detail"
                      :key="detailIndex"
                      class="collapse-item-detail fs-12"
                      :class="{
                        highlight: lastIndexList[0] === index && lastIndexList[1] === detailIndex
                      }"
                      :label="label"
                      @click="handleClick(label, value, [index, detailIndex])"
                    >
                      {{ label }}
                    </div>
                  </div>
                </ft-collapse-item>
              </div>
            </el-tab-pane>
          </el-tabs>
          <div v-else class="synthesis-container">
            <div class="synthesis-list">
              <div
                v-for="(item, index) in testList"
                :key="item"
                :class="`synthesis-item ${activeTest === item.label ? 'active' : ''}`"
                @click="handleTest('select', item)"
              >
                <el-input
                  v-if="editTest === item.label"
                  :ref="`testNameInput${index}`"
                  v-model="newTestName"
                  @click="handleStop"
                  @change="handleBtnClickByType('renameEnd', item, index)"
                  @blur="editTest = ''"
                />
                <span v-else>{{ item.label }}</span>
                <div v-if="editTest !== item.label" class="synthesis-operation">
                  <i
                    class="iconfont-bianji"
                    @click.stop="handleBtnClickByType('renameStart', item, index)"
                  />
                  <i class="iconfont-shanchu1" @click.stop="handleTest('delete', item)" />
                </div>
              </div>
            </div>
            <div class="synthesis-new" @click="handleTest('add')">
              <i class="iconfont-tianjia"></i>
              添加综合测试项
            </div>
          </div>
        </div>
        <!-- 代码块及其日志 -->
        <div class="code">
          <div class="code-box flex flex-center-between">
            <span class="code-title fs-14">{{ codeDetailTitle }}</span>
            <div class="flex fs-14">
              <div class="code-btn" @click="handleBtnClickByType('execute')">执行</div>
              <div class="code-btn" @click="handleBtnClickByType('renew')">恢复</div>
              <div
                v-if="testType === 'single'"
                class="code-btn"
                @click="handleBtnClickByType('add')"
              >
                <i class="iconfont-tianjia"></i>
                添加至综合测试
              </div>
              <div v-else class="code-btn" @click="handleBtnClickByType('save')">保存</div>
            </div>
          </div>
          <!-- 代码块 -->
          <div class="code-editor-container">
            <div v-if="testType === 'synthesis' && !activeTest" class="code-editor-mask">
              <h2>请选择综合测试</h2>
            </div>
            <ft-monaco-editor
              v-show="!(testType === 'synthesis' && !activeTest)"
              v-model="code"
              :height="500"
            />
          </div>
          <!-- 事件日志 -->
          <div class="code-event-log-container">
            <div class="code-event-log-box flex flex-center-between">
              <span class="code-event-log-title fs-14">事件日志</span>
              <div class="flex fs-14">
                <div class="code-btn" @click="handleBtnClickByType('clear')">清空</div>
              </div>
            </div>
            <!-- 日志内容列表 -->
            <div class="code-event-log-list">
              <div
                v-for="(item, index) in contain.eventLog"
                :key="index"
                class="code-event-log-item"
              >
                <div class="code-log-time fs-14">{{ item.time }}</div>
                <pre class="log-content">{{ item.detail }}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-drawer>
    <!-- 添加综合测试选择对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="添加至综合测试"
      width="500px"
      :modal="true"
      :close-on-click-modal="false"
      custom-class="synthesis-dialog"
    >
      <div class="synthesis-select">
        <div class="select-title">测试项列表：</div>
        <div class="select-list">
          <div
            class="select-item"
            :class="{ active: selectedTest === 'new' }"
            @click="handleSelectTest({ label: 'new' })"
          >
            创建空白测试项
          </div>
          <div
            v-for="item in testList"
            :key="item.label"
            :class="['select-item', { active: selectedTest === item.label }]"
            @click="handleSelectTest(item)"
          >
            {{ item.label }}
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleAddToTest">添加</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { defineEmits, defineProps, inject, reactive, ref, watch } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import interfaceTree from '@/views/build/components/interfaceDebugger/interfaceTree';
import { useStore } from 'vuex';
import { addSceneTest, deleteSceneTest, getSceneTestList, updateSceneTest } from '@/api/visual';
import { formatDate, handleFunction } from '@/utils/util';

const props = defineProps({
  drawerShow: {
    type: Boolean,
    default: false
  }
});

const testType = ref('single');
const activeName = ref(0);
const code = ref('');
const originalCode = ref('');
const codeDetailTitle = ref('代码块');
const activeTest = ref('');
const editTest = ref('');
const newTestName = ref('');
const lastIndexList = ref([]);
const testNameInput = ref(null);
const selectedSceneIndex = ref(null);
const state = reactive({
  drawerShow: false,
  sceneLayerList: [],
  interfaceTree: interfaceTree(),
  isClosingFromHandleClose: false
});

const store = useStore();

// 包含多个相关数据的状态对象
const contain = reactive({
  sceneObjListShow: true,
  mapNav: [],
  eventLog: [],
  sceneInstance: inject('fteEditor'),
  log(res) {
    const time = formatDate();
    this.eventLog.unshift({ time, detail: JSON.stringify(res.log, null, 2) });
  }
});

// 测试列表数据
const testList = ref([]);

// 修改关闭事件处理
const emit = defineEmits(['closeDrawer']);

// 添加新的响应式变量
const dialogVisible = ref(false);

// 获取综合测试列表
const fetchTestList = async () => {
  try {
    const { sceneId } = store.state.active;
    const res = await getSceneTestList(sceneId, 'city');
    if (res?.data) {
      testList.value = res.data.result.map((item) => ({
        label: item.name,
        id: item.id,
        value: item.code || '',
        content: item.content || ''
      }));
    }
  } catch (error) {
    console.error('获取测试列表失败:', error);
  }
};

const openDrawer = () => {
  // 重置场景列表数据
  state.sceneLayerList = [];

  // 获取场景数据
  if (window.viewer && window.viewer.funcity && window.viewer.funcity.layersConfig) {
    const layers = window.viewer.funcity.layersConfig.filter((item) => item.name === '我的数据');
    if (layers && layers.length > 0 && layers[0].layers) {
      // 解析场景数据并添加visible属性
      state.sceneLayerList = layers[0].layers.map((item) => {
        const sceneData = typeof item === 'string' ? JSON.parse(item) : item;
        return {
          ...sceneData,
          visible: sceneData.visible !== false // 默认可见
        };
      });
    }
  }

  // 移除自动选中第一个场景的逻辑
  selectedSceneIndex.value = null;
};

const handleClose = () => {
  state.isClosingFromHandleClose = true;
  state.drawerShow = false;
  // 重置所有状态
  testType.value = 'single';
  activeName.value = 0;
  code.value = '';
  originalCode.value = '';
  codeDetailTitle.value = '代码块';
  activeTest.value = '';
  editTest.value = '';
  newTestName.value = '';
  lastIndexList.value = [];
  contain.eventLog = [];

  emit('closeDrawer', { closeMenu: true });
};

// 重置测试状态
const resetTestState = () => {
  activeTest.value = '';
  code.value = '';
  originalCode.value = '';
  codeDetailTitle.value = '代码块';
  lastIndexList.value = [];
  editTest.value = '';
  newTestName.value = '';
};

// 处理测试类型切换
const handleTestTypeChange = (type) => {
  testType.value = type;
  resetTestState();
  // 切换到综合测试时获取列表
  if (type === 'synthesis') {
    fetchTestList();
  }
};

const selectedTest = ref('');

// 处理弹窗中的测试项选择
const handleSelectTest = (item) => {
  selectedTest.value = item.label;
};

// 监听 tab 切换
watch(
  () => activeName.value,
  () => {
    // 重置代码相关状态
    code.value = '';
    originalCode.value = '';
    codeDetailTitle.value = '代码块';
    lastIndexList.value = [];
  }
);

const handleClick = (label, value, indexList) => {
  lastIndexList.value = indexList;
  codeDetailTitle.value = label;
  code.value = value;
  originalCode.value = value;

  // 如果有选中的场景，更新代码中的 index 字段
  if (selectedSceneIndex.value !== null && state.sceneLayerList.length > 0) {
    const selectedScene = state.sceneLayerList[selectedSceneIndex.value];
    if (selectedScene) {
      const newCode = value.replace(
        /index:\s*['"]?[^,\n\r}]*['"]?/g,
        `index: '${selectedScene.id || selectedScene.name}'`
      );
      if (newCode !== value) {
        code.value = newCode;
        originalCode.value = newCode;
      }
    }
  }
};

const handleStop = (e) => {
  e.stopPropagation();
};

// 处理删除测试项
const handleDeleteTest = async (item) => {
  try {
    await deleteSceneTest({ id: item.id });
    ElMessage.success('删除成功');
    // 重新获取列表
    await fetchTestList();
    // 清空选中状态
    if (activeTest.value === item.label) {
      activeTest.value = '';
      code.value = '';
    }
  } catch (error) {
    console.error('删除失败:', error);
    ElMessage.error('删除失败');
  }
};

// 处理添加测试项
const handleAddTest = async () => {
  try {
    const { sceneId } = store.state.active;
    const userId = store.state.active.infoByApplication.userInfo.id;
    await addSceneTest({
      sceneId,
      name: '',
      code: '',
      content: '',
      userId
    });
    ElMessage.success('添加成功');
    await fetchTestList();
    // 选中新添加的项
    const newItem = testList.value[testList.value.length - 1];
    if (newItem) {
      activeTest.value = newItem.label;
      code.value = '';
    }
  } catch (error) {
    console.error('添加失败:', error);
    ElMessage.error('添加失败');
  }
};

const handleTest = (type, item) => {
  switch (type) {
    case 'select':
      activeTest.value = item.label;
      code.value = item.content || item.value;
      originalCode.value = item.content || item.value;
      break;
    case 'delete':
      ElMessageBox.confirm('确认删除该测试项？', '提示', {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning'
      })
        .then(() => {
          handleDeleteTest(item);
        })
        .catch(() => {});
      break;
    case 'add':
      handleAddTest();
      break;
    default:
      break;
  }
};

// 更新测试项
const handleUpdateTest = async (item, newData) => {
  try {
    await updateSceneTest({
      id: item.id,
      name: newData.name || item.label,
      content: newData.code || item.code,
      type: 'city'
    });
    ElMessage.success('更新成功');
    await fetchTestList();
  } catch (error) {
    console.error('更新失败:', error);
    ElMessage.error('更新失败');
  }
};

// 处理按钮点击事件
const handleExecute = () => {
  try {
    handleFunction(`(
      function(contain) {
        const console = contain;
        const sceneInstance = contain.sceneInstance;
        ${code.value}
      })`)(contain);
  } catch (error) {
    console.log('executeError:', error);
    contain.log({ log: 'error' });
  }
};

const handleRenew = () => {
  if (originalCode.value) {
    code.value = originalCode.value;
  }
};

const handleAdd = () => {
  if (!code.value) {
    ElMessage.warning('请先编写代码');
    return;
  }
  dialogVisible.value = true;
};

const handleSave = () => {
  if (!activeTest.value) {
    ElMessage.warning('请先选择测试项');
    return;
  }
  const testIndex = testList.value.findIndex((test) => test.label === activeTest.value);
  if (testIndex > -1) {
    testList.value[testIndex].value = code.value;
    handleUpdateTest(testList.value[testIndex], {
      code: code.value,
      content: code.value
    });
    originalCode.value = code.value;
  }
};

const handleRenameStart = (item, index) => {
  editTest.value = item.label;
  newTestName.value = item.label;
  setTimeout(() => {
    testNameInput.value?.[index]?.focus();
  });
};

const handleRenameEnd = (item, index) => {
  // 检查是否有重名
  const isDuplicate = testList.value.some(
    (test) => test.label === newTestName.value && test.label !== item.label
  );
  if (isDuplicate) {
    ElMessage.warning('综合测试项命名重复，请修改');
    return;
  }
  if (newTestName.value) {
    const currentTest = testList.value[index];
    handleUpdateTest(currentTest, { name: newTestName.value });
    if (activeTest.value === item.label) {
      activeTest.value = newTestName.value;
    }
  }
  editTest.value = '';
  newTestName.value = '';
};

// eslint-disable-next-line sonarjs/cognitive-complexity
const handleBtnClickByType = (type, item, index) => {
  if (
    testType.value === 'synthesis' &&
    !activeTest.value &&
    ['renew', 'save', 'execute'].includes(type)
  ) {
    ElMessage.warning('请选择综合测试项');
    return;
  }
  const actionMap = {
    execute: handleExecute,
    renew: handleRenew,
    add: handleAdd,
    save: handleSave,
    clear: () => {
      contain.eventLog = [];
    },
    renameStart: () => handleRenameStart(item, index),
    renameEnd: () => handleRenameEnd(item, index)
  };
  const action = actionMap[type];
  if (action) {
    action();
  }
};

watch(
  () => props.drawerShow,
  (newVal) => {
    state.drawerShow = newVal;
    if (!newVal) {
      if (state.isClosingFromHandleClose) {
        state.isClosingFromHandleClose = false;
        return;
      }
      // 如果抽屉被关闭，重置所有状态
      testType.value = 'single';
      activeName.value = 0;
      code.value = '';
      originalCode.value = '';
      codeDetailTitle.value = '代码块';
      activeTest.value = '';
      editTest.value = '';
      newTestName.value = '';
      lastIndexList.value = [];
      contain.eventLog = [];
      // 清除顶部菜单的激活状态
      store.commit('updateActiveField', {
        fields: ['menu', 'activeHead'],
        values: [null, '']
      });
      emit('closeDrawer', { closeMenu: true });
    }
    if (newVal && testType.value === 'synthesis') {
      fetchTestList();
    }
  }
);

// 处理添加到测试
const handleAddToTest = async () => {
  if (!selectedTest.value) {
    ElMessage.warning('请选择测试项');
    return;
  }
  try {
    const { sceneId } = store.state.active;
    const userId = store.state.active.infoByApplication.userInfo.id;
    // 如果选择创建新项
    if (selectedTest.value === 'new') {
      await addSceneTest({
        sceneId,
        name: '',
        code: code.value,
        content: code.value,
        userId
      });
      ElMessage.success('添加成功');
    } else {
      // 如果选择已有项，更新其代码
      const currentTest = testList.value.find((test) => test.label === selectedTest.value);
      if (currentTest) {
        await handleUpdateTest(currentTest, { code: code.value, content: code.value });
      }
    }
    await fetchTestList();
    // 切换到综合测试并选中新添加/更新的项
    testType.value = 'synthesis';
    if (selectedTest.value === 'new') {
      // 选中最新添加的项
      const newTest = testList.value[testList.value.length - 1];
      if (newTest) {
        activeTest.value = newTest.label;
      }
    } else {
      activeTest.value = selectedTest.value;
    }
    dialogVisible.value = false;
    selectedTest.value = '';
  } catch (error) {
    console.error('操作失败:', error);
    ElMessage.error('操作失败');
  }
};

const handleSceneClick = (scene, idx) => {
  // 如果点击的是当前选中的场景，则取消选中
  if (selectedSceneIndex.value === idx) {
    selectedSceneIndex.value = null;
    return;
  }
  // 设置选中索引
  selectedSceneIndex.value = idx;
  // 更新代码中的 index 字段
  if (code.value) {
    const newCode = code.value.replace(
      /index:\s*['"]?[^,\n\r}]*['"]?/g,
      `index: '${scene.id || scene.name}'`
    );
    if (newCode !== code.value) {
      code.value = newCode;
      // 如果是在综合测试模式下，同时更新原始代码
      if (testType.value === 'synthesis') {
        originalCode.value = newCode;
      }
    }
  }
  if (contain.sceneInstance) {
    contain.sceneInstance.communication(
      'getLayerInfo',
      {
        index: scene.id || scene.name
      },
      (result) => {
        contain.log({ log: result });
      }
    );
  }
};

const toggleSceneVisibility = (scene, idx) => {
  state.sceneLayerList[idx].visible = !scene.visible;
  if (contain.sceneInstance) {
    contain.sceneInstance.communication('switchLayer', {
      list: [{ ...scene, enable: state.sceneLayerList[idx].visible }]
    });
  }
};
</script>

<style lang="scss" scoped>
.interface-debugger {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  z-index: 2000;
  :deep(.el-overlay) {
    pointer-events: auto;
  }
  :deep(.el-drawer__wrapper) {
    position: absolute;
    top: 0;
    left: 0;
    width: 780px !important;
    height: 100%;
    pointer-events: auto;
    background: transparent;
  }
  :deep(.el-drawer).ltr {
    position: absolute;
    width: 780px !important;
    border-right: 1px solid var(--ft-color-black);
    background: #232630;
    pointer-events: auto;
  }
  :deep(.interface-debugger-drawer) {
    background: transparent;
    box-shadow: none;
    .el-drawer__body {
      background: #232630;
      height: 100%;
      box-shadow: -2px 0 8px rgba(0, 0, 0, 0.15);
    }
  }
  :deep(.el-drawer__header) {
    margin: 0;
    padding: 15px 20px;
    background: #232630;
    color: var(--ft-color-white);
    .el-drawer__close-btn {
      color: var(--ft-color-white);

      &:hover {
        color: #642cff;
      }
    }
  }
  :deep(.el-drawer__body) {
    padding: 0 !important;
  }
  .debugger-title {
    display: flex;
    align-items: center;
    .btn-list {
      margin-left: 175px;
      font-size: 14px;
      .debugger-btn {
        padding: 5px 10px;
        margin: 0 5px;
        border-radius: 4px;
        cursor: pointer;
        color: #b4b7c1;
        background: #383b47;
        user-select: none;
        &.active {
          color: var(--ft-color-white);
          background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
        }
      }
    }
  }
  .interface-debugger-container {
    height: 100%;
    display: flex;
    overflow: hidden;
    .option-tabs {
      width: 280px;
      background: #232630;
      height: 100%;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      :deep(.el-tabs__header) {
        margin: 0;
        flex-shrink: 0;
        .el-tabs__active-bar {
          background-color: transparent;
        }
        .el-tabs__item {
          padding: 0;
          border: none;
          height: 30px;
          line-height: 30px;
          color: #b4b7c1;
          background-color: #383b47;
          border-radius: 5px 5px 0 0;
          border-bottom: 2px solid #642cff !important;

          &.is-active {
            color: var(--ft-color-white);
            background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
          }
        }
      }
      :deep(.el-tabs__content) {
        height: 100%;
        overflow: hidden;
        .el-tab-pane {
          height: 100%;
          overflow-y: auto;

          :deep(.ft-collapse-item) {
            margin-bottom: 8px;

            .ft-collapse-item__wrap,
            .ft-collapse-item__content,
            .el-collapse-item__wrap,
            .el-collapse-item__content {
              overflow: visible;
            }

            .ft-collapse-item__content {
              padding-bottom: 0;
            }
          }

          :deep(.el-collapse),
          :deep(.ft-collapse) {
            border: none;
            overflow: visible;

            .el-collapse-item__wrap,
            .ft-collapse-item__wrap {
              overflow: visible;

              .el-collapse-item__content,
              .ft-collapse-item__content {
                padding: 0;
                overflow: visible;
                max-height: none;
              }
            }
          }
        }
      }

      .collapse-list {
        height: auto;
        max-height: none;
        overflow-y: auto;
        padding-bottom: 30px;
        .collapse-item-detail {
          text-align: left;
          box-sizing: border-box;
          padding-left: 16px;
          margin-bottom: 8px;
          cursor: pointer;
          color: #bfbfbf;
          margin-left: 1px;
          &:first-child {
            margin-top: 2px;
          }
          &:hover {
            color: var(--ft-color-white);
            background: #383b47;
          }
          &.highlight {
            color: var(--ft-color-white);
            background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
          }
        }
      }
      .synthesis-container {
        height: 100%;
        overflow-y: auto;
        padding: 10px;
        .synthesis-list {
          overflow-y: auto;
          font-size: 12px;
          .synthesis-item {
            margin-bottom: 4px;
            border-radius: 4px;
            cursor: pointer;
            color: #b4b7c1;
            background: #313239;
            display: flex;
            justify-content: space-between;
            align-items: center;
            // 编辑状态
            &:has(.el-input) {
              padding: 3px 10px;
              .el-input {
                --el-input-height: 24px;
              }
            }
            // 非编辑状态
            &:not(:has(.el-input)) {
              padding: 4px 10px;
            }
            &:hover {
              background: #383b47;
            }
            &.active {
              color: var(--ft-color-white);
              background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
            }
            .synthesis-operation {
              display: none;
              i {
                font-size: 14px;
                margin-left: 8px;
                cursor: pointer;
                &:hover {
                  color: var(--ft-color-white);
                }
              }
            }
            &:hover .synthesis-operation {
              display: flex;
            }
          }
        }
        .synthesis-new {
          font-size: 12px;
          margin: 10px auto 0;
          padding: 0 10px;
          border-radius: 4px;
          cursor: pointer;
          color: #b4b7c1;
          background-color: rgba(55, 58, 71, 0.8);
          display: flex;
          align-items: center;
          width: fit-content;
          height: 25px;
          line-height: 25px;
          user-select: none;
          i {
            font-size: 14px;
            margin-right: 6px;
          }
          &:hover {
            color: var(--ft-color-white);
            background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
          }
        }
      }
    }
    .code {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #232630;
      overflow: hidden;
      .code-title {
        color: #bfbfbf;
        padding-left: 16px;
      }
      .code-box {
        flex-shrink: 0;
        height: 29px;
        .code-btn {
          width: fit-content;
          padding: 0 10px;
          height: 25px;
          line-height: 25px;
          color: #b4b7c1;
          text-align: center;
          background-color: rgba(55, 58, 71, 0.8);
          border-radius: 5px;
          margin-right: 12px;
          cursor: pointer;
          user-select: none;
          &:hover {
            color: var(--ft-color-white);
            background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
          }
        }
      }
      .code-editor-container {
        flex-shrink: 0;
        width: 500px;
        margin: 0;
        position: relative;
        height: 500px;
      }
      .code-event-log-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        border-top: 1px solid #393a3c;
        overflow: hidden;
        border-left: 1px solid #393a3c;
        .code-event-log-box {
          flex-shrink: 0;
          height: 40px;
          padding: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          .code-event-log-title {
            color: #bfbfbf;
            padding-left: 16px;
          }
          .code-btn {
            width: fit-content;
            padding: 0 10px;
            height: 25px;
            line-height: 25px;
            color: #b4b7c1;
            text-align: center;
            background-color: rgba(55, 58, 71, 0.8);
            border-radius: 5px;
            margin-right: 12px;
            cursor: pointer;
            user-select: none;
            &:hover {
              color: var(--ft-color-white);
              background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
            }
          }
        }
        .code-event-log-list {
          flex: 1;
          text-align: left;
          overflow-y: auto;
          padding: 0;
          .code-event-log-item {
            padding: 10px 20px;
            background-color: #1a1e27;
            border-bottom: 1px solid #3a3a3a;
            .code-log-time {
              color: #b4b7c1;
              margin-bottom: 5px;
            }
            .log-content {
              margin: 0;
              padding: 0;
              color: #b4b7c1;
              font-family: monospace;
              white-space: pre-wrap;
              word-break: break-all;
              line-height: 1.5;
              font-size: 12px;
              background-color: transparent;
            }
          }
        }
      }
    }
  }
}
.code-editor-mask {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100%;
  text-align: center;
  background-color: rgba(166, 176, 204, 0.2);
  h2 {
    position: absolute;
    top: 50%;
    left: 50%;
    -webkit-transform: translate(-50%, -50%);
    transform: translate(-50%, -50%);
    letter-spacing: 5px;
    color: #bfbfbf;
  }
}
::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
::-webkit-scrollbar-thumb {
  background: rgba(144, 147, 153, 0.3);
  border-radius: 2px;
  &:hover {
    background: rgba(144, 147, 153, 0.5);
  }
}
::-webkit-scrollbar-track {
  background: transparent;
}
:deep(.el-dialog) {
  border: 1px solid #393a3c;
  .el-dialog__header {
    background: #232630;
    margin: 0;
    padding: 15px 20px !important;
    border-bottom: 1px solid #393a3c !important;
    .el-dialog__title {
      color: var(--ft-color-white) !important;
      font-size: 16px;
    }
    .el-dialog__headerbtn {
      .el-dialog__close {
        color: var(--ft-color-white);
      }
    }
  }
  .el-dialog__body {
    background: #232630;
    padding: 10px 20px;
    .synthesis-select {
      .select-title {
        color: #606266;
        font-size: 12px;
        margin-bottom: 10px;
        text-align: left;
      }
      .select-list {
        max-height: 294px;
        overflow-y: auto;
        height: 250px;
        border: 1px solid #393a3c;
        padding: 10px 0;
        .select-item {
          padding: 8px 10px;
          margin-bottom: 4px;
          cursor: pointer;
          color: #b4b7c1;
          background: #383b47;
          font-size: 12px;
          text-align: left;
          user-select: none;
          &:hover {
            background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
            color: var(--ft-color-white);
          }
          &.active {
            color: var(--ft-color-white);
            background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
          }
          &.new-item {
            display: flex;
            align-items: center;
            background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
            color: var(--ft-color-white);
            margin-bottom: 0;
            i {
              font-size: 14px;
              margin-right: 6px;
            }
          }
        }
      }
    }
  }
  .el-dialog__footer {
    background: #232630;
    padding: 10px 20px;
    .el-button {
      background: #383b47;
      border: none;
      color: #b4b7c1;
      border-radius: 4px;
      &.el-button--primary {
        color: var(--ft-color-white);
        background: #642cff;
        &:hover {
          opacity: 0.8;
        }
      }
    }
  }
}
.scene-list-container {
  width: 100%;
  overflow: visible;
  padding: 2px 0 2px 2px;

  .scene-item {
    height: 32px;
    padding: 0 12px;
    margin-bottom: 4px;
    color: #b4b7c1;
    cursor: pointer;
    transition: background 0.3s ease;
    &:not(.scene-item-active):hover {
      background: #383b47;
    }

    &-active {
      color: var(--ft-color-white);
      background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
    }

    &-content {
      height: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .scene-name {
        font-size: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .scene-operations {
        display: flex;
        align-items: center;

        i {
          font-size: 14px;
          cursor: pointer;
          color: var(--ft-color-white);
          opacity: 0.8;
          transition: opacity 0.3s ease;

          &:hover {
            opacity: 1;
          }
        }
      }
    }
  }
}

// 添加场景折叠面板的样式
:deep(.scene-collapse) {
  .ft-collapse-item__content {
    padding: 10px 0 !important;
  }
}
</style>
