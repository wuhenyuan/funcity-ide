/*
 * @Author: your name
 * @Date: 2021-11-16 14:30:20
 * @LastEditTime: 2021-12-24 15:55:35
 * @LastEditors: su
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \vite_mars3d_template\src\config\headerConfig.js
 */
const headerMenu = [
  {
    name: '慧享发展',
    index: '1',
    page: 'comprehensive',
    children: []
  },
  {
    name: '生态文明',
    index: '2',
    children: [
      {
        name: '自然系统',
        index: '2-1',
        page: 'naturalSystem',
        tabs: ['总体概况', '城市', '村庄', '山脉', '河流', '湖泊'],
        describe: `广东省陆域总面积为<span class='color-notes'>17.97万平方公里</span>，其中，山地面积约占全省总面积的三分之一；全省山脉大多与地质构造的走向一致，以北东-南西走向居多。
        <br/>全省大小河流约<span class='color-notes'>1.1万条</span>，2公里内覆盖全省<span class='color-notes'>80%人口</span>，干流长度超过<span class='color-notes'>1800公里</span>。
        全省共有<span class='color-notes'>21个地级市</span>、<span class='color-notes'>122个区县</span>、近<span class='color-notes'>两万个村庄</span>。`
      },
      {
        name: '生态系统',
        index: '2-2',
        children: [
          {
            name: '自然保护地',
            page: 'protectedNaturalArea',
            index: '2-2-1',
            tabs: [
              '各地自然保护区',
              '各地森林公园',
              '各地风景名胜区',
              '各地湿地公园',
              '各地地质公园'
            ],
            describe: `截止到2021年，广东省共有省级以上自然保护地<span class="color-notes">219个</span>，包括<span class="color-notes">78个</span>自然保护区、<span class="color-notes">26个</span>风景名胜区、<span class="color-notes">98个</span>森林公园、<span class="color-notes">17个</span>地质公园，此外还有<span class="color-notes">202个4A及以上的风景名胜区</span>`
          },
          {
            name: '重要生态空间',
            page: 'importanceEcospace',
            index: '2-2-2',
            isExtend: false,
            subIndex: ['2-2-2-1', '2-2-2-2', '2-2-2-3', '2-2-2-4', '2-2-2-5', '2-2-2-6'],
            tabs: [
              '水源涵养服务',
              '生境质量',
              '生态系统服务重要性',
              '固碳释氧服务',
              '土壤保持服务',
              '生态敏感性'
            ],
            legend: [
              {
                name: '生态重要性',
                pname: '重要生态空间',
                value: 'importanceEcospace_legend',
                index: '2-2-2-7',
                checkbox: false
              },
              {
                name: '永久基本农田',
                pname: '重要生态空间',
                value: 'importanceEcospace_legend1',
                index: '2-2-2-8',
                checkbox: false
              },
              {
                name: '生态红线保护区',
                pname: '重要生态空间',
                value: 'importanceEcospace_legend2',
                index: '2-2-2-9',
                checkbox: false
              },
              {
                name: '城镇开发边界',
                pname: '重要生态空间',
                value: 'importanceEcospace_legend3',
                index: '2-2-2-10',
                checkbox: false
              }
            ],
            describe:
              '建立了“重要性-敏感性”的技术框架，模拟得到广东省重要生态空间支撑生态保护红线、永久基本农田和城市开发边界“三线”规定工作'
          },
          {
            name: '生物多样性',
            page: 'biodiversity',
            index: '2-2-3',
            tabs: [
              '广东省野生动植物',
              '生物多样性与“三线”',
              '广东省分布最广泛的动物列表',
              '生态廊道',
              '生态屏障',
              '广东省动物分类'
            ],
            describe: '在全国范围内首次实现动物调查数据的空间转译，贯彻落实生物多样性保护工作。'
          },
          {
            name: '生态安全格局',
            page: 'ecologicalSafety',
            index: '2-2-4',
            tabs: ['生态节点', '重要生态空间', '生物多样性', '生态廊道', '生态屏障'],
            describe:
              '构建起“生态节点-生态源地-生态廊道-生态屏障”的生态安全格局，并实现省、市、县廊道层级传导<br/>从局部保护转向生态系统保护，从生态修复转向生态恢复'
          }
        ]
      },
      {
        name: '社会系统',
        index: '2-3',
        children: [
          {
            name: '农业农村',
            page: 'country',
            index: '2-3-1',
            hasStep: false,
            tabs: ['村庄概况(2019)', '产业兴旺', '生态宜居', '乡风文明', '治理有效', '生活富裕']
          },
          // {
          //   name: '农业',
          //   page: 'farming',
          //   index: '2-3-2',
          //   tabs: [
          //     '农业产出效益',
          //     '农业生产结构',
          //     '农业地域特征',
          //     '耕地数量',
          //     '耕地质量',
          //     '耕地连片度'
          //   ]
          // },
          {
            name: '文化',
            index: '2-3-2',
            page: 'culturalResources'
            // children: [
            //   {
            //     name: '典型文化资源',
            //     index: '2-3-3-1',
            //     page: 'culturalResources',
            //     tabs: ['总体数量', '地市排行', '总体数量', '地市排行']
            //     // legend: [
            //     //   { name: '城镇街区', pname: '典型文化资源', value: '', index: '2-3-3-1-1' },
            //     //   { name: '村落', pname: '典型文化资源', value: '', index: '2-3-3-1-2' }
            //     // ]
            //   }
            // {
            //   name: '文化分区',
            //   index: '2-3-3-2',
            //   page: 'culturalPartition',
            //   tabs: ['文化区简介', '地域文化资源构成', '历史文化游径信息图', '代表性游径简介']
            //   // legend: [
            //   //   { name: '城镇街区', pname: '文化分区', value: '', index: '2-3-3-2-1' },
            //   //   { name: '村落', pname: '文化分区', value: '', index: '2-3-3-2-2' }
            //   // ]
            // },
            // {
            //   name: '红色文化',
            //   index: '2-3-3-3',
            //   children: [
            //     {
            //       name: '省内',
            //       index: '2-3-3-3-2',
            //       page: 'province',
            //       tabs: ['全省红色文化资源概况', '中央苏区', '分区排行', '建党百年线路']
            //     },
            //     {
            //       name: '全国',
            //       disabled: true,
            //       index: '2-3-3-3-1',
            //       page: 'nationwide',
            //       tabs: ['全国红色文化资源概况', '省市排行', '等级分类', '长征路线图']
            //     }
            //   ]
            // }
            // ]
          },
          // {
          //   name: '“三道”',
          //   index: '2-3-4',
          //   disabled: true,
          //   children: [
          //     {
          //       name: '绿道',
          //       page: 'greenway',
          //       index: '2-3-4-1',
          //       disabled: true,
          //       tabs: ['绿道简介', '绿道分类', '省立绿道', '线路对比']
          //     },
          //     {
          //       name: '古驿道',
          //       index: '2-3-4-2',
          //       disabled: true,
          //       children: [
          //         {
          //           name: '古驿道概况',
          //           page: 'redProfiles',
          //           index: '2-3-4-2-1',
          //           disabled: true,
          //           tabs: ['古驿道简介', '驿道节点', '重点线路', '驿道活力']
          //         },
          //         {
          //           name: '古驿道生物',
          //           page: 'redBiological',
          //           index: '2-3-4-2-2',
          //           disabled: true,
          //           tabs: ['重点线路动物对比', '驿道物种分类', '驿道活跃动物']
          //         }
          //       ]
          //     },
          //     {
          //       name: '碧道',
          //       index: '2-3-4-3',
          //       page: 'bisneyRoad',
          //       disabled: true,
          //       tabs: ['碧道概况', '碧道分类', '碧道周边', '特色廊道', '地市排行', '建设项目']
          //     }
          //   ]
          // },
          {
            name: '旅游',
            index: '2-3-3',
            page: 'maikol',
            legend: [
              {
                name: '酒店民宿',
                pname: '',
                value: 'maikol_minsu',
                index: '2-3-3-1',
                checkbox: false
              },
              {
                name: '旅游景点',
                pname: '',
                value: 'maikol_jingdian',
                index: '2-3-3-2',
                checkbox: false
              },
              {
                name: '自然保护地',
                pname: '',
                value: 'protectedNaturalArea',
                index: '2-3-3-3',
                checkbox: true
              }
            ]
            // children: [
            //   {
            //     name: '酒店民宿',
            //     page: 'maikol',
            //     index: '2-3-3-1',
            //     tabs: ['酒店分类', '地市排行', '民宿分类', '地市排行']
            //     // legend: [
            //     //   {
            //     //     name: '酒店',
            //     //     pname: '酒店民宿',
            //     //     value: 'maikol_hotel',
            //     //     index: '2-3-5-1-1',
            //     //     checkbox: false
            //     //   },
            //     //   {
            //     //     name: '民宿',
            //     //     pname: '酒店民宿',
            //     //     value: 'maikol_house',
            //     //     index: '2-3-5-1-2',
            //     //     checkbox: false
            //     //   }
            //     // ]
            //   },
            //   {
            //     name: '旅游景点',
            //     page: 'scenicSpots',
            //     index: '2-3-3-2',
            //     tabs: ['A级景区', '风景名胜', '地市排行', '分类对比']
            //     // legend: [
            //     //   {
            //     //     name: '旅游景区',
            //     //     pname: '旅游景点',
            //     //     value: 'scenicSpots_point',
            //     //     index: '2-3-5-2-1',
            //     //     checkbox: false
            //     //   },
            //     //   {
            //     //     name: '风景名胜区',
            //     //     pname: '旅游景点',
            //     //     value: 'scenicSpots_area',
            //     //     index: '2-3-5-2-2',
            //     //     checkbox: false
            //     //   },
            //     //   {
            //     //     name: '文物景点',
            //     //     pname: '旅游景点',
            //     //     value: 'scenicSpots_history',
            //     //     index: '2-3-5-2-3',
            //     //     checkbox: false
            //     //   }
            //     // ]
            //   }
            // ]
          }
        ]
      }
    ]
  },
  {
    name: '数字城市',
    index: '3',
    children: [
      {
        name: '人口',
        index: '3-1',
        children: [
          // {
          //   name: '人口分布',
          //   page: 'distribution',
          //   index: '3-1-1',
          //   legend: [
          //     { name: '广东省', pname: '人口分布', value: 'distribution_canton', index: '3-1-1-1' },
          //     {
          //       name: '珠三角',
          //       pname: '人口分布',
          //       value: 'distribution_pearlRiverDelta',
          //       index: '3-1-1-2'
          //     }
          //   ]
          // },
          {
            name: '人口变化',
            index: '3-1-1',
            page: 'populationChange',
            legend: [
              {
                name: '人口密度',
                pname: '人口变化',
                value: 'populationChange_midu',
                index: '3-1-1-1'
              },
              {
                name: '2001年-2010年人口增量',
                pname: '人口变化',
                value: 'populationChange_zengliang',
                index: '3-1-1-2'
              },
              {
                name: '2011年-2020年人口增量',
                pname: '人口变化',
                value: 'populationChange_zengliang_1',
                index: '3-1-1-3'
              }
              // {
              //   name: '人口年龄结构',
              //   pname: '人口变化',
              //   value: '',
              //   children: [
              //     { name: '0-14岁', pname: '人口年龄结构', value: '' },
              //     { name: '15-59岁', pname: '人口年龄结构', value: '' },
              //     { name: '60岁及以上', pname: '人口年龄结构', value: '' }
              //   ]
              // },
              // {
              //   name: '人口受教育程度',
              //   pname: '人口变化',
              //   value: '',
              //   children: [
              //     { name: '小学及以下', pname: '人口受教育程度', value: '' },
              //     { name: '初中', pname: '人口受教育程度', value: '' },
              //     { name: '高中', pname: '人口受教育程度', value: '' },
              //     { name: '大学及以上', pname: '人口受教育程度', value: '' }
              //   ]
              // }
            ]
          },
          {
            name: '人口流动',
            page: 'populationMobility',
            index: '3-1-2',
            legend: [
              {
                name: '广东省',
                pname: '人口流动',
                value: 'populationMobility_canton',
                index: '3-1-2-1',
                checkbox: false
              },
              {
                name: '珠三角',
                pname: '人口流动',
                value: 'populationMobility_river',
                index: '3-1-2-2',
                checkbox: false
              }
            ]
            // legend: {
            //   type: 'radio',
            //   data: [
            //     {
            //       name: '广东省',
            //       pname: '人口分布',
            //       value: 'populationMobility_canton',
            //       index: '3-1-2-1',
            //       checkbox: false
            //     },
            //     {
            //       name: '珠三角',
            //       pname: '人口分布',
            //       value: 'populationMobility_river',
            //       index: '3-1-2-2',
            //       checkbox: false
            //     }
            //   ]
            // }
          }
        ]
      },
      {
        name: '产业',
        index: '3-2',
        children: [
          {
            name: '产业分布',
            page: 'industryDistribution',
            index: '3-2-1',
            hasStep: true
            // children: [
            //   {
            //     name: '新一代电子信息',
            //     // page: 'industryDistribution',
            //     inherit: 'industryDistribution_first',
            //     index: '3-2-1-1'
            //   },
            //   {
            //     name: '绿色石化',
            //     // page: 'industryDistribution',
            //     inherit: 'industryDistribution_first',
            //     index: '3-2-1-2'
            //   },
            //   {
            //     name: '智能家电',
            //     // page: 'industryDistribution',
            //     inherit: 'industryDistribution_first',
            //     index: '3-2-1-3'
            //   },
            //   {
            //     name: '汽车制造',
            //     // page: 'industryDistribution',
            //     inherit: 'industryDistribution_first',
            //     index: '3-2-1-4'
            //   },
            //   {
            //     name: '软件与信息服务',
            //     // page: 'industryDistribution',
            //     inherit: 'industryDistribution_first',
            //     index: '3-2-1-5'
            //   },
            //   {
            //     name: '生物医药与健康',
            //     // page: 'industryDistribution',
            //     inherit: 'industryDistribution_first',
            //     index: '3-2-1-6'
            //   }
            // ]
          },
          {
            name: '产业联系',
            index: '3-2-2',
            children: [
              {
                name: '总部分支联系',
                page: 'HeadquartersBranchConcat',
                value: 'HeadquartersBranchConcat',
                index: '3-2-2-1'
                // legend: [
                //   {
                //     name: '广东省',
                //     pname: '总部分支联系',
                //     value: 'HeadquartersBranchConcat_concat',
                //     index: '3-2-2-2-1',
                //     checkbox: false
                //     // children: [
                //     //   { name: '所有产业', pname: '广东省', value: '', index: '3-2-2-2-2-1' },
                //     //   { name: '制造业', pname: '广东省', value: '', index: '3-2-2-2-2-2' },
                //     //   {
                //     //     name: '生产性服务业',
                //     //     pname: '广东省',
                //     //     value: '',
                //     //     index: '3-2-2-2-2-3'
                //     //   },
                //     //   {
                //     //     name: '生活性服务业',
                //     //     pname: '广东省',
                //     //     value: '',
                //     //     index: '3-2-2-2-2-4'
                //     //   }
                //     // ]
                //   },
                //   {
                //     name: '全国',
                //     pname: '总部分支联系',
                //     value: 'HeadquartersBranchConcat_concat',
                //     index: '3-2-2-2-2'
                //   }
                // ]
              },
              {
                name: '投资联系',
                page: 'investContact',
                value: 'investContact',
                index: '3-2-2-2'
                // legend: [
                //   {
                //     name: '广东省',
                //     pname: '投资联系',
                //     value: 'investContact_province',
                //     index: '3-2-2-1-2',
                //     checkbox: false
                //   },
                //   {
                //     name: '全国',
                //     pname: '投资联系',
                //     value: '',
                //     index: '3-2-2-1-1',
                //     checkbox: false
                //   }
                // ]
              }
            ]
          }
        ]
      },
      {
        name: '创新',
        index: '3-3',
        children: [
          {
            name: '创新聚集',
            index: '3-3-1',
            page: 'scientificEle'
            // children: [
            //   {
            //     name: '科研要素',
            //     page: 'scientificEle',
            //     index: '3-3-1-1'
            //     // legend: [
            //     //   {
            //     //     name: '高等院校',
            //     //     pname: '科研要素',
            //     //     value: 'colleges',
            //     //     index: '3-3-1-1-1'
            //     //   },
            //     //   {
            //     //     name: '科研机构',
            //     //     pname: '科研要素',
            //     //     value: 'scientifInstitution',
            //     //     index: '3-3-1-1-2'
            //     //   }
            //     // ]
            //   },
            //   {
            //     name: '企业创新要素',
            //     page: 'elementsEle',
            //     index: '3-3-1-2',
            //     legend: [
            //       {
            //         name: '企业专利',
            //         pname: '企业创新要素',
            //         value: 'patents',
            //         index: '3-3-1-2-1',
            //         checkbox: false
            //       },
            //       {
            //         name: '高新技术企业',
            //         pname: '企业创新要素',
            //         value: 'newHighTech',
            //         index: '3-3-1-2-2',
            //         checkbox: false
            //       }
            //     ]
            //   }
            // ]
          },
          {
            name: '创新联系',
            index: '3-3-2',
            children: [
              {
                name: '专利联系',
                page: 'innovateContact',
                value: 'innovateContact',
                index: '3-3-2-1'
              },
              {
                name: '高新技术企业联系',
                page: 'innovateContact',
                value: 'innovateContact',
                index: '3-3-2-2'
              }
            ]
          }
        ]
      },
      {
        name: '交通',
        index: '3-4',
        children: [
          {
            name: '交通概览',
            index: '3-4-1',
            children: [
              {
                name: '交通基础设施',
                page: 'trafficOverview',
                value: 'trafficOverview',
                index: '3-4-1-1'
                // legend: [
                //   // {
                //   //   name: '轨道交通',
                //   //   pname: '基础设施分布',
                //   //   value: 'trafficOverview_track',
                //   //   index: '3-4-1-1-1'
                //   // },
                //   // {
                //   //   name: '高速公路',
                //   //   pname: '基础设施分布',
                //   //   value: 'trafficOverview_road',
                //   //   index: '3-4-1-1-2'
                //   // },
                //   {
                //     name: '机场航空',
                //     pname: '基础设施分布',
                //     value: 'trafficOverview_plane',
                //     index: '3-4-1-1-2'
                //   },
                //   {
                //     name: '港口航运',
                //     pname: '基础设施分布',
                //     value: 'trafficOverview_ship',
                //     index: '3-4-1-1-3'
                //   }
                // ]
              },
              {
                name: '交通可达性',
                page: 'statusQuoAccessibility',
                index: '3-4-1-2',
                legend: [
                  {
                    name: '现状可达性',
                    pname: '交通可达性',
                    value: 'statusQuoAccessibility_current',
                    index: '3-4-1-2-1',
                    checkbox: false
                  },
                  {
                    name: '规划可达性',
                    pname: '交通可达性',
                    value: 'statusQuoAccessibility_project',
                    index: '3-4-1-2-2',
                    checkbox: false
                  }
                ]
              }
              // {
              //   name: '规划可达性',
              //   page: 'planAccessibility',
              //   index: '3-4-1-2'
              // }
            ]
          }
          // {
          //   name: '交通流量',
          //   page: 'trafficFlow',
          //   index: '3-4-2',
          //   legend: [
          //     { name: '高速公路流量', pname: '交通流量', value: '', index: '3-4-2-1' },
          //     { name: '客货OD流量', pname: '交通流量', value: '', index: '3-4-2-2' },
          //     { name: '客流蜘蛛网', pname: '交通流量', value: '', index: '3-4-2-3' }
          //   ]
          // }
        ]
      },
      // {
      //   name: '用地',
      //   index: '3-5',
      //   children: [
      //     { name: '土地资源', page: 'landSource', index: '3-5-1' },
      //     { name: '建设总量', page: 'constructionTotal', index: '3-5-2' },
      //     {
      //       name: '用地特征',
      //       page: 'landUseCharacteristics',
      //       index: '3-5-3'
      //       // children: [
      //       //   { name: '用地结构', page: 'landUseStructure', index: '3-5-3-1' },
      //       //   { name: '建设适宜度', page: 'constructionSuitability', index: '3-5-3-2' },
      //       //   { name: '人地匹配度', page: 'ManlandMatching', index: '3-5-3-3' }
      //       // ]
      //     }
      //   ]
      // },
      // {
      //   name: '公服',
      //   index: '3-6',
      //   children: [
      //     { name: '设施集中度', index: '3-6-1', page: 'facilityLayout' },
      //     { name: '设施人均指标', index: '3-6-2', page: 'facilityOverview' }
      //   ]
      // }
      {
        name: '空间治理',
        index: '3-5',
        children: [
          {
            name: '存量空间开发强度评价',
            index: '3-5-1',
            value: 'spaceGovernanceP1',
            page: 'spaceGovernanceP1'
          },
          {
            name: '自然资源资产价值评估',
            index: '3-5-2',
            value: 'spaceGovernanceP2',
            page: 'spaceGovernanceP2'
          }
        ]
      },
      {
        name: 'AI推演',
        index: '3-6',
        page: 'AIPage',
        disabled: true
      }
    ]
  },
  {
    name: '智慧运营',
    page: 'http://10.0.9.140:8081/',
    index: '4',
    children: []
  }
];

export { headerMenu as default };
