<!--
 * @Author: Su
 * @Date: 2023-11-27 16:39:39
 * @LastEditTime: 2024-10-11 11:18:16
 * @LastEditors: aoyaZY 3284002331@qq.com
 * @Description: 图层设置
 * @FilePath: \funcity-ide\src\views\build\components\layerConfig.vue
-->
<template>
  <div class="layer-config">
    <el-form-item label="图层名称">
      <ft-input
        :disabled="state.isSceneStatus || state.data.area || state.data.type === 'TileLayer'"
        v-model="state.data.name"
        @change="handleChange('name', state.data.name)"
      />
    </el-form-item>
    <!-- <template v-if="state.data.name"> -->
    <!-- 场景状态时，隐藏右侧编辑面板 -->
    <template v-if="!state.isSceneStatus && state.data.rightSideOptions">
      <template
        v-if="
          state.data.areaCode &&
          store.state.active.needRole === 'vip' &&
          state.roleName === '免费版'
        "
      >
        <div class="role-lock">
          <img class="role-img" src="@/assets/images/expired-needVIP.png" alt="" />
          <p>场景中应用了VIP效果模板 该功能无法使用</p>
          <div class="role-button">
            <el-button class="purple getRole" type="primary" @click="getVIPRole">
              获取VIP权限
            </el-button>
            <el-button class="changeTemplate" type="info" @click="emit('changeTemplate')">
              切换免费效果模板
            </el-button>
          </div>
        </div>
      </template>
      <template v-else>
        <el-form-item label="层级设置" v-if="state.showZoom">
          <ftSliderInput
            v-model="state.zoomInterval"
            range
            :show-stops="true"
            :min="0"
            :max="22"
            :step="1"
            showInput
          />
        </el-form-item>

        <!-- 面配置 --- 单独处理 -->
        <polygon-config
          class="layer-collapse"
          :data="state.data"
          :polygonKey="props.polygonKey"
          @change="handleChange"
          v-if="state.data.dataType === 'polygon'"
        />
        <!-- 模型配置 -->
        <el-collapse
          v-else-if="state.data.dataType === 'model'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <el-form-item label="渲染优先级">
            <ft-slider-input
              :min="0"
              :max="10"
              :step="1"
              showInput
              v-model="state.data.rightSideOptions.renderOrder"
              @change="handleChange('renderOrder', state.data.rightSideOptions.renderOrder, _)"
            />
          </el-form-item>
          <!-- <el-form-item label="最小缩放层级">
            <ft-slider-input
              :min="0"
              :max="25"
              :step="1"
              showInput
              v-model="state.data.minZoom"
              @change="handleChange('minZoom', state.data.minZoom, _)"
            />
          </el-form-item>
          <el-form-item label="最大缩放层级">
            <ft-slider-input
              :min="0"
              :max="25"
              :step="1"
              showInput
              v-model="state.data.maxZoom"
              @change="handleChange('maxZoom', state.data.maxZoom, _)"
            />
          </el-form-item> -->
          <el-form-item label="色彩空间">
            <ft-select
              v-model="state.data.rightSideOptions.colorSpace"
              :dic="colorSpaceType"
              @change="handleChange('colorSpace', state.data.rightSideOptions.colorSpace, _)"
            ></ft-select>
          </el-form-item>
          <el-collapse-item name="定位" title="定位">
            <el-form-item
              :label="state.positonLabel[i]"
              v-for="(key, i) in state.data.rightSideOptions.position"
              :key="i"
            >
              <ft-input
                :step="i === 2 ? 0.01 : 0.0001"
                type="number"
                showInput
                v-model="state.data.rightSideOptions.position[i]"
                @change="handleChange('position', state.data.rightSideOptions.position)"
              />
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item name="旋转" title="旋转">
            <el-form-item
              :label="state.positonLabel[i]"
              v-for="(key, i) in state.data.rightSideOptions.rotation"
              :key="i"
            >
              <ft-slider-input
                :min="-360"
                :max="360"
                :step="1"
                type="input"
                showInput
                v-model="state.data.rightSideOptions.rotation[i]"
                @change="handleChange('rotation', state.data.rightSideOptions.rotation)"
              />
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item name="缩放" title="缩放">
            <el-form-item
              :label="state.positonLabel[i]"
              v-for="(key, i) in state.data.rightSideOptions.scale"
              :key="i"
            >
              <ft-input
                type="number"
                showInput
                v-model="state.data.rightSideOptions.scale[i]"
                @change="handleChange('scale', state.data.rightSideOptions.scale)"
              />
            </el-form-item>
          </el-collapse-item>
          <ft-collapse-item
            title="默认动画"
            :isDisabled="true"
            v-model:disabled="state.data.rightSideOptions.isAnimationPlay"
            switchShow
            @handleVisible="
              handleChange('isAnimationPlay', state.data.rightSideOptions.isAnimationPlay)
            "
          >
            <el-form-item label="是否循环">
              <el-switch
                v-model="state.data.rightSideOptions.isAnimationLoop"
                @change="
                  handleChange('isAnimationLoop', state.data.rightSideOptions.isAnimationLoop)
                "
              />
            </el-form-item>
          </ft-collapse-item>
        </el-collapse>
        <!-- geo3dTiles -->
        <el-collapse
          v-else-if="state.data.layerType === 'geo3dTiles'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <ft-collapse-item name="参数设置" title="参数设置">
            <el-form-item label="最大缓存数">
              <ft-select
                v-model="state.data.rightSideOptions.maxGPUMemory"
                :dic="maxGPUMemory"
                placeholder="请选择"
                @change="handleChange('maxGPUMemory', state.data.rightSideOptions.maxGPUMemory, _)"
              />
            </el-form-item>
            <el-form-item label="模型精度">
              <ft-select
                v-model="state.data.rightSideOptions.maximumScreenSpaceError"
                :dic="loadingAccuracy"
                placeholder="请选择"
                @change="
                  handleChange(
                    'maximumScreenSpaceError',
                    state.data.rightSideOptions.maximumScreenSpaceError,
                    _
                  )
                "
              />
            </el-form-item>
            <div class="second_collapse">
              <ft-collapse-item title="模型偏移" switchShow>
                <el-form-item label="x">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.offset[0]"
                    @change="handleChange('offset[0]', state.data.rightSideOptions.offset[0], _)"
                  />
                </el-form-item>
                <el-form-item label="y">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.offset[1]"
                    @change="handleChange('offset[1]', state.data.rightSideOptions.offset[1], _)"
                  ></ft-input>
                </el-form-item>
                <el-form-item label="z">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.heightOffset"
                    @change="
                      handleChange('heightOffset', state.data.rightSideOptions.heightOffset, _)
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
            </div>
            <el-form-item label="url">
              <ft-input
                type="textarea"
                v-model="state.data.rightSideOptions.url"
                placeholder="请输入url"
                @change="handleChange('url', state.data.rightSideOptions.url, _)"
              />
            </el-form-item>
          </ft-collapse-item>
          <!-- <ft-collapse-item
            title="样式编辑"
            :isDisabled="true"
            v-model:disabled="state.data.rightSideOptions.styleConfig.enable"
            switchShow
            @handleVisible="handleChange('enable', state.data.rightSideOptions.styleConfig.enable, _)"
          >
            <el-form-item label="填充类型">
              <div class="flex flex-100">
                <ft-input
                  style="margin-right: 10px"
                  v-model="state.data.rightSideOptions.styleConfig.fillKey"
                  @change="handleChange('fillKey', state.data.rightSideOptions, _)"
                />
                <ft-select
                  :dic="tilesFillType"
                  v-model="state.data.rightSideOptions.styleConfig.fillType"
                  @change="handleChange('fillType', state.data.rightSideOptions, _)"
                />
              </div>
            </el-form-item>
            <el-form-item label="填充颜色">
              <ftFillList
                v-if="state.data.rightSideOptions.styleConfig.fillType === 'string'"
                v-model="state.data.rightSideOptions.styleConfig.filterArrString"
                :width="214"
                :type="state.data.rightSideOptions.styleConfig.fillType"
                :filterList="['color']"
                :allowDelete="true"
                @change="
                  handleChange(
                    'filterArrString',
                    state.data.rightSideOptions.styleConfig.filterArrString,
                    _
                  )
                "
              />
              <ftFillList
                v-else
                v-model="state.data.rightSideOptions.styleConfig.filterArrNumber"
                :width="214"
                :type="state.data.rightSideOptions.styleConfig.fillType"
                :filterList="['color']"
                :allowDelete="true"
                @change="
                  handleChange(
                    'filterArrNumber',
                    state.data.rightSideOptions.styleConfig.filterArrNumber,
                    _
                  )
                "
              />
            </el-form-item>
          </ft-collapse-item>-->
        </el-collapse>
        <!-- 点云 -->
        <el-collapse
          v-else-if="state.data.layerType === 'PointCloudTiles'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <ft-collapse-item name="参数设置" title="参数设置">
            <div class="second_collapse">
              <ft-collapse-item title="模型偏移" switchShow>
                <el-form-item label="x">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.offset[0]"
                    @change="handleChange('offset[0]', state.data.rightSideOptions.offset[0], _)"
                  />
                </el-form-item>
                <el-form-item label="y">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.offset[1]"
                    @change="handleChange('offset[1]', state.data.rightSideOptions.offset[1], _)"
                  ></ft-input>
                </el-form-item>
                <el-form-item label="z">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.heightOffset"
                    @change="
                      handleChange('heightOffset', state.data.rightSideOptions.heightOffset, _)
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
            </div>
            <el-form-item label="url">
              <ft-input
                type="textarea"
                v-model="state.data.rightSideOptions.url"
                placeholder="请输入url"
                @change="handleChange('url', state.data.rightSideOptions.url, _)"
              />
            </el-form-item>
          </ft-collapse-item>
        </el-collapse>
        <!-- BIM -->
        <el-collapse
          v-else-if="state.data.layerType === 'BimTiles'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <ft-collapse-item name="参数设置" title="参数设置">
            <div class="second_collapse">
              <ft-collapse-item title="模型偏移" switchShow>
                <el-form-item label="x">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.offset[0]"
                    @change="handleChange('offset[0]', state.data.rightSideOptions.offset[0], _)"
                  />
                </el-form-item>
                <el-form-item label="y">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.offset[1]"
                    @change="handleChange('offset[1]', state.data.rightSideOptions.offset[1], _)"
                  ></ft-input>
                </el-form-item>
                <el-form-item label="z">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.heightOffset"
                    @change="
                      handleChange('heightOffset', state.data.rightSideOptions.heightOffset, _)
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
            </div>
            <el-form-item label="url">
              <ft-input
                type="textarea"
                v-model="state.data.rightSideOptions.url"
                placeholder="请输入url"
                @change="handleChange('url', state.data.rightSideOptions.url, _)"
              />
            </el-form-item>
          </ft-collapse-item>
        </el-collapse>
        <!-- 高斯溅射 -->
        <el-collapse
          v-else-if="state.data.layerType === 'gaussianSplats'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <ft-collapse-item name="参数设置" title="参数设置">
            <!-- <el-form-item label="url">
              <ft-input
                type="textarea"
                v-model="state.data.rightSideOptions.url"
                placeholder="请输入url"
                @change="handleChange('url', state.data, _)"
              />
            </el-form-item> -->
            <div class="second_collapse">
              <ft-collapse-item title="轴旋转" switchShow>
                <el-form-item
                  :label="state.positonLabel[i]"
                  v-for="(key, i) in state.data.rightSideOptions.rotation"
                  :key="i"
                >
                  <ft-slider-input
                    :min="-360"
                    :max="360"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.rotation[i]"
                    @change="handleChange('rotation', state.data.rightSideOptions.rotation, _)"
                  />
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item name="缩放" title="缩放">
                <el-form-item
                  :label="state.positonLabel[i]"
                  v-for="(key, i) in state.data.rightSideOptions.scale"
                  :key="i"
                >
                  <ft-input
                    :step="0.1"
                    type="number"
                    showInput
                    v-model="state.data.rightSideOptions.scale[i]"
                    @change="handleChange('scale', state.data.rightSideOptions.scale, _)"
                  />
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item name="定位" title="定位">
                <el-form-item
                  :label="state.positonLabel[i]"
                  v-for="(key, i) in state.data.rightSideOptions.position"
                  :key="i"
                >
                  <ft-input
                    :step="0.1"
                    type="number"
                    showInput
                    v-model="state.data.rightSideOptions.position[i]"
                    @change="handleChange('position', state.data.rightSideOptions.position, _)"
                  />
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item title="物体旋转" switchShow>
                <el-form-item
                  :label="state.positonLabel[i]"
                  v-for="(key, i) in state.data.rightSideOptions.quaternion"
                  :key="i"
                >
                  <ft-slider-input
                    :min="-360"
                    :max="360"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.quaternion[i]"
                    @change="handleChange('quaternion', state.data.rightSideOptions.quaternion, _)"
                  />
                </el-form-item>
              </ft-collapse-item>
            </div>
          </ft-collapse-item>
        </el-collapse>
        <!-- 地形服务 -->
        <el-collapse
          v-else-if="state.data.type === 'TerrainService'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <el-form-item label="url">
            <ft-input
              type="textarea"
              v-model="state.data.rightSideOptions.url"
              placeholder="请输入url"
              @change="handleChange('url', state.data.rightSideOptions.url, _)"
            />
          </el-form-item>
          <el-form-item label="token">
            <ft-input
              type="textarea"
              v-model="state.data.rightSideOptions.token"
              placeholder="请输入token"
              @change="handleChange('token', state.data.rightSideOptions.token, _)"
            />
          </el-form-item>
        </el-collapse>
        <!-- 天气 -->
        <el-collapse
          v-else-if="state.data.type === 'Weather'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <ft-collapse-item name="参数设置" title="参数设置">
            <template v-if="state.data.dataType === 'rain'">
              <ft-collapse-item title="降水点" switchShow>
                <el-form-item label="X">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.position[0]"
                    @change="handleChange('position', state.data.rightSideOptions.position, _)"
                  />
                </el-form-item>
                <el-form-item label="Y">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.position[1]"
                    @change="handleChange('position', state.data.rightSideOptions.position, _)"
                  ></ft-input>
                </el-form-item>
                <el-form-item label="Z">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.position[2]"
                    @change="handleChange('position', state.data.rightSideOptions.position, _)"
                  />
                </el-form-item>
              </ft-collapse-item>
              <el-form-item label="范围">
                <ft-slider-input
                  :min="0"
                  :max="100"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.area"
                  @change="handleChange('area', state.data.rightSideOptions.area, _)"
                />
              </el-form-item>
              <el-form-item label="雨量">
                <ft-slider-input
                  :min="0"
                  :max="50000"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.count"
                  @change="handleChange('count', state.data.rightSideOptions.count, _)"
                />
              </el-form-item>
              <el-form-item label="速度">
                <ft-slider-input
                  :min="0"
                  :max="1"
                  :step="0.01"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.speed"
                  @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
                />
              </el-form-item>
              <el-form-item label="雨滴长度">
                <ft-slider-input
                  :min="0"
                  :max="1"
                  :step="0.01"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.height"
                  @change="handleChange('height', state.data.rightSideOptions.height, _)"
                />
              </el-form-item>
              <el-form-item label="雨滴宽度">
                <ft-slider-input
                  :min="0"
                  :max="1"
                  :step="0.01"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.width"
                  @change="handleChange('width', state.data.rightSideOptions.width, _)"
                />
              </el-form-item>
              <el-form-item label="闪电">
                <el-switch
                  v-model="state.data.rightSideOptions.isThunder"
                  @change="handleChange('isThunder', state.data.rightSideOptions.isThunder, _)"
                />
              </el-form-item>
            </template>
            <template v-if="state.data.dataType === 'snow'">
              <ft-collapse-item title="降雪点" switchShow>
                <el-form-item label="X">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.position[0]"
                    @change="handleChange('position', state.data.rightSideOptions.position, _)"
                  />
                </el-form-item>
                <el-form-item label="Y">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.position[1]"
                    @change="handleChange('position', state.data.rightSideOptions.position, _)"
                  ></ft-input>
                </el-form-item>
                <el-form-item label="Z">
                  <ft-input
                    type="number"
                    :step="0.1"
                    v-model="state.data.rightSideOptions.position[2]"
                    @change="handleChange('position', state.data.rightSideOptions.position, _)"
                  />
                </el-form-item>
              </ft-collapse-item>
              <el-form-item label="范围">
                <ft-slider-input
                  :min="0"
                  :max="100"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.area"
                  @change="handleChange('area', state.data.rightSideOptions.area, _)"
                />
              </el-form-item>
              <el-form-item label="雪量">
                <ft-slider-input
                  :min="100"
                  :max="50000"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.count"
                  @change="handleChange('count', state.data.rightSideOptions.count, _)"
                />
              </el-form-item>
              <el-form-item label="速度">
                <ft-slider-input
                  :min="0"
                  :max="1"
                  :step="0.01"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.speed"
                  @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
                />
              </el-form-item>
              <el-form-item label="雪花尺寸">
                <ft-slider-input
                  :min="0"
                  :max="25"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.size"
                  @change="handleChange('size', state.data.rightSideOptions.size, _)"
                />
              </el-form-item>
              <el-form-item label="随视图缩放">
                <el-checkbox
                  v-model="state.data.rightSideOptions.fitView"
                  @change="handleChange('fitView', state.data.rightSideOptions.fitView, _)"
                ></el-checkbox>
              </el-form-item>
            </template>
          </ft-collapse-item>
        </el-collapse>
        <!-- 上升粒子 -->
        <el-collapse
          v-else-if="state.data.layerType === 'riseNode'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <el-collapse-item title="基础设置" name="基础设置">
            <el-collapse-item name="中心点" title="中心点">
              <el-form-item label="X">
                <ft-input
                  type="number"
                  :min="-180"
                  :max="180"
                  v-model="state.data.rightSideOptions.center.x"
                  @change="handleChange('center', state.data.rightSideOptions, _)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  type="number"
                  :min="-180"
                  :max="180"
                  v-model="state.data.rightSideOptions.center.y"
                  @change="handleChange('center', state.data.rightSideOptions, _)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  type="number"
                  v-model="state.data.rightSideOptions.center.z"
                  @change="handleChange('center', state.data.rightSideOptions, _)"
                />
              </el-form-item>
            </el-collapse-item>
            <el-form-item label="水平范围">
              <ft-slider-input
                v-model="state.data.rightSideOptions.range"
                :min="0"
                :max="100"
                :showInput="true"
                @change="handleChange('range', state.data.rightSideOptions, _)"
              ></ft-slider-input>
            </el-form-item>
            <el-form-item label="垂直范围">
              <ft-slider-input
                v-model="state.data.rightSideOptions.height"
                :min="0"
                :max="100"
                :showInput="true"
                @change="handleChange('height', state.data.rightSideOptions, _)"
              ></ft-slider-input>
            </el-form-item>
            <el-form-item label="粒子数量">
              <ft-slider-input
                v-model="state.data.rightSideOptions.count"
                :min="0"
                :max="50000"
                :step="100"
                :showInput="true"
                @change="handleChange('count', state.data.rightSideOptions.count, _)"
              ></ft-slider-input>
            </el-form-item>
            <el-form-item label="粒子大小">
              <ft-slider-input
                v-model="state.data.rightSideOptions.size"
                :min="0"
                :max="100"
                :showInput="true"
                @change="handleChange('size', state.data.rightSideOptions.size, _)"
              ></ft-slider-input>
            </el-form-item>
            <el-form-item label="粒子速度">
              <ft-slider-input
                v-model="state.data.rightSideOptions.speed"
                :min="0"
                :max="1"
                :step="0.01"
                :showInput="true"
                @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
              ></ft-slider-input>
            </el-form-item>
            <el-form-item label="粒子颜色">
              <color-ribbon
                v-model="state.data.rightSideOptions.colors"
                @change="handleChange('colors', state.data.rightSideOptions.colors, _)"
              />
            </el-form-item>
            <el-form-item label="随视图缩放">
              <el-checkbox
                v-model="state.data.rightSideOptions.fitView"
                @change="handleChange('fitView', state.data.rightSideOptions.fitView, _)"
              ></el-checkbox>
            </el-form-item>
          </el-collapse-item>
        </el-collapse>
        <!-- 上升飞线 -->
        <el-collapse
          v-else-if="state.data.layerType === 'SkyFlyLine'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <el-collapse-item title="基础设置" name="基础设置">
            <el-collapse-item name="中心点" title="中心点">
              <el-form-item label="X">
                <ft-input
                  v-model="state.data.rightSideOptions.center.x"
                  type="number"
                  :min="-180"
                  @change="handleChange('center', state.data.rightSideOptions, _)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  v-model="state.data.rightSideOptions.center.y"
                  type="number"
                  :max="180"
                  @change="handleChange('center', state.data.rightSideOptions, _)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  v-model="state.data.rightSideOptions.center.z"
                  type="number"
                  @change="handleChange('center', state.data.rightSideOptions, _)"
                />
              </el-form-item>
            </el-collapse-item>

            <el-form-item label="特效贴图">
              <div class="upload-box">
                <ft-upload
                  v-model="state.data.rightSideOptions.imgurl"
                  :multiple="false"
                  :accept="['.jpg', '.jpeg', '.png']"
                  :showFileList="true"
                  :resouceUpload="true"
                  resourceType="1"
                  systemResouce="[2,5]"
                  @change="handleChange('imgurl', state.data.rightSideOptions, _)"
                />
              </div>
            </el-form-item>
            <el-form-item label="水平范围">
              <ft-slider-input
                v-model="state.data.rightSideOptions.range"
                :min="0"
                :max="300"
                :showInput="true"
                @change="handleChange('range', state.data.rightSideOptions, _)"
              />
            </el-form-item>
            <el-form-item label="垂直范围">
              <ft-slider-input
                v-model="state.data.rightSideOptions.heightRange"
                :min="0"
                :max="100"
                :step="1"
                :showInput="true"
                @change="handleChange('speed', state.data.rightSideOptions, _)"
              />
            </el-form-item>
            <el-form-item label="密度">
              <ft-slider-input
                v-model="state.data.rightSideOptions.count"
                :min="0"
                :max="1000"
                :step="10"
                :showInput="true"
                @change="handleChange('count', state.data.rightSideOptions, _)"
              />
            </el-form-item>
            <el-form-item label="速度">
              <ft-slider-input
                v-model="state.data.rightSideOptions.speed"
                :min="0"
                :max="1"
                :step="0.01"
                :showInput="true"
                @change="handleChange('speed', state.data.rightSideOptions, _)"
              />
            </el-form-item>
            <el-form-item label="线大小">
              <ft-slider-input
                v-model="state.data.rightSideOptions.size"
                :min="0"
                :max="10"
                :step="0.1"
                :showInput="true"
                @change="handleChange('speed', state.data.rightSideOptions, _)"
              />
            </el-form-item>

            <el-form-item label="线长度">
              <ft-slider-input
                v-model="state.data.rightSideOptions.lineLength"
                :min="0"
                :max="100"
                :showInput="true"
                @change="handleChange('size', state.data.rightSideOptions, _)"
              />
            </el-form-item>
          </el-collapse-item>
        </el-collapse>
        <!-- 特效面 -->
        <el-collapse
          v-else-if="state.data.layerType === 'effectPlane'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <el-collapse-item title="基础设置" name="基础设置">
            <el-collapse-item name="中心点" title="中心点">
              <el-form-item label="X">
                <ft-input
                  v-model="state.data.rightSideOptions.center.x"
                  type="number"
                  :min="-180"
                  @change="handleChange('center', state.data.rightSideOptions.center, _)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  v-model="state.data.rightSideOptions.center.y"
                  type="number"
                  :max="180"
                  @change="handleChange('center', state.data.rightSideOptions.center, _)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  v-model="state.data.rightSideOptions.center.z"
                  type="number"
                  @change="handleChange('center', state.data.rightSideOptions.center, _)"
                />
              </el-form-item>
            </el-collapse-item>
            <el-form-item label="透明度">
              <ft-slider-input
                v-model="state.data.rightSideOptions.opacity"
                :min="0"
                :max="1"
                :step="0.01"
                :showInput="true"
                @change="handleChange('opacity', state.data.rightSideOptions.opacity, _)"
              />
            </el-form-item>
            <el-form-item label="范围">
              <ft-slider-input
                v-model="state.data.rightSideOptions.range"
                :min="0"
                :max="3000"
                :showInput="true"
                @change="handleChange('range', state.data.rightSideOptions.range, _)"
              />
            </el-form-item>
          </el-collapse-item>
          <ft-collapse-item name="填充效果" title="填充效果">
            <el-tabs
              v-model="state.data.rightSideOptions.type"
              @tab-change="handleChange('type', state.data.rightSideOptions.type, _)"
            >
              <el-tab-pane label="图片" name="img">
                <el-form-item label="贴图">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.data.rightSideOptions.imgurl"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      :showFileList="true"
                      :resouceUpload="true"
                      resourceType="1"
                      systemResouce="[2,5]"
                      @change="handleChange('imgurl', state.data.rightSideOptions.imgurl, _)"
                    />
                  </div>
                </el-form-item>
                <el-form-item label="重复次数">
                  <ft-slider-input
                    :min="0"
                    :max="100"
                    :step="1"
                    showInput
                    v-model="state.data.rightSideOptions.imgRepeat"
                    @change="handleChange('imgRepeat', state.data.rightSideOptions.imgRepeat, _)"
                  />
                </el-form-item>
              </el-tab-pane>
              <el-tab-pane label="视频" name="video">
                <el-form-item label="特效视频">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.data.rightSideOptions.videoUrl"
                      :multiple="false"
                      :accept="['.mp4', '.webm']"
                      :showFileList="true"
                      :resouceUpload="true"
                      resourceType="2"
                      systemResouce="[2,5]"
                      @change="handleChange('videoUrl', state.data.rightSideOptions.videoUrl, _)"
                    />
                  </div>
                </el-form-item>
              </el-tab-pane>
            </el-tabs>
          </ft-collapse-item>
        </el-collapse>
        <!-- 喷射粒子 -->
        <el-collapse
          v-else-if="state.data.layerType === 'particleEmitter'"
          v-model="state.layerActive"
          class="layer-collapse"
        >
          <el-collapse-item title="基础设置" name="基础设置">
            <el-form-item label="发射器形状">
              <ft-select v-model="state.data.rightSideOptions.type" :dic="emitterShape"></ft-select>
            </el-form-item>
            <el-form-item label="宽高" v-if="state.data.rightSideOptions.type === 'BOX'">
              <div class="flex">
                <ft-input
                  type="number"
                  :controls="true"
                  :min="0"
                  v-model="state.data.rightSideOptions.positionSpread[0]"
                  @change="handleChange('positionSpread', state.data.rightSideOptions)"
                />
                <span class="item-label">×</span>
                <ft-input
                  type="number"
                  :controls="true"
                  :min="0"
                  v-model="state.data.rightSideOptions.positionSpread[1]"
                  @change="handleChange('positionSpread', state.data.rightSideOptions)"
                />
              </div>
            </el-form-item>
            <el-form-item label="半径" v-else>
              <ft-input
                type="number"
                :controls="true"
                :min="0"
                :step="1"
                v-model="state.data.rightSideOptions.radius"
                @change="handleChange('radius', state.data.rightSideOptions)"
              />
            </el-form-item>
            <el-collapse-item title="中心点" name="中心点">
              <el-form-item label="X">
                <ft-input
                  type="number"
                  :min="-180"
                  :max="180"
                  v-model="state.data.rightSideOptions.particlePosition[0]"
                  @change="handleChange('particlePosition', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  type="number"
                  :min="-180"
                  :max="180"
                  v-model="state.data.rightSideOptions.particlePosition[1]"
                  @change="handleChange('particlePosition', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  type="number"
                  v-model="state.data.rightSideOptions.particlePosition[2]"
                  @change="handleChange('particlePosition', state.data.rightSideOptions)"
                />
              </el-form-item>
            </el-collapse-item>
            <el-collapse-item title="旋转" name="旋转">
              <el-form-item label="X">
                <ft-input
                  type="number"
                  :min="-180"
                  :max="180"
                  v-model="state.data.rightSideOptions.particleRotation[0]"
                  @change="handleChange('particleRotation', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  type="number"
                  :min="-180"
                  :max="180"
                  v-model="state.data.rightSideOptions.particleRotation[1]"
                  @change="handleChange('particleRotation', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  type="number"
                  v-model="state.data.rightSideOptions.particleRotation[2]"
                  @change="handleChange('particleRotation', state.data.rightSideOptions)"
                />
              </el-form-item>
            </el-collapse-item>
          </el-collapse-item>
          <el-collapse-item name="粒子设置" title="粒子设置">
            <el-form-item label="粒子贴图">
              <div class="upload-box">
                <ft-upload
                  v-model="state.data.rightSideOptions.texture"
                  :multiple="false"
                  :accept="['.jpg', '.jpeg', '.png']"
                  :showFileList="true"
                  :resouceUpload="true"
                  resourceType="1"
                  systemResouce="[2,5]"
                  @change="handleChange('texture', state.data.rightSideOptions)"
                />
              </div>
            </el-form-item>
            <el-form-item label="粒子数量">
              <ft-input
                type="number"
                :control="true"
                :min="0"
                v-model="state.data.rightSideOptions.particleCount"
                @change="handleChange('particleCount', state.data.rightSideOptions)"
              ></ft-input>
            </el-form-item>
            <el-form-item label="生命周期">
              <ft-slider-input
                v-model="state.data.rightSideOptions.maxAge"
                :min="0"
                :max="10"
                :step="0.1"
                :showInput="true"
                @change="handleChange('maxAge', state.data.rightSideOptions)"
              ></ft-slider-input>
            </el-form-item>
            <el-collapse-item title="粒子大小" name="粒子大小">
              <el-form-item label="起始">
                <ft-input
                  type="number"
                  :min="0"
                  :step="1"
                  v-model="state.data.rightSideOptions.size[0]"
                  @change="handleChange('size', state.data.rightSideOptions)"
                ></ft-input>
              </el-form-item>
              <el-form-item label="中部">
                <ft-input
                  type="number"
                  :min="0"
                  :step="1"
                  v-model="state.data.rightSideOptions.size[1]"
                  @change="handleChange('size', state.data.rightSideOptions)"
                ></ft-input>
              </el-form-item>
              <el-form-item label="末端">
                <ft-input
                  type="number"
                  :min="0"
                  :step="1"
                  v-model="state.data.rightSideOptions.size[2]"
                  @change="handleChange('size', state.data.rightSideOptions)"
                ></ft-input>
              </el-form-item>
            </el-collapse-item>
            <el-collapse-item title="透明度" name="透明度">
              <el-form-item label="起始">
                <ft-input
                  type="number"
                  :min="0"
                  :step="1"
                  v-model="state.data.rightSideOptions.opacity[0]"
                  @change="handleChange('opacity', state.data.rightSideOptions)"
                ></ft-input>
              </el-form-item>
              <el-form-item label="中部">
                <ft-input
                  type="number"
                  :min="0"
                  :step="1"
                  v-model="state.data.rightSideOptions.opacity[1]"
                  @change="handleChange('opacity', state.data.rightSideOptions)"
                ></ft-input>
              </el-form-item>
              <el-form-item label="末端">
                <ft-input
                  type="number"
                  :min="0"
                  :step="1"
                  v-model="state.data.rightSideOptions.opacity[2]"
                  @change="handleChange('opacity', state.data.rightSideOptions)"
                ></ft-input>
              </el-form-item>
            </el-collapse-item>
            <el-form-item label="粒子颜色">
              <ft-color-ribbon v-model="state.data.rightSideOptions.color" />
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item name="发射器设置" title="发射器设置">
            <el-collapse-item title="速度" label="速度">
              <el-form-item label="X">
                <ft-input
                  :controls="true"
                  type="number"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.velocity[0]"
                  @change="handleChange('velocity', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  :controls="true"
                  type="number"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.velocity[1]"
                  @change="handleChange('velocity', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  :controls="true"
                  type="number"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.velocity[2]"
                  @change="handleChange('velocity', state.data.rightSideOptions)"
                />
              </el-form-item>
            </el-collapse-item>
            <el-collapse-item title="重力方向" name="重力方向">
              <el-form-item label="X">
                <ft-input
                  :controls="true"
                  type="number"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.acceleration[0]"
                  @change="handleChange('acceleration', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  :controls="true"
                  type="number"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.acceleration[1]"
                  @change="handleChange('acceleration', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  :controls="true"
                  type="number"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.acceleration[2]"
                  @change="handleChange('acceleration', state.data.rightSideOptions)"
                />
              </el-form-item>
            </el-collapse-item>
            <el-collapse-item title="扩散" name="扩散">
              <el-form-item label="X">
                <ft-input
                  :controls="true"
                  type="number"
                  :min="0"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.velocitySpread[0]"
                  @change="handleChange('velocitySpread', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Y">
                <ft-input
                  :controls="true"
                  type="number"
                  :min="0"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.velocitySpread[1]"
                  @change="handleChange('velocitySpread', state.data.rightSideOptions)"
                />
              </el-form-item>
              <el-form-item label="Z">
                <ft-input
                  :controls="true"
                  type="number"
                  :min="0"
                  :step="0.1"
                  v-model="state.data.rightSideOptions.velocitySpread[2]"
                  @change="handleChange('velocitySpread', state.data.rightSideOptions)"
                />
              </el-form-item>
            </el-collapse-item>
          </el-collapse-item>
        </el-collapse>
        <!-- 底图设置 -->
        <el-collapse v-else v-model="state.layerActive" class="layer-collapse">
          <template v-if="state.data.type === 'TileLayer'">
            <el-collapse-item name="底图设置" title="底图设置">
              <el-form-item label="类型选择">
                <ft-select
                  v-model="state.data.layerType"
                  :dic="tileType"
                  placeholder="请选择"
                  @change="handleChange('layerType', state.data)"
                />
              </el-form-item>
              <template v-if="state.data.layerType === 'wmts'">
                <el-form-item label="底图层级" v-if="state.data.rightSideOptions.zIndex">
                  <el-input
                    v-model="state.data.rightSideOptions.zIndex"
                    placeholder="请输入底图层级"
                    @change="handleChange('zIndex', state.data.rightSideOptions.zIndex, _)"
                  ></el-input>
                </el-form-item>
                <el-form-item label="url">
                  <ft-input
                    type="textarea"
                    v-model="state.data.rightSideOptions.url"
                    placeholder="请输入url"
                    @change="handleChange('url', state.data)"
                  />
                </el-form-item>
                <el-form-item label="数据格式">
                  <ft-select
                    v-model="state.data.rightSideOptions.layerFormat"
                    :dic="imageType"
                    placeholder="请选择"
                    @change="handleChange('layerFormat', state.data.rightSideOptions.layerFormat)"
                  />
                </el-form-item>
                <el-form-item label="坐标系">
                  <ft-input
                    v-model="state.data.rightSideOptions.crs"
                    placeholder="请输入坐标系"
                    @change="handleChange('crs', state.data)"
                  />
                </el-form-item>
                <el-form-item label="token">
                  <ft-input
                    type="textarea"
                    v-model="state.data.rightSideOptions.token"
                    placeholder="请输入token"
                    @change="handleChange('token', state.data.rightSideOptions.token)"
                  />
                </el-form-item>
              </template>
              <template v-if="state.data.layerType === 'wms'">
                <el-form-item label="url">
                  <el-input
                    type="textarea"
                    v-model="state.data.rightSideOptions.urlTemplate"
                    placeholder="请输入url"
                    @change="
                      handleChange('urlTemplate', state.data.rightSideOptions.urlTemplate, _)
                    "
                  ></el-input>
                </el-form-item>
                <el-form-item label="底图层级">
                  <el-input
                    v-model="state.data.rightSideOptions.zIndex"
                    placeholder="请输入底图层级"
                    @change="handleChange('zIndex', state.data.rightSideOptions.zIndex, _)"
                  ></el-input>
                </el-form-item>
                <el-form-item label="图层类型">
                  <el-input
                    v-model="state.data.rightSideOptions.layers"
                    placeholder="请输入图层类型"
                    @change="handleChange('layers', state.data.rightSideOptions.layers, _)"
                  ></el-input>
                </el-form-item>
                <el-form-item label="坐标系">
                  <el-input
                    v-model="state.data.rightSideOptions.crs"
                    placeholder="请输入坐标系"
                    @change="handleChange('crs', state.data.rightSideOptions.crs, _)"
                  ></el-input>
                </el-form-item>
                <el-form-item label="样式">
                  <el-input
                    v-model="state.data.rightSideOptions.style"
                    placeholder="请输入样式"
                    @change="handleChange('style', state.data.rightSideOptions.style, _)"
                  ></el-input>
                </el-form-item>
                <el-form-item label="版本">
                  <ft-select
                    v-model="state.data.rightSideOptions.version"
                    :dic="state.options.versionData"
                    placeholder="请选择"
                    @change="handleChange('version', state.data.rightSideOptions.version, _)"
                  />
                </el-form-item>
                <el-form-item label="数据格式">
                  <ft-select
                    v-model="state.data.rightSideOptions.format"
                    :dic="state.options.wmsFormatData"
                    placeholder="请选择"
                    @change="handleChange('format', state.data.rightSideOptions.format, _)"
                  />
                </el-form-item>
                <el-form-item label="是否透明">
                  <ft-select
                    v-model="state.data.rightSideOptions.transparent"
                    :dic="state.options.isTransparent"
                    placeholder="请选择"
                    @change="
                      handleChange('transparent', state.data.rightSideOptions.transparent, _)
                    "
                  />
                </el-form-item>
              </template>
              <template v-if="state.data.layerType === 'arcgis'">
                <el-form-item label="url">
                  <el-input
                    type="textarea"
                    v-model="state.data.rightSideOptions.urlTemplate"
                    placeholder="请输入url"
                    @change="
                      handleChange('urlTemplate', state.data.rightSideOptions.urlTemplate, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="底图层级">
                  <el-input
                    v-model="state.data.rightSideOptions.zIndex"
                    placeholder="请输入底图层级"
                    @change="handleChange('zIndex', state.data.rightSideOptions.zIndex, _)"
                  ></el-input>
                </el-form-item>
              </template>
              <!-- <el-form-item label="设为底图">
              <el-checkbox
                :disabled="!isBaseLayer"
                v-model="state.data.rightSideOptions.isBaseLayer"
                @change="handleChange('isBaseLayer', state.data.rightSideOptions.isBaseLayer)"
              />
            </el-form-item> -->
            </el-collapse-item>
            <ft-collapse-item
              name="颜色校正"
              title="颜色校正"
              :isDisabled="true"
              switchShow
              v-if="state.data.rightSideOptions.maskOptions"
              v-model:disabled="state.data.rightSideOptions.maskOptions.enable"
              @handleVisible="
                handleChange('enable', state.data.rightSideOptions.maskOptions.enable, _)
              "
            >
              <el-form-item label="亮度">
                <ft-slider-input
                  :min="0"
                  :max="800"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.maskOptions.brightness"
                  @change="handleChange('brightness', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="对比度">
                <ft-slider-input
                  :min="0"
                  :max="200"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.maskOptions.contrast"
                  @change="handleChange('contrast', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="色调">
                <ft-slider-input
                  :min="0"
                  :max="360"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.maskOptions['hue-rotate']"
                  @change="handleChange('hue-rotate', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="反转">
                <ft-slider-input
                  :min="0"
                  :max="100"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.maskOptions.invert"
                  @change="handleChange('invert', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="饱和度">
                <ft-slider-input
                  :min="0"
                  :max="2000"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.maskOptions.saturate"
                  @change="handleChange('saturate', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="深褐色">
                <ft-slider-input
                  :min="0"
                  :max="100"
                  :step="1"
                  type="input"
                  showInput
                  v-model="state.data.rightSideOptions.maskOptions.sepia"
                  @change="handleChange('sepia', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
            </ft-collapse-item>
          </template>
          <el-collapse-item name="基础设置" title="基础设置" v-if="state.styleConfig">
            <el-form-item label="图层类型">
              <ft-select
                v-model="state.data.rightSideOptions.renderType"
                :dic="dataTypeDic"
                placeholder="placeholder"
                @change="handleChange('renderType', state.data, _)"
              >
              </ft-select>
            </el-form-item>
            <el-form-item
              label="透明度"
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType !== '地下管线'
              "
            >
              <ft-slider-input
                :min="0"
                :max="1"
                :step="0.01"
                showInput
                v-model="lineStyle.opacity"
                @change="handleChange('opacity', lineStyle.opacity, _)"
              />

              <ft-slider-input
                v-if="state.data.dataType === 'point'"
                :min="0"
                :max="1"
                :step="0.01"
                showInput
                v-model="state.data.rightSideOptions.markerFillOpacity"
                @change="
                  handleChange(
                    'markerFillOpacity',
                    state.data.rightSideOptions.markerFillOpacity,
                    _
                  )
                "
              />
              <ft-slider-input
                v-if="state.data.dataType === 'polygon'"
                :min="0"
                :max="1"
                :step="0.01"
                showInput
                v-model="state.data.rightSideOptions.opacity"
                @change="handleChange('opacity', state.data.rightSideOptions.opacity, _)"
              />
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType !== '地下管线'
              "
              label="离地高度"
            >
              <ft-input
                type="number"
                :controls="false"
                v-model="lineStyle.altitude"
                @change="handleChange('altitude', lineStyle.altitude, _)"
              ></ft-input>
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType === '3D围栏'
              "
              label="高度"
            >
              <ft-input
                type="number"
                :controls="false"
                v-model="lineStyle.height"
                @change="handleChange('height', lineStyle.height, _)"
              ></ft-input>
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType === '3D飞线'
              "
              label="飞线高度"
            >
              <ft-input
                type="number"
                :controls="false"
                v-model="lineStyle.height"
                @change="handleChange('height', state.data.rightSideOptions.style_od.height, _)"
              ></ft-input>
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType === '3D飞线'
              "
              label="段数"
            >
              <ft-input
                type="number"
                :controls="false"
                v-model="lineStyle.curveNum"
                @change="handleChange('curveNum', state.data.rightSideOptions.style_od.curveNum, _)"
              ></ft-input>
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType === '地下管线'
              "
              label="管道类型"
            >
              <ft-select
                v-model="state.data.rightSideOptions.style_tube.dataConfig.type"
                :dic="tubeType"
                @change="
                  handleChange('type', state.data.rightSideOptions.style_tube.dataConfig.type, _)
                "
              >
              </ft-select>
            </el-form-item>
            <el-form-item
              v-if="
                state.data.rightSideOptions?.style_tube?.dataConfig?.type === 'round-tube' &&
                state.data.rightSideOptions.renderType === '地下管线'
              "
              label="分片数量"
            >
              <ft-input
                v-model="state.data.rightSideOptions.style_tube.dataConfig.radialSegments"
                type="number"
                @change="
                  handleChange(
                    'radialSegments',
                    state.data.rightSideOptions.style_tube.dataConfig.radialSegments,
                    _
                  )
                "
              />
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType === '地下管线'
              "
              label="管线尺寸"
            >
              <div class="flex">
                <ft-input
                  v-model="state.data.rightSideOptions.style_tube.dataConfig.lineWidthKey"
                  @change="
                    handleChange(
                      'lineWidthKey',
                      state.data.rightSideOptions.style_tube.dataConfig,
                      _
                    )
                  "
                />

                <span class="item-label">×</span>
                <ft-input
                  type="number"
                  v-model="state.data.rightSideOptions.style_tube.dataConfig.lineWidthVal"
                  @change="
                    handleChange(
                      'lineWidthVal',
                      state.data.rightSideOptions.style_tube.dataConfig,
                      _
                    )
                  "
                ></ft-input>
                <span class="item-unit">m</span>
              </div>
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType === '地下管线'
              "
              label="海拔高度"
            >
              <ft-input
                v-model="state.data.rightSideOptions.style_tube.altitude"
                type="number"
                @change="
                  handleChange('altitude', state.data.rightSideOptions.style_tube.altitude, _)
                "
              />
            </el-form-item>
            <el-form-item
              v-if="
                state.data.dataType === 'point' &&
                ['海量点', '常规点', '点聚合'].includes(state.data.rightSideOptions.renderType)
              "
              label="离地高度"
            >
              <ft-input
                type="number"
                :controls="false"
                v-model="state.data.rightSideOptions.altitude"
                @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
              ></ft-input>
            </el-form-item>
            <template v-if="state.data.dataType === 'polygon'">
              <el-form-item label="离地高度">
                <ft-input
                  type="number"
                  :controls="false"
                  v-model="state.data.rightSideOptions.altitude"
                  @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                ></ft-input>
              </el-form-item>
              <el-form-item label="拔高设置">
                <div class="flex">
                  <ft-select
                    v-model="state.data.rightSideOptions.heightKey"
                    :dic="heightKey"
                    @change="handleChange('heightKey', state.data.rightSideOptions.heightKey, _)"
                  />
                  <ft-input
                    type="number"
                    v-model="state.data.rightSideOptions.heightVal"
                    @change="handleChange('heightVal', state.data.rightSideOptions.heightVal, _)"
                  ></ft-input>
                </div>
              </el-form-item>
            </template>
          </el-collapse-item>
          <el-collapse-item name="效果设置" title="效果设置" v-if="state.styleConfig">
            <template v-if="state.data.dataType === 'line'">
              <template v-if="state.data.rightSideOptions.renderType === '普通线'">
                <el-form-item label="颜色填充">
                  <ft-color-picker
                    v-model="state.styleConfig.color"
                    format="rgb"
                    showInput
                    @change="handleChange('color', state.styleConfig.color, _)"
                  />
                </el-form-item>
                <el-form-item label="图片填充">
                  <!-- 需要先上传资源 -->
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.styleConfig.fill"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      :showFileList="true"
                      :resouceUpload="true"
                      resourceType="1"
                      systemResouce="[2,5]"
                      @change="handleChange('fill', state.styleConfig.fill, _)"
                    />
                  </div>
                </el-form-item>
                <template v-if="state.styleConfig.fill">
                  <el-form-item label="x轴缩放">
                    <ft-slider-input
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      showInput
                      v-model="state.styleConfig.repeatX"
                      @change="handleChange('repeatX', state.styleConfig.repeatX, _)"
                    ></ft-slider-input>
                  </el-form-item>
                  <el-form-item label="y轴缩放">
                    <ft-slider-input
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      showInput
                      v-model="state.styleConfig.repeatY"
                      @change="handleChange('repeatY', state.styleConfig.repeatY, _)"
                    ></ft-slider-input>
                  </el-form-item>
                  <el-form-item label="速度">
                    <ft-slider-input
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      showInput
                      v-model="state.styleConfig.speed"
                      @change="handleChange('speed', state.styleConfig.speed, _)"
                    ></ft-slider-input>
                  </el-form-item>
                </template>
                <el-form-item label="线宽">
                  <ft-input
                    v-model="state.styleConfig.lineWidth"
                    type="number"
                    @change="handleChange('lineWidth', state.styleConfig.lineWidth, _)"
                  ></ft-input>
                </el-form-item>
                <el-form-item label="发光">
                  <el-checkbox
                    v-model="state.styleConfig.bloom"
                    @change="handleChange('bloom', state.styleConfig.bloom, _)"
                  ></el-checkbox>
                </el-form-item>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '3D飞线'">
                <el-form-item label="颜色填充">
                  <ft-color-picker
                    v-model="lineStyle.color"
                    format="rgb"
                    showInput
                    @change="handleChange('color', lineStyle.color, _)"
                  />
                </el-form-item>
                <el-form-item label="图片填充">
                  <!-- 需要先上传资源 -->
                  <div class="upload-box">
                    <ft-upload
                      v-model="lineStyle.odFill"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      :showFileList="true"
                      :resouceUpload="true"
                      resourceType="1"
                      @change="handleChange('odFill', lineStyle.odFill, _)"
                    />
                  </div>
                </el-form-item>
                <template v-if="lineStyle.odFill">
                  <el-form-item label="x轴缩放">
                    <ft-slider-input
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      showInput
                      v-model="lineStyle.repeatX"
                      @change="handleChange('repeatX', lineStyle.repeatX, _)"
                    />
                  </el-form-item>
                  <el-form-item label="y轴缩放">
                    <ft-slider-input
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      showInput
                      v-model="lineStyle.repeatY"
                      @change="handleChange('repeatY', lineStyle.repeatY, _)"
                    />
                  </el-form-item>
                </template>
                <el-form-item label="速度">
                  <ft-slider-input
                    :min="-10"
                    :max="10"
                    :step="0.1"
                    showInput
                    v-model="lineStyle.speed"
                    @change="handleChange('speed', lineStyle.speed, _)"
                  />
                </el-form-item>
                <el-form-item label="线宽">
                  <ft-input
                    v-model="lineStyle.lineWidth"
                    type="number"
                    @change="handleChange('lineWidth', lineStyle.lineWidth, _)"
                  />
                </el-form-item>
                <el-form-item label="发光">
                  <el-checkbox
                    v-model="lineStyle.bloom"
                    @change="handleChange('bloom', lineStyle.bloom, _)"
                  ></el-checkbox>
                </el-form-item>
                <el-form-item label="随机">
                  <el-checkbox
                    v-model="lineStyle.random"
                    @change="handleChange('random', lineStyle.random, _)"
                  ></el-checkbox>
                </el-form-item>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '3D围栏'">
                <el-tabs
                  v-model="state.data.rightSideOptions.ftMaterialType"
                  @tab-change="handleChange('ftMaterialType', state.data.rightSideOptions, _)"
                >
                  <el-tab-pane label="矢量" name="ripple">
                    <el-form-item label="颜色">
                      <ft-color-picker
                        v-model="lineStyle.ripple.color"
                        format="rgb"
                        :alpha="true"
                        showInput
                        @change="handleChange('color', lineStyle.ripple.color, _)"
                      />
                    </el-form-item>
                    <el-form-item label="上升速度">
                      <ft-input
                        type="number"
                        :step="0.001"
                        v-model="lineStyle.ripple.speed"
                        @change="handleChange('speed', lineStyle.ripple.speed, _)"
                      />
                    </el-form-item>
                    <el-form-item label="间隔数">
                      <ft-input
                        type="number"
                        :step="0.1"
                        v-model="lineStyle.ripple.num"
                        @change="handleChange('num', lineStyle.ripple.num, _)"
                      />
                    </el-form-item>
                    <!-- <el-form-item label="延伸速度">
                      <ft-input
                        type="number"
                        :step="0.01"
                        v-model="lineStyle.ripple.hiz"
                        @change="handleChange('hiz', lineStyle.ripple.hiz, _)"
                      />
                    </el-form-item> -->
                    <el-form-item label="发光">
                      <el-switch
                        v-model="lineStyle.ripple.bloom"
                        @change="handleChange('bloom', lineStyle.ripple.bloom, _)"
                      ></el-switch>
                    </el-form-item>
                  </el-tab-pane>
                  <el-tab-pane label="图片" name="img">
                    <el-form-item label="颜色">
                      <ft-color-picker
                        v-model="lineStyle.img.color"
                        format="rgb"
                        :alpha="true"
                        showInput
                        @change="handleChange('color', lineStyle.img.color, _)"
                      />
                    </el-form-item>
                    <el-form-item label="贴图">
                      <div class="upload-box">
                        <ft-upload
                          v-model="lineStyle.img.fill"
                          :multiple="false"
                          :accept="['.jpg', '.jpeg', '.png']"
                          resourceType="1"
                          :showFileList="true"
                          :resouceUpload="true"
                          systemResouce="[2,5]"
                          @change="handleChange('fill', lineStyle.img, _)"
                        />
                      </div>
                    </el-form-item>
                    <el-form-item label="速度">
                      <ft-input
                        type="number"
                        :min="0"
                        v-model="lineStyle.img.speed"
                        @change="handleChange('speed', lineStyle.img.speed, _)"
                      />
                    </el-form-item>
                    <el-form-item label="平铺数量">
                      <ft-input
                        type="number"
                        :min="0"
                        v-model="lineStyle.img.repeatX"
                        @change="handleChange('repeatX', lineStyle.img.repeatX, _)"
                      />
                    </el-form-item>
                    <el-form-item label="运动方向">
                      <ft-select
                        v-model="lineStyle.img.direction"
                        :dic="direction"
                        @change="handleChange('direction', lineStyle.img.direction, _)"
                      />
                    </el-form-item>
                    <el-form-item label="发光">
                      <el-switch
                        v-model="lineStyle.img.bloom"
                        @change="handleChange('bloom', lineStyle.img.bloom, _)"
                      ></el-switch>
                    </el-form-item>
                  </el-tab-pane>
                </el-tabs>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '地下管线'">
                <el-tabs
                  v-model="state.data.rightSideOptions.ftMaterialType"
                  @tab-change="handleChange('ftMaterialType', state.data.rightSideOptions, _)"
                >
                  <el-form-item label="管线颜色">
                    <ft-color-picker
                      v-model="lineStyle.symbol.lineColor"
                      format="rgb"
                      showInput
                      @change="handleChange('lineColor', lineStyle.symbol.lineColor, _)"
                    />
                  </el-form-item>
                  <el-form-item label="填充图片">
                    <div class="upload-box">
                      <ft-upload
                        v-model="lineStyle.symbol.linePatternFile"
                        :multiple="false"
                        :accept="['.jpg', '.jpeg', '.png']"
                        resourceType="1"
                        :showFileList="true"
                        :resouceUpload="true"
                        systemResouce="[2,5]"
                        @change="
                          handleChange('linePatternFile', lineStyle.symbol.linePatternFile, _)
                        "
                      />
                    </div>
                  </el-form-item>
                  <el-form-item label="缩放比例">
                    <div class="flex flex-100">
                      <ft-input
                        type="number"
                        bottomLabel="x"
                        :min="-1"
                        :max="1"
                        :step="0.01"
                        v-model="lineStyle.symbol.uvScale[0]"
                        @change="handleChange('uvScale', lineStyle.symbol.uvScale, _)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        bottomLabel="y"
                        :min="-1"
                        :max="1"
                        :step="0.01"
                        v-model="lineStyle.symbol.uvScale[1]"
                        @change="handleChange('uvScale', lineStyle.symbol.uvScale, _)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="填充动画">
                    <ft-slider-input
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      showInput
                      v-model="lineStyle.symbol.linePatternAnimSpeed"
                      @change="
                        handleChange(
                          'linePatternAnimSpeed',
                          lineStyle.symbol.linePatternAnimSpeed,
                          _
                        )
                      "
                    />
                  </el-form-item>
                  <el-form-item label="纹理间隔">
                    <ft-input
                      :min="0"
                      :step="0.1"
                      type="number"
                      showInput
                      v-model="lineStyle.symbol.linePatternGap"
                      @change="handleChange('linePatternGap', lineStyle.symbol.linePatternGap, _)"
                    />
                  </el-form-item>
                  <el-form-item label="金属度">
                    <ft-slider-input
                      :min="0"
                      :max="1"
                      :step="0.01"
                      showInput
                      v-model="lineStyle.symbol.metallicFactor"
                      @change="handleChange('metallicFactor', lineStyle.symbol.metallicFactor, _)"
                    />
                  </el-form-item>
                  <el-form-item label="粗糙度">
                    <ft-slider-input
                      :min="0"
                      :max="1"
                      :step="0.01"
                      showInput
                      v-model="lineStyle.symbol.roughnessFactor"
                      @change="handleChange('roughnessFactor', lineStyle.symbol.roughnessFactor, _)"
                    />
                  </el-form-item>
                </el-tabs>
              </template>
            </template>
            <template v-if="state.data.dataType === 'point'">
              <template v-if="state.data.rightSideOptions.renderType === '常规点'">
                <el-form-item label="图片填充">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.data.rightSideOptions.normalStyle.markerFile"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      resourceType="1"
                      :showFileList="true"
                      :resouceUpload="true"
                      systemResouce="[2,5]"
                      @change="
                        handleChange('markerFile', state.data.rightSideOptions.normalStyle, _)
                      "
                    >
                      <template #newbtn>
                        <el-button class="purple" @click.stop="hanldeIcon">选择图标</el-button>
                      </template>
                    </ft-upload>
                  </div>
                </el-form-item>
                <el-form-item label="尺寸">
                  <div class="flex">
                    <ft-input
                      type="number"
                      v-model="state.data.rightSideOptions.normalStyle.markerWidth"
                      :min="0"
                      bottomLabel="宽度"
                      @change="
                        handleChange('markerWidth', state.data.rightSideOptions.normalStyle, _)
                      "
                    />
                    <ft-input
                      type="number"
                      v-model="state.data.rightSideOptions.normalStyle.markerHeight"
                      :min="0"
                      bottomLabel="高度"
                      @change="
                        handleChange('markerHeight', state.data.rightSideOptions.normalStyle, _)
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="图片偏移">
                  <div class="flex">
                    <ft-input
                      type="number"
                      v-model="state.data.rightSideOptions.normalStyle.markerOffsetX"
                      bottomLabel="水平"
                      @change="
                        handleChange('markerOffsetX', state.data.rightSideOptions.normalStyle, _)
                      "
                    />
                    <ft-input
                      type="number"
                      v-model="state.data.rightSideOptions.normalStyle.markerOffsetY"
                      bottomLabel="垂直"
                      @change="
                        handleChange('markerOffsetY', state.data.rightSideOptions.normalStyle, _)
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="填充字段">
                  <ft-select
                    v-model="state.data.rightSideOptions.normalStyle.markerTextKey"
                    :dic="pointKeys || []"
                    @change="
                      handleChange('markerTextKey', state.data.rightSideOptions.normalStyle, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="文字偏移">
                  <div class="flex">
                    <ft-input
                      type="number"
                      v-model="state.data.rightSideOptions.normalStyle.markerTextOffsetX"
                      bottomLabel="水平"
                      @change="
                        handleChange(
                          'markerTextOffsetX',
                          state.data.rightSideOptions.normalStyle,
                          _
                        )
                      "
                    />
                    <ft-input
                      type="number"
                      v-model="state.data.rightSideOptions.normalStyle.markerTextOffsetY"
                      bottomLabel="垂直"
                      @change="
                        handleChange(
                          'markerTextOffsetY',
                          state.data.rightSideOptions.normalStyle,
                          _
                        )
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="字体样式">
                  <ft-label-type
                    class="normal-point_fontStyle"
                    :font-family="state.data.rightSideOptions.normalStyle.markerText.fontFamily"
                    :font-size="state.data.rightSideOptions.normalStyle.markerText.fontSize"
                    :font-color="state.data.rightSideOptions.normalStyle.markerText.fontColor"
                    :global-alpha="state.data.rightSideOptions.normalStyle.markerText.globalAlpha"
                    :font-style="state.data.rightSideOptions.normalStyle.markerText.fontStyle"
                    :font-weight="state.data.rightSideOptions.normalStyle.markerText.fontWeight"
                    @update:fontStyle="
                      (res) => (
                        (state.data.rightSideOptions.normalStyle.markerText[res.name] = res.value),
                        handleChange('markerText', state.data.rightSideOptions.normalStyle, _)
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="碰撞检测">
                  <el-checkbox
                    v-model="state.data.rightSideOptions.normalStyle.collision"
                    @change="
                      handleChange(
                        'collision',
                        state.data.rightSideOptions.normalStyle.collision,
                        _
                      )
                    "
                  ></el-checkbox>
                </el-form-item>
                <!-- <el-form-item label="随视图缩放">
                  <el-checkbox
                    v-model="state.data.rightSideOptions.normalStyle.fitView"
                    @change="
                      handleChange('fitView', state.data.rightSideOptions.normalStyle.fitView, _)
                    "
                  ></el-checkbox>
                </el-form-item> -->
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '荧光点'">
                <ft-collapse-item title="浮动效果">
                  <el-form-item label="高度">
                    <div class="flex">
                      <ft-input
                        type="number"
                        v-model="state.data.rightSideOptions.altitude"
                        :min="0"
                        bottomLabel="静止高度"
                        @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                      />
                      <ft-input
                        type="number"
                        v-model="state.data.rightSideOptions.sparkStyle.heightFloat"
                        :min="0"
                        bottomLabel="偏移高度"
                        @change="
                          handleChange(
                            'heightFloat',
                            state.data.rightSideOptions.sparkStyle.heightFloat,
                            _
                          )
                        "
                      />
                    </div>
                  </el-form-item>
                  <el-form-item label="浮动频率">
                    <ft-slider-input
                      :min="0"
                      :max="50"
                      :step="1"
                      type="input"
                      showInput
                      v-model="state.data.rightSideOptions.sparkStyle.HCycle"
                      @change="
                        handleChange('HCycle', state.data.rightSideOptions.sparkStyle.HCycle, _)
                      "
                    />
                  </el-form-item>
                  <el-form-item label="随机开始">
                    <el-checkbox
                      v-model="state.data.rightSideOptions.sparkStyle.isRdHFloat"
                      @change="
                        handleChange(
                          'isRdHFloat',
                          state.data.rightSideOptions.sparkStyle.isRdHFloat,
                          _
                        )
                      "
                    ></el-checkbox>
                  </el-form-item>
                </ft-collapse-item>
                <ft-collapse-item title="呼吸效果">
                  <el-form-item label="尺寸">
                    <ft-input
                      type="number"
                      :min="0"
                      v-model="state.data.rightSideOptions.sparkStyle.size"
                      @change="handleChange('size', state.data.rightSideOptions.sparkStyle.size, _)"
                    />
                  </el-form-item>
                  <el-form-item label="最小比例">
                    <ft-slider-input
                      :min="0"
                      :max="1"
                      :step="0.01"
                      type="input"
                      showInput
                      v-model="state.data.rightSideOptions.sparkStyle.minR"
                      @change="handleChange('minR', state.data.rightSideOptions.sparkStyle.minR, _)"
                    />
                  </el-form-item>
                  <el-form-item label="呼吸频率">
                    <ft-slider-input
                      :min="0"
                      :max="50"
                      :step="1"
                      type="input"
                      showInput
                      v-model="state.data.rightSideOptions.sparkStyle.cycle"
                      @change="
                        handleChange('cycle', state.data.rightSideOptions.sparkStyle.cycle, _)
                      "
                    />
                  </el-form-item>
                  <el-form-item label="随机开始">
                    <el-checkbox
                      v-model="state.data.rightSideOptions.sparkStyle.isRdSFloat"
                      @change="
                        handleChange(
                          'isRdSFloat',
                          state.data.rightSideOptions.sparkStyle.isRdSFloat,
                          _
                        )
                      "
                    ></el-checkbox>
                  </el-form-item>
                </ft-collapse-item>
                <el-form-item label="边缘模糊">
                  <ft-slider-input
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.sparkStyle.blur"
                    @change="handleChange('blur', state.data.rightSideOptions.sparkStyle.blur, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.sparkStyle.opacity"
                    @change="
                      handleChange('opacity', state.data.rightSideOptions.sparkStyle.opacity, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="颜色">
                  <ft-color-picker
                    v-model="state.data.rightSideOptions.sparkStyle.color"
                    format="rgb"
                    showInput
                    @change="handleChange('color', state.data.rightSideOptions.sparkStyle.color, _)"
                  />
                </el-form-item>
                <el-form-item label="发光">
                  <el-checkbox
                    v-model="state.data.rightSideOptions.sparkStyle.bloom"
                    @change="handleChange('bloom', state.data.rightSideOptions.sparkStyle.bloom, _)"
                  ></el-checkbox>
                </el-form-item>
                <el-form-item label="随视角变化">
                  <el-checkbox
                    v-model="state.data.rightSideOptions.sparkStyle.sizeAttenuation"
                    @change="
                      handleChange(
                        'sizeAttenuation',
                        state.data.rightSideOptions.sparkStyle.sizeAttenuation,
                        _
                      )
                    "
                  ></el-checkbox>
                </el-form-item>
              </template>
              <el-tabs
                v-model="state.data.rightSideOptions.ftMarkerType"
                @tab-change="handleChange('ftMarkerType', store.state.active.layerActive, _)"
                v-if="state.data.rightSideOptions.renderType === '海量点'"
              >
                <el-tab-pane label="矢量" :name="0">
                  <el-form-item label="图形">
                    <ft-select
                      v-model="state.styleConfig['0'].markerType"
                      :dic="markerType"
                      placeholder="placeholder"
                      @change="handleChange('markerType', state.styleConfig['0'].markerType, _)"
                    >
                    </ft-select>
                  </el-form-item>
                  <el-form-item label="填充">
                    <ft-color-picker
                      v-model="state.styleConfig['0'].markerFill"
                      format="rgb"
                      :alpha="true"
                      showInput
                      @change="handleChange('markerFill', state.styleConfig['0'].markerFill, _)"
                    />
                  </el-form-item>
                  <el-form-item label="尺寸">
                    <div class="flex">
                      <ft-input
                        type="number"
                        v-model="state.styleConfig['0'].markerWidth"
                        :min="0"
                        bottomLabel="宽度"
                        @change="handleChange('markerWidth', state.styleConfig['0'].markerWidth, _)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model="state.styleConfig['0'].markerHeight"
                        :min="0"
                        bottomLabel="高度"
                        @change="
                          handleChange('markerHeight', state.styleConfig['0'].markerHeight, _)
                        "
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="描边宽度">
                    <ft-input
                      type="number"
                      :min="0"
                      v-model="state.styleConfig['0'].markerLineWidth"
                      @change="
                        handleChange('markerLineWidth', state.styleConfig['0'].markerLineWidth, _)
                      "
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="描边颜色">
                    <ft-color-picker
                      v-model="state.styleConfig['0'].markerLineColor"
                      format="rgb"
                      :alpha="true"
                      showInput
                      @change="
                        handleChange('markerLineColor', state.styleConfig['0'].markerLineColor, _)
                      "
                    />
                  </el-form-item>
                  <!-- <el-form-item label="泛光">
                    <el-checkbox
                      v-model="state.styleConfig['0'].markerBloom"
                      @change="handleChange('markerBloom', state.styleConfig['0'].markerBloom, _)"
                    ></el-checkbox>
                  </el-form-item> -->
                  <el-form-item label="随视图缩放">
                    <el-checkbox
                      v-model="state.styleConfig['0'].fitView"
                      @change="handleChange('fitView', state.styleConfig['0'].fitView, _)"
                    ></el-checkbox>
                  </el-form-item>
                  <el-form-item label="总是在最前">
                    <el-checkbox
                      v-model="state.styleConfig['0'].bringToTop"
                      @change="handleChange('bringToTop', state.styleConfig['0'].bringToTop, _)"
                    ></el-checkbox>
                  </el-form-item>
                </el-tab-pane>
                <el-tab-pane label="图片" :name="1">
                  <el-form-item label="图片填充">
                    <div class="upload-box">
                      <ft-upload
                        v-model="state.styleConfig['1'].markerFile"
                        :multiple="false"
                        :accept="['.jpg', '.jpeg', '.png']"
                        resourceType="1"
                        :showFileList="true"
                        :resouceUpload="true"
                        systemResouce="[2,5]"
                        @change="handleChange('markerFile', state.styleConfig['1'].markerFile, _)"
                      >
                        <template #newbtn>
                          <el-button class="purple" @click.stop="hanldeIcon">选择图标</el-button>
                        </template>
                      </ft-upload>
                    </div>
                  </el-form-item>
                  <el-form-item label="尺寸">
                    <div class="flex">
                      <ft-input
                        type="number"
                        v-model="state.styleConfig['1'].markerWidth"
                        :min="0"
                        bottomLabel="宽度"
                        @change="handleChange('markerWidth', state.styleConfig['1'].markerWidth, _)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model="state.styleConfig['1'].markerHeight"
                        :min="0"
                        bottomLabel="高度"
                        @change="
                          handleChange('markerHeight', state.styleConfig['1'].markerHeight, _)
                        "
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="颜色叠加">
                    <ft-color-picker
                      v-model="state.styleConfig['1'].markerFill"
                      format="rgb"
                      :alpha="true"
                      showInput
                      @change="handleChange('markerFill', state.styleConfig['1'].markerFill, _)"
                    />
                  </el-form-item>
                  <!-- <el-form-item label="泛光">
                    <el-checkbox
                      v-model="state.styleConfig['1'].markerBloom"
                      @change="handleChange('markerBloom', state.styleConfig['1'].markerBloom, _)"
                    ></el-checkbox>
                  </el-form-item> -->
                  <el-form-item label="随视图缩放">
                    <el-checkbox
                      v-model="state.styleConfig['1'].fitView"
                      @change="handleChange('fitView', state.styleConfig['1'].fitView, _)"
                    ></el-checkbox>
                  </el-form-item>
                  <el-form-item label="总在最前面">
                    <el-checkbox
                      v-model="state.styleConfig['1'].bringToTop"
                      @change="handleChange('bringToTop', state.styleConfig['1'].bringToTop, _)"
                    ></el-checkbox>
                  </el-form-item>
                </el-tab-pane>
              </el-tabs>
              <template v-if="state.data.rightSideOptions.renderType === '热力图'">
                <el-form-item label="半径">
                  <ft-slider-input
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.heatmapStyle.radius"
                    @change="
                      handleChange(
                        'heatmapradius',
                        state.data.rightSideOptions.heatmapStyle.radius,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="模糊度">
                  <ft-slider-input
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.heatmapStyle.blur"
                    @change="
                      handleChange('heatmapblur', state.data.rightSideOptions.heatmapStyle.blur, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="离地高度">
                  <ft-slider-input
                    type="input"
                    :min="0"
                    :max="500"
                    :step="1"
                    showInput
                    v-model="state.data.rightSideOptions.altitude"
                    @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.heatmapStyle.opacity"
                    @change="
                      handleChange(
                        'heatmapopacity',
                        state.data.rightSideOptions.heatmapStyle.opacity,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="权重字段">
                  <ft-input
                    v-model="state.data.rightSideOptions.heatmapStyle.valuefield"
                    @change="handleChange('heatmapvaluefield', state.data.rightSideOptions, _)"
                  />
                </el-form-item>
                <el-form-item label="热度色带">
                  <color-ribbon
                    v-model="state.data.rightSideOptions.heatmapStyle.colors"
                    @change="
                      handleChange(
                        'heatmapgradient',
                        state.data.rightSideOptions.heatmapStyle.colors,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="网格模式">
                  <el-checkbox
                    v-model="state.data.rightSideOptions.heatmapStyle.gridPattern"
                    @change="
                      handleChange(
                        'gridPattern',
                        state.data.rightSideOptions.heatmapStyle.gridPattern,
                        _
                      )
                    "
                  ></el-checkbox>
                </el-form-item>
                <el-form-item
                  label="网格大小"
                  v-if="state.data.rightSideOptions.heatmapStyle.gridPattern"
                >
                  <ft-slider-input
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.heatmapStyle.gridSize"
                    @change="
                      handleChange('gridSize', state.data.rightSideOptions.heatmapStyle.gridSize, _)
                    "
                  />
                </el-form-item>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '柱状热力'">
                <el-form-item label="半径">
                  <ft-slider-input
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.colHeatmapStyle.radius"
                    @change="
                      handleChange(
                        'heatmapradius',
                        state.data.rightSideOptions.colHeatmapStyle.radius,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="模糊度">
                  <ft-slider-input
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.colHeatmapStyle.blur"
                    @change="
                      handleChange(
                        'heatmapblur',
                        state.data.rightSideOptions.colHeatmapStyle.blur,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="离地高度">
                  <ft-slider-input
                    type="input"
                    :min="0"
                    :max="500"
                    :step="1"
                    showInput
                    v-model="state.data.rightSideOptions.altitude"
                    @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.colHeatmapStyle.opacity"
                    @change="
                      handleChange(
                        'heatmapopacity',
                        state.data.rightSideOptions.colHeatmapStyle.opacity,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="权重字段">
                  <ft-input
                    v-model="state.data.rightSideOptions.colHeatmapStyle.valuefield"
                    @change="handleChange('heatmapvaluefield', state.data.rightSideOptions, _)"
                  />
                </el-form-item>
                <el-form-item label="热度色带">
                  <color-ribbon
                    v-model="state.data.rightSideOptions.colHeatmapStyle.colors"
                    @change="
                      handleChange(
                        'heatmapgradient',
                        state.data.rightSideOptions.colHeatmapStyle.colors,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="热力图高度">
                  <ft-slider-input
                    :min="0"
                    :max="5"
                    :step="0.1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.colHeatmapStyle.colHeight"
                    @change="
                      handleChange(
                        'colHeight',
                        state.data.rightSideOptions.colHeatmapStyle.colHeight,
                        _
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="网格大小">
                  <ft-slider-input
                    :min="0"
                    :max="30"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.colHeatmapStyle.gridSize"
                    @change="
                      handleChange(
                        'gridSize',
                        state.data.rightSideOptions.colHeatmapStyle.gridSize,
                        _
                      )
                    "
                  />
                </el-form-item>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '三维热力'">
                <el-form-item label="半径">
                  <ft-slider-input
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.heatmap3DStyle.size"
                    @change="handleChange('size', state.data.rightSideOptions.heatmap3DStyle, _)"
                  />
                </el-form-item>
                <el-form-item label="模糊度">
                  <ft-slider-input
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.heatmap3DStyle.gridScale"
                    @change="
                      handleChange('gridScale', state.data.rightSideOptions.heatmap3DStyle, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="离地高度">
                  <ft-slider-input
                    type="input"
                    :min="0"
                    :max="500"
                    :step="1"
                    showInput
                    v-model="state.data.rightSideOptions.altitude"
                    @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.heatmap3DStyle.opacity"
                    @change="
                      handleChange('opacity', state.data.rightSideOptions.heatmap3DStyle.opacity, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="高度拉伸">
                  <ft-input
                    type="number"
                    v-model="state.data.rightSideOptions.heatmap3DStyle.height"
                    @change="
                      handleChange('height', state.data.rightSideOptions.heatmap3DStyle.height, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="权重字段">
                  <ft-input
                    v-model="state.data.rightSideOptions.heatmap3DStyle.countProperty"
                    @change="
                      handleChange('countProperty', state.data.rightSideOptions.heatmap3DStyle, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="热度色带">
                  <color-ribbon
                    v-model="state.data.rightSideOptions.heatmap3DStyle.colors"
                    @change="handleChange('colors', state.data.rightSideOptions.heatmap3DStyle, _)"
                  />
                </el-form-item>
                <el-form-item label="线框模式">
                  <el-checkbox
                    v-model="state.data.rightSideOptions.heatmap3DStyle.wireframe"
                    @change="
                      handleChange(
                        'wireframe',
                        state.data.rightSideOptions.heatmap3DStyle.wireframe,
                        _
                      )
                    "
                  ></el-checkbox>
                </el-form-item>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '模型点'">
                <el-form-item label="模型">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.data.rightSideOptions.modelStyle.url"
                      :multiple="false"
                      resourceType="0"
                      :showFileList="true"
                      :resouceUpload="true"
                      systemResouce="[1,4]"
                      :type="0"
                      @change="handleChange('url', state.data.rightSideOptions.modelStyle.url, _)"
                    >
                      <template #newbtn>
                        <el-button class="purple" @click.stop="hanldeIcon">选择图标</el-button>
                      </template>
                    </ft-upload>
                  </div>
                </el-form-item>
                <el-form-item label="模型尺寸">
                  <ft-input
                    type="number"
                    showInput
                    v-model="state.data.rightSideOptions.modelStyle.size"
                    @change="handleChange('size', state.data.rightSideOptions.modelStyle.size, _)"
                  />
                </el-form-item>
                <ft-collapse-item title="旋转">
                  <el-form-item
                    :label="state.positonLabel[i]"
                    v-for="(key, i) in state.data.rightSideOptions.modelStyle.rotation"
                    :key="i"
                  >
                    <ft-slider-input
                      :min="-360"
                      :max="360"
                      :step="1"
                      type="input"
                      showInput
                      v-model="state.data.rightSideOptions.modelStyle.rotation[i]"
                      @change="
                        handleChange('rotation', state.data.rightSideOptions.modelStyle.rotation, _)
                      "
                    />
                  </el-form-item>
                </ft-collapse-item>
                <ft-collapse-item title="缩放">
                  <el-form-item
                    :label="state.positonLabel[i]"
                    v-for="(key, i) in state.data.rightSideOptions.modelStyle.scale"
                    :key="i"
                  >
                    <ft-input
                      type="number"
                      showInput
                      v-model="state.data.rightSideOptions.modelStyle.scale[i]"
                      @change="
                        handleChange('scale', state.data.rightSideOptions.modelStyle.scale, _)
                      "
                    />
                  </el-form-item>
                </ft-collapse-item>
                <ft-collapse-item title="偏移">
                  <el-form-item
                    :label="state.positonLabel[i]"
                    v-for="(key, i) in state.data.rightSideOptions.modelStyle.translation"
                    :key="i"
                  >
                    <ft-input
                      type="number"
                      showInput
                      v-model="state.data.rightSideOptions.modelStyle.translation[i]"
                      @change="
                        handleChange(
                          'translation',
                          state.data.rightSideOptions.modelStyle.translation,
                          _
                        )
                      "
                    />
                  </el-form-item>
                </ft-collapse-item>
                <el-form-item label="阴影">
                  <el-switch
                    v-model="state.data.rightSideOptions.modelStyle.shadow"
                    @change="
                      handleChange('shadow', state.data.rightSideOptions.modelStyle.shadow, _)
                    "
                  ></el-switch>
                </el-form-item>
                <el-form-item label="发光">
                  <el-switch
                    v-model="state.data.rightSideOptions.modelStyle.bloom"
                    @change="handleChange('bloom', state.data.rightSideOptions.modelStyle.bloom, _)"
                  ></el-switch>
                </el-form-item>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '点聚合'">
                <el-form-item label="最大聚合等级">
                  <ft-slider-input
                    :min="0"
                    :max="22"
                    :step="1"
                    type="input"
                    showInput
                    v-model="state.data.rightSideOptions.clusterStyle.maxClusterZoom"
                    @change="
                      handleChange(
                        'maxClusterZoom',
                        state.data.rightSideOptions.clusterStyle.maxClusterZoom,
                        _
                      )
                    "
                  />
                </el-form-item>
                <div class="second_collapse">
                  <ft-collapse-item title="图片">
                    <el-form-item label="基础图片">
                      <div class="upload-box">
                        <ft-upload
                          v-model="state.data.rightSideOptions.clusterStyle.baseMarkerFile"
                          :multiple="false"
                          :accept="['.jpg', '.jpeg', '.png']"
                          resourceType="1"
                          :showFileList="true"
                          :resouceUpload="true"
                          systemResouce="[2,5]"
                          @change="
                            handleChange(
                              'baseMarkerFile',
                              state.data.rightSideOptions.clusterStyle.baseMarkerFile,
                              _
                            )
                          "
                        >
                          <template #newbtn>
                            <el-button class="purple" @click.stop="hanldeIcon">选择图标</el-button>
                          </template>
                        </ft-upload>
                      </div>
                    </el-form-item>
                    <el-form-item label="尺寸">
                      <div class="flex">
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.baseMarkerWidth"
                          :min="0"
                          bottomLabel="宽度"
                          @change="
                            handleChange(
                              'baseMarkerWidth',
                              state.data.rightSideOptions.clusterStyle.baseMarkerWidth,
                              _
                            )
                          "
                        />
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.baseMarkerHeight"
                          :min="0"
                          bottomLabel="高度"
                          @change="
                            handleChange(
                              'baseMarkerHeight',
                              state.data.rightSideOptions.clusterStyle.baseMarkerHeight,
                              _
                            )
                          "
                        />
                      </div>
                    </el-form-item>
                    <el-form-item label="聚合图片">
                      <div class="upload-box">
                        <ft-upload
                          v-model="state.data.rightSideOptions.clusterStyle.markerFile"
                          :multiple="false"
                          :accept="['.jpg', '.jpeg', '.png']"
                          resourceType="1"
                          :showFileList="true"
                          :resouceUpload="true"
                          systemResouce="[2,5]"
                          @change="
                            handleChange(
                              'markerFile',
                              state.data.rightSideOptions.clusterStyle.markerFile,
                              _
                            )
                          "
                        >
                          <template #newbtn>
                            <el-button class="purple" @click.stop="hanldeIcon">选择图标</el-button>
                          </template>
                        </ft-upload>
                      </div>
                    </el-form-item>
                    <el-form-item label="尺寸">
                      <div class="flex">
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.markerWidth"
                          :min="0"
                          bottomLabel="宽度"
                          @change="
                            handleChange(
                              'markerWidth',
                              state.data.rightSideOptions.clusterStyle.markerWidth,
                              _
                            )
                          "
                        />
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.markerHeight"
                          :min="0"
                          bottomLabel="高度"
                          @change="
                            handleChange(
                              'markerHeight',
                              state.data.rightSideOptions.clusterStyle.markerHeight,
                              _
                            )
                          "
                        />
                      </div>
                    </el-form-item>
                  </ft-collapse-item>
                </div>
                <div class="second_collapse">
                  <ft-collapse-item title="文字">
                    <el-form-item label="字体">
                      <div class="flex">
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.textSize"
                          :min="0"
                          bottomLabel="大小"
                          @change="
                            handleChange(
                              'textSize',
                              state.data.rightSideOptions.clusterStyle.textSize,
                              _
                            )
                          "
                        />
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.textWeight"
                          :min="0"
                          :step="100"
                          bottomLabel="粗细"
                          @change="
                            handleChange(
                              'textWeight',
                              state.data.rightSideOptions.clusterStyle.textWeight,
                              _
                            )
                          "
                        />
                      </div>
                    </el-form-item>
                    <el-form-item label="偏移">
                      <div class="flex">
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.textDx"
                          bottomLabel="水平"
                          @change="
                            handleChange(
                              'textDx',
                              state.data.rightSideOptions.clusterStyle.textDx,
                              _
                            )
                          "
                        />
                        <ft-input
                          type="number"
                          v-model="state.data.rightSideOptions.clusterStyle.textDy"
                          bottomLabel="垂直"
                          @change="
                            handleChange(
                              'textDy',
                              state.data.rightSideOptions.clusterStyle.textDy,
                              _
                            )
                          "
                        />
                      </div>
                    </el-form-item>
                    <el-form-item label="颜色">
                      <ft-color-picker
                        v-model="state.data.rightSideOptions.clusterStyle.textFill"
                        format="rgb"
                        showInput
                        @change="
                          handleChange(
                            'textFill',
                            state.data.rightSideOptions.clusterStyle.textFill,
                            _
                          )
                        "
                      />
                    </el-form-item>
                  </ft-collapse-item>
                </div>
              </template>
            </template>
            <template v-if="state.data.dataType === 'polygon'">
              <ft-collapse-item
                v-if="state.data.rightSideOptions.renderType !== '水体效果'"
                title="填充效果"
                :isDisabled="true"
                v-model:disabled="state.styleConfig.topPolygon.enable"
                switchShow
                @handleVisible="
                  handleChange('enable', state.styleConfig.topPolygon.enable, 'topPolygon')
                "
              >
                <el-form-item label="自发光">
                  <el-checkbox
                    v-model="state.styleConfig.topPolygon.config.bloom"
                    @change="
                      handleChange('bloom', state.styleConfig.topPolygon.config.bloom, 'topPolygon')
                    "
                  ></el-checkbox>
                </el-form-item>
                <el-form-item label="ssr">
                  <el-checkbox
                    v-model="state.styleConfig.topPolygon.config.ssr"
                    @change="
                      handleChange('ssr', state.styleConfig.topPolygon.config.ssr, 'topPolygon')
                    "
                  ></el-checkbox>
                </el-form-item>
                <el-form-item label="透明度">
                  <ftSliderInput
                    v-model="state.styleConfig.topPolygon.config.polygonOpacity"
                    :min="0"
                    :max="1"
                    :step="0.1"
                    showInput
                    @change="
                      handleChange(
                        'polygonOpacity',
                        state.styleConfig.topPolygon.config.polygonOpacity,
                        'topPolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="填充颜色">
                  <ft-color-picker
                    v-model="state.styleConfig.topPolygon.config.material.baseColorFactor"
                    format="rgb"
                    showInput
                    @change="
                      handleChange(
                        'baseColorFactor',
                        state.styleConfig.topPolygon.config.material.baseColorFactor,
                        'topPolygon'
                      )
                    "
                  />
                </el-form-item>
                <!-- <el-form-item label="垂直灯光"></el-form-item>
              <el-form-item label="填充颜色"></el-form-item>
              <el-form-item label="填充贴图"></el-form-item> -->
              </ft-collapse-item>
              <ft-collapse-item
                v-if="state.data.rightSideOptions.renderType !== '水体效果'"
                title="边框效果"
                :isDisabled="true"
                v-model:disabled="state.styleConfig.outline.enable"
                switchShow
                @handleVisible="handleChange('enable', state.styleConfig.outline.enable, 'outline')"
              >
                <el-form-item label="类型">
                  <ft-select
                    v-model="state.styleConfig.outline.renderType"
                    :dic="polygonRenderType"
                    placeholder="placeholder"
                    @change="
                      handleChange('renderType', state.styleConfig.outline.renderType, 'outline')
                    "
                  >
                  </ft-select>
                </el-form-item>
                <el-form-item label="线填充">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.styleConfig.outline.config.linePatternFile"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      resourceType="1"
                      :showFileList="true"
                      :resouceUpload="true"
                      systemResouce="[2,5]"
                      @change="
                        handleChange(
                          'linePatternFile',
                          state.styleConfig.outline.config.linePatternFile,
                          'outline'
                        )
                      "
                    >
                    </ft-upload>
                  </div>
                </el-form-item>
                <el-form-item label="模型动画">
                  <ft-slider-input
                    :min="0"
                    :max="5"
                    :step="0.01"
                    showInput
                    v-model="state.styleConfig.outline.config.linePatternAnimSpeed"
                    @change="
                      handleChange(
                        'linePatternAnimSpeed',
                        state.styleConfig.outline.config.linePatternAnimSpeed,
                        'outline'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    :min="0"
                    :max="1"
                    :step="0.01"
                    showInput
                    v-model="state.styleConfig.outline.config.lineOpacity"
                    @change="
                      handleChange(
                        'lineOpacity',
                        state.styleConfig.outline.config.lineOpacity,
                        'outline'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="线宽">
                  <ft-slider-input
                    :min="0"
                    :step="0.1"
                    showInput
                    v-model="state.styleConfig.outline.config.lineWidth"
                    @change="
                      handleChange(
                        'lineWidth',
                        state.styleConfig.outline.config.lineWidth,
                        'outline'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="填充色">
                  <ft-color-picker
                    v-model="state.styleConfig.outline.config.lineColor"
                    format="rgb"
                    showInput
                    @change="
                      handleChange(
                        'lineColor',
                        state.styleConfig.outline.config.lineColor,
                        'outline'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="发光">
                  <el-checkbox
                    v-model="state.styleConfig.outline.config.bloom"
                    @change="
                      handleChange('bloom', state.styleConfig.outline.config.bloom, 'outline')
                    "
                  ></el-checkbox>
                </el-form-item>
              </ft-collapse-item>
              <!-- 图层类型为 建筑面 -->
              <ft-collapse-item
                v-if="state.data.rightSideOptions.renderType === '建筑效果'"
                title="窗体效果"
                :isDisabled="true"
                v-model:disabled="state.styleConfig.sidePolygon.enable"
                switchShow
                @handleVisible="
                  handleChange('enable', state.styleConfig.sidePolygon.enable, 'sidePolygon')
                "
              >
                <el-form-item label="窗体贴图">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.styleConfig.sidePolygon.config.material.baseColorTexture"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      resourceType="1"
                      :showFileList="true"
                      :resouceUpload="true"
                      systemResouce="[2,5]"
                      @change="
                        handleChange(
                          'baseColorTexture',
                          state.styleConfig.sidePolygon.config.material.baseColorTexture,
                          'sidePolygon'
                        )
                      "
                    >
                    </ft-upload>
                  </div>
                </el-form-item>
                <el-form-item label="窗体颜色">
                  <ft-color-picker
                    v-model="state.styleConfig.sidePolygon.config.material.baseColorFactor"
                    format="rgb"
                    showInput
                    @change="
                      handleChange(
                        'baseColorFactor',
                        state.styleConfig.sidePolygon.config.material.baseColorFactor,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="自发光颜色">
                  <ft-color-picker
                    v-model="state.styleConfig.sidePolygon.config.material.emissiveFactor"
                    format="rgb"
                    showInput
                    @change="
                      handleChange(
                        'emissiveFactor',
                        state.styleConfig.sidePolygon.config.material.emissiveFactor,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="发光因子">
                  <ft-slider-input
                    showInput
                    :min="0"
                    :max="5"
                    v-model="state.styleConfig.sidePolygon.config.material.emitColorFactor"
                    @change="
                      handleChange(
                        'emitColorFactor',
                        state.styleConfig.sidePolygon.config.material.emitColorFactor,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="混合模式">
                  <ft-select
                    v-model="state.styleConfig.sidePolygon.config.material.emitMultiplicative"
                    :dic="emitMultiplicative"
                    @change="
                      handleChange(
                        'emitMultiplicative',
                        state.styleConfig.sidePolygon.config.material.emitMultiplicative,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="色相">
                  <ft-input
                    type="number"
                    v-model="state.styleConfig.sidePolygon.config.material.hsv[0]"
                    @change="
                      handleChange(
                        'hsv',
                        state.styleConfig.sidePolygon.config.material.hsv,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="饱和度">
                  <ft-input
                    type="number"
                    v-model="state.styleConfig.sidePolygon.config.material.hsv[1]"
                    @change="
                      handleChange(
                        'hsv',
                        state.styleConfig.sidePolygon.config.material.hsv,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="明度">
                  <ft-input
                    type="number"
                    v-model="state.styleConfig.sidePolygon.config.material.hsv[2]"
                    @change="
                      handleChange(
                        'hsv',
                        state.styleConfig.sidePolygon.config.material.hsv,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="金属度">
                  <ft-slider-input
                    showInput
                    :min="0"
                    :max="1"
                    v-model="state.styleConfig.sidePolygon.config.material.roughnessFactor"
                    @change="
                      handleChange(
                        'roughnessFactor',
                        state.styleConfig.sidePolygon.config.material.roughnessFactor,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="粗糙度">
                  <ft-slider-input
                    showInput
                    :min="0"
                    :max="1"
                    v-model="state.styleConfig.sidePolygon.config.material.metallicFactor"
                    @change="
                      handleChange(
                        'metallicFactor',
                        state.styleConfig.sidePolygon.config.material.metallicFactor,
                        'sidePolygon'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="UV 偏移">
                  <div class="flex">
                    <ft-input
                      type="number"
                      bottomLabel="x"
                      v-model="state.styleConfig.sidePolygon.config.material.uvScale[0]"
                      @change="
                        handleChange(
                          'uvScale',
                          state.styleConfig.sidePolygon.config.material.uvScale,
                          'sidePolygon'
                        )
                      "
                    />
                    <ft-input
                      type="number"
                      bottomLabel="y"
                      v-model="state.styleConfig.sidePolygon.config.material.uvScale[1]"
                      @change="
                        handleChange(
                          'uvScale',
                          state.styleConfig.sidePolygon.config.material.uvScale,
                          'sidePolygon'
                        )
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="UV 重复">
                  <div class="flex">
                    <ft-input
                      type="number"
                      bottomLabel="x"
                      v-model="state.styleConfig.sidePolygon.config.material.uvOffset[0]"
                      @change="
                        handleChange(
                          'uvOffset',
                          state.styleConfig.sidePolygon.config.material.uvOffset,
                          'sidePolygon'
                        )
                      "
                    />
                    <ft-input
                      type="number"
                      bottomLabel="y"
                      v-model="state.styleConfig.sidePolygon.config.material.uvOffset[1]"
                      @change="
                        handleChange(
                          'uvOffset',
                          state.styleConfig.sidePolygon.config.material.uvOffset,
                          'sidePolygon'
                        )
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="自发光">
                  <el-switch
                    v-model="state.styleConfig.sidePolygon.config.bloom"
                    @change="
                      handleChange(
                        'bloom',
                        state.styleConfig.sidePolygon.config.bloom,
                        'sidePolygon'
                      )
                    "
                  ></el-switch>
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item
                v-if="state.data.rightSideOptions.renderType !== '水体效果'"
                title="反射"
                :isDisabled="true"
                v-model:disabled="state.styleConfig.ssr.enable"
                switchShow
                @handleVisible="handleChange('enable', state.styleConfig.ssr.enable, 'ssr')"
              >
                <el-form-item label="金属贴图">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.styleConfig.ssr.config.material.metallicRoughnessTexture"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      resourceType="1"
                      :showFileList="true"
                      :resouceUpload="true"
                      systemResouce="[2,5]"
                      @change="
                        handleChange(
                          'metallicRoughnessTexture',
                          state.styleConfig.ssr.config.material.metallicRoughnessTexture,
                          'ssr'
                        )
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="粗糙度">
                  <ftSliderInput
                    v-model="state.styleConfig.ssr.config.material.roughnessFactor"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    showInput
                    @change="
                      handleChange(
                        'roughnessFactor',
                        state.styleConfig.ssr.config.material.roughnessFactor,
                        'ssr'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="金属度">
                  <ftSliderInput
                    v-model="state.styleConfig.ssr.config.material.metallicFactor"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    showInput
                    @change="
                      handleChange(
                        'metallicFactor',
                        state.styleConfig.ssr.config.material.metallicFactor,
                        'ssr'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="法线贴图">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.styleConfig.ssr.config.material.normalTexture"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      resourceType="1"
                      :showFileList="true"
                      :resouceUpload="true"
                      systemResouce="[2,5]"
                      @change="
                        handleChange(
                          'normalTexture',
                          state.styleConfig.ssr.config.material.normalTexture,
                          'ssr'
                        )
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="法线强度因子">
                  <ftSliderInput
                    v-model="state.styleConfig.ssr.config.material.normalMapFactor"
                    :min="0"
                    :max="2"
                    :step="0.01"
                    showInput
                    @change="
                      handleChange(
                        'normalMapFactor',
                        state.styleConfig.ssr.config.material.normalMapFactor,
                        'ssr'
                      )
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item
                v-if="state.data.rightSideOptions.renderType !== '水体效果'"
                title="AO 效果设置"
                :isDisabled="true"
                v-model:disabled="state.styleConfig.aoEffect.enable"
                switchShow
                @handleVisible="
                  handleChange('enable', state.styleConfig.aoEffect.enable, 'aoEffect')
                "
              >
                <el-form-item label="遮蔽纹理">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state.styleConfig.aoEffect.config.material.occlusionTexture"
                      :multiple="false"
                      :accept="['.jpg', '.jpeg', '.png']"
                      resourceType="1"
                      :showFileList="true"
                      :resouceUpload="true"
                      systemResouce="[2,5]"
                      @change="
                        handleChange(
                          'occlusionTexture',
                          state.styleConfig.aoEffect.config.material.occlusionTexture,
                          'aoEffect'
                        )
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="清漆厚度">
                  <ft-input
                    type="number"
                    v-model="state.styleConfig.aoEffect.config.material.clearCoatThickness"
                    @change="
                      handleChange(
                        'clearCoatThickness',
                        state.styleConfig.aoEffect.config.material.clearCoatThickness,
                        'aoEffect'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="清漆强度因子">
                  <ftSliderInput
                    v-model="state.styleConfig.aoEffect.config.material.clearCoatFactor"
                    :min="0"
                    :max="2"
                    :step="0.01"
                    showInput
                    @change="
                      handleChange(
                        'clearCoatFactor',
                        state.styleConfig.aoEffect.config.material.clearCoatFactor,
                        'aoEffect'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="反射强度">
                  <ftSliderInput
                    v-model="state.styleConfig.aoEffect.config.material.clearCoatIor"
                    :min="0"
                    :max="2"
                    :step="0.01"
                    showInput
                    @change="
                      handleChange(
                        'clearCoatIor',
                        state.styleConfig.aoEffect.config.material.clearCoatIor,
                        'aoEffect'
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="清漆粗糙度">
                  <ftSliderInput
                    v-model="state.styleConfig.aoEffect.config.material.clearCoatRoughnessFactor"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    showInput
                    @change="
                      handleChange(
                        'clearCoatRoughnessFactor',
                        state.styleConfig.aoEffect.config.material.clearCoatRoughnessFactor,
                        'aoEffect'
                      )
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
              <template v-if="state.data.rightSideOptions.renderType === '水体效果'">
                <el-form-item label="显示">
                  <el-switch
                    v-model="state.styleConfig.water.enable"
                    @change="handleChange('enable', state.styleConfig.water.enable, 'water')"
                  ></el-switch>
                </el-form-item>
                <template v-if="state.styleConfig.water.enable">
                  <el-form-item label="开启后处理">
                    <el-switch
                      v-model="state.styleConfig.water.config.ssr"
                      @change="handleChange('ssr', state.styleConfig.water.config.ssr, 'water')"
                    ></el-switch>
                  </el-form-item>
                  <el-form-item label="水波法线纹理">
                    <!-- 需要先上传资源 -->
                    <div class="upload-box">
                      <ft-upload
                        v-model="state.styleConfig.water.config.texWaveNormal"
                        :multiple="false"
                        :accept="['.jpg', '.jpeg', '.png']"
                        resourceType="1"
                        :showFileList="true"
                        :resouceUpload="true"
                        systemResouce="[2,5]"
                        @change="
                          handleChange(
                            'texWaveNormal',
                            state.styleConfig.water.config.texWaveNormal,
                            'water'
                          )
                        "
                      />
                    </div>
                  </el-form-item>
                  <el-form-item label="水波扰动纹理">
                    <!-- 需要先上传资源 -->
                    <div class="upload-box">
                      <ft-upload
                        v-model="state.styleConfig.water.config.texWavePerturbation"
                        :multiple="false"
                        :accept="['.jpg', '.jpeg', '.png']"
                        resourceType="1"
                        :showFileList="true"
                        :resouceUpload="true"
                        systemResouce="[2,5]"
                        @change="
                          handleChange(
                            'texWavePerturbation',
                            state.styleConfig.water.config.texWavePerturbation,
                            'water'
                          )
                        "
                      />
                    </div>
                  </el-form-item>
                  <el-form-item label="水体流向方向">
                    <ft-slider-input
                      :min="0"
                      :max="360"
                      showInput
                      v-model="state.styleConfig.water.config.waterDirection"
                      @change="
                        handleChange(
                          'waterDirection',
                          state.styleConfig.water.config.waterDirection,
                          'water'
                        )
                      "
                    />
                  </el-form-item>
                  <el-form-item label="水体基础色">
                    <ft-color-picker
                      v-model="state.styleConfig.water.config.waterBaseColor"
                      format="rgb"
                      showInput
                      @change="
                        handleChange(
                          'waterBaseColor',
                          state.styleConfig.water.config.waterBaseColor,
                          'water'
                        )
                      "
                    />
                  </el-form-item>
                  <el-form-item label="开启动画">
                    <el-switch
                      v-model="state.styleConfig.water.config.animation"
                      @change="
                        handleChange('animation', state.styleConfig.water.config.animation, 'water')
                      "
                    ></el-switch>
                  </el-form-item>
                  <el-form-item label="contrast">
                    <ft-input
                      type="number"
                      v-model="state.styleConfig.water.config.contrast"
                      @change="
                        handleChange('contrast', state.styleConfig.water.config.contrast, 'water')
                      "
                    />
                  </el-form-item>
                  <el-form-item label="色相">
                    <ft-input
                      type="number"
                      v-model="state.styleConfig.water.config.hsv[0]"
                      @change="handleChange('hsv', state.styleConfig.water.config.hsv, 'water')"
                    />
                  </el-form-item>
                  <el-form-item label="饱和度">
                    <ft-input
                      type="number"
                      v-model="state.styleConfig.water.config.hsv[1]"
                      @change="handleChange('hsv', state.styleConfig.water.config.hsv, 'water')"
                    />
                  </el-form-item>
                  <el-form-item label="明度">
                    <ft-input
                      type="number"
                      v-model="state.styleConfig.water.config.hsv[2]"
                      @change="handleChange('hsv', state.styleConfig.water.config.hsv, 'water')"
                    />
                  </el-form-item>
                  <el-form-item label="缩放">
                    <ft-input
                      type="number"
                      :min="0"
                      :max="100"
                      v-model="state.styleConfig.water.config.uvScale"
                    />
                  </el-form-item>
                  <el-form-item label="水流速度">
                    <ft-input
                      type="number"
                      v-model="state.styleConfig.water.config.waterSpeed"
                      @change="
                        handleChange(
                          'waterSpeed',
                          state.styleConfig.water.config.waterSpeedm,
                          'water'
                        )
                      "
                    />
                  </el-form-item>
                </template>
              </template>
            </template>
          </el-collapse-item>
          <ft-collapse-item
            title="默认动画"
            :isDisabled="true"
            v-model:disabled="state.data.rightSideOptions.modelStyle.isAnimationPlay"
            switchShow
            @handleVisible="
              handleChange(
                'isAnimationPlay',
                state.data.rightSideOptions.modelStyle.isAnimationPlay,
                _
              )
            "
            v-if="state.data.rightSideOptions.renderType === '模型点'"
          >
            <el-form-item label="是否循环">
              <el-switch
                v-model="state.data.rightSideOptions.modelStyle.isAnimationLoop"
                @change="
                  handleChange(
                    'isAnimationLoop',
                    state.data.rightSideOptions.modelStyle.isAnimationLoop,
                    _
                  )
                "
              ></el-switch>
            </el-form-item>
          </ft-collapse-item>
        </el-collapse>
      </template>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch, defineProps, defineEmits } from 'vue';
import { useStore } from 'vuex';
import _, { omit } from 'lodash';
import { getAllCityLayersEdit } from '@/api/build';
import {
  layerLinesDic,
  layerPointsDic,
  layerPolygonsDic,
  markerType,
  tileType,
  imageType,
  polygonRenderType,
  emitMultiplicative,
  direction,
  maxGPUMemory,
  loadingAccuracy,
  tubeType,
  colorSpaceType,
  versionType,
  wmsFormatType,
  wmsIsTransparent,
  emitterShape
} from '@/option/layerConfig';
import { formatDate } from '@/utils/util';
// import { formatDate, mergeData } from '@/utils/util';
import polygonConfig from '@/views/build/components/configuration/polygonConfig.vue';
import { strToJson } from '@/funcity/utils/util';
// import { formatColor } from '@/funcity/core/tileLayer/3dTilesLayer';
import { addEventListener } from '@/funcity/core/eventHandle/eventHandle';
import ColorRibbon from '@/components/ft-element/color-ribbon.vue';
// import {
//   PointGeojsonRightOptions,
//   LineGeojsonRightOptions,
//   PolygonGeojsonRightOptions
// } from '@/funcity/config/default';

const { VITE_APP_WEBSITE_PAY } = process.env;
const emit = defineEmits(['changeTemplate']);

const store = useStore();
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  },
  polygonKey: {
    type: Array
  },
  pointKey: {
    type: Array
  }
});
const state = reactive({
  isSceneStatus: false,
  roleName: '',
  data: {},
  options: {
    versionData: versionType,
    wmsFormatData: wmsFormatType,
    isTransparent: wmsIsTransparent
  },
  styleConfig: null,
  showZoom: false,
  zoomInterval: [0, 22],
  layerActive: [
    '基础设置',
    '效果设置',
    '底图设置',
    '参数设置',
    '定位',
    '旋转',
    '缩放',
    '中心点',
    '旋转',
    '粒子设置',
    '粒子大小',
    '透明度',
    '发射器设置',
    '速度',
    '重力方向',
    '扩散'
  ],
  positonLabel: ['X', 'Y', 'Z'],
  ambientLight: null
});
// const tilesFillType = [
//   { id: 1, label: 'Number', value: 'number' },
//   { id: 2, label: 'String', value: 'string' }
//   // { id: 3, label: 'Boolean', value: 'boolean' }
// ];
const dateTypeArr = {
  line: layerLinesDic,
  point: layerPointsDic,
  polygon: layerPolygonsDic
};
const dataTypeDic = computed(() => {
  return dateTypeArr[state.data.dataType];
});
const pointKeys = computed(() => {
  return [{ label: '无', value: null }, ...props.pointKey];
});
const lineStyle = computed(() => {
  const style = {
    普通线: state.data.rightSideOptions.style,
    '3D飞线': state.data.rightSideOptions.style_od,
    '3D围栏': state.data.rightSideOptions.style_rippleWall,
    地下管线: state.data.rightSideOptions.style_tube
  };
  return style[state.data.rightSideOptions.renderType];
});
const heightKey = ref(null);

const handleChange = (name, value, configName) => {
  const config = { ...state.data, updatedTime: formatDate() };
  // if (name === 'ambientLight') {
  //   config.rightSideOptions.ambientLight = formatColor(value);
  // }
  let params = {
    id: state.data.id,
    historyName: '图层编辑',
    moduleId: store.state.active.sceneId,
    config: JSON.stringify(config),
    activeStatus: true,
    dataType: store.state.active.dataType,
    enable: state.data.enable,
    stateId: store.state.active.updateActiveState.tableId || 0
  };
  // 如果当前是父节点-只可修改name属性
  if (config.layers) params = { ...omit(params, ['config']), name: config.name };
  getAllCityLayersEdit(params).then((res) => {
    const { code } = res.data;
    if (code !== 200) return;
    store.commit('updateActiveField', {
      fields: ['layerActiveObj'],
      values: [{ name, value, configName, config }]
    });
    // store.commit('updateActiveField', {
    //   fields: ['stateLayers'],
    //   values: [{ name, value, configName }]
    // });
  });
};
const status = ref(false);
const hanldeIcon = () => {
  // 赋值
  status.value = !store.state.mutual.iconStatus;
  store.commit('updateIconStatus', status.value);
};
// 获取VIP权限
const getVIPRole = () => {
  if (VITE_APP_WEBSITE_PAY) window.open(VITE_APP_WEBSITE_PAY);
};
onMounted(() => {
  window.funcity.saveConfig = handleChange;
  state.isSceneStatus = props.disabled;
  addEventListener('modelMove', (res) => {
    if (!store.state.active.layerActive) return;
    store.state.active.layerActive.rightSideOptions.position = [...res];
    handleChange('position', store.state.active.layerActive.rightSideOptions.position);
  });
});
// 由于面配置修改过于频繁，暂时将面单独处理进行旧数据更新，避免配置数据不兼容情况
// const initPolygon = (n) => {
//   const data1 = JSON.parse(JSON.stringify(n.rightSideOptions));
//   return mergeData(PolygonGeojsonRightOptions, data1);
// };
const initActive = (n) => {
  // if (n.type === 'TileLayer') {
  //   state.layerActive = ['底图设置', '参数设置'];
  // } else
  if (n.dataType === 'model') {
    // state.layerActive = ['定位', '旋转', '缩放'];
    const modelKeys = Object.keys(state.data.rightSideOptions);
    if (!modelKeys.includes('renderOrder')) {
      state.data.rightSideOptions.renderOrder = 1;
    }
  }
  // else {
  //   state.layerActive = ['基础设置', '效果设置', '参数设置', '中心点'];
  // }
};
watch(
  () => store.state.active.infoByApplication,
  (n) => {
    const cityRole = n.userInfo.roleAuthorizationList.find(
      (item) => item.applicationCode === 'City'
    );
    state.roleName = cityRole.roleName;
  },
  { immediate: true, deep: true }
);
watch(
  [() => store.state.active.layerActive, () => store.state.active.menu],
  ([n, nm], [v]) => {
    if (nm && nm.isSide) return;
    state.isSceneStatus = nm && nm.label === '场景状态';
    if (!n && !v) return;
    state.data = n;
    if (!n.rightSideOptions) return;

    state.styleConfig = state.data.rightSideOptions?.style || null;
    state.showZoom = state.data.rightSideOptions?.maxZoom >= 0;
    if (state.showZoom) {
      state.zoomInterval = [
        state.data.rightSideOptions.minZoom,
        state.data.rightSideOptions.maxZoom
      ];
    }
    if (n.dropList && typeof n.dropList === 'string') {
      const list = strToJson(n.dropList);
      if (list.length > 0) {
        heightKey.value =
          list.map((item) => {
            return { label: item, value: item };
          }) || [];
      }
    }
    initActive(n);
  },
  { immediate: true }
);

watch(
  () => state.zoomInterval,
  (n) => {
    if (n[0] !== state.data.rightSideOptions.minZoom) {
      state.data.rightSideOptions.minZoom = Number(n[0]);
      handleChange('minZoom', Number(n[0]));
    }
    if (n[1] !== state.data.rightSideOptions.maxZoom) {
      state.data.rightSideOptions.maxZoom = Number(n[1]);
      handleChange('maxZoom', Number(n[1]));
    }
  }
);

// watch(
//   () => state.data.rightSideOptions?.ambientLight,
//   (n) => {
//     if (state.data.name === '倾斜摄影') state.ambientLight = formatColor(n);
//   },
//   { immediate: true }
// );

watch(
  () => store.state.mutual.file,
  (n) => {
    state.styleConfig['1'].markerFile = n;
    handleChange('markerFile', n);
  }
);
</script>
<style lang="scss" scoped>
@import './scss/index.scss';
.item-label {
  font-size: 18px;
  color: rgba(240, 248, 255, 0.573);
  padding-left: 12px;
}
.item-unit {
  font-size: 14px;
  color: rgba(240, 248, 255, 0.573);
  padding-left: 12px;
}
.layer-config {
  height: calc(100% - 60px);
  overflow: hidden;
}
.role-lock {
  margin-top: 100px;
  .role-img {
    margin: 0 auto;
    display: block;
  }
  p {
    width: 150px;
    height: 40px;
    font-size: 12px;
    text-align: center;
    font-weight: 500;
    color: #fff;
    line-height: 20px;
    margin: 32px 0 20px 0;
    display: inline-block;
  }
  .el-button {
    border-radius: 4px;
    padding: 10px 12px;
    font-size: 12px;
    display: block;
    margin: 0;
    text-align: center;
  }
  .getRole {
    margin-bottom: 13px;
    display: inline-block;
  }
  .changeTemplate {
    display: block;
    background-color: #3d404c;
    color: #fff;
    border-radius: 4px;
    border: none;
    margin: 0 auto;
  }
}
.layer-collapse {
  height: calc(100% - 132px) !important;
  padding-bottom: 16px;
}
:deep(.el-tabs) {
  .el-tabs__header {
    width: fit-content !important;
    margin: 0 auto;
    margin-bottom: 15px;
  }
  .el-tabs__item {
    height: 30px !important;
    line-height: 30px !important;
    padding: 0 30px !important;
  }
}
.normal-point_fontStyle .layer-type .mid-line {
  :deep(.el-input__wrapper) {
    padding: 0 25px 0 10px !important;
  }
}
</style>
