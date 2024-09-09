<!--
 * @ Author: Your name
 * @ Create Time: 2024-08-26 16:55:22
 * @ Modified by: Your name
 * @ Modified time: 2024-08-28 17:19:38
 * @ Description: 导出
 -->

<template>
  <el-dialog
    :title="state.title"
    class="export-dialog"
    width="30%"
    top="32vh"
    center
    :destroy-on-close="true"
    @close="emit('closeExport')"
  >
    <div class="export-control">
      请选择导出选项：
      <div
        v-for="item in state.exportOption"
        :key="item.value"
        :class="{
          active: state.exportType === item.value,
          isDisabled: item.disabled
        }"
        @click.stop="handleExport(item)"
      >
        {{ item.label }}
        <el-tooltip effect="dark" placement="right" :content="item.tooltip">
          <span>{{ item.remark }}</span>
        </el-tooltip>
      </div>
    </div>
    <slot name="footer">
      <div class="footer">
        <el-checkbox v-model="state.isHiddenLoading">加载时隐藏图标</el-checkbox>
        <div>
          <el-button class="skip" @click="emit('closeExport')">取消</el-button>
          <el-button class="purple" type="primary" @click="exportSubmit"> 确定</el-button>
        </div>
      </div>
    </slot>
  </el-dialog>
</template>

<script setup>
import { defineEmits, reactive, defineProps } from 'vue';
import { getAllCityLayers } from '@/api/build';
import { exportFileJSON, outputExportFile } from '@/utils/file';

const props = defineProps({
  exportData: {
    type: Object
  }
});

const state = reactive({
  title: '导出信息',
  progressTimer: null,
  appInfo: null,
  exportType: 'package',
  versionList: [],
  isSelect: '',
  exportOption: [
    {
      label: '应用文件',
      value: 'package_file',
      remark: '（只包含配置、资源）',
      tooltip: '无需解压，支持导入FunBI平台中',
      disabled: false
    },
    {
      label: '离线应用',
      value: 'package',
      // eslint-disable-next-line sonarjs/no-duplicate-string
      remark: '（包含配置、资源和执行脚本）',
      tooltip: '文件解压后，nginx部署环境替换该文件',
      disabled: false
    },
    {
      label: '本地nginx服务器',
      value: 'package_nginx',
      remark: '（包含配置、资源和执行脚本）',
      tooltip: '文件解压后，可以运行FunBIServer.bat,并按提示操作',
      disabled: false
    },
    {
      label: '客户端exe程序',
      value: 'package_exe',
      remark: '（包含配置、资源和执行脚本）',
      tooltip: '文件解压后，可以直接运行FunBI.exe',
      disabled: false
    }
  ],
  isHiddenLoading: false, // 是否加载时隐藏图标
  importNotifyDom: null
});

const emit = defineEmits(['startExport', 'closeExport']);

const handleExport = (info) => {
  if (state.exportType === info.value || info.disabled) return;
  state.exportType = info.value;
};

const exportSubmit = () => {
  getAllCityLayers(props.exportData.info.exportCityID).then(async (res) => {
    const { environment, layers, maptalksMap } = res.data.result;
    const { exportCityID, exportCityName } = props.exportData.info;
    switch (state.exportType) {
      case 'package_file':
        await exportFileJSON(
          {
            environment,
            layers,
            maptalksMap
          },
          `${exportCityID}.json`
        );
        emit('closeExport');
        break;
      case 'package':
      case 'package_exe':
      case 'package_nginx':
        emit('closeExport');
        await outputExportFile(
          props.exportData.info.exportCityID,
          exportCityName,
          state.exportType
        );
        break;
      default:
        break;
    }
  });
};
</script>

<style lang="scss">
.export-dialog {
  .el-dialog__header {
    text-align: center;
    margin-right: 0;
    border-bottom: 1px solid #3e4049 !important;
    padding: 10px;
    color: #999 !important;
  }
  .el-dialog__body {
    padding-top: 10px;
    .export-control {
      padding-bottom: 10px;
    }
  }

  .export-control {
    color: #999999;
    & > div {
      cursor: pointer;
      position: relative;
      text-indent: 20px;
      height: 30px;
      line-height: 30px;

      &::before {
        content: '';
        width: 8px;
        height: 8px;
        border: 1px solid #999999;
        border-radius: 50%;
        position: absolute;
        left: 5px;
        top: 50%;
        transform: translate(0, -50%);
      }
      &.active {
        color: #ffffff;
      }
      &.active::before {
        background: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
        border-color: #ffffff;
      }
      &.isDisabled {
        cursor: not-allowed;
      }
    }
  }
  .footer {
    display: flex;
    justify-content: space-between;
    padding: 10px 0 0;
    .el-checkbox__input.is-checked + .el-checkbox__label {
      color: #642cff;
    }
    .el-button {
      width: 72px;
      height: 32px;
      border-radius: 4px;
      font-size: 12px;
      color: #fff;
      letter-spacing: 0.2px;
      cursor: pointer;
      border-color: transparent;
    }
    .skip {
      background: hsla(0, 0%, 100%, 0.08);
    }
  }
}
</style>
