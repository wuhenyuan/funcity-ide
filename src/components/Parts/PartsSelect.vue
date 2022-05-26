<template>
  <div
    class="parts-select"
    :style="{
      width: `${selectWidth}px`
    }"
  >
    <el-select v-model="selectValue" size="mini" :popper-append-to-body="false" @change="onChange">
      <el-scrollbar>
        <el-option
          v-for="item in optionArr"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-scrollbar>
    </el-select>
  </div>
</template>
<script>
import { defineComponent, onMounted, ref } from 'vue';

export default defineComponent({
  name: 'PartsSelect',
  props: {
    options: {
      type: Array,
      required: false,
      default: () => [
        { label: '广州', value: '440100' },
        { label: '韶关', value: '440200' },
        { label: '深圳', value: '440300' },
        { label: '珠海', value: '440400' },
        { label: '汕头', value: '440500' },
        { label: '佛山', value: '440600' },
        { label: '江门', value: '440700' },
        { label: '湛江', value: '440800' },
        { label: '茂名', value: '440900' },
        { label: '肇庆', value: '441200' },
        { label: '惠州', value: '441300' },
        { label: '梅州', value: '441400' },
        { label: '汕尾', value: '441500' },
        { label: '河源', value: '441600' },
        { label: '阳江', value: '441700' },
        { label: '清远', value: '441800' },
        { label: '东莞', value: '441900' },
        { label: '中山', value: '442000' },
        { label: '潮州', value: '445100' },
        { label: '揭阳', value: '445200' },
        { label: '云浮', value: '445300' }
      ]
    },
    width: {
      type: Number, // 1-2
      default: () => 1.2
    }
  },
  emits: ['getSelect'],
  setup(props, { emit }) {
    const selectValue = ref('');
    const selectWidth = ref(props.width);
    const optionArr = ref(props.options);
    const getWidth = (value) => {
      selectWidth.value = value.length * 28 + 5;
    };
    const onChange = (value) => {
      emit('getSelect', { value });
      const activeOption = optionArr.value.filter((item) => item.value === value);
      getWidth(activeOption[0].label);
    };
    onMounted(() => {
      selectValue.value = optionArr.value[0] && optionArr.value[0].value;
      const label = optionArr.value[0] && optionArr.value[0].label;
      getWidth(label);
    });

    return { getWidth, selectValue, selectWidth, optionArr, onChange };
  }
});
</script>
<style lang="scss">
.parts-select {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 9999;
  max-width: 500px;
  .el-select {
    text-align: center;
    width: 100%;
    .el-input__inner {
      background: transparent;
      border: none;
      padding: 0 10px 0 2px;
      background: url('@/assets/images/menu/select.png') no-repeat;
      background-size: 100% 100%;
      border-radius: 0;
      font-size: 20px;
      height: 42px;
      line-height: 42px;
      text-align: center;
      color: #ffffff;
      letter-spacing: 4px;
    }
    .el-input__suffix {
      right: 0;
      // top: 0;
      top: -3px;
      line-height: 42px;
      .el-select__caret::before {
        content: '▼';
        font-size: 20px;
        color: #ffffff;
      }
    }
    .el-select__popper {
      overflow: hidden;
      max-height: 250px;
      top: 45px !important;
      background: transparent;
      border: none;
      box-shadow: inset 0 0 16px #0078ff;
      background-image: linear-gradient(
        -45deg,
        rgba(0, 14, 37, 0.35) 0%,
        rgba(0, 14, 37, 0.5) 25%,
        transparent 25%,
        transparent 50%,
        rgba(0, 14, 37, 0.35) 50%,
        rgba(0, 14, 37, 0.35) 75%,
        transparent 75%
      );
      background-size: 8px 8px;
      border-radius: 0;
      .el-popper__arrow {
        display: none;
      }
    }
    .el-select-dropdown,
    .el-scrollbar {
      height: 100%;
      --el-scrollbar-opacity: 1;
      --el-scrollbar-background-color: #0078ff;
      --el-scrollbar-hover-opacity: 1;
      --el-scrollbar-hover-background-color: #0078ff;
      .el-select-dropdown__item {
        color: #42e7fb;
        height: 42px;
        line-height: 42px;
        padding: 0 10px 0 2px;
        font-size: 20px;
        font-weight: 500;
        letter-spacing: 4px;
        position: relative;
        background-color: rgba(0, 0, 0, 0.5);
        &.selected {
          color: #ffffff;
        }
        &:hover,
        &.hover {
          background: transparent;
          color: #ffffff;
        }
        &::after {
          content: '';
          width: 100%;
          height: 1px;
          background-image: linear-gradient(90deg, transparent, #007a8c, transparent);
          position: absolute;
          bottom: 0;
          left: 0;
        }
      }
      .el-select-dropdown__list {
        padding: 0 2px;
      }
      .el-scrollbar__bar.is-vertical {
        width: 2px;
      }
    }
  }
}
</style>
