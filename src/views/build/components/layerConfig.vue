<!--
 * @Author: Su
 * @Date: 2023-11-27 16:39:39
 * @LastEditTime: 2025-04-24 17:06:17
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: 图层设置
 * @FilePath: \funcity-ide\src\views\build\components\layerConfig.vue
-->
<template>
  <div class="layer-config">
    <el-form-item label="图层名称">
      <ft-input
        v-model="state.data.name"
        :disabled="state.isSceneStatus || state.data.area || state.data.type === 'TileLayer'"
        @change="handleChange('name', state.data.name)"
      />
    </el-form-item>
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
        <el-form-item v-if="state.showZoom" label="层级设置">
          <ftSliderInput
            v-model="state.zoomInterval"
            range
            :show-stops="true"
            :min="0"
            :max="22"
            :step="0.1"
            show-input
          />
        </el-form-item>
        <component
          :is="
            DefineAsyncComponent({
              loader: Modeuls[getUrl(state.isV3 ? v3ActiveLayerCom : activeLayerCom)]
            })
          "
          v-if="state.isV3 ? v3ActiveLayerCom : activeLayerCom"
          v-model="state"
          :data="state.data"
          :polygon-key="props.polygonKey"
          @change="handleChange"
        />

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
                <el-form-item v-if="state.data.rightSideOptions.zIndex" label="底图层级">
                  <el-input
                    v-model="state.data.rightSideOptions.zIndex"
                    placeholder="请输入底图层级"
                    @change="handleChange('zIndex', state.data.rightSideOptions.zIndex, _)"
                  ></el-input>
                </el-form-item>
                <el-form-item label="url">
                  <ft-input
                    v-model="state.data.rightSideOptions.url"
                    type="textarea"
                    placeholder="请输入url"
                    @change="handleChange('url', state.data)"
                  />
                </el-form-item>
                <el-form-item label="数据格式">
                  <ft-select
                    v-model="state.data.rightSideOptions.layerFormat"
                    :dic="imageType"
                    placeholder="请选择"
                    @change="handleChange('layerFormat', state.data)"
                  />
                </el-form-item>
                <el-form-item label="坐标系">
                  <ft-input
                    v-model="state.data.rightSideOptions.crs"
                    placeholder="请输入坐标系"
                    @change="handleChange('crs', state.data)"
                  />
                </el-form-item>
                <!-- <el-form-item label="token">
                  <ft-input
                    type="textarea"
                    v-model="state.data.rightSideOptions.token"
                    placeholder="请输入token"
                    @change="handleChange('token', state.data.rightSideOptions.token)"
                  />
                </el-form-item> -->
              </template>
              <template v-if="state.data.layerType === 'wms'">
                <el-form-item label="url">
                  <el-input
                    v-model="state.data.rightSideOptions.urlTemplate"
                    type="textarea"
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
                    v-model="state.data.rightSideOptions.urlTemplate"
                    type="textarea"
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
              v-if="state.data.rightSideOptions.maskOptions"
              v-model:disabled="state.data.rightSideOptions.maskOptions.enable"
              name="颜色校正"
              title="颜色校正"
              :is-disabled="true"
              switch-show
              @handleVisible="
                handleChange('enable', state.data.rightSideOptions.maskOptions.enable, _)
              "
            >
              <el-form-item label="亮度">
                <ft-slider-input
                  v-model="state.data.rightSideOptions.maskOptions.brightness"
                  :min="0"
                  :max="800"
                  :step="1"
                  type="input"
                  show-input
                  @change="handleChange('brightness', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="对比度">
                <ft-slider-input
                  v-model="state.data.rightSideOptions.maskOptions.contrast"
                  :min="0"
                  :max="200"
                  :step="1"
                  type="input"
                  show-input
                  @change="handleChange('contrast', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="色调">
                <ft-slider-input
                  v-model="state.data.rightSideOptions.maskOptions['hue-rotate']"
                  :min="0"
                  :max="360"
                  :step="1"
                  type="input"
                  show-input
                  @change="handleChange('hue-rotate', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="反转">
                <ft-slider-input
                  v-model="state.data.rightSideOptions.maskOptions.invert"
                  :min="0"
                  :max="100"
                  :step="1"
                  type="input"
                  show-input
                  @change="handleChange('invert', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="饱和度">
                <ft-slider-input
                  v-model="state.data.rightSideOptions.maskOptions.saturate"
                  :min="0"
                  :max="2000"
                  :step="1"
                  type="input"
                  show-input
                  @change="handleChange('saturate', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
              <el-form-item label="深褐色">
                <ft-slider-input
                  v-model="state.data.rightSideOptions.maskOptions.sepia"
                  :min="0"
                  :max="100"
                  :step="1"
                  type="input"
                  show-input
                  @change="handleChange('sepia', state.data.rightSideOptions.maskOptions, _)"
                />
              </el-form-item>
            </ft-collapse-item>
          </template>
          <el-collapse-item v-if="state.styleConfig" name="基础设置" title="基础设置">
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
              v-if="
                state.data.dataType === 'line' &&
                state.data.rightSideOptions.renderType !== '地下管线'
              "
              label="透明度"
            >
              <ft-slider-input
                v-model="lineStyle.opacity"
                :min="0"
                :max="1"
                :step="0.01"
                show-input
                @change="handleChange('opacity', lineStyle.opacity, _)"
              />

              <ft-slider-input
                v-if="state.data.dataType === 'point'"
                v-model="state.data.rightSideOptions.markerFillOpacity"
                :min="0"
                :max="1"
                :step="0.01"
                show-input
                @change="
                  handleChange(
                    'markerFillOpacity',
                    state.data.rightSideOptions.markerFillOpacity,
                    _
                  )
                "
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
                v-model="lineStyle.altitude"
                type="number"
                :controls="false"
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
                v-model="lineStyle.height"
                type="number"
                :controls="false"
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
                v-model="lineStyle.height"
                type="number"
                :controls="false"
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
                v-model="lineStyle.curveNum"
                type="number"
                :controls="false"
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
                  v-model="state.data.rightSideOptions.style_tube.dataConfig.lineWidthVal"
                  type="number"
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
                v-model="state.data.rightSideOptions.altitude"
                type="number"
                :controls="false"
                @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
              ></ft-input>
            </el-form-item>
          </el-collapse-item>
          <el-collapse-item v-if="state.styleConfig" name="效果设置" title="效果设置">
            <template v-if="state.data.dataType === 'line'">
              <template v-if="state.data.rightSideOptions.renderType === '普通线'">
                <el-form-item label="颜色填充">
                  <ft-color-picker
                    v-model="state.styleConfig.color"
                    format="rgb"
                    show-input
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
                      :show-file-list="true"
                      :resouce-upload="true"
                      resource-type="1"
                      system-resouce="[2,5]"
                      @change="handleChange('fill', state.styleConfig.fill, _)"
                    />
                  </div>
                </el-form-item>
                <template v-if="state.styleConfig.fill">
                  <el-form-item label="x轴缩放">
                    <ft-slider-input
                      v-model="state.styleConfig.repeatX"
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      show-input
                      @change="handleChange('repeatX', state.styleConfig.repeatX, _)"
                    ></ft-slider-input>
                  </el-form-item>
                  <el-form-item label="y轴缩放">
                    <ft-slider-input
                      v-model="state.styleConfig.repeatY"
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      show-input
                      @change="handleChange('repeatY', state.styleConfig.repeatY, _)"
                    ></ft-slider-input>
                  </el-form-item>
                  <el-form-item label="速度">
                    <ft-slider-input
                      v-model="state.styleConfig.speed"
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      show-input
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
                    show-input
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
                      :show-file-list="true"
                      :resouce-upload="true"
                      resource-type="1"
                      @change="handleChange('odFill', lineStyle.odFill, _)"
                    />
                  </div>
                </el-form-item>
                <template v-if="lineStyle.odFill">
                  <el-form-item label="x轴缩放">
                    <ft-slider-input
                      v-model="lineStyle.repeatX"
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      show-input
                      @change="handleChange('repeatX', lineStyle.repeatX, _)"
                    />
                  </el-form-item>
                  <el-form-item label="y轴缩放">
                    <ft-slider-input
                      v-model="lineStyle.repeatY"
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      show-input
                      @change="handleChange('repeatY', lineStyle.repeatY, _)"
                    />
                  </el-form-item>
                </template>
                <el-form-item label="速度">
                  <ft-slider-input
                    v-model="lineStyle.speed"
                    :min="-10"
                    :max="10"
                    :step="0.1"
                    show-input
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
                        show-input
                        @change="handleChange('color', lineStyle.ripple.color, _)"
                      />
                    </el-form-item>
                    <el-form-item label="上升速度">
                      <ft-input
                        v-model="lineStyle.ripple.speed"
                        type="number"
                        :step="0.001"
                        @change="handleChange('speed', lineStyle.ripple.speed, _)"
                      />
                    </el-form-item>
                    <el-form-item label="间隔数">
                      <ft-input
                        v-model="lineStyle.ripple.num"
                        type="number"
                        :step="0.1"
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
                        show-input
                        @change="handleChange('color', lineStyle.img.color, _)"
                      />
                    </el-form-item>
                    <el-form-item label="贴图">
                      <div class="upload-box">
                        <ft-upload
                          v-model="lineStyle.img.fill"
                          :multiple="false"
                          :accept="['.jpg', '.jpeg', '.png']"
                          resource-type="1"
                          :show-file-list="true"
                          :resouce-upload="true"
                          system-resouce="[2,5]"
                          @change="handleChange('fill', lineStyle.img, _)"
                        />
                      </div>
                    </el-form-item>
                    <el-form-item label="速度">
                      <ft-input
                        v-model="lineStyle.img.speed"
                        type="number"
                        :min="0"
                        @change="handleChange('speed', lineStyle.img.speed, _)"
                      />
                    </el-form-item>
                    <el-form-item label="平铺数量">
                      <ft-input
                        v-model="lineStyle.img.repeatX"
                        type="number"
                        :min="0"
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
                      show-input
                      @change="handleChange('lineColor', lineStyle.symbol.lineColor, _)"
                    />
                  </el-form-item>
                  <el-form-item label="填充图片">
                    <div class="upload-box">
                      <ft-upload
                        v-model="lineStyle.symbol.linePatternFile"
                        :multiple="false"
                        :accept="['.jpg', '.jpeg', '.png']"
                        resource-type="1"
                        :show-file-list="true"
                        :resouce-upload="true"
                        system-resouce="[2,5]"
                        @change="
                          handleChange('linePatternFile', lineStyle.symbol.linePatternFile, _)
                        "
                      />
                    </div>
                  </el-form-item>
                  <el-form-item label="缩放比例">
                    <div class="flex flex-100">
                      <ft-input
                        v-model="lineStyle.symbol.uvScale[0]"
                        type="number"
                        bottom-label="x"
                        :min="-1"
                        :max="1"
                        :step="0.01"
                        @change="handleChange('uvScale', lineStyle.symbol.uvScale, _)"
                      ></ft-input>
                      <ft-input
                        v-model="lineStyle.symbol.uvScale[1]"
                        type="number"
                        bottom-label="y"
                        :min="-1"
                        :max="1"
                        :step="0.01"
                        @change="handleChange('uvScale', lineStyle.symbol.uvScale, _)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="填充动画">
                    <ft-slider-input
                      v-model="lineStyle.symbol.linePatternAnimSpeed"
                      :min="-10"
                      :max="10"
                      :step="0.1"
                      show-input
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
                      v-model="lineStyle.symbol.linePatternGap"
                      :min="0"
                      :step="0.1"
                      type="number"
                      show-input
                      @change="handleChange('linePatternGap', lineStyle.symbol.linePatternGap, _)"
                    />
                  </el-form-item>
                  <el-form-item label="金属度">
                    <ft-slider-input
                      v-model="lineStyle.symbol.metallicFactor"
                      :min="0"
                      :max="1"
                      :step="0.01"
                      show-input
                      @change="handleChange('metallicFactor', lineStyle.symbol.metallicFactor, _)"
                    />
                  </el-form-item>
                  <el-form-item label="粗糙度">
                    <ft-slider-input
                      v-model="lineStyle.symbol.roughnessFactor"
                      :min="0"
                      :max="1"
                      :step="0.01"
                      show-input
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
                      resource-type="1"
                      :show-file-list="true"
                      :resouce-upload="true"
                      system-resouce="[2,5]"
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
                      v-model="state.data.rightSideOptions.normalStyle.markerWidth"
                      type="number"
                      :min="0"
                      bottom-label="宽度"
                      @change="
                        handleChange('markerWidth', state.data.rightSideOptions.normalStyle, _)
                      "
                    />
                    <ft-input
                      v-model="state.data.rightSideOptions.normalStyle.markerHeight"
                      type="number"
                      :min="0"
                      bottom-label="高度"
                      @change="
                        handleChange('markerHeight', state.data.rightSideOptions.normalStyle, _)
                      "
                    />
                  </div>
                </el-form-item>
                <el-form-item label="图片偏移">
                  <div class="flex">
                    <ft-input
                      v-model="state.data.rightSideOptions.normalStyle.markerOffsetX"
                      type="number"
                      bottom-label="水平"
                      @change="
                        handleChange('markerOffsetX', state.data.rightSideOptions.normalStyle, _)
                      "
                    />
                    <ft-input
                      v-model="state.data.rightSideOptions.normalStyle.markerOffsetY"
                      type="number"
                      bottom-label="垂直"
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
                      v-model="state.data.rightSideOptions.normalStyle.markerTextOffsetX"
                      type="number"
                      bottom-label="水平"
                      @change="
                        handleChange(
                          'markerTextOffsetX',
                          state.data.rightSideOptions.normalStyle,
                          _
                        )
                      "
                    />
                    <ft-input
                      v-model="state.data.rightSideOptions.normalStyle.markerTextOffsetY"
                      type="number"
                      bottom-label="垂直"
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
                        v-model="state.data.rightSideOptions.altitude"
                        type="number"
                        :min="0"
                        bottom-label="静止高度"
                        @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                      />
                      <ft-input
                        v-model="state.data.rightSideOptions.sparkStyle.heightFloat"
                        type="number"
                        :min="0"
                        bottom-label="偏移高度"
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
                      v-model="state.data.rightSideOptions.sparkStyle.HCycle"
                      :min="0"
                      :max="50"
                      :step="1"
                      type="input"
                      show-input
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
                      v-model="state.data.rightSideOptions.sparkStyle.size"
                      type="number"
                      :min="0"
                      @change="handleChange('size', state.data.rightSideOptions.sparkStyle.size, _)"
                    />
                  </el-form-item>
                  <el-form-item label="最小比例">
                    <ft-slider-input
                      v-model="state.data.rightSideOptions.sparkStyle.minR"
                      :min="0"
                      :max="1"
                      :step="0.01"
                      type="input"
                      show-input
                      @change="handleChange('minR', state.data.rightSideOptions.sparkStyle.minR, _)"
                    />
                  </el-form-item>
                  <el-form-item label="呼吸频率">
                    <ft-slider-input
                      v-model="state.data.rightSideOptions.sparkStyle.cycle"
                      :min="0"
                      :max="50"
                      :step="1"
                      type="input"
                      show-input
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
                    v-model="state.data.rightSideOptions.sparkStyle.blur"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    show-input
                    @change="handleChange('blur', state.data.rightSideOptions.sparkStyle.blur, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.sparkStyle.opacity"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    show-input
                    @change="
                      handleChange('opacity', state.data.rightSideOptions.sparkStyle.opacity, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="颜色">
                  <ft-color-picker
                    v-model="state.data.rightSideOptions.sparkStyle.color"
                    format="rgb"
                    show-input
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
                v-if="state.data.rightSideOptions.renderType === '海量点'"
                v-model="state.data.rightSideOptions.ftMarkerType"
                @tab-change="handleChange('ftMarkerType', store.state.active.layerActive, _)"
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
                      show-input
                      @change="handleChange('markerFill', state.styleConfig['0'].markerFill, _)"
                    />
                  </el-form-item>
                  <el-form-item label="尺寸">
                    <div class="flex">
                      <ft-input
                        v-model="state.styleConfig['0'].markerWidth"
                        type="number"
                        :min="0"
                        bottom-label="宽度"
                        @change="handleChange('markerWidth', state.styleConfig['0'].markerWidth, _)"
                      ></ft-input>
                      <ft-input
                        v-model="state.styleConfig['0'].markerHeight"
                        type="number"
                        :min="0"
                        bottom-label="高度"
                        @change="
                          handleChange('markerHeight', state.styleConfig['0'].markerHeight, _)
                        "
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="描边宽度">
                    <ft-input
                      v-model="state.styleConfig['0'].markerLineWidth"
                      type="number"
                      :min="0"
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
                      show-input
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
                        resource-type="1"
                        :show-file-list="true"
                        :resouce-upload="true"
                        system-resouce="[2,5]"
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
                        v-model="state.styleConfig['1'].markerWidth"
                        type="number"
                        :min="0"
                        bottom-label="宽度"
                        @change="handleChange('markerWidth', state.styleConfig['1'].markerWidth, _)"
                      ></ft-input>
                      <ft-input
                        v-model="state.styleConfig['1'].markerHeight"
                        type="number"
                        :min="0"
                        bottom-label="高度"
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
                      show-input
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
                    v-model="state.data.rightSideOptions.heatmapStyle.radius"
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    show-input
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
                    v-model="state.data.rightSideOptions.heatmapStyle.blur"
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    show-input
                    @change="
                      handleChange('heatmapblur', state.data.rightSideOptions.heatmapStyle.blur, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="离地高度">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.altitude"
                    type="input"
                    :min="0"
                    :max="5000000"
                    :step="1"
                    show-input
                    @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.heatmapStyle.opacity"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    show-input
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
                  <ft-color-ribbon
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
                  v-if="state.data.rightSideOptions.heatmapStyle.gridPattern"
                  label="网格大小"
                >
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.heatmapStyle.gridSize"
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    show-input
                    @change="
                      handleChange('gridSize', state.data.rightSideOptions.heatmapStyle.gridSize, _)
                    "
                  />
                </el-form-item>
              </template>
              <template v-if="state.data.rightSideOptions.renderType === '柱状热力'">
                <el-form-item label="半径">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.colHeatmapStyle.radius"
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    show-input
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
                    v-model="state.data.rightSideOptions.colHeatmapStyle.blur"
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    show-input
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
                    v-model="state.data.rightSideOptions.altitude"
                    type="input"
                    :min="0"
                    :max="500"
                    :step="1"
                    show-input
                    @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.colHeatmapStyle.opacity"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    show-input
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
                  <ft-color-ribbon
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
                    v-model="state.data.rightSideOptions.colHeatmapStyle.colHeight"
                    :min="0"
                    :max="5000"
                    :step="0.1"
                    type="input"
                    show-input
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
                    v-model="state.data.rightSideOptions.colHeatmapStyle.gridSize"
                    :min="0"
                    :max="30"
                    :step="1"
                    type="input"
                    show-input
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
                    v-model="state.data.rightSideOptions.heatmap3DStyle.size"
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    show-input
                    @change="handleChange('size', state.data.rightSideOptions.heatmap3DStyle, _)"
                  />
                </el-form-item>
                <el-form-item label="模糊度">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.heatmap3DStyle.gridScale"
                    :min="0"
                    :max="300"
                    :step="1"
                    type="input"
                    show-input
                    @change="
                      handleChange('gridScale', state.data.rightSideOptions.heatmap3DStyle, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="离地高度">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.altitude"
                    type="input"
                    :min="0"
                    :max="500"
                    :step="1"
                    show-input
                    @change="handleChange('altitude', state.data.rightSideOptions.altitude, _)"
                  />
                </el-form-item>
                <el-form-item label="透明度">
                  <ft-slider-input
                    v-model="state.data.rightSideOptions.heatmap3DStyle.opacity"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    show-input
                    @change="
                      handleChange('opacity', state.data.rightSideOptions.heatmap3DStyle.opacity, _)
                    "
                  />
                </el-form-item>
                <el-form-item label="高度拉伸">
                  <ft-input
                    v-model="state.data.rightSideOptions.heatmap3DStyle.height"
                    type="number"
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
                  <ft-color-ribbon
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
                      resource-type="0"
                      :show-file-list="true"
                      :resouce-upload="true"
                      system-resouce="[1,4]"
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
                    v-model="state.data.rightSideOptions.modelStyle.size"
                    type="number"
                    show-input
                    @change="handleChange('size', state.data.rightSideOptions.modelStyle.size, _)"
                  />
                </el-form-item>
                <ft-collapse-item title="旋转">
                  <el-form-item
                    v-for="(key, i) in state.data.rightSideOptions.modelStyle.rotation"
                    :key="i"
                    :label="state.positonLabel[i]"
                  >
                    <ft-slider-input
                      v-model="state.data.rightSideOptions.modelStyle.rotation[i]"
                      :min="-360"
                      :max="360"
                      :step="1"
                      type="input"
                      show-input
                      @change="
                        handleChange('rotation', state.data.rightSideOptions.modelStyle.rotation, _)
                      "
                    />
                  </el-form-item>
                </ft-collapse-item>
                <ft-collapse-item title="缩放">
                  <el-form-item
                    v-for="(key, i) in state.data.rightSideOptions.modelStyle.scale"
                    :key="i"
                    :label="state.positonLabel[i]"
                  >
                    <ft-input
                      v-model="state.data.rightSideOptions.modelStyle.scale[i]"
                      type="number"
                      show-input
                      @change="
                        handleChange('scale', state.data.rightSideOptions.modelStyle.scale, _)
                      "
                    />
                  </el-form-item>
                </ft-collapse-item>
                <ft-collapse-item title="偏移">
                  <el-form-item
                    v-for="(key, i) in state.data.rightSideOptions.modelStyle.translation"
                    :key="i"
                    :label="state.positonLabel[i]"
                  >
                    <ft-input
                      v-model="state.data.rightSideOptions.modelStyle.translation[i]"
                      type="number"
                      show-input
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
                    v-model="state.data.rightSideOptions.clusterStyle.maxClusterZoom"
                    :min="0"
                    :max="22"
                    :step="1"
                    type="input"
                    show-input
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
                          resource-type="1"
                          :show-file-list="true"
                          :resouce-upload="true"
                          system-resouce="[2,5]"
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
                          v-model="state.data.rightSideOptions.clusterStyle.baseMarkerWidth"
                          type="number"
                          :min="0"
                          bottom-label="宽度"
                          @change="
                            handleChange(
                              'baseMarkerWidth',
                              state.data.rightSideOptions.clusterStyle.baseMarkerWidth,
                              _
                            )
                          "
                        />
                        <ft-input
                          v-model="state.data.rightSideOptions.clusterStyle.baseMarkerHeight"
                          type="number"
                          :min="0"
                          bottom-label="高度"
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
                          resource-type="1"
                          :show-file-list="true"
                          :resouce-upload="true"
                          system-resouce="[2,5]"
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
                          v-model="state.data.rightSideOptions.clusterStyle.markerWidth"
                          type="number"
                          :min="0"
                          bottom-label="宽度"
                          @change="
                            handleChange(
                              'markerWidth',
                              state.data.rightSideOptions.clusterStyle.markerWidth,
                              _
                            )
                          "
                        />
                        <ft-input
                          v-model="state.data.rightSideOptions.clusterStyle.markerHeight"
                          type="number"
                          :min="0"
                          bottom-label="高度"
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
                          v-model="state.data.rightSideOptions.clusterStyle.textSize"
                          type="number"
                          :min="0"
                          bottom-label="大小"
                          @change="
                            handleChange(
                              'textSize',
                              state.data.rightSideOptions.clusterStyle.textSize,
                              _
                            )
                          "
                        />
                        <ft-input
                          v-model="state.data.rightSideOptions.clusterStyle.textWeight"
                          type="number"
                          :min="0"
                          :step="100"
                          bottom-label="粗细"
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
                          v-model="state.data.rightSideOptions.clusterStyle.textDx"
                          type="number"
                          bottom-label="水平"
                          @change="
                            handleChange(
                              'textDx',
                              state.data.rightSideOptions.clusterStyle.textDx,
                              _
                            )
                          "
                        />
                        <ft-input
                          v-model="state.data.rightSideOptions.clusterStyle.textDy"
                          type="number"
                          bottom-label="垂直"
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
                        show-input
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
          </el-collapse-item>
          <ft-collapse-item
            v-if="state.data.rightSideOptions.renderType === '模型点'"
            v-model:disabled="state.data.rightSideOptions.modelStyle.isAnimationPlay"
            title="默认动画"
            :is-disabled="true"
            switch-show
            @handleVisible="
              handleChange(
                'isAnimationPlay',
                state.data.rightSideOptions.modelStyle.isAnimationPlay,
                _
              )
            "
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
import {
  computed,
  onMounted,
  reactive,
  ref,
  watch,
  defineProps,
  defineEmits,
  defineAsyncComponent
} from 'vue';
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
  direction,
  tubeType,
  versionType,
  wmsFormatType,
  wmsIsTransparent
} from '@/option/layerConfig';
import { formatDate } from '@/utils/util';
import { requireComponent, getUrl } from '@/views/build/components/configuration/index';
import { strToJson } from '@/funcity/utils/util';
import { addEventListener } from '@/funcity/core/eventHandle/eventHandle';

const { VITE_APP_WEBSITE_PAY } = getAllEnv();
const emit = defineEmits(['changeTemplate']);

// vite加载指定路径的所有模块
const Modeuls = requireComponent;
const DefineAsyncComponent = defineAsyncComponent;
const store = useStore();
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  },
  polygonKey: {
    type: Array,
    default: () => []
  },
  pointKey: {
    type: Array
  }
});
const state = reactive({
  isV3: getEnv('VITE_APP_CITY_VERSION') === '3.0',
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
    '填充效果',
    '底图设置',
    '参数设置',
    '窗体效果',
    'AO效果',
    '定位',
    '旋转',
    '缩放',
    '中心点',
    '旋转',
    '粒子设置',
    '粒子大小',
    '粒子颜色',
    '透明度',
    '发射器设置',
    '速度',
    '重力方向',
    '扩散',
    '陆地',
    '海洋'
  ],
  positonLabel: ['X', 'Y', 'Z'],
  // 起始 中部 末端
  directionLabel: ['起始', '中部', '末端'],
  ambientLight: null
});
const activeLayerCom = computed(() => {
  const { dataType, layerType, type } = state.data;
  let name = '';
  const dataTypeArr = ['polygon', 'model'];
  const layerTypeArr = [
    'geo3dTiles',
    'PointCloudTiles',
    'BimTiles',
    'gaussianSplats',
    'riseNode',
    'SkyFlyLine',
    'effectPlane',
    'particleEmitter',
    'lineArea',
    'cloud',
    'pointArea',
    'vecPlaneArea',
    'plane'
  ];
  const typeArr = ['TerrainService', 'Weather'];
  if (dataTypeArr.includes(dataType)) {
    name = `${dataType}Config`;
  } else if (layerTypeArr.includes(layerType)) {
    name = `${layerType}Config`;
  } else if (typeArr.includes(type)) {
    name = `${type}Config`;
  }
  return name;
});
const v3ActiveLayerCom = computed(() => {
  const { dataType, layerType, type, subType } = state.data;
  let name = '';
  const dataTypeArr = ['polygon', 'model'];
  const subTypeArr = ['cloud', 'plane'];
  const layerTypeArr = [
    'modelLayer',
    'geo3dTiles',
    'PointCloudTiles',
    'BimTiles',
    'gaussianSplats',
    'riseNode',
    'SkyFlyLine',
    'effectPlane',
    'particleEmitter',
    'lineArea',
    'pointArea',
    'vecPlaneArea'
  ];
  const typeArr = ['TerrainService', 'Weather'];
  if (subTypeArr.includes(subType)) {
    name = `${subType}Config`;
  } else if (dataTypeArr.includes(dataType)) {
    name = `${dataType}Config`;
  } else if (layerTypeArr.includes(layerType)) {
    name = `${layerType}Config`;
  } else if (typeArr.includes(type)) {
    name = `${type}Config`;
  }
  return name;
});
const dateTypeArr = {
  line: layerLinesDic,
  point: layerPointsDic,
  polygon: layerPolygonsDic
};
const dataTypeDic = computed(() => {
  return dateTypeArr[state.data.dataType];
});
const pointKeys = computed(() => {
  try {
    // 确保 props.pointKey 是有效的数组，并且初始化为默认值
    const points = Array.isArray(props.pointKey) ? props.pointKey : [];
    return [{ label: '无', value: null }, ...points];
  } catch (error) {
    return [{ label: '无', value: null }]; // 返回默认值以防出错
  }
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
  if (!name) return;
  const config = { ...state.data, updatedTime: formatDate() };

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
  // window.cityMgr.viewer.app.saveConfig = handleChange;
  state.isSceneStatus = props.disabled;
  addEventListener('modelMove', (res) => {
    if (!store.state.active.layerActive) return;
    store.state.active.layerActive.rightSideOptions.position = [...res];
    handleChange('position', store.state.active.layerActive.rightSideOptions.position);
  });
});

const initActive = (n) => {
  if (n.dataType === 'model') {
    const modelKeys = Object.keys(state.data.rightSideOptions);
    if (!modelKeys.includes('renderOrder')) {
      state.data.rightSideOptions.renderOrder = 1;
    }
  }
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
    color: var(--ft-color-white);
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
    color: var(--ft-color-white);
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
