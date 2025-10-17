<!--
 * @Author: Su
 * @Date: 2023-10-31 14:20:50
 * @LastEditTime: 2024-09-05 16:16:28
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: 场景设置
 * @FilePath: \funcity-ide\src\views\build\components\EnvironmentThree.vue
-->
<template>
  <el-tabs v-model="state.sceneActiveTabs">
    <el-tab-pane
      :label="item.label"
      :name="item.label"
      v-for="item in state.sceneTabs"
      :key="item.id"
      :disabled="item.isDisabled"
    >
      <template v-if="state.sceneActiveTabs === '场景'">
        <ft-collapse-item
          title="灯光"
          :isSeriesTabs="true"
          type="dataSeries"
          @handleSeries="handleLights"
        >
          <ft-series-tabs
            @tabClick="handleLightTabClick"
            @change="state.lightsTabs = $event"
            :option="state.lightsTabsName"
            ref="lightSeriesTabs"
          ></ft-series-tabs>
          <template v-if="state.lights.length > 0">
            <div class="light-list" v-for="(item, index) in state.lightsTabsName" :key="index">
              <template v-if="state.lightsTabs === item">
                <el-form-item label="启用">
                  <el-checkbox
                    v-model="state.lights[index].show"
                    @change="handleChange('lights', 'show', state.lights[index], `灯光-启用状态`)"
                  ></el-checkbox>
                </el-form-item>
                <el-form-item
                  label="开启辅助"
                  v-if="['spotLight', 'directionalLight'].includes(state.lights[index].type)"
                >
                  <el-checkbox
                    v-model="state.lights[index].isHelper"
                    @change="
                      handleChange('lights', 'isHelper', state.lights[index], `灯光-开启辅助`)
                    "
                  ></el-checkbox>
                </el-form-item>
                <el-form-item label="类型">
                  <ft-select
                    v-model="state.lights[index].type"
                    :dic="lightType"
                    @change="handleChange('lights', 'type', state.lights[index], `灯光-类型`)"
                  ></ft-select>
                </el-form-item>
                <el-form-item label="强度">
                  <ft-slider-input
                    v-model="state.lights[index].intensity"
                    :min="0"
                    :max="state.lights[index].type === 'spotLight' ? 5000000 : 50"
                    :step="0.1"
                    type="input"
                    showInput
                    @change="handleChange('lights', 'intensity', state.lights[index], `灯光-强度`)"
                  >
                  </ft-slider-input>
                </el-form-item>
                <template v-if="state.lights[index].type === 'hemiLight'">
                  <el-form-item label="天空颜色">
                    <ft-color-picker
                      v-model="state.lights[index].skyColor"
                      format="rgb"
                      showInput
                      @change="
                        handleChange('lights', 'skyColor', state.lights[index], `灯光-天空颜色`)
                      "
                    />
                  </el-form-item>
                  <el-form-item label="地面颜色">
                    <ft-color-picker
                      v-model="state.lights[index].groundColor"
                      format="rgb"
                      showInput
                      @change="
                        handleChange('lights', 'groundColor', state.lights[index], `灯光-地面颜色`)
                      "
                    />
                  </el-form-item>
                </template>
                <el-form-item label="颜色" v-else>
                  <ft-color-picker
                    v-model="state.lights[index].color"
                    format="rgb"
                    showInput
                    @change="handleChange('lights', 'color', state.lights[index], `灯光-颜色`)"
                  />
                </el-form-item>
                <template v-if="!['ambientLight', 'hemiLight'].includes(state.lights[index].type)">
                  <el-form-item label="距离">
                    <ft-input
                      type="number"
                      v-model="state.lights[index].distance"
                      :controls="false"
                      @change="handleChange('lights', 'distance', state.lights[index], `灯光-距离`)"
                    ></ft-input>
                  </el-form-item>
                  <template v-if="state.lights[index].type === 'directionalLight'">
                    <el-form-item label="旋转角">
                      <ft-slider-input
                        v-model="state.lights[index].rotateY"
                        :min="-180"
                        :max="180"
                        showInput
                        @change="
                          handleChange('lights', 'rotateY', state.lights[index], `灯光-旋转角`)
                        "
                      >
                      </ft-slider-input>
                    </el-form-item>
                    <el-form-item label="俯仰角">
                      <ft-slider-input
                        v-model="state.lights[index].rotateX"
                        :min="-90"
                        :max="90"
                        showInput
                        @change="
                          handleChange('lights', 'rotateX', state.lights[index], `灯光-俯仰角`)
                        "
                      >
                      </ft-slider-input>
                    </el-form-item>
                  </template>
                  <template v-if="state.lights[index].type === 'spotLight'">
                    <el-form-item label="最大范围">
                      <ft-slider-input
                        v-model="state.lights[index].angle"
                        :min="0"
                        :max="90"
                        showInput
                        @change="
                          handleChange('lights', 'angle', state.lights[index], `灯光-最大范围`)
                        "
                      >
                      </ft-slider-input>
                    </el-form-item>
                  </template>
                  <template v-if="['pointLight', 'spotLight'].includes(state.lights[index].type)">
                    <ft-collapse-item name="起点位置" title="起点位置">
                      <el-form-item
                        :label="value"
                        v-for="(value, i) in state.positionLabel"
                        :key="i"
                      >
                        <div class="flex flex-center-between">
                          <ft-input
                            type="number"
                            v-model="state.lights[index].position[i]"
                            :controls="false"
                            showInput
                            @change="
                              handleChange(
                                'lights',
                                'position',
                                state.lights[index],
                                `灯光-起点位置${state.positionLabel[i]}`
                              )
                            "
                          />
                        </div>
                      </el-form-item>
                    </ft-collapse-item>
                  </template>
                  <template v-if="state.lights[index].type !== 'pointLight'">
                    <ft-collapse-item name="焦点位置" title="焦点位置">
                      <el-form-item
                        :label="value"
                        v-for="(value, i) in state.positionLabel"
                        :key="i"
                      >
                        <ft-input
                          type="number"
                          :controls="false"
                          showInput
                          v-model="state.lights[index].target[i]"
                          @change="
                            handleChange(
                              'lights',
                              'target',
                              state.lights[index],
                              `灯光-焦点位置${value}`
                            )
                          "
                        />
                      </el-form-item>
                    </ft-collapse-item>
                  </template>
                  <template v-if="state.lights[index].type === 'pointLight'">
                    <el-form-item label="跟随相机">
                      <el-checkbox
                        v-model="state.lights[index].isFllowCamera"
                        @change="
                          handleChange(
                            'lights',
                            'isFllowCamera',
                            state.lights[index],
                            `灯光-跟随相机`
                          )
                        "
                      ></el-checkbox>
                    </el-form-item>
                  </template>
                  <div class="second_collapse">
                    <ft-collapse-item
                      title="阴影"
                      :isDisabled="true"
                      v-model:disabled="state.lights[index].isCastShadow"
                      switchShow
                      @change="
                        handleChange('lights', 'isCastShadow', state.lights[index], `灯光-阴影`)
                      "
                    >
                      <el-form-item
                        label="范围尺寸"
                        v-if="state.lights[index].type === 'directionalLight'"
                      >
                        <ft-input
                          type="number"
                          v-model="state.lights[index].shadowArea"
                          :controls="false"
                          @change="
                            handleChange(
                              'lights',
                              'shadowArea',
                              state.lights[index],
                              `灯光-范围尺寸`
                            )
                          "
                        ></ft-input>
                      </el-form-item>
                      <el-form-item label="偏移">
                        <ft-input
                          type="number"
                          v-model="state.lights[index].bias"
                          :controls="false"
                          @change="handleChange('lights', 'bias', state.lights[index], `灯光-偏移`)"
                        ></ft-input>
                      </el-form-item>
                      <el-form-item label="质量">
                        <ft-select
                          v-model="state.lights[index].mapSize"
                          :dic="mapSize"
                          @change="
                            handleChange('lights', 'mapSize', state.lights[index], `灯光-质量`)
                          "
                        />
                      </el-form-item>
                      <template v-if="state.lights[index].type === 'spotLight'">
                        <el-form-item label="聚焦">
                          <ft-input
                            type="number"
                            v-model="state.lights[index].focus"
                            :controls="false"
                            @change="
                              handleChange('lights', 'focus', state.lights[index], `灯光-聚焦`)
                            "
                          ></ft-input>
                        </el-form-item>
                      </template>
                      <el-form-item label="半径">
                        <ft-input
                          type="number"
                          v-model="state.lights[index].radius"
                          :controls="false"
                          @change="
                            handleChange('lights', 'radius', state.lights[index], `灯光-半径`)
                          "
                        ></ft-input>
                      </el-form-item>
                    </ft-collapse-item>
                  </div>
                </template>
              </template>
            </div>
          </template>
        </ft-collapse-item>
        <div v-for="subItem in sceneForm" :key="subItem.name">
          <ft-collapse-item
            v-if="subItem.type === 'collapse'"
            :title="subItem.name"
            :isDisabled="subItem.disabled"
            v-model:disabled="state[subItem.model].enable"
            switchShow
            @handleVisible="handleSceneChange(subItem, { model: subItem.subModel })"
          >
            <div class="form-item-list" v-for="config in subItem.config" :key="config.name">
              <el-form-item :label="config.name" v-if="getConcatResult(config, subItem)">
                <ft-color-picker
                  v-if="config.type === 'color'"
                  v-model="state[subItem.model][config.model]"
                  :format="config.format"
                  showInput
                  @change="handleSceneChange(subItem, config)"
                />
                <ftSliderInput
                  v-if="config.type === `slider-input`"
                  :min="config.min"
                  :max="config.max"
                  :step="config.step"
                  showInput
                  v-model="state[subItem.model][config.model]"
                  @change="handleSceneChange(subItem, config)"
                />
                <el-select
                  v-model="state[subItem.model][config.model]"
                  v-if="config.type === 'select'"
                  @change="handleSceneChange(subItem, config)"
                >
                  <el-option
                    v-for="optionKey in config.data"
                    :key="optionKey.id"
                    :label="optionKey.label"
                    :value="optionKey.value"
                  />
                </el-select>
                <template v-if="config.type === 'hdr' || config.type === 'upload'">
                  <div class="upload-box">
                    <ft-upload
                      v-model="state[subItem.model][config.model]"
                      :multiple="false"
                      :showFileList="config.showFileList || false"
                      :accept="config.accept"
                      :resourceType="config.resourceType"
                      :resouceUpload="config.resouceUpload"
                      :systemResouce="[2, 5, 6]"
                      @change="handleSceneChange(subItem, config)"
                    />
                  </div>
                </template>
              </el-form-item>
            </div>
          </ft-collapse-item>
        </div>
        <ft-collapse-item title="天空类型">
          <el-tabs class="sky-tabs" v-model="state.skyType" @tab-click="handleSkyTypeTabClick">
            <el-tab-pane label="动态天空" name="skyCloud">
              <ft-collapse-item title="色调映射">
                <el-form-item label="类型">
                  <ft-select
                    v-model="state.atmosphere.toneMappingMode"
                    :dic="toneMappingMode"
                    @change="
                      handleChange(
                        'atmosphere',
                        'toneMappingMode',
                        state.atmosphere.toneMappingMode,
                        `动态天空-色调映射强度`
                      )
                    "
                  ></ft-select>
                </el-form-item>
                <el-form-item label="强度">
                  <ft-slider-input
                    v-model="state.atmosphere.toneMappingExposure"
                    :min="0"
                    :max="30"
                    :step="0.01"
                    type="input"
                    showInput
                    @change="
                      handleChange(
                        'atmosphere',
                        'toneMappingExposure',
                        state.atmosphere.toneMappingExposure,
                        `动态天空-色调映射类型`
                      )
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item title="时间">
                <el-form-item label="日期（365D)">
                  <ft-slider-input
                    v-model="state.atmosphere.dayOfYear"
                    :min="0"
                    :max="365"
                    :step="1"
                    type="input"
                    showInput
                    @change="
                      handleChange(
                        'atmosphere',
                        'dayOfYear',
                        state.atmosphere.dayOfYear,
                        `当地时间-年中日期`
                      )
                    "
                  />
                </el-form-item>
                <el-form-item label="时间（24H）">
                  <ft-slider-input
                    v-model="state.atmosphere.timeOfDay"
                    :min="0"
                    :max="24"
                    :step="0.1"
                    type="input"
                    showInput
                    @change="
                      handleChange(
                        'atmosphere',
                        'timeOfDay',
                        state.atmosphere.timeOfDay,
                        `当地时间-当日时间`
                      )
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item
                title="动画"
                :isDisabled="true"
                v-model:disabled="state.atmosphere.enabledAnimation"
                switchShow
                @change="
                  handleChange(
                    'atmosphere',
                    'enabledAnimation',
                    !state.atmosphere.enabledAnimation,
                    `动态天空-启用动画`
                  )
                "
              >
                <el-form-item label="速度">
                  <ft-slider-input
                    v-model="state.atmosphere.speed"
                    :min="-1"
                    :max="1"
                    :step="0.01"
                    type="input"
                    showInput
                    @change="
                      handleChange('atmosphere', 'speed', state.atmosphere.speed, `动态天空-速度`)
                    "
                  />
                </el-form-item>
              </ft-collapse-item>
              <ft-collapse-item title="云">
                <el-form-item label="渲染质量">
                  <ft-select
                    v-model="state.skyCloud.quality"
                    :dic="cloudQualityOptions"
                    @change="
                      handleChange('skyCloud', 'quality', state.skyCloud, `动态天空-渲染质量`)
                    "
                  ></ft-select>
                </el-form-item>

                <el-form-item label="云层密度">
                  <ft-slider-input
                    v-model="state.skyCloud.coverage"
                    :min="0"
                    :max="1"
                    :step="0.01"
                    type="input"
                    showInput
                    @change="
                      handleChange('skyCloud', 'coverage', state.skyCloud, `动态天空-云层密度`)
                    "
                  />
                </el-form-item>

                <el-form-item label="云层风速">
                  <ft-slider-input
                    v-model="state.skyCloud.speed"
                    :min="0"
                    :max="500"
                    :step="1"
                    type="input"
                    showInput
                    @change="handleChange('skyCloud', 'speed', state.skyCloud, `动态天空-云层风速`)"
                  />
                </el-form-item>

                <el-form-item label="云层风向">
                  <ft-slider-input
                    v-model="state.skyCloud.angle"
                    :min="0"
                    :max="360"
                    :step="1"
                    type="input"
                    showInput
                    @change="handleChange('skyCloud', 'angle', state.skyCloud, `动态天空-云层风向`)"
                  />
                </el-form-item>
                <ft-collapse-item title="云层" class="cloud-layer-collapse">
                  <ft-series-tabs
                    @tabClick="handleCloudLayerTabClick"
                    @change="state.cloudLayerTabs = $event"
                    :option="state.cloudLayerTabsName"
                    :tabsBoxWidth="204"
                    ref="cloudLayerSeriesTabs"
                    class="cloud-layer-tabs"
                  ></ft-series-tabs>

                  <template v-if="state.skyCloud.cloudLayer.length > 0">
                    <div
                      class="cloud-list"
                      v-for="(item, index) in state.cloudLayerTabsName"
                      :key="index"
                    >
                      <template v-if="state.cloudLayerTabs === item">
                        <el-form-item label="启用">
                          <el-checkbox
                            v-model="state.skyCloud.cloudLayer[index].enabled"
                            @change="
                              handleChange(
                                `skyCloud`,
                                `cloudLayer[${index}]`,
                                state.skyCloud,
                                `云层-启用状态`
                              )
                            "
                          ></el-checkbox>
                        </el-form-item>
                        <el-form-item label="类型">
                          <ft-select
                            v-model="state.skyCloud.cloudLayer[index].channel"
                            :dic="cloudTypeOptions"
                            disabled
                            @change="
                              handleChange(
                                `skyCloud`,
                                `cloudLayer[${index}]`,
                                state.skyCloud,
                                `云层-类型`
                              )
                            "
                          ></ft-select>
                        </el-form-item>
                        <el-form-item label="云层高度">
                          <ft-slider-input
                            v-model="state.skyCloud.cloudLayer[index].altitude"
                            :min="500"
                            :max="10000"
                            :step="100"
                            type="input"
                            showInput
                            @change="
                              handleChange(
                                `skyCloud`,
                                `cloudLayer[${index}]`,
                                state.skyCloud,
                                `云层-高度`
                              )
                            "
                          />
                        </el-form-item>
                        <el-form-item label="云层厚度">
                          <ft-slider-input
                            v-model="state.skyCloud.cloudLayer[index].height"
                            :min="100"
                            :max="2000"
                            :step="50"
                            type="input"
                            showInput
                            @change="
                              handleChange(
                                `skyCloud`,
                                `cloudLayer[${index}]`,
                                state.skyCloud,
                                `云层-厚度`
                              )
                            "
                          />
                        </el-form-item>
                        <el-form-item label="阴影">
                          <el-checkbox
                            v-model="state.skyCloud.cloudLayer[index].shadow"
                            @change="
                              handleChange(
                                `skyCloud`,
                                `cloudLayer[${index}]`,
                                state.skyCloud,
                                `云层-阴影`
                              )
                            "
                          ></el-checkbox>
                        </el-form-item>
                      </template>
                    </div>
                  </template>
                </ft-collapse-item>
              </ft-collapse-item>
              <!--<el-form-item label="启用">
               <el-checkbox
                 v-model="state.skyCloud.isOpen"
                 @change="handleChange('skyCloud', 'isOpen', state.skyCloud, '动态天空-启用状态')"
               />
             </el-form-item>-->
              <!--<el-form-item label="启用太阳光">
                <el-switch
                  v-model="state.skyCloud.enableSunLight"
                  @change="
                    handleChange(
                      'skyCloud',
                      'enableSunLight',
                      state.skyCloud,
                      `空间特效-启用太阳光`
                    )
                  "
                />
              </el-form-item>-->
              <!--<el-form-item label="时间(单位时)">
                <ft-slider-input
                  v-model="state.skyCloud.time"
                  :min="0"
                  :max="24"
                  :step="1"
                  type="input"
                  showInput
                  @change="
                    handleChange('skyCloud', 'time', state.skyCloud, `动态天空-时间(单位时)`)
                  "
                />
              </el-form-item>
              <el-form-item label="曝光等级">
                <ft-slider-input
                  v-model="state.skyCloud.exposure"
                  :min="0"
                  :max="20"
                  :step="0.1"
                  type="input"
                  showInput
                  @change="
                    handleChange('skyCloud', 'exposure', state.skyCloud, `动态天空-曝光等级`)
                  "
                />
              </el-form-item>
              <el-form-item label="启动云效果">
                <el-switch
                  v-model="state.skyCloud.enableCloud"
                  @change="
                    handleChange('skyCloud', 'enableCloud', state.skyCloud, `空间特效-启动云效果`)
                  "
                />
              </el-form-item>
              <el-form-item label="云层类型">
                <el-select
                  v-model="state.skyCloud.cloudType"
                  @change="
                    handleChange('skyCloud', 'cloudType', state.skyCloud, '动态天空-云层类型')
                  "
                >
                  <el-option
                    v-for="optionKey in cloudType"
                    :key="optionKey.label"
                    :label="optionKey.label"
                    :value="optionKey.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="云层密度">
                <ft-slider-input
                  v-model="state.skyCloud.cloudy"
                  :min="0"
                  :max="1"
                  :step="0.1"
                  type="input"
                  showInput
                  @change="handleChange('skyCloud', 'cloudy', state.skyCloud, `动态天空-云层密度`)"
                />
              </el-form-item>
              <el-form-item label="云层厚度">
                <ft-slider-input
                  v-model="state.skyCloud.thickness"
                  :min="0"
                  :max="1"
                  :step="0.01"
                  type="input"
                  showInput
                  @change="
                    handleChange('skyCloud', 'thickness', state.skyCloud, `动态天空-云层厚度`)
                  "
                />
              </el-form-item>
              <el-form-item label="云层高度">
                <ft-input
                  type="number"
                  v-model="state.skyCloud.height"
                  :controls="false"
                  @change="handleChange('skyCloud', 'height', state.skyCloud, `动态天空-云层高度`)"
                />
              </el-form-item>
              <el-form-item label="速度">
                <ft-slider-input
                  v-model="state.skyCloud.speed"
                  :min="0"
                  :max="1"
                  :step="0.1"
                  type="input"
                  showInput
                  @change="handleChange('skyCloud', 'speed', state.skyCloud, `动态天空-速度`)"
                />
              </el-form-item>
              <el-form-item label="风向角度">
                <ft-slider-input
                  v-model="state.skyCloud.angle"
                  :min="0"
                  :max="360"
                  :step="1"
                  type="input"
                  showInput
                  @change="handleChange('skyCloud', 'angle', state.skyCloud, `动态天空-风向角度`)"
                />
              </el-form-item>-->
            </el-tab-pane>
            <el-tab-pane label="天空盒" name="skyBox">
              <el-form-item label="启用">
                <el-checkbox
                  v-model="state.skyBox.enable"
                  @change="handleChange('skyBox', 'enable', state.skyBox, `天空盒-启用状态`)"
                />
              </el-form-item>
              <el-form-item label="背景类型">
                <el-select
                  v-model="state.skyBox.backgroundType"
                  @change="
                    handleChange('skyBox', 'backgroundType', state.skyBox, '天空盒-背景类型')
                  "
                >
                  <el-option
                    v-for="optionKey in backgroundType"
                    :key="optionKey.label"
                    :label="optionKey.label"
                    :value="optionKey.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="背景样式">
                <ft-color-picker
                  v-if="state.skyBox.backgroundType === '颜色'"
                  v-model="state.skyBox.backgroundColor"
                  :format="rgb"
                  showInput
                  @change="
                    handleChange('skyBox', 'backgroundColor', state.skyBox, '天空盒-背景样式')
                  "
                />
                <div class="upload-box" v-else>
                  <ft-upload
                    v-model="state.skyBox.backgroundUrl"
                    :multiple="false"
                    :showFileList="true"
                    accept="[.zip]"
                    :resourceType="5"
                    :resouceUpload="true"
                    :systemResouce="[2, 5, 6]"
                    @change="
                      handleChange('skyBox', 'backgroundUrl', state.skyBox, '天空盒-背景样式')
                    "
                  />
                </div>
              </el-form-item>
            </el-tab-pane>
          </el-tabs>
        </ft-collapse-item>
      </template>
      <template v-if="state.sceneActiveTabs === '特效'">
        <template v-if="state.effectTabs === '空间特效'">
          <ft-collapse-item
            title="空间特效"
            :isSeriesTabs="true"
            type="dataSeries"
            @handleSeries="handleSpaceEffect"
          >
            <ft-series-tabs
              v-if="spaceEffectTabsName.length > 0"
              @change="state.spaceEffectTabs = $event"
              :option="spaceEffectTabsName"
            />
            <div v-for="(item, index) in spaceEffectTabsName" :key="index">
              <div v-if="item === state.spaceEffectTabs">
                <el-form-item label="启用">
                  <el-checkbox
                    v-model="state.spaceEffect[index].show"
                    @change="handleChange('spaceEffect', _, _, `空间特效-启用状态`)"
                  ></el-checkbox>
                </el-form-item>
                <el-form-item label="类型">
                  <ft-select
                    v-model="state.spaceEffect[index].type"
                    :dic="spaceEffectType"
                    placeholder="请选择"
                    @change="handleChangeEffect($event, index)"
                  ></ft-select>
                </el-form-item>
                <!-- 信息雨 -->
                <template v-if="['skyFlyLine'].includes(state.spaceEffect[index].type)">
                  <el-form-item label="偏移">
                    <div class="flex flex-center-between">
                      <ft-input
                        type="number"
                        v-model="state.spaceEffect[index].center[0]"
                        unit="X"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移X`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model="state.spaceEffect[index].center[1]"
                        unit="Y"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移Y`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model="state.spaceEffect[index].center[2]"
                        unit="Z"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移Z`)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="范围">
                    <div class="flex flex-center-between">
                      <ft-input
                        type="number"
                        v-model="state.spaceEffect[index].bounds[0]"
                        bottomLabel="水平最小值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-范围`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].bounds[2]"
                        bottomLabel="水平最大值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-范围`)"
                      ></ft-input>
                    </div>
                    <div class="flex flex-center-between">
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].bounds[1]"
                        bottomLabel="垂直最小值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-范围`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].bounds[3]"
                        bottomLabel="垂直最大值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-范围`)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="特效贴图">
                    <div class="upload-box">
                      <ft-upload
                        v-model="state.spaceEffect[index].imgurl"
                        :multiple="false"
                        accept="['.jpg','.jpeg','.png']"
                        resourceType="1"
                        :showFileList="true"
                        :resouceUpload="true"
                        systemResource="[2,5]"
                        @change="handleChange('spaceEffect', _, _, `空间特效-特效贴图`)"
                      >
                      </ft-upload>
                    </div>
                  </el-form-item>
                  <el-form-item label="最小高度">
                    <ft-input
                      type="number"
                      v-model.number="state.spaceEffect[index].height"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-最小高度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="密度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].lineNum"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-密度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="线长度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].scale"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-线长度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="速度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].count"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-速度`)"
                    ></ft-input>
                  </el-form-item>
                </template>
                <!-- 雨、雪 -->
                <template v-if="['rain', 'snow'].includes(state.spaceEffect[index].type)">
                  <el-form-item label="偏移">
                    <div class="flex flex-center-between">
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].position[0]"
                        unit="X"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].position[1]"
                        unit="Y"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].position[2]"
                        unit="Z"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移`)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <template v-if="['rain'].includes(state.spaceEffect[index].type)">
                    <el-form-item label="是否多云">
                      <el-switch
                        v-model="state.spaceEffect[index].isCloud"
                        @change="handleChange('spaceEffect', _, _, `空间特效-是否多云`)"
                      ></el-switch>
                    </el-form-item>
                    <el-form-item label="是否打雷">
                      <el-switch
                        v-model="state.spaceEffect[index].isThunder"
                        @change="handleChange('spaceEffect', _, _, `空间特效-是否打雷`)"
                      ></el-switch>
                    </el-form-item>
                  </template>
                  <el-form-item label="尺寸">
                    <ft-input
                      type="number"
                      v-model.number="state.spaceEffect[index].size"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-尺寸`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="密度">
                    <ft-input
                      type="number"
                      v-model.number="state.spaceEffect[index].count"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-密度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="速度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].speed"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-速度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="范围">
                    <ft-input
                      v-model.number="state.spaceEffect[index].area"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-范围`)"
                    ></ft-input>
                  </el-form-item>
                </template>
                <!-- 萤火虫 -->
                <template v-if="['glowworm'].includes(state.spaceEffect[index].type)">
                  <el-form-item label="偏移">
                    <div class="flex flex-center-between">
                      <ft-input
                        v-model.number="state.spaceEffect[index].offsetX"
                        unit="X"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移`)"
                      ></ft-input>
                      <ft-input
                        v-model.number="state.spaceEffect[index].offsetY"
                        unit="Y"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移`)"
                      ></ft-input>
                      <ft-input
                        v-model.number="state.spaceEffect[index].offsetZ"
                        unit="Z"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移`)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="半径">
                    <ft-input
                      v-model.number="state.spaceEffect[index].radius"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-半径`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="高度">
                    <div class="flex flex-center-between">
                      <ft-input
                        v-model.number="state.spaceEffect[index].minHeight"
                        bottomLabel="最小值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-高度-最小值`)"
                      ></ft-input>
                      <ft-input
                        v-model.number="state.spaceEffect[index].maxHeight"
                        bottomLabel="最大值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-高度-最大值`)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="密度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].density"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-密度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="颜色">
                    <ft-color-picker
                      v-model="state.spaceEffect[index].color"
                      :alpha="false"
                      format="rgb"
                      @change="handleChange('spaceEffect', _, _, `空间特效-颜色`)"
                    ></ft-color-picker>
                  </el-form-item>
                  <el-form-item label="亮度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].brightness"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-亮度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="线宽度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].lineWidth"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-线宽度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="个体缩放">
                    <ft-input
                      v-model.number="state.spaceEffect[index].scale"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-个体缩放`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="速度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].speed"
                      :controls="false"
                      @change="handleChange('spaceEffect', _, _, `空间特效-速度`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="可视距离">
                    <div class="flex flex-center-between">
                      <ft-input
                        v-model.number="state.spaceEffect[index].minViewDistance"
                        bottomLabel="最小值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-可视距离`)"
                      ></ft-input>
                      <ft-input
                        v-model.number="state.spaceEffect[index].maxViewDistance"
                        bottomLabel="最大值"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-可视距离`)"
                      ></ft-input>
                    </div>
                  </el-form-item>
                </template>
                <!-- 烟花 -->
                <template v-if="state.spaceEffect[index].type === 'fireworks'">
                  <el-form-item label="偏移">
                    <div class="flex flex-center-between">
                      <ft-input
                        v-model.number="state.spaceEffect[index].offsetX"
                        unit="X"
                        :controls="false"
                      ></ft-input>
                      <ft-input
                        v-model.number="state.spaceEffect[index].offsetY"
                        unit="Y"
                        :controls="false"
                      ></ft-input>
                      <ft-input
                        v-model.number="state.spaceEffect[index].offsetZ"
                        unit="Y"
                        :controls="false"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="半径">
                    <div class="flex flex-center-between">
                      <ft-input
                        v-model.number="state.spaceEffect[index].widthRadius"
                        bottomLabel="宽度"
                        :controls="false"
                      ></ft-input>
                      <ft-input
                        v-model.number="state.spaceEffect[index].heightRadius"
                        bottomLabel="高度"
                        :controls="false"
                      ></ft-input>
                    </div>
                  </el-form-item>
                  <el-form-item label="密度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].density"
                      :controls="false"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="颜色">
                    <ft-color-picker
                      v-model="state.spaceEffect[index].color"
                      :opacityShow="false"
                    ></ft-color-picker>
                  </el-form-item>
                  <el-form-item label="个体缩放">
                    <ft-input
                      v-model.number="state.spaceEffect[index].scale"
                      :controls="false"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="爆炸速度">
                    <ft-input
                      v-model.number="state.spaceEffect[index].speed"
                      :controls="false"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="发射间隔">
                    <ft-input
                      v-model.number="state.spaceEffect[index].interval"
                      :controls="false"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="可视距离">
                    <ft-input
                      v-model.number="state.spaceEffect[index].maxViewDistance"
                      bottomLabel="最大值"
                      :controls="false"
                    ></ft-input>
                  </el-form-item>
                </template>
              </div>
            </div>
          </ft-collapse-item>
        </template>
      </template>
    </el-tab-pane>
  </el-tabs>
</template>

<script setup>
import { computed, defineProps, nextTick, onMounted, reactive, ref, watch } from 'vue';
import EnvManager from '@/funcity/core/EnvManager';
import { getAllCityLayersEdit } from '@/api/build';
import { formatDate, uuid } from '@/utils/util';
import {
  lightType,
  mapSize,
  spaceEffectType,
  defaultLight,
  defaultSpaceEffect,
  backgroundType,
  toneMappingMode,
  cloudTypeOptions,
  cloudQualityOptions
} from '@/option/layerConfig';

import _, { cloneDeep } from 'lodash';
import FtSeriesTabs from '@/components/ft-element/series-tabs.vue';
import { useStore } from 'vuex';
import { sceneForm } from '@/views/build/config/formConfig';
import { ElMessage } from 'element-plus';

const store = useStore();
const props = defineProps({
  envData: {
    type: EnvManager,
    default: undefined,
    required: true
  },
  data: {
    type: [Array, Object],
    default: () => {}
  },
  moduleId: { type: Number }
});
const lightSeriesTabs = ref(null);
const cloudLayerSeriesTabs = ref(null);
const sceneData = computed(() => {
  return props.data;
});
const moduleId = computed(() => {
  return props.moduleId;
});
const state = reactive({
  sceneActiveTabs: '场景',
  effectsActive: '渲染器',
  sceneTabs: [
    { id: 1, label: '场景', name: 'scene', isDisabled: false },
    { id: 2, label: '特效', name: 'specialEffects', isDisabled: true }
  ],
  lightActive: 0,
  lightsShow: true,
  lightsTabs: '灯光1',
  lightsTabsName: ['灯光1', '灯光2', '灯光3'],
  cloudLayerActive: 0,
  cloudLayerTabs: '云层1',
  cloudLayerTabsName: ['云层1', '云层2', '云层3'],
  // 初始化默认云层配置，防止undefined错误
  skyCloud: {
    cloudLayer: [
      {
        channel: 'r',
        altitude: 2000,
        height: 650,
        densityScale: 0.2,
        shapeAmount: 1,
        shapeDetailAmount: 1,
        shadow: true,
        enabled: true,
        tabsName: '云层1'
      },
      {
        channel: 'g',
        altitude: 3000,
        height: 1200,
        densityScale: 0.2,
        shapeAmount: 1,
        shapeDetailAmount: 1,
        shadow: true,
        enabled: true,
        tabsName: '云层2'
      },
      {
        channel: 'b',
        altitude: 4500,
        height: 500,
        densityScale: 0.003,
        shapeAmount: 0.4,
        shapeDetailAmount: 0,
        enabled: true,
        tabsName: '云层3'
      }
    ]
  },
  ...sceneData.value,
  effectTabs: '画面特效',
  effectOption: ['画面特效'],
  // effectOption: ['画面特效', '空间特效'],
  spaceEffectTabs: '特效1',
  camerasTabs: '视角1',
  lightIconType: ['spotLight', 'directionalLight', 'pointLight'],
  lightIconPrefix: 'lightIcon-',
  envConfig: {},
  skyType: 'skyCloud',
  positionLabel: ['X', 'Y', 'Z'],
  localTime: {
    dayOfYear: 190,
    timeOfDay: 8.5
  },
  atmosphere: {
    toneMappingMode: `ACES_FILMIC`,
    toneMappingExposure: 10
  }
});

// tab名称
const spaceEffectTabsName = computed(() => {
  return state.spaceEffect.map((item) => item.tabsName);
});

const handleLightTabClick = (params) => {
  state.lightActive = Number(params.index || 0);
};

const handleCloudLayerTabClick = (params) => {
  state.cloudLayerActive = Number(params.index || 0);
};

// eslint-disable-next-line sonarjs/cognitive-complexity
const handleChange = (name, key, config, historyName) => {
  let result = state[name];
  const envData = ref(props.envData);
  if (name === 'lights') {
    result = Object.values(state[name]).map((item) => item);
    window.fteEditor.communication('updateLights', { key, config });
  } else {
    // 单独处理天空盒图片
    if (key === 'backgroundUrl') {
      const skyUpload = store.state.active.uploadUpdate;
      if (skyUpload && skyUpload.dropList.length > 6) {
        ElMessage.error('压缩包内容错误');
        return;
      }
      envData.value[name].skyboxData.name = skyUpload?.name || '';
      envData.value[name].skyboxData.img = skyUpload?.dropList || [];
      state.envConfig[name].skyboxData = envData.value[key]?.skyboxData;
    }
    if (typeof key === 'string' && key.startsWith('cloudLayer[')) {
      const match = key.match(/cloudLayer\[(\d+)\]/);
      if (match && match[1] !== undefined) {
        const index = parseInt(match[1], 10);
        if (!Number.isNaN(index) && index >= 0 && index < state[name].cloudLayer.length) {
          const tempArray = [...envData.value[name].cloudLayer];
          tempArray[index] = { ...state[name].cloudLayer[index] };
          envData.value[name].cloudLayer = tempArray;
        }
      }
    } else {
      // 常规处理
      // eslint-disable-next-line no-unused-expressions
      key ? (envData.value[name][key] = state[name][key]) : (envData.value[name] = state[name]);
    }
  }
  const params = {
    name,
    type: 'environment',
    moduleId: moduleId.value,
    config: JSON.stringify(result),
    updatedTime: formatDate(),
    historyName: `修改场景效果-${historyName}`,
    stateId: store.state.active.updateActiveState.tableId || 0
  };
  getAllCityLayersEdit(params);
};

// 处理天空类型标签点击
const handleSkyTypeTabClick = (e) => {
  state.skyType = e.paneName;
  if (props.envData && props.envData.skyType !== undefined) {
    const envData = ref(props.envData);
    envData.value.skyType = e.paneName;
  }
  handleChange('skyType', null, e.paneName, `天空类型`);
};

const handleLights = (type) => {
  const lastLight = state.lights[state.lights.length - 1] || { tabsName: '灯光0' };
  const addLabel =
    lastLight.tabsName.indexOf('灯光') >= 0 ? Number(lastLight.tabsName.split('灯光')[1]) + 1 : 1;
  if (type === 'add') {
    state.lightsTabsName.push(`灯光${addLabel}`);
    const config = {
      ...cloneDeep(defaultLight),
      tabsName: `灯光${addLabel}`,
      index: uuid()
    };
    state.lights.push(config);
    if (state.lights.length === 1) state.lightsTabs = state.lights[0].tabsName;
    handleChange('lights', '新增灯光', config);
  } else if (type === 'delete') {
    const config = cloneDeep(state.lights[state.lightActive]);
    state.lightsTabsName.splice(state.lightActive, 1);
    state.lights.splice(state.lightActive, 1);
    state.lightsTabs = state.lights[state.lightActive]?.tabsName ?? '';
    if (state.lightActive === state.lights.length) {
      state.lightActive -= 1;
    }
    handleChange('lights', '删除灯光', config);
  }
};

const getConcatResult = (config, subItem) => {
  const isConcat = 'concat' in config;
  const isConcatResult = 'concatResult' in config;
  let result = true;
  if (isConcat) {
    result = state[subItem.model][config.concat];
  }
  if (isConcat && isConcatResult) {
    // 如果设置了关联字段并且设置了关联字段结果
    result = state[subItem.model][config.concat] === config.concatResult;
  }
  return result;
};

// 接口更新
const handleUpdate = (name, historyName) => {
  const params = {
    name,
    type: 'environment',
    moduleId: moduleId.value,
    config: JSON.stringify({
      ...state[name],
      updatedTime: formatDate()
    }),
    historyName,
    stateId: store.state.active.updateActiveState.tableId || 0
  };
  return getAllCityLayersEdit(params);
};

// eslint-disable-next-line sonarjs/cognitive-complexity
const handleSceneChange = (item, subItem) => {
  const historyName = subItem.name
    ? `修改${state.sceneActiveTabs}-${item.name}-${subItem?.name}`
    : `修改${state.sceneActiveTabs}-${item?.name}`;

  const envData = ref(props.envData);
  const itemName = item?.model;
  const subItemName = subItem?.model;
  // 针对天空盒图片单独处理处理
  if (itemName === 'skyBox' && subItemName === 'backgroundUrl') {
    const skyUpload = store.state.active.uploadUpdate;
    if (skyUpload && skyUpload.dropList.length > 6) {
      ElMessage.error('压缩包内容错误');
      return;
    }
    envData.value[itemName].skyboxData.name = skyUpload?.name || '';
    envData.value[itemName].skyboxData.img = skyUpload?.dropList || [];

    state.envConfig[itemName].skyboxData = envData.value[itemName].skyboxData;
  }
  // 请求接口保存数据
  handleUpdate(itemName, historyName).then((res) => {
    if (res.data.code !== 200) return;
    envData.value[itemName][subItemName] = subItem
      ? state[item.model][subItem.model]
      : state[item.model];
    // 通知更新历史记录
    store.commit('updateActiveField', {
      fields: ['change'],
      values: [new Date().getTime()]
    });
  });
};
// 空间特效tabs
const handleSpaceEffect = (val) => {
  const len = spaceEffectTabsName.value.length;
  if (val === 'add') {
    state.spaceEffect.push({
      ...defaultSpaceEffect,
      tabsName: `特效${len + 1}`,
      index: uuid()
    });
    handleChange('spaceEffect', '新增空间特效');
  } else if (val === 'delete' && len > 0) {
    state.spaceEffect.pop();
    handleChange('spaceEffect', '删除空间特效');
    // const delItem = state.spaceEffect.pop();
    // functionList['deleteSpaceEffect'].bind(this)(delItem);
  }
};
// 切换空间特效类型
const handleChangeEffect = (type, index) => {
  const option = state.spaceEffect[index];
  if (option.type) {
    const item = defaultSpaceEffect[option.type];
    if (!item) return;
    Object.keys(item).forEach((key) => {
      this.$set(option, key, item[key]);
    });
    if (option.show) {
      // functionList['deleteSpaceEffect'].bind(this)(option);
      option.index = uuid();
      // this.updateEffect(type, option);
    }
  }
  handleChange('spaceEffect', '空间特效-类型切换');
};

watch(
  () => props.data,
  (env) => {
    if (Object.keys(env).length > 0) {
      state.envConfig = env;
      Object.keys(env).forEach((item) => {
        state[item] = env[item];
      });

      // 确保skyCloud.cloudLayer结构正确
      if (
        state.skyCloud &&
        (!state.skyCloud.cloudLayer ||
          !Array.isArray(state.skyCloud.cloudLayer) ||
          state.skyCloud.cloudLayer.length < 3)
      ) {
        state.skyCloud.cloudLayer = [
          {
            channel: 'r',
            altitude: 2000,
            height: 650,
            densityScale: 0.2,
            shapeAmount: 1,
            shapeDetailAmount: 1,
            shadow: true
          },
          {
            channel: 'g',
            altitude: 3000,
            height: 1200,
            densityScale: 0.2,
            shapeAmount: 1,
            shapeDetailAmount: 1,
            shadow: true
          },
          {
            channel: 'b',
            altitude: 4500,
            height: 500,
            densityScale: 0.003,
            shapeAmount: 0.4,
            shapeDetailAmount: 0
          }
        ];
      }
    }
  },
  { deep: true, immediate: true }
);

onMounted(() => {
  nextTick(() => {
    state.lightsTabsName = state.lights.map((item) => {
      return `${item.tabsName}`;
    });
    state.lightsTabs = state.lightsTabsName[0] || '';

    // 确保skyCloud和cloudLayer数组已正确初始化
    if (!state.skyCloud) {
      state.skyCloud = {};
    }

    if (
      !state.skyCloud.cloudLayer ||
      !Array.isArray(state.skyCloud.cloudLayer) ||
      state.skyCloud.cloudLayer.length < 3
    ) {
      state.skyCloud.cloudLayer = [
        {
          channel: 'r',
          altitude: 2000,
          height: 650,
          densityScale: 0.2,
          shapeAmount: 1,
          shapeDetailAmount: 1,
          shadow: true
        },
        {
          channel: 'g',
          altitude: 3000,
          height: 1200,
          densityScale: 0.2,
          shapeAmount: 1,
          shapeDetailAmount: 1,
          shadow: true
        },
        {
          channel: 'b',
          altitude: 4500,
          height: 500,
          densityScale: 0.003,
          shapeAmount: 0.4,
          shapeDetailAmount: 0
        }
      ];
    }
  });
});
</script>

<style lang="scss" scoped>
@import './scss/index.scss';
.light-list {
  width: 100%;
}
.upload-box {
  margin-top: 15px;
  box-sizing: border-box;
  .avatar-uploader {
    width: 100%;
    height: 100%;
  }
}
:deep(.el-upload) {
  width: 100%;
  height: 100%;
  .el-upload-dragger {
    height: 100px;
    padding: 0;
    background-color: rgba(24, 27, 36, 0.8) !important;
    border: none;
    box-sizing: border-box;
  }
}
:deep(.cameraView) {
  border-radius: 5px !important;
  padding: 0 20px;
  height: 25px;
  line-height: 25px;
  font-size: 14px;
  margin-left: 160px;
  &:active {
    transform: scale(0.8);
  }
}

/* 云层标签页特定样式 */
.cloud-layer-collapse {
  :deep(.el-tabs__header) {
    width: auto !important;
    margin: 0;
  }

  :deep(.el-tabs__item) {
    height: 30px;
    line-height: 30px;
    border-radius: 5px 5px 0px 0px !important;
    width: auto !important;
    flex-grow: 0 !important;
  }
}
.form-img {
  width: 100px;
  height: 100px;
}
.sky-tabs {
  width: 100%;
  margin: 0 auto;
  :deep(> .el-tabs__header) {
    width: fit-content !important;
    margin: 0 auto;
  }
  :deep(> .el-tabs__content .el-tabs__header) {
    width: auto !important; /* 恢复子标签页的宽度 */
    margin: inherit;
  }
  :deep(> .el-tabs__header .el-tabs__item) {
    width: 100px;
    border-radius: 0 !important;
    flex-grow: unset !important;
    padding: 0;
  }
}
:deep(.el-tabs__item) {
  height: 30px;
  line-height: 30px;
  border-radius: 5px 5px 0px 0px !important;
  border-bottom: 2px solid #642cff;
}
:deep(.el-tabs__content) {
  height: calc(100% - 44px) !important;
  overflow: auto;
}
.coordinate-tabs {
  .tabs-list {
    padding: 8px 20px;
    color: #b4b7c1;
    font-size: 12px;
    font-weight: 500;
    background-color: #383b47;
    cursor: pointer;
  }
  .active {
    color: #fff;
    background-image: var(--system-linear-color);
  }
}
</style>
