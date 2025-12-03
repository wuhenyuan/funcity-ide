<!--
 * @ Author: Your name
 * @ Create Time: 2024-08-26 16:56:29
 * @ Modified by: Your name
 * @ Modified time: 2024-08-28 16:42:21
 * @ Description: 左侧分组
 -->

<template>
  <div class="layout-aside">
    <div class="group-title">城市模板</div>
    <div class="group-content">
      <el-tree
        :data="state.groupList"
        :props="state.treeProps"
        node-key="id"
        :highlight-current="true"
        :current-node-key="state.currentNodeKey"
        @node-click="handleClick"
      >
        <template #default="{ node, data }">
          <div
            class="tree-node-item flex flex-align-center flex-justify-between"
            @mouseleave.stop="handleMouseout(node, data)"
            @mouseenter.stop="handleMouseover(node, data)"
          >
            <span
              :class="`fs-12 iconfont  ${
                node.expanded ? 'iconfont-folder-open' : 'iconfont-folder-close'
              }`"
            ></span>
            <el-input
              v-if="data.id === state.activeEditingGroup.id"
              v-model="state.activeEditingGroup.name"
              class="el-tree-node__label"
              @blur="updateGroup()"
            ></el-input>
            <span v-else class="el-tree-node__label">{{ node.label }}</span>
            <div class="node-info">
              <template v-if="state.mouseItem === data.id && !state.activeEditingGroup">
                <span
                  class="iconfont iconfont-bianji"
                  title="编辑"
                  @click.stop="handleClickControl('edit', node, data)"
                ></span>
                <span
                  class="iconfont iconfont-shanchu"
                  title="删除"
                  @click.stop="handleClickControl('delete', node, data)"
                ></span>
              </template>
              <template v-else>
                <span v-if="!data.children" class="node-info-list el-tree-node__count">
                  {{ data.count }}
                </span>
                <span
                  v-else
                  class="node-info-list iconfont iconfont-tianjia fs-12"
                  @click.stop="handleClickControl('add', node, data)"
                ></span>
              </template>
            </div>
          </div>
        </template>
      </el-tree>
    </div>
  </div>
  <el-dialog
    v-model="state.addGroup.visible"
    title="新建分组"
    class="add-group-dialog common-dialog"
  >
    <el-form-item label="分组名称：">
      <ft-input v-model="state.addGroup.name" placeholder="请输入分组名称"></ft-input>
    </el-form-item>
    <div class="dialog-footer">
      <el-button @click="state.addGroup.visible = false">取消</el-button>
      <el-button type="primary" @click="handleClickControl('addGroup')">保存</el-button>
    </div>
  </el-dialog>
</template>

<script setup>
import { onMounted, reactive, defineEmits, watch, defineProps } from 'vue';
import { getCityGroupList, cityGroupAdd, cityGroupDelete, cityGroupUpadte } from '@/api/display';
import { ElMessage, ElMessageBox } from 'element-plus';
import { getActive } from '@/utils/auth';
import { useStore } from 'vuex';

const props = defineProps({
  update: {
    type: Number,
    default: 0
  }
});
const emit = defineEmits(['click']);
const store = useStore();
const state = reactive({
  mouseItem: null,
  addGroup: {
    visible: false,
    name: ''
  },
  treeProps: {
    label: 'name',
    children: 'children'
  },
  currentNodeKey: -2,
  groupList: [
    { name: '全部场景', id: -2, count: 0 },
    { name: '场景分组', id: -1, count: 0, children: [] },
    { name: '未分组', id: 0, count: 0 }
  ],
  activeEditingGroup: ''
});

const loadCityGroupList = () => {
  getCityGroupList()
    .then((res) => {
      const { code, result } = res.data;
      if (code !== 200) return;
      state.groupList[0].count = result.allCount;
      state.groupList[1].children = [...result.list];
      state.groupList[2].count = result.unCount;
      store.commit('updateActiveField', {
        fields: ['groupList'],
        values: [result.list]
      });
    })
    .catch((error) => {
      ElMessage.error('加载数据失败，请稍后再试');
      console.error(error);
    });
};

const handleClick = (node) => {
  if (state.currentNodeKey === node.id) return;
  state.currentNodeKey = node.id;
  emit('click', node);
};
const handleMouseout = () => {
  state.mouseItem = null;
};
const handleMouseover = (node, data) => {
  if (node.level !== 1) {
    state.mouseItem = data.id;
  }
};
// 更新分组名称
const updateGroup = () => {
  cityGroupUpadte({
    id: state.activeEditingGroup.id,
    name: state.activeEditingGroup.name
  }).then((res) => {
    const { code } = res.data;
    if (code === 200) {
      loadCityGroupList();
      state.activeEditingGroup = '';
      ElMessage.success('更新成功');
    } else {
      ElMessage.error('更新失败，请稍后再试');
    }
  });
};
const addGroup = () => {
  cityGroupAdd({
    name: state.addGroup.name,
    orgId: getActive('userInfo').id,
    parentId: -1
  })
    .then((res) => {
      const { code } = res.data;
      if (code === 200) {
        loadCityGroupList();
        state.addGroup.visible = false;
      } else {
        ElMessage.error('添加失败，请稍后再试');
      }
    })
    .catch((error) => {
      ElMessage.error('添加失败，请稍后再试');
      console.error(error);
    });
};
const deleteGroup = (node, data) => {
  if (node && data.id)
    ElMessageBox.confirm(
      `确定删除分组【${node.label}】?该分组下的文件、数据等将会被删除，该操作不可逆，是否确认删除?`,
      '提示',
      {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
      }
    ).then(() => {
      cityGroupDelete(data.id).then((res) => {
        if (res.data.code === 200) {
          loadCityGroupList();
          state.currentNodeKey = -2;
          emit('click', state.groupList[0]);
        } else {
          ElMessage.error('删除失败，请稍后再试');
        }
      });
    });
};
const handleClickControl = (type, node, data) => {
  switch (type) {
    case 'add':
      state.addGroup.visible = true;
      break;
    case 'addGroup':
      addGroup();
      break;
    case 'edit':
      state.activeEditingGroup = data;
      break;
    case 'delete':
      deleteGroup(node, data);
      break;
    default:
      break;
  }
};

watch(
  () => props.update,
  () => {
    loadCityGroupList();
  }
);
onMounted(() => {
  loadCityGroupList();
});
</script>

<style lang="scss" scoped>
:deep(.el-tree) {
  .el-tree-node__content {
    height: 36px;
  }
  .tree-node-item {
    width: 100%;
    height: 100%;
    .iconfont {
      font-size: 12px;
    }
  }
  .el-tree-node__label {
    color: #bfbfbf !important;
    padding-left: 4px;
  }
  .is-current .el-tree-node__label {
    color: var(--ft-color-white) !important;
  }
  .el-input {
    background-color: var(--panel-bg-color);
  }
  .node-info {
    margin-left: auto;
    padding-right: 13px;
    font-size: 12px;
    .iconfont {
      padding-left: 6px;
    }
  }
}
.layout-aside {
  width: 260px !important;
  height: 100%;
  border-right: 1px solid var(--ft-color-black);
  background-size: 100% 100%;
  background-image: url('@img/bg/left_list_bg.png');
  background-repeat: no-repeat;
  .group-title {
    height: 40px;
    line-height: 40px;
    background: #292b38;
    text-align: center;
    color: var(--ft-color-white);
    font-size: 14px;
    font-family: AlibabaPuHuiTiR;
  }
}
</style>
