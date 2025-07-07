/* eslint-disable no-use-before-define */
/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable no-param-reassign */
// eslint-disable

import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min';
// eslint-disable-next-line import/no-extraneous-dependencies
import { CloudLayer } from '@takram/three-clouds';

/**
 * @typedef {import('@takram/three-clouds').CloudsEffect} CloudsEffect
 * @typedef {import('@takram/three-clouds').CloudsQualityPreset} CloudsQualityPreset
 * @typedef {import('@takram/three-clouds').FrustumSplitMode} FrustumSplitMode
 * @typedef {import('three').Material} Material
 */

/**
 * @param {Material & { defines: Record<string, string> }} material
 * @param {string} key
 * @param {boolean} value
 */
function setBooleanDefine(material, key, value) {
  if (value) {
    material.defines[key] = '1';
  } else {
    delete material.defines[key];
  }
}

/**
 * Initializes the dat.gui controls for CloudsEffect.
 * @param {CloudsEffect | null} effect - The CloudsEffect instance.
 * @param {{ coverage?: number, animate?: boolean, layerControls?: boolean }} options
 * @returns {GUI | null} The dat.gui instance, or null if effect is null.
 */
export function initCloudsGui(
  effect,
  { coverage: defaultCoverage, animate: defaultAnimate, layerControls = true } = {}
) {
  if (effect == null) {
    return null;
  }

  const gui = new GUI();
  gui.title('Clouds Controls');

  // Main Clouds Controls
  const cloudsFolder = gui.addFolder('clouds');
  const cloudsParams = {
    enabled: true,
    coverage: defaultCoverage ?? 0.3,
    animate: defaultAnimate ?? false,
    qualityPreset: 'high' // Use current effect value
  };

  cloudsFolder.add(cloudsParams, 'enabled').onChange((value) => {
    // Assuming effect.enabled exists or needs to be handled
    // This part needs to be mapped to the actual effect properties
    effect.enabled = value;
  });
  cloudsFolder.add(cloudsParams, 'coverage', 0, 1, 0.01).onChange((value) => {
    effect.coverage = value;
  });
  cloudsFolder.add(cloudsParams, 'animate').onChange((value) => {
    // This will control localWeatherVelocity
    effect.localWeatherVelocity.set(value ? 0.01 : 0, 0.01);
  });
  cloudsFolder
    .add(cloudsParams, 'qualityPreset', ['low', 'medium', 'high', 'ultra'])
    .onChange((value) => {
      effect.qualityPreset = value;
      // Note: Changing qualityPreset might require re-initializing some controls
      // or updating their displayed values if they are not directly linked to effect properties.
      // For simplicity, we're directly setting the effect property here.
    });
  cloudsFolder.open();

  // Rendering Controls
  const renderingFolder = gui.addFolder('rendering');
  const renderingParams = {
    resolutionScale: effect.resolutionScale,
    temporalUpscale: effect.temporalUpscale,
    lightShafts: effect.lightShafts,
    shapeDetail: effect.shapeDetail,
    turbulence: effect.turbulence,
    haze: effect.haze
  };
  renderingFolder.add(renderingParams, 'resolutionScale', [0.5, 0.75, 1]).onChange((value) => {
    effect.resolutionScale = value;
  });
  renderingFolder.add(renderingParams, 'temporalUpscale').onChange((value) => {
    effect.temporalUpscale = value;
  });
  renderingFolder.add(renderingParams, 'lightShafts').onChange((value) => {
    effect.lightShafts = value;
  });
  renderingFolder.add(renderingParams, 'shapeDetail').onChange((value) => {
    effect.shapeDetail = value;
  });
  renderingFolder.add(renderingParams, 'turbulence').onChange((value) => {
    effect.turbulence = value;
  });
  renderingFolder.add(renderingParams, 'haze').onChange((value) => {
    effect.haze = value;
  });
  renderingFolder.close();

  // Scattering Controls
  const scatteringFolder = gui.addFolder('scattering');
  const scatteringParams = {
    scatteringCoefficient: effect.scatteringCoefficient,
    absorptionCoefficient: effect.absorptionCoefficient,
    scatterAnisotropy1: effect.scatterAnisotropy1,
    scatterAnisotropy2: effect.scatterAnisotropy2,
    scatterAnisotropyMix: effect.scatterAnisotropyMix,
    skyIrradianceScale: effect.skyIrradianceScale,
    groundIrradianceScale: effect.groundIrradianceScale,
    powderScale: effect.powderScale,
    powderExponent: effect.powderExponent
  };
  scatteringFolder.add(scatteringParams, 'scatteringCoefficient', 0, 5).onChange((value) => {
    effect.scatteringCoefficient = value;
  });
  scatteringFolder.add(scatteringParams, 'absorptionCoefficient', 0, 5).onChange((value) => {
    effect.absorptionCoefficient = value;
  });
  scatteringFolder.add(scatteringParams, 'scatterAnisotropy1', 0, 1).onChange((value) => {
    effect.scatterAnisotropy1 = value;
  });
  scatteringFolder.add(scatteringParams, 'scatterAnisotropy2', -1, 0).onChange((value) => {
    effect.scatterAnisotropy2 = value;
  });
  scatteringFolder.add(scatteringParams, 'scatterAnisotropyMix', 0, 1).onChange((value) => {
    effect.scatterAnisotropyMix = value;
  });
  scatteringFolder.add(scatteringParams, 'skyIrradianceScale', 0, 5).onChange((value) => {
    effect.skyIrradianceScale = value;
  });
  scatteringFolder.add(scatteringParams, 'groundIrradianceScale', 0, 10).onChange((value) => {
    effect.groundIrradianceScale = value;
  });
  scatteringFolder.add(scatteringParams, 'powderScale', 0, 1).onChange((value) => {
    effect.powderScale = value;
  });
  scatteringFolder.add(scatteringParams, 'powderExponent', 1, 1000).onChange((value) => {
    effect.powderExponent = value;
  });
  scatteringFolder.close();

  // Weather and Shape Controls
  const weatherAndShapeFolder = gui.addFolder('weather and shape');
  const weatherAndShapeParams = {
    localWeatherRepeat: effect.localWeatherRepeat.x,
    localWeatherOffsetX: effect.localWeatherOffset.x,
    localWeatherOffsetY: effect.localWeatherOffset.y,
    'shapeRepeat-1e4': effect.shapeRepeat.x * 1e4,
    shapeOffsetX: effect.shapeOffset.x,
    shapeOffsetY: effect.shapeOffset.y,
    shapeOffsetZ: effect.shapeOffset.z,
    'shapeDetailRepeat-1e3': effect.shapeDetailRepeat.x * 1e3,
    shapeDetailOffsetX: effect.shapeDetailOffset.x,
    shapeDetailOffsetY: effect.shapeDetailOffset.y,
    shapeDetailOffsetZ: effect.shapeDetailOffset.z,
    turbulenceRepeat: effect.turbulenceRepeat.x,
    turbulenceDisplacement: effect.turbulenceDisplacement
  };
  weatherAndShapeFolder
    .add(weatherAndShapeParams, 'localWeatherRepeat', 1, 200, 1)
    .onChange((value) => {
      effect.localWeatherRepeat.set(value, value);
    });
  weatherAndShapeFolder
    .add(weatherAndShapeParams, 'localWeatherOffsetX', 0, 1)
    .onChange((value) => {
      effect.localWeatherOffset.x = value;
    });
  weatherAndShapeFolder
    .add(weatherAndShapeParams, 'localWeatherOffsetY', 0, 1)
    .onChange((value) => {
      effect.localWeatherOffset.y = value;
    });
  weatherAndShapeFolder.add(weatherAndShapeParams, 'shapeRepeat-1e4', 1, 10).onChange((value) => {
    effect.shapeRepeat.set(value * 1e-4, value * 1e-4, value * 1e-4);
  });
  weatherAndShapeFolder.add(weatherAndShapeParams, 'shapeOffsetX', 0, 1).onChange((value) => {
    effect.shapeOffset.x = value;
  });
  weatherAndShapeFolder.add(weatherAndShapeParams, 'shapeOffsetY', 0, 1).onChange((value) => {
    effect.shapeOffset.y = value;
  });
  weatherAndShapeFolder.add(weatherAndShapeParams, 'shapeOffsetZ', 0, 1).onChange((value) => {
    effect.shapeOffset.z = value;
  });
  weatherAndShapeFolder
    .add(weatherAndShapeParams, 'shapeDetailRepeat-1e3', 1, 10)
    .onChange((value) => {
      effect.shapeDetailRepeat.set(value * 1e-3, value * 1e-3, value * 1e-3);
    });
  weatherAndShapeFolder.add(weatherAndShapeParams, 'shapeDetailOffsetX', 0, 1).onChange((value) => {
    effect.shapeDetailOffset.x = value;
  });
  weatherAndShapeFolder.add(weatherAndShapeParams, 'shapeDetailOffsetY', 0, 1).onChange((value) => {
    effect.shapeDetailOffset.y = value;
  });
  weatherAndShapeFolder.add(weatherAndShapeParams, 'shapeDetailOffsetZ', 0, 1).onChange((value) => {
    effect.shapeDetailOffset.z = value;
  });
  weatherAndShapeFolder
    .add(weatherAndShapeParams, 'turbulenceRepeat', 1, 50, 1)
    .onChange((value) => {
      effect.turbulenceRepeat.set(value, value, value);
    });
  weatherAndShapeFolder
    .add(weatherAndShapeParams, 'turbulenceDisplacement', 1, 1000)
    .onChange((value) => {
      effect.turbulenceDisplacement = value;
    });
  weatherAndShapeFolder.close();

  // Cascaded Shadow Maps Controls
  const cascadedShadowMapsFolder = gui.addFolder('cascaded shadow maps');
  const cascadedShadowMapsParams = {
    cascadeCount: effect.shadow.cascadeCount,
    mapSize: effect.shadow.mapSize.x,
    splitMode: effect.shadow.splitMode,
    splitLambda: effect.shadow.splitLambda
  };
  cascadedShadowMapsFolder
    .add(cascadedShadowMapsParams, 'cascadeCount', [1, 2, 3, 4])
    .onChange((value) => {
      effect.shadow.cascadeCount = value;
    });
  cascadedShadowMapsFolder
    .add(cascadedShadowMapsParams, 'mapSize', [256, 512, 1024])
    .onChange((value) => {
      effect.shadow.mapSize.set(value, value);
    });
  cascadedShadowMapsFolder
    .add(cascadedShadowMapsParams, 'splitMode', ['practical', 'uniform', 'logarithmic'])
    .onChange((value) => {
      effect.shadow.splitMode = value;
    });
  cascadedShadowMapsFolder.add(cascadedShadowMapsParams, 'splitLambda', 0, 1).onChange((value) => {
    effect.shadow.splitLambda = value;
  });
  cascadedShadowMapsFolder.close();

  // Advanced Clouds Controls
  const advancedCloudsFolder = gui.addFolder('advanced clouds');
  const advancedCloudsParams = {
    multiScatteringOctaves: effect.clouds.multiScatteringOctaves,
    accurateSunSkyIrradiance: effect.clouds.accurateSunSkyIrradiance,
    accuratePhaseFunction: effect.clouds.accuratePhaseFunction,
    maxIterationCount: effect.clouds.maxIterationCount,
    minStepSize: effect.clouds.minStepSize,
    maxStepSize: effect.clouds.maxStepSize,
    maxRayDistance: effect.clouds.maxRayDistance,
    perspectiveStepScale: effect.clouds.perspectiveStepScale,
    'minDensity-log10': Math.log10(effect.clouds.minDensity),
    'minExtinction-log10': Math.log10(effect.clouds.minExtinction),
    'minTransmittance-log10': Math.log10(effect.clouds.minTransmittance),
    maxIterationCountToSun: effect.clouds.maxIterationCountToSun,
    maxIterationCountToGround: effect.clouds.maxIterationCountToGround,
    maxShadowLengthIterationCount: effect.clouds.maxShadowLengthIterationCount,
    minShadowLengthStepSize: effect.clouds.minShadowLengthStepSize,
    maxShadowLengthRayDistance: effect.clouds.maxShadowLengthRayDistance,
    'hazeDensityScale-log10': Math.log10(effect.clouds.hazeDensityScale),
    'hazeExponent-log10': Math.log10(effect.clouds.hazeExponent),
    hazeScatteringCoefficient: effect.clouds.hazeScatteringCoefficient,
    hazeAbsorptionCoefficient: effect.clouds.hazeAbsorptionCoefficient
  };
  advancedCloudsFolder
    .add(advancedCloudsParams, 'multiScatteringOctaves', 1, 12, 1)
    .onChange((value) => {
      effect.clouds.multiScatteringOctaves = value;
    });
  advancedCloudsFolder.add(advancedCloudsParams, 'accurateSunSkyIrradiance').onChange((value) => {
    effect.clouds.accurateSunSkyIrradiance = value;
  });
  advancedCloudsFolder.add(advancedCloudsParams, 'accuratePhaseFunction').onChange((value) => {
    effect.clouds.accuratePhaseFunction = value;
  });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'maxIterationCount', 10, 1000, 1)
    .onChange((value) => {
      effect.clouds.maxIterationCount = value;
    });
  advancedCloudsFolder.add(advancedCloudsParams, 'minStepSize', 10, 200, 1).onChange((value) => {
    effect.clouds.minStepSize = value;
  });
  advancedCloudsFolder.add(advancedCloudsParams, 'maxStepSize', 200, 2000, 1).onChange((value) => {
    effect.clouds.maxStepSize = value;
  });
  advancedCloudsFolder.add(advancedCloudsParams, 'maxRayDistance', 1e4, 1e6).onChange((value) => {
    effect.clouds.maxRayDistance = value;
  });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'perspectiveStepScale', 1, 1.1)
    .onChange((value) => {
      effect.clouds.perspectiveStepScale = value;
    });
  advancedCloudsFolder.add(advancedCloudsParams, 'minDensity-log10', -7, -1).onChange((value) => {
    effect.clouds.minDensity = 10 ** value;
  });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'minExtinction-log10', -7, -1)
    .onChange((value) => {
      effect.clouds.minExtinction = 10 ** value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'minTransmittance-log10', -7, -1)
    .onChange((value) => {
      effect.clouds.minTransmittance = 10 ** value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'maxIterationCountToSun', 0, 10, 1)
    .onChange((value) => {
      effect.clouds.maxIterationCountToSun = value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'maxIterationCountToGround', 0, 10, 1)
    .onChange((value) => {
      effect.clouds.maxIterationCountToGround = value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'maxShadowLengthIterationCount', 10, 1000, 1)
    .onChange((value) => {
      effect.clouds.maxShadowLengthIterationCount = value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'minShadowLengthStepSize', 50, 200, 1)
    .onChange((value) => {
      effect.clouds.minShadowLengthStepSize = value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'maxShadowLengthRayDistance', 1e4, 1e6)
    .onChange((value) => {
      effect.clouds.maxShadowLengthRayDistance = value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'hazeDensityScale-log10', -6, -3)
    .onChange((value) => {
      effect.clouds.hazeDensityScale = 10 ** value;
    });
  advancedCloudsFolder.add(advancedCloudsParams, 'hazeExponent-log10', -3, -1).onChange((value) => {
    effect.clouds.hazeExponent = 10 ** value;
  });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'hazeScatteringCoefficient', 0, 5)
    .onChange((value) => {
      effect.clouds.hazeScatteringCoefficient = value;
    });
  advancedCloudsFolder
    .add(advancedCloudsParams, 'hazeAbsorptionCoefficient', 0, 5)
    .onChange((value) => {
      effect.clouds.hazeAbsorptionCoefficient = value;
    });
  advancedCloudsFolder.close();

  // Advanced Shadow Controls
  const advancedShadowFolder = gui.addFolder('advanced shadow');
  const advancedShadowParams = {
    temporalPass: effect.shadow.temporalPass,
    temporalJitter: effect.shadow.temporalJitter,
    maxIterationCount: effect.shadow.maxIterationCount,
    minStepSize: effect.shadow.minStepSize,
    maxStepSize: effect.shadow.maxStepSize,
    'minDensity-log10': Math.log10(effect.shadow.minDensity),
    'minExtinction-log10': Math.log10(effect.shadow.minExtinction),
    'minTransmittance-log10': Math.log10(effect.shadow.minTransmittance),
    opticalDepthTailScale: effect.shadow.opticalDepthTailScale
  };
  advancedShadowFolder.add(advancedShadowParams, 'temporalPass').onChange((value) => {
    effect.shadow.temporalPass = value;
  });
  advancedShadowFolder.add(advancedShadowParams, 'temporalJitter').onChange((value) => {
    effect.shadow.temporalJitter = value;
  });
  advancedShadowFolder
    .add(advancedShadowParams, 'maxIterationCount', 10, 100, 1)
    .onChange((value) => {
      effect.shadow.maxIterationCount = value;
    });
  advancedShadowFolder.add(advancedShadowParams, 'minStepSize', 10, 200, 1).onChange((value) => {
    effect.shadow.minStepSize = value;
  });
  advancedShadowFolder.add(advancedShadowParams, 'maxStepSize', 200, 2000, 1).onChange((value) => {
    effect.shadow.maxStepSize = value;
  });
  advancedShadowFolder.add(advancedShadowParams, 'minDensity-log10', -7, -1).onChange((value) => {
    effect.shadow.minDensity = 10 ** value;
  });
  advancedShadowFolder
    .add(advancedShadowParams, 'minExtinction-log10', -7, -1)
    .onChange((value) => {
      effect.shadow.minExtinction = 10 ** value;
    });
  advancedShadowFolder
    .add(advancedShadowParams, 'minTransmittance-log10', -7, -1)
    .onChange((value) => {
      effect.shadow.minTransmittance = 10 ** value;
    });
  advancedShadowFolder
    .add(advancedShadowParams, 'opticalDepthTailScale', 0, 4)
    .onChange((value) => {
      effect.shadow.opticalDepthTailScale = value;
    });
  advancedShadowFolder.close();

  // Cloud Layers Controls
  if (layerControls) {
    const cloudLayersFolder = gui.addFolder('cloud layers');
    for (let i = 0; i < 4; i += 1) {
      const layer = effect.cloudLayers[i];
      const params = {
        ...CloudLayer.DEFAULT,
        ...layer,
        densityProfile: {
          ...CloudLayer.DEFAULT.densityProfile,
          ...layer?.densityProfile
        }
      };

      const layerFolder = cloudLayersFolder.addFolder(`layer ${i}`);
      layerFolder.add(params, 'channel', ['r', 'g', 'b', 'a']).onChange((value) => {
        effect.cloudLayers[i].channel = value;
      });
      layerFolder.add(params, 'altitude', 0, 10000).onChange((value) => {
        effect.cloudLayers[i].altitude = value;
      });
      layerFolder.add(params, 'height', 0, 10000).onChange((value) => {
        effect.cloudLayers[i].height = value;
      });
      layerFolder.add(params, 'densityScale', 0, 1).onChange((value) => {
        effect.cloudLayers[i].densityScale = value;
      });
      layerFolder.add(params, 'shapeAmount', 0, 1).onChange((value) => {
        effect.cloudLayers[i].shapeAmount = value;
      });
      layerFolder.add(params, 'shapeDetailAmount', 0, 1).onChange((value) => {
        effect.cloudLayers[i].shapeDetailAmount = value;
      });
      layerFolder.add(params, 'weatherExponent', 0, 3).onChange((value) => {
        effect.cloudLayers[i].weatherExponent = value;
      });
      layerFolder.add(params, 'shapeAlteringBias', 0, 1).onChange((value) => {
        effect.cloudLayers[i].shapeAlteringBias = value;
      });
      layerFolder.add(params, 'coverageFilterWidth', 0, 1).onChange((value) => {
        effect.cloudLayers[i].coverageFilterWidth = value;
      });
      layerFolder.add(params, 'shadow').onChange((value) => {
        effect.cloudLayers[i].shadow = value;
      });

      const densityProfileFolder = layerFolder.addFolder('density profile');
      densityProfileFolder.add(params.densityProfile, 'expTerm', 0, 1).onChange((value) => {
        effect.cloudLayers[i].densityProfile.expTerm = value;
      });
      densityProfileFolder.add(params.densityProfile, 'exponent', -10, 10).onChange((value) => {
        effect.cloudLayers[i].densityProfile.exponent = value;
      });
      densityProfileFolder.add(params.densityProfile, 'linearTerm', -2, 2).onChange((value) => {
        effect.cloudLayers[i].densityProfile.linearTerm = value;
      });
      densityProfileFolder.add(params.densityProfile, 'constantTerm', -2, 2).onChange((value) => {
        effect.cloudLayers[i].densityProfile.constantTerm = value;
      });
      densityProfileFolder.close();

      if (i > 0) {
        layerFolder.close();
      } else {
        layerFolder.open();
      }
    }
    cloudLayersFolder.close();
  }

  // Debug Controls
  const debugFolder = gui.addFolder('debug');
  const debugParams = {
    showSampleCount: false,
    marchIntervals: false,
    showFrontDepth: false,
    showShadowMap: false,
    showCascades: false,
    showUv: false,
    showShadowLength: false,
    showVelocity: false
  };

  const updateToneMapping = () => {
    effect.toneMapping = !(
      debugParams.showSampleCount ||
      debugParams.showFrontDepth ||
      debugParams.showUv ||
      debugParams.showShadowMap ||
      debugParams.showShadowLength
    );
  };

  debugFolder.add(debugParams, 'showSampleCount').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.currentMaterial, 'DEBUG_SHOW_SAMPLE_COUNT', value);
    effect.cloudsPass.currentMaterial.needsUpdate = true;
    updateToneMapping();
  });
  debugFolder.add(debugParams, 'marchIntervals').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.currentMaterial, 'DEBUG_MARCH_INTERVALS', value);
    effect.cloudsPass.currentMaterial.needsUpdate = true;
    setBooleanDefine(effect.shadowPass.currentMaterial, 'DEBUG_MARCH_INTERVALS', value);
    effect.shadowPass.currentMaterial.needsUpdate = true;
  });
  debugFolder.add(debugParams, 'showFrontDepth').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.currentMaterial, 'DEBUG_SHOW_FRONT_DEPTH', value);
    effect.cloudsPass.currentMaterial.needsUpdate = true;
    updateToneMapping();
  });
  debugFolder.add(debugParams, 'showShadowMap').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.currentMaterial, 'DEBUG_SHOW_SHADOW_MAP', value);
    effect.cloudsPass.currentMaterial.needsUpdate = true;
    effect.temporalUpscale = !value; // Disable temporalUpscale if showShadowMap is true
    updateToneMapping();
  });
  debugFolder.add(debugParams, 'showCascades').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.currentMaterial, 'DEBUG_SHOW_CASCADES', value);
    effect.cloudsPass.currentMaterial.needsUpdate = true;
  });
  debugFolder.add(debugParams, 'showUv').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.currentMaterial, 'DEBUG_SHOW_UV', value);
    effect.cloudsPass.currentMaterial.needsUpdate = true;
    updateToneMapping();
  });
  debugFolder.add(debugParams, 'showShadowLength').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.resolveMaterial, 'DEBUG_SHOW_SHADOW_LENGTH', value);
    effect.cloudsPass.resolveMaterial.needsUpdate = true;
    updateToneMapping();
  });
  debugFolder.add(debugParams, 'showVelocity').onChange((value) => {
    setBooleanDefine(effect.cloudsPass.resolveMaterial, 'DEBUG_SHOW_VELOCITY', value);
    effect.cloudsPass.resolveMaterial.needsUpdate = true;
  });
  debugFolder.close();

  // Initial update of effect properties based on initial params
  effect.coverage = cloudsParams.coverage;
  effect.localWeatherVelocity.set(cloudsParams.animate ? 0.001 : 0, 0);
  effect.qualityPreset = cloudsParams.qualityPreset;

  effect.resolutionScale = renderingParams.resolutionScale;
  effect.temporalUpscale = renderingParams.temporalUpscale;
  effect.lightShafts = renderingParams.lightShafts;
  effect.shapeDetail = renderingParams.shapeDetail;
  effect.turbulence = renderingParams.turbulence;
  effect.haze = renderingParams.haze;

  effect.scatteringCoefficient = scatteringParams.scatteringCoefficient;
  effect.absorptionCoefficient = scatteringParams.absorptionCoefficient;
  effect.scatterAnisotropy1 = scatteringParams.scatterAnisotropy1;
  effect.scatterAnisotropy2 = scatteringParams.scatterAnisotropy2;
  effect.scatterAnisotropyMix = scatteringParams.scatterAnisotropyMix;
  effect.skyIrradianceScale = scatteringParams.skyIrradianceScale;
  effect.groundIrradianceScale = scatteringParams.groundIrradianceScale;
  effect.powderScale = scatteringParams.powderScale;
  effect.powderExponent = scatteringParams.powderExponent;

  effect.localWeatherRepeat.set(
    weatherAndShapeParams.localWeatherRepeat,
    weatherAndShapeParams.localWeatherRepeat
  );
  effect.localWeatherOffset.set(
    weatherAndShapeParams.localWeatherOffsetX,
    weatherAndShapeParams.localWeatherOffsetY
  );
  effect.shapeRepeat.set(
    weatherAndShapeParams['shapeRepeat-1e4'] * 1e-4,
    weatherAndShapeParams['shapeRepeat-1e4'] * 1e-4,
    weatherAndShapeParams['shapeRepeat-1e4'] * 1e-4
  );
  effect.shapeOffset.set(
    weatherAndShapeParams.shapeOffsetX,
    weatherAndShapeParams.shapeOffsetY,
    weatherAndShapeParams.shapeOffsetZ
  );
  effect.shapeDetailRepeat.set(
    weatherAndShapeParams['shapeDetailRepeat-1e3'] * 1e-3,
    weatherAndShapeParams['shapeDetailRepeat-1e3'] * 1e-3,
    weatherAndShapeParams['shapeDetailRepeat-1e3'] * 1e-3
  );
  effect.shapeDetailOffset.set(
    weatherAndShapeParams.shapeDetailOffsetX,
    weatherAndShapeParams.shapeDetailOffsetY,
    weatherAndShapeParams.shapeDetailOffsetZ
  );
  effect.turbulenceRepeat.set(
    weatherAndShapeParams.turbulenceRepeat,
    weatherAndShapeParams.turbulenceRepeat,
    weatherAndShapeParams.turbulenceRepeat
  );
  effect.turbulenceDisplacement = weatherAndShapeParams.turbulenceDisplacement;

  effect.shadow.cascadeCount = cascadedShadowMapsParams.cascadeCount;
  effect.shadow.mapSize.set(cascadedShadowMapsParams.mapSize, cascadedShadowMapsParams.mapSize);
  effect.shadow.splitMode = cascadedShadowMapsParams.splitMode;
  effect.shadow.splitLambda = cascadedShadowMapsParams.splitLambda;

  effect.clouds.multiScatteringOctaves = advancedCloudsParams.multiScatteringOctaves;
  effect.clouds.accurateSunSkyIrradiance = advancedCloudsParams.accurateSunSkyIrradiance;
  effect.clouds.accuratePhaseFunction = advancedCloudsParams.accuratePhaseFunction;
  effect.clouds.maxIterationCount = advancedCloudsParams.maxIterationCount;
  effect.clouds.minStepSize = advancedCloudsParams.minStepSize;
  effect.clouds.maxStepSize = advancedCloudsParams.maxStepSize;
  effect.clouds.maxRayDistance = advancedCloudsParams.maxRayDistance;
  effect.clouds.perspectiveStepScale = advancedCloudsParams.perspectiveStepScale;
  effect.clouds.minDensity = 10 ** advancedCloudsParams['minDensity-log10'];
  effect.clouds.minExtinction = 10 ** advancedCloudsParams['minExtinction-log10'];
  effect.clouds.minTransmittance = 10 ** advancedCloudsParams['minTransmittance-log10'];
  effect.clouds.maxIterationCountToSun = advancedCloudsParams.maxIterationCountToSun;
  effect.clouds.maxIterationCountToGround = advancedCloudsParams.maxIterationCountToGround;
  effect.clouds.maxShadowLengthIterationCount = advancedCloudsParams.maxShadowLengthIterationCount;
  effect.clouds.minShadowLengthStepSize = advancedCloudsParams.minShadowLengthStepSize;
  effect.clouds.maxShadowLengthRayDistance = advancedCloudsParams.maxShadowLengthRayDistance;
  effect.clouds.hazeDensityScale = 10 ** advancedCloudsParams['hazeDensityScale-log10'];
  effect.clouds.hazeExponent = 10 ** advancedCloudsParams['hazeExponent-log10'];
  effect.clouds.hazeScatteringCoefficient = advancedCloudsParams.hazeScatteringCoefficient;
  effect.clouds.hazeAbsorptionCoefficient = advancedCloudsParams.hazeAbsorptionCoefficient;

  effect.shadow.temporalPass = advancedShadowParams.temporalPass;
  effect.shadow.temporalJitter = advancedShadowParams.temporalJitter;
  effect.shadow.maxIterationCount = advancedShadowParams.maxIterationCount;
  effect.shadow.minStepSize = advancedShadowParams.minStepSize;
  effect.shadow.maxStepSize = advancedShadowParams.maxStepSize;
  effect.shadow.minDensity = 10 ** advancedShadowParams['minDensity-log10'];
  effect.shadow.minExtinction = 10 ** advancedShadowParams['minExtinction-log10'];
  effect.shadow.minTransmittance = 10 ** advancedShadowParams['minTransmittance-log10'];
  effect.shadow.opticalDepthTailScale = advancedShadowParams.opticalDepthTailScale;

  // Debug flags also affect toneMapping
  updateToneMapping();

  return gui;
}

export function initAtmosphereGui(params) {
  const [epoch, offset] = [+new Date(2025, 0, 1, 0, 0, 0, 0), 0];
  const gui = new GUI();
  const dateFolder = gui.addFolder(`Local Date`);
  // 1~365天
  dateFolder.add(params.LocalDate, 'dayOfYear', 1, 365).onChange(dateChange);
  // 0~24时
  dateFolder.add(params.LocalDate, 'timeOfDay').min(0).max(24).step(0.00001).onChange(dateChange);
  dateFolder.add(params.LocalDate, 'speed', -0.5, 0.5);
  dateFolder.add(params.LocalDate, 'enabledAnimation').name('动画');

  function dateChange() {
    params.LocalDate.referenceDate = convertYearDayHour(
      2025,
      params.LocalDate.dayOfYear,
      params.LocalDate.timeOfDay
    );
  }

  function convertYearDayHour(year, dayOfYear, timeOfDay) {
    return new Date(epoch + (Math.floor(dayOfYear) * 24 + timeOfDay - offset) * 3600000);
  }

  return gui;
}
