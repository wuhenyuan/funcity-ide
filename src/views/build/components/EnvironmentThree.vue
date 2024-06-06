<!--
 * @Author: Su
 * @Date: 2023-10-31 14:20:50
 * @LastEditTime: 2024-05-16 19:55:27
 * @LastEditors: su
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
        <!--        <el-form-item label="灯光图标显隐">-->
        <!--          <el-checkbox-->
        <!--            v-model="state.lightsShow"-->
        <!--            @change="handleChange('lightsShow', 'show', state.lightsShow, `场景-灯光图标显隐`)"-->
        <!--          ></el-checkbox>-->
        <!--        </el-form-item>-->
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
            class=""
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
                    :max="50"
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
                      v-model.number="state.lights[index].distance"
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
                    <el-form-item label="起点位置">
                      <div class="flex flex-center-between">
                        <ft-input
                          type="number"
                          v-model="state.lights[index].position[0]"
                          unit="X"
                          :controls="false"
                          @change="
                            handleChange(
                              'lights',
                              'position',
                              state.lights[index],
                              `灯光-起点位置X`
                            )
                          "
                        ></ft-input>
                        <ft-input
                          type="number"
                          v-model="state.lights[index].position[1]"
                          unit="Y"
                          :controls="false"
                          @change="
                            handleChange(
                              'lights',
                              'position',
                              state.lights[index],
                              `灯光-起点位置Y`
                            )
                          "
                        ></ft-input>
                        <ft-input
                          type="number"
                          v-model="state.lights[index].position[2]"
                          unit="Z"
                          :controls="false"
                          @change="
                            handleChange(
                              'lights',
                              'position',
                              state.lights[index],
                              `灯光-起点位置Z`
                            )
                          "
                        ></ft-input>
                      </div>
                    </el-form-item>
                  </template>
                  <template v-if="state.lights[index].type !== 'pointLight'">
                    <el-form-item label="焦点位置">
                      <div class="flex flex-center-between">
                        <ft-input
                          type="number"
                          v-model="state.lights[index].target[0]"
                          unit="X"
                          :controls="false"
                          @change="
                            handleChange('lights', 'target', state.lights[index], `灯光-焦点位置X`)
                          "
                        ></ft-input>
                        <ft-input
                          type="number"
                          v-model="state.lights[index].target[1]"
                          unit="Y"
                          :controls="false"
                          @change="
                            handleChange('lights', 'target', state.lights[index], `灯光-焦点位置Y`)
                          "
                        ></ft-input>
                        <ft-input
                          type="number"
                          v-model="state.lights[index].target[2]"
                          unit="Z"
                          :controls="false"
                          @change="
                            handleChange('lights', 'target', state.lights[index], `灯光-焦点位置Z`)
                          "
                        ></ft-input>
                      </div>
                    </el-form-item>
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
                          v-model.number="state.lights[index].bias"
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
                            v-model.number="state.lights[index].focus"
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
                          v-model.number="state.lights[index].radius"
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
        <div v-for="subItem in sneForm" :key="subItem.name">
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
                  ></el-option>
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
                      @change="handleSceneChange(subItem, config)"
                    />
                  </div>
                </template>
              </el-form-item>
            </div>
          </ft-collapse-item>
        </div>
      </template>
      <template v-if="state.sceneActiveTabs === '特效'">
        <!--        <div class="coordinate-tabs flex flex-center">-->
        <!--          <div-->
        <!--            :class="[`tabs-list`, { active: state.effectTabs === item }]"-->
        <!--            v-for="(item, index) in state.effectOption"-->
        <!--            :key="index"-->
        <!--            @click="state.effectTabs = item"-->
        <!--          >-->
        <!--            {{ item }}-->
        <!--          </div>-->
        <!--        </div>-->
        <!--        <template v-if="state.effectTabs === '画面特效'">-->
        <!--          <ft-collapse-item title="渲染器">-->
        <!--            <el-form-item label="阴影">-->
        <!--              <el-checkbox-->
        <!--                v-model="state.renderer.shadowEnabled"-->
        <!--                @change="handleChange('renderer', _, _, `渲染器-阴影`)"-->
        <!--              ></el-checkbox>-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="色调映射">-->
        <!--              <ft-select-->
        <!--                v-model="state.renderer.toneMapping"-->
        <!--                :dic="toneMappingType"-->
        <!--                @change="handleChange('renderer', _, _, `渲染器-色调映射`)"-->
        <!--              ></ft-select>-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="曝光">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.renderer.exposure"-->
        <!--                :max="20"-->
        <!--                :step="0.1"-->
        <!--                showInput-->
        <!--                @change="handleChange('renderer', _, _, `渲染器-曝光`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="色彩空间">-->
        <!--              <ft-select-->
        <!--                v-model="state.renderer.colorSpace"-->
        <!--                :dic="colorSpaceType"-->
        <!--                @change="handleChange('renderer', _, _, `渲染器-色彩空间`)"-->
        <!--              ></ft-select>-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          <ft-collapse-item-->
        <!--            title="屏幕空间反射"-->
        <!--            :isDisabled="true"-->
        <!--            v-model:disabled="state.postProcessing.ssrEnabled"-->
        <!--            switchShow-->
        <!--          >-->
        <!--            <el-form-item label="最大值距离">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.ssrDistance"-->
        <!--                :max="100"-->
        <!--                :step="1"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `屏幕空间反射-最大值距离`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="厚度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.ssrThickness"-->
        <!--                :max="100"-->
        <!--                :step="1"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `屏幕空间反射-厚度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          <ft-collapse-item-->
        <!--            title="全局投影"-->
        <!--            :isDisabled="true"-->
        <!--            v-model:disabled="state.postProcessing.ssaoEnabled"-->
        <!--            switchShow-->
        <!--          >-->
        <!--            <el-form-item label="半径">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.ssaoRadius"-->
        <!--                :max="100"-->
        <!--                :step="1"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `全局投影-半径`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="距离">-->
        <!--              <div class="flex flex-center-between">-->
        <!--                <ft-input-->
        <!--                  type="number"-->
        <!--                  v-model="state.postProcessing.ssaoMinDistance"-->
        <!--                  bottomLabel="最小值"-->
        <!--                  :controls="false"-->
        <!--                  @change="handleChange('postProcessing', _, _, `全局投影-最小值`)"-->
        <!--                ></ft-input>-->
        <!--                <ft-input-->
        <!--                  type="number"-->
        <!--                  v-model="state.postProcessing.ssaoMaxDistance"-->
        <!--                  bottomLabel="最大值"-->
        <!--                  :controls="false"-->
        <!--                  @change="handleChange('postProcessing', _, _, `全局投影-最大值`)"-->
        <!--                ></ft-input>-->
        <!--              </div>-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          <ft-collapse-item-->
        <!--            title="景深"-->
        <!--            :isDisabled="true"-->
        <!--            v-model:disabled="state.postProcessing.dofEnabled"-->
        <!--            switchShow-->
        <!--          >-->
        <!--            <el-form-item label="焦距">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.dofFocus"-->
        <!--                :max="100"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `景深-焦距`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="孔径">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.dofAperture"-->
        <!--                :max="0.05"-->
        <!--                :step="0.001"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `景深-孔径`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="模糊程度">-->
        <!--              <ft-select-->
        <!--                v-model="state.postProcessing.dofMaxblur"-->
        <!--                :dic="dofMaxblur"-->
        <!--                @change="handleChange('postProcessing', _, _, `景深-模糊程度`)"-->
        <!--              ></ft-select>-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          <ft-collapse-item-->
        <!--            title="辉光"-->
        <!--            :isDisabled="true"-->
        <!--            v-model:disabled="state.postProcessing.unrealBloomEnabled"-->
        <!--            switchShow-->
        <!--          >-->
        <!--            <el-form-item label="亮度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.bloomStrength"-->
        <!--                :max="10"-->
        <!--                :step="0.1"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `景深-亮度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="半径">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.bloomRadius"-->
        <!--                :max="100"-->
        <!--                :step="1"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `景深-半径`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="线性衰减">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.bloomThreshold"-->
        <!--                :max="1"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `景深-线性衰减`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          <ft-collapse-item-->
        <!--            title="颜色校正"-->
        <!--            :isDisabled="true"-->
        <!--            v-model:disabled="state.postProcessing.colorCorrectionEnbled"-->
        <!--            switchShow-->
        <!--          >-->
        <!--            <el-form-item label="曝光">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.colorExposure"-->
        <!--                :min="-1"-->
        <!--                :max="1"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `颜色校正-曝光`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="亮度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.colorBrightness"-->
        <!--                :min="-1"-->
        <!--                :max="1"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `颜色校正-亮度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="对比度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.colorContrast"-->
        <!--                :min="-1"-->
        <!--                :max="1"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `颜色校正-对比度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="饱和度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.colorSaturation"-->
        <!--                :min="-1"-->
        <!--                :max="1"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `颜色校正-饱和度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="色温">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.coloTemperature"-->
        <!--                :min="-1"-->
        <!--                :max="1"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `颜色校正-色温`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="色偏">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.colorTint"-->
        <!--                :min="-1"-->
        <!--                :max="1"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `颜色校正-色偏`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="色相">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.postProcessing.colorHue"-->
        <!--                :min="-180"-->
        <!--                :max="180"-->
        <!--                :step="1"-->
        <!--                showInput-->
        <!--                @change="handleChange('postProcessing', _, _, `颜色校正-色相`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          &lt;!&ndash;          <ft-collapse-item&ndash;&gt;-->
        <!--          &lt;!&ndash;            title="LUT"&ndash;&gt;-->
        <!--          &lt;!&ndash;            :isDisabled="true"&ndash;&gt;-->
        <!--          &lt;!&ndash;            v-model:disabled="state.postProcessing.lutEnabled"&ndash;&gt;-->
        <!--          &lt;!&ndash;            switchShow&ndash;&gt;-->
        <!--          &lt;!&ndash;          >&ndash;&gt;-->
        <!--          &lt;!&ndash;            <el-form-item label="强度">&ndash;&gt;-->
        <!--          &lt;!&ndash;              <ft-slider-input&ndash;&gt;-->
        <!--          &lt;!&ndash;                v-model="state.postProcessing.lutIntensity"&ndash;&gt;-->
        <!--          &lt;!&ndash;                :max="10"&ndash;&gt;-->
        <!--          &lt;!&ndash;                :step="0.1"&ndash;&gt;-->
        <!--          &lt;!&ndash;                showInput&ndash;&gt;-->
        <!--          &lt;!&ndash;                @change="handleChange('postProcessing', `LUT-强度`)"&ndash;&gt;-->
        <!--          &lt;!&ndash;              />&ndash;&gt;-->
        <!--          &lt;!&ndash;            </el-form-item>&ndash;&gt;-->
        <!--          &lt;!&ndash;            <el-form-item label="预设">&ndash;&gt;-->
        <!--          &lt;!&ndash;              <ft-select&ndash;&gt;-->
        <!--          &lt;!&ndash;                v-model="state.postProcessing.lutType"&ndash;&gt;-->
        <!--          &lt;!&ndash;                :dic="lutMap"&ndash;&gt;-->
        <!--          &lt;!&ndash;                @change="handleChange('postProcessing', `LUT-预设`)"&ndash;&gt;-->
        <!--          &lt;!&ndash;              ></ft-select>&ndash;&gt;-->
        <!--          &lt;!&ndash;            </el-form-item>&ndash;&gt;-->
        <!--          &lt;!&ndash;          </ft-collapse-item>&ndash;&gt;-->
        <!--          <ft-collapse-item-->
        <!--            title="云"-->
        <!--            v-if="state.skyCloud"-->
        <!--            :isDisabled="true"-->
        <!--            v-model:disabled="state.skyCloud.isOpen"-->
        <!--            switchShow-->
        <!--          >-->
        <!--            <el-form-item label="云层类型">-->
        <!--              <ft-select-->
        <!--                v-model="state.skyCloud.cloudType"-->
        <!--                :dic="cloudType"-->
        <!--                @change="handleChange('skyCloud', _, _, `云-云层类型`)"-->
        <!--              ></ft-select>-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="云层密度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.skyCloud.cloudy"-->
        <!--                :max="1"-->
        <!--                :min="0"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('skyCloud', _, _, `云-云层密度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="云层高度">-->
        <!--              <ft-input-->
        <!--                type="number"-->
        <!--                v-model="state.skyCloud.height"-->
        <!--                @change="handleChange('skyCloud', _, _, `云-云层高度`)"-->
        <!--              ></ft-input>-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="速度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.skyCloud.speed"-->
        <!--                :max="1"-->
        <!--                :min="0"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('skyCloud', _, _, `云-速度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="风向角度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.skyCloud.angle"-->
        <!--                :max="360"-->
        <!--                :min="0"-->
        <!--                :step="1"-->
        <!--                showInput-->
        <!--                @change="handleChange('skyCloud', _, _, `云-风向角度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="曝光等级">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.skyCloud.exposure"-->
        <!--                :max="20"-->
        <!--                :step="0.1"-->
        <!--                showInput-->
        <!--                @change="handleChange('skyCloud', _, _, `云-曝光等级`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="启用云效果">-->
        <!--              <el-switch-->
        <!--                v-model="state.skyCloud.enableCloud"-->
        <!--                @change="handleChange('skyCloud', _, _, `云-启用云效果`)"-->
        <!--              ></el-switch>-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="时间(单位时)">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.skyCloud.time"-->
        <!--                :max="24"-->
        <!--                :min="0"-->
        <!--                :step="1"-->
        <!--                type="input"-->
        <!--                showInput-->
        <!--                @change="handleChange('skyCloud', _, _, `云-时间`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="启用太阳光">-->
        <!--              <el-switch-->
        <!--                v-model="state.skyCloud.enableSunLight"-->
        <!--                @change="handleChange('skyCloud', _, _, `云-启用太阳光`)"-->
        <!--              ></el-switch>-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="云层厚度">-->
        <!--              <ft-slider-input-->
        <!--                v-model="state.skyCloud.thickness"-->
        <!--                :max="10"-->
        <!--                :min="0"-->
        <!--                :step="0.01"-->
        <!--                showInput-->
        <!--                @change="handleChange('skyCloud', _, _, `云-云层厚度`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          <ft-collapse-item-->
        <!--            title="雾"-->
        <!--            :isDisabled="true"-->
        <!--            v-model:disabled="state.fog.isOpen"-->
        <!--            switchShow-->
        <!--          >-->
        <!--            <el-form-item label="颜色">-->
        <!--              <ft-color-picker-->
        <!--                v-model="state.fog.color"-->
        <!--                format="rgb"-->
        <!--                showInput-->
        <!--                @change="handleChange('fog', _, _, `雾-颜色`)"-->
        <!--              />-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="开始距离">-->
        <!--              <ft-input-->
        <!--                type="number"-->
        <!--                v-model.number="state.fog.near"-->
        <!--                :controls="false"-->
        <!--                @change="handleChange('fog', _, _, `雾-开始距离`)"-->
        <!--              ></ft-input>-->
        <!--            </el-form-item>-->
        <!--            <el-form-item label="结束距离">-->
        <!--              <ft-input-->
        <!--                type="number"-->
        <!--                v-model.number="state.fog.far"-->
        <!--                :controls="false"-->
        <!--                @change="handleChange('fog', _, _, `雾-结束距离`)"-->
        <!--              ></ft-input>-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--          <ft-collapse-item title="抗锯齿">-->
        <!--            <el-form-item label="SMAA">-->
        <!--              <el-checkbox-->
        <!--                v-model="state.postProcessing.smaaEnabled"-->
        <!--                @change="handleChange('postProcessing', _, _, `抗锯齿-SMAA`)"-->
        <!--              ></el-checkbox>-->
        <!--            </el-form-item>-->
        <!--          </ft-collapse-item>-->
        <!--        </template>-->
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
                        v-model.number="state.spaceEffect[index].center[0]"
                        unit="X"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移X`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].center[1]"
                        unit="Y"
                        :controls="false"
                        @change="handleChange('spaceEffect', _, _, `空间特效-偏移Y`)"
                      ></ft-input>
                      <ft-input
                        type="number"
                        v-model.number="state.spaceEffect[index].center[2]"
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
                        v-model.number="state.spaceEffect[index].bounds[0]"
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
// import { sceneForm } from '@/views/build/config/formConfig';
import { getAllCityLayersEdit } from '@/api/build';
import { getDateTime, uuid } from '@/utils/util';
import {
  // cloudType,
  // colorSpaceType,
  // dofMaxblur,
  lightType,
  mapSize,
  spaceEffectType
  // toneMappingType
} from '@/option/layerConfig';

import { cloneDeep } from 'lodash';
import FtSeriesTabs from '@/components/ft-element/series-tabs.vue';
import { useStore } from 'vuex';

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
  ...sceneData.value,
  effectTabs: '画面特效',
  effectOption: ['画面特效'],
  // effectOption: ['画面特效', '空间特效'],
  spaceEffectTabs: '特效1',
  camerasTabs: '视角1',
  lightIconType: ['spotLight', 'directionalLight', 'pointLight'],
  lightIconPrefix: 'lightIcon-',
  envConfig: {}
});

// 默认灯光数据
const defaultLight = {
  index: uuid(),
  tabsName: '聚光灯',
  show: true,
  type: 'spotLight',
  intensity: 1,
  color: `rgba(255, 255, 255, 1)`,
  skyColor: `rgba(255, 255, 255, 1)`,
  groundColor: `rgba(255, 255, 255, 1)`,
  distance: 3000,
  rotateY: -180,
  rotateX: -50,
  angle: 60,
  position: [1000, 1000, 1000],
  target: [0, 0, 0],
  isFllowCamera: false,
  isCastShadow: true,
  bias: 0.0001,
  mapSize: '2048,2048',
  radius: 100,
  focus: 1,
  isHelper: true
};
// 默认空间特效json
const defaultSpaceEffect = {
  index: uuid(), // uuid
  tabsName: '特效1', // tab名称
  show: false, // 启用
  type: '', // 类型
  offsetX: 0, // 偏移X
  offsetY: 0, // 偏移Y
  offsetZ: 0, // 偏移Z
  radius: 100, // 半径
  minHeight: 0, // 最小高度
  maxHeight: 500, // 最大高度
  size: 10, // 尺寸
  density: 50, // 密度
  direction: 0, // 方向
  color: 'rgba(255, 255, 255, 1)', // 颜色
  brightness: 1, // 亮度
  lineWidth: 0.5, // 线宽
  scale: 1, // 个体缩放
  speed: 2, // 速度
  interval: 2, // 间隔
  minViewDistance: 0, // 最小可视距离
  maxViewDistance: 2000, // 最大可视距离
  center: [0, 0, 0], // 偏移
  bounds: [0, 0, 0, 0], // 范围-水平最小值/最大值 垂直最小值/最大值
  imgurl: '', // 特效贴图
  height: 0, // 最小高度
  lineNum: 600, // 密度
  count: 2, // 速度
  position: [0, 1500, 0], // 雨、雪偏移
  isCloud: true, // 是否多云
  isThunder: false, // 是否打雷
  // count: 20000, // 密度
  area: 3000 //  范围
};
// tab名称
const spaceEffectTabsName = computed(() => {
  return state.spaceEffect.map((item) => item.tabsName);
});

const handleLightTabClick = (params) => {
  state.lightActive = Number(params.index || 0);
};
// 接口更新
const handleChange = (name, key, config, historyName) => {
  let result = state[name];
  if (name === 'lights') {
    result = Object.values(state[name]).map((item) => item);
  }
  const params = {
    name,
    type: 'environment',
    moduleId: moduleId.value,
    config: JSON.stringify(result),
    updatedTime: getDateTime(),
    historyName: `修改场景效果-${historyName}`,
    stateId: store.state.active.updateActiveState.tableId || 0
  };
  getAllCityLayersEdit(params);
  window.funcity.lightHandler.update(key, config);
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
    const config = cloneDeep(state.lights[state.lights.length - 1]);
    state.lightsTabsName.pop();
    state.lights.pop();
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
      updatedTime: getDateTime()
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

    envData.value[itemName].skyboxData.name = skyUpload?.name || '';
    envData.value[itemName].skyboxData.img = skyUpload?.dropList || [];
    envData.value[itemName].skyboxData = {
      name: skyUpload?.name || '',
      img: skyUpload?.dropList || []
    };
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
    }
  },
  { deep: true }
);

onMounted(() => {
  nextTick(() => {
    state.lightsTabsName = state.lights.map((item) => {
      return `${item.tabsName}`;
    });
    state.lightsTabs = state.lightsTabsName[0] || '';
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
}

.form-img {
  width: 100px;
  height: 100px;
}

:deep(.el-tabs__item) {
  height: 30px;
  line-height: 30px;
  border-radius: 5px 5px 0px 0px !important;
  border-bottom: 2px solid #642cff;
}

:deep(.el-tabs__content) {
  height: calc(100% - 110px) !important;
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
