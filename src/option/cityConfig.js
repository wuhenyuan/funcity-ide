/*
 * @Author: Su
 * @Date: 2024-01-11 11:48:18
 * @LastEditTime: 2024-02-20 17:27:55
 * @LastEditors: su
 * @Description: 城市数据
 * @FilePath: \funcity-ide\src\option\cityConfig.js
 */
// a-z
export const getAlphabetArray = () => {
  const alphabet = 'ABCFGHJLNQSTXYZ';
  return Array.from(alphabet);
};

export const allCityData = [
  {
    name: '北京市',
    pinyin: 'beijing',
    code: '110000',
    isMunicipality: true,
    geometry: {
      type: 'Point',
      coordinates: [116.40721872173665, 39.9047290165098]
    },
    children: [
      {
        name: '北京市',
        pinyin: 'beijing',
        code: '110100',
        children: [
          {
            id: 110113,
            code: 110113,
            name: '顺义区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'shunyiqu'
          },
          {
            id: 110112,
            code: 110112,
            name: '通州区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'tongzhouqu'
          },
          {
            id: 110115,
            code: 110115,
            name: '大兴区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'daxingqu'
          },
          {
            id: 110114,
            code: 110114,
            name: '昌平区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'changpingqu'
          },
          {
            id: 110117,
            code: 110117,
            name: '平谷区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'pingguqu'
          },
          {
            id: 110116,
            code: 110116,
            name: '怀柔区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'huairouqu'
          },
          {
            id: 110119,
            code: 110119,
            name: '延庆区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'yanqingqu'
          },
          {
            id: 110118,
            code: 110118,
            name: '密云区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'miyunqu'
          },
          {
            id: 110101,
            code: 110101,
            name: '东城区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'dongchengqu'
          },
          {
            id: 110102,
            code: 110102,
            name: '西城区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'xichengqu'
          },
          {
            id: 110105,
            code: 110105,
            name: '朝阳区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'chaoyangqu'
          },
          {
            id: 110107,
            code: 110107,
            name: '石景山区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'shijingshanqu'
          },
          {
            id: 110106,
            code: 110106,
            name: '丰台区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'fengtaiqu'
          },
          {
            id: 110109,
            code: 110109,
            name: '门头沟区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'mentougouqu'
          },
          {
            id: 110108,
            code: 110108,
            name: '海淀区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'haidianqu'
          },
          {
            id: 110111,
            code: 110111,
            name: '房山区',
            childNode: null,
            level: 2,
            parentNode: 110100,
            identification: null,
            isHot: null,
            pinyin: 'fangshanqu'
          }
        ],
        level: 1
      }
    ],
    initial: 'B',
    level: 0
  },
  {
    name: '天津市',
    pinyin: 'tianjin',
    code: '120000',
    isMunicipality: true,
    children: [
      {
        name: '天津市',
        code: '120100',
        pinyin: 'tianjin',
        children: [
          {
            id: 120101,
            code: 120101,
            name: '和平区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'hepingqu'
          },
          {
            id: 120103,
            code: 120103,
            name: '河西区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'hexiqu'
          },
          {
            id: 120102,
            code: 120102,
            name: '河东区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'hedongqu'
          },
          {
            id: 120105,
            code: 120105,
            name: '河北区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'hebeiqu'
          },
          {
            id: 120104,
            code: 120104,
            name: '南开区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'nankaiqu'
          },
          {
            id: 120106,
            code: 120106,
            name: '红桥区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'hongqiaoqu'
          },
          {
            id: 120111,
            code: 120111,
            name: '西青区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'xiqingqu'
          },
          {
            id: 120110,
            code: 120110,
            name: '东丽区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'dongliqu'
          },
          {
            id: 120113,
            code: 120113,
            name: '北辰区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'beichenqu'
          },
          {
            id: 120112,
            code: 120112,
            name: '津南区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'jinnanqu'
          },
          {
            id: 120115,
            code: 120115,
            name: '宝坻区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'baodiqu'
          },
          {
            id: 120114,
            code: 120114,
            name: '武清区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'wuqingqu'
          },
          {
            id: 120117,
            code: 120117,
            name: '宁河区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'ninghequ'
          },
          {
            id: 120116,
            code: 120116,
            name: '滨海新区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'binhaixinqu'
          },
          {
            id: 120119,
            code: 120119,
            name: '蓟州区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'jizhouqu'
          },
          {
            id: 120118,
            code: 120118,
            name: '静海区',
            childNode: null,
            level: 2,
            parentNode: 120100,
            identification: null,
            isHot: null,
            pinyin: 'jinghaiqu'
          }
        ],
        level: 1
      }
    ],
    initial: 'T',
    geometry: {
      type: 'Point',
      coordinates: [117.19934135218773, 39.08507733904188]
    },
    level: 0
  },
  {
    name: '上海市',
    pinyin: 'shanghai',
    code: '310000',
    isMunicipality: true,
    children: [
      {
        name: '上海市',
        code: '310100',
        pinyin: 'shanghai',
        children: [
          {
            id: 310116,
            code: 310116,
            name: '金山区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'jinshanqu'
          },
          {
            id: 310117,
            code: 310117,
            name: '松江区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'songjiangqu'
          },
          {
            id: 310118,
            code: 310118,
            name: '青浦区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'qingpuqu'
          },
          {
            id: 310151,
            code: 310151,
            name: '崇明区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'chongmingqu'
          },
          {
            id: 310112,
            code: 310112,
            name: '闵行区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'minxingqu'
          },
          {
            id: 310113,
            code: 310113,
            name: '宝山区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'baoshanqu'
          },
          {
            id: 310114,
            code: 310114,
            name: '嘉定区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'jiadingqu'
          },
          {
            id: 310115,
            code: 310115,
            name: '浦东新区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'pudongxinqu'
          },
          {
            id: 310120,
            code: 310120,
            name: '奉贤区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'fengxianqu'
          },
          {
            id: 310101,
            code: 310101,
            name: '黄浦区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'huangpuqu'
          },
          {
            id: 310109,
            code: 310109,
            name: '虹口区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'hongkouqu'
          },
          {
            id: 310110,
            code: 310110,
            name: '杨浦区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'yangpuqu'
          },
          {
            id: 310104,
            code: 310104,
            name: '徐汇区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'xuhuiqu'
          },
          {
            id: 310105,
            code: 310105,
            name: '长宁区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'changningqu'
          },
          {
            id: 310106,
            code: 310106,
            name: '静安区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'jinganqu'
          },
          {
            id: 310107,
            code: 310107,
            name: '普陀区',
            childNode: null,
            level: 2,
            parentNode: 310100,
            identification: null,
            isHot: null,
            pinyin: 'putuoqu'
          }
        ],
        level: 1
      }
    ],
    initial: 'S',
    geometry: {
      type: 'Point',
      coordinates: [121.47379290635271, 31.230421866757847]
    },
    level: 0
  },
  {
    name: '重庆市',
    pinyin: 'chongqing',
    code: '500000',
    isMunicipality: true,
    children: [
      {
        name: '重庆市',
        code: '500100',
        pinyin: 'chongqing',
        children: [
          {
            id: 500103,
            code: 500103,
            name: '渝中区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'yuzhongqu'
          },
          {
            id: 500102,
            code: 500102,
            name: '涪陵区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'fulingqu'
          },
          {
            id: 500101,
            code: 500101,
            name: '万州区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'wanzhouqu'
          },
          {
            id: 500111,
            code: 500111,
            name: '大足区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'dazuqu'
          },
          {
            id: 500110,
            code: 500110,
            name: '綦江区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'qijiangqu'
          },
          {
            id: 500109,
            code: 500109,
            name: '北碚区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'beibeiqu'
          },
          {
            id: 500108,
            code: 500108,
            name: '南岸区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'nananqu'
          },
          {
            id: 500107,
            code: 500107,
            name: '九龙坡区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'jiulongpoqu'
          },
          {
            id: 500106,
            code: 500106,
            name: '沙坪坝区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'shapingbaqu'
          },
          {
            id: 500105,
            code: 500105,
            name: '江北区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'jiangbeiqu'
          },
          {
            id: 500104,
            code: 500104,
            name: '大渡口区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'dadukouqu'
          },
          {
            id: 500119,
            code: 500119,
            name: '南川区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'nanchuanqu'
          },
          {
            id: 500118,
            code: 500118,
            name: '永川区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'yongchuanqu'
          },
          {
            id: 500117,
            code: 500117,
            name: '合川区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'hechuanqu'
          },
          {
            id: 500116,
            code: 500116,
            name: '江津区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'jiangjinqu'
          },
          {
            id: 500115,
            code: 500115,
            name: '长寿区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'changshouqu'
          },
          {
            id: 500114,
            code: 500114,
            name: '黔江区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'qianjiangqu'
          },
          {
            id: 500113,
            code: 500113,
            name: '巴南区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'bananqu'
          },
          {
            id: 500112,
            code: 500112,
            name: '渝北区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'yubeiqu'
          },
          {
            id: 500120,
            code: 500120,
            name: '璧山区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'bishanqu'
          },
          {
            id: 500151,
            code: 500151,
            name: '铜梁区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'tongliangqu'
          },
          {
            id: 500156,
            code: 500156,
            name: '武隆区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'wulongqu'
          },
          {
            id: 500155,
            code: 500155,
            name: '梁平区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'liangpingqu'
          },
          {
            id: 500154,
            code: 500154,
            name: '开州区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'kaizhouqu'
          },
          {
            id: 500153,
            code: 500153,
            name: '荣昌区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'rongchangqu'
          },
          {
            id: 500152,
            code: 500152,
            name: '潼南区',
            childNode: null,
            level: 2,
            parentNode: 500100,
            identification: null,
            isHot: null,
            pinyin: 'tongnanqu'
          }
        ],
        level: 1
      }
    ],
    initial: 'C',
    geometry: {
      type: 'Point',
      coordinates: [106.55070043163319, 29.564685721638355]
    },
    level: 0
  },
  {
    name: '河北省',
    pinyin: 'hebei',
    code: '130000',
    children: [
      {
        name: '石家庄市',
        code: '130100',
        pinyin: 'shijiazhuang',
        children: [
          {
            id: 130181,
            code: 130181,
            name: '辛集市',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'xinjishi'
          },
          {
            id: 130183,
            code: 130183,
            name: '晋州市',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'jinzhoushi'
          },
          {
            id: 130121,
            code: 130121,
            name: '井陉县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'jingxingxian'
          },
          {
            id: 130184,
            code: 130184,
            name: '新乐市',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'xinleshi'
          },
          {
            id: 130123,
            code: 130123,
            name: '正定县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'zhengdingxian'
          },
          {
            id: 130125,
            code: 130125,
            name: '行唐县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'xingtangxian'
          },
          {
            id: 130127,
            code: 130127,
            name: '高邑县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'gaoyixian'
          },
          {
            id: 130126,
            code: 130126,
            name: '灵寿县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'lingshouxian'
          },
          {
            id: 130129,
            code: 130129,
            name: '赞皇县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'zanhuangxian'
          },
          {
            id: 130128,
            code: 130128,
            name: '深泽县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'shenzexian'
          },
          {
            id: 130131,
            code: 130131,
            name: '平山县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'pingshanxian'
          },
          {
            id: 130130,
            code: 130130,
            name: '无极县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'wujixian'
          },
          {
            id: 130133,
            code: 130133,
            name: '赵县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'zhaoxian'
          },
          {
            id: 130132,
            code: 130132,
            name: '元氏县',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'yuanshixian'
          },
          {
            id: 130102,
            code: 130102,
            name: '长安区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'changanqu'
          },
          {
            id: 130105,
            code: 130105,
            name: '新华区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'xinhuaqu'
          },
          {
            id: 130104,
            code: 130104,
            name: '桥西区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'qiaoxiqu'
          },
          {
            id: 130107,
            code: 130107,
            name: '井陉矿区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'jingxingkuangqu'
          },
          {
            id: 130109,
            code: 130109,
            name: '藁城区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'gaochengqu'
          },
          {
            id: 130108,
            code: 130108,
            name: '裕华区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'yuhuaqu'
          },
          {
            id: 130111,
            code: 130111,
            name: '栾城区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'luanchengqu'
          },
          {
            id: 130110,
            code: 130110,
            name: '鹿泉区',
            childNode: null,
            level: 2,
            parentNode: 130100,
            identification: null,
            isHot: null,
            pinyin: 'luquanqu'
          }
        ],
        level: 1
      },
      {
        name: '唐山市',
        code: '130200',
        pinyin: 'tangshan',
        children: [
          {
            id: 130209,
            code: 130209,
            name: '曹妃甸区',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'caofeidianqu'
          },
          {
            id: 130208,
            code: 130208,
            name: '丰润区',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'fengrunqu'
          },
          {
            id: 130281,
            code: 130281,
            name: '遵化市',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'zunhuashi'
          },
          {
            id: 130283,
            code: 130283,
            name: '迁安市',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'qiananshi'
          },
          {
            id: 130223,
            code: 130223,
            name: '滦州市',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'luanzhoushi'
          },
          {
            id: 130225,
            code: 130225,
            name: '乐亭县',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'letingxian'
          },
          {
            id: 130224,
            code: 130224,
            name: '滦南县',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'luannanxian'
          },
          {
            id: 130227,
            code: 130227,
            name: '迁西县',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'qianxixian'
          },
          {
            id: 130229,
            code: 130229,
            name: '玉田县',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'yutianxian'
          },
          {
            id: 130203,
            code: 130203,
            name: '路北区',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'lubeiqu'
          },
          {
            id: 130202,
            code: 130202,
            name: '路南区',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'lunanqu'
          },
          {
            id: 130205,
            code: 130205,
            name: '开平区',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'kaipingqu'
          },
          {
            id: 130204,
            code: 130204,
            name: '古冶区',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'guyequ'
          },
          {
            id: 130207,
            code: 130207,
            name: '丰南区',
            childNode: null,
            level: 2,
            parentNode: 130200,
            identification: null,
            isHot: null,
            pinyin: 'fengnanqu'
          }
        ],
        level: 1
      },
      {
        name: '秦皇岛市',
        code: '130300',
        pinyin: 'qinhuangdao',
        children: [
          {
            id: 130321,
            code: 130321,
            name: '青龙满族自治县',
            childNode: null,
            level: 2,
            parentNode: 130300,
            identification: null,
            isHot: null,
            pinyin: 'qinglongmanzuzizhixian'
          },
          {
            id: 130304,
            code: 130304,
            name: '北戴河区',
            childNode: null,
            level: 2,
            parentNode: 130300,
            identification: null,
            isHot: null,
            pinyin: 'beidaihequ'
          },
          {
            id: 130322,
            code: 130322,
            name: '昌黎县',
            childNode: null,
            level: 2,
            parentNode: 130300,
            identification: null,
            isHot: null,
            pinyin: 'changlixian'
          },
          {
            id: 130306,
            code: 130306,
            name: '抚宁区',
            childNode: null,
            level: 2,
            parentNode: 130300,
            identification: null,
            isHot: null,
            pinyin: 'funingqu'
          },
          {
            id: 130324,
            code: 130324,
            name: '卢龙县',
            childNode: null,
            level: 2,
            parentNode: 130300,
            identification: null,
            isHot: null,
            pinyin: 'lulongxian'
          },
          {
            id: 130303,
            code: 130303,
            name: '山海关区',
            childNode: null,
            level: 2,
            parentNode: 130300,
            identification: null,
            isHot: null,
            pinyin: 'shanhaiguanqu'
          },
          {
            id: 130302,
            code: 130302,
            name: '海港区',
            childNode: null,
            level: 2,
            parentNode: 130300,
            identification: null,
            isHot: null,
            pinyin: 'haigangqu'
          }
        ],
        level: 1
      },
      {
        name: '邯郸市',
        code: '130400',
        pinyin: 'handan',
        children: [
          {
            id: 130433,
            code: 130433,
            name: '馆陶县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'guantaoxian'
          },
          {
            id: 130432,
            code: 130432,
            name: '广平县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'guangpingxian'
          },
          {
            id: 130435,
            code: 130435,
            name: '曲周县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'quzhouxian'
          },
          {
            id: 130403,
            code: 130403,
            name: '丛台区',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'congtaiqu'
          },
          {
            id: 130434,
            code: 130434,
            name: '魏县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'weixian'
          },
          {
            id: 130402,
            code: 130402,
            name: '邯山区',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'hanshanqu'
          },
          {
            id: 130404,
            code: 130404,
            name: '复兴区',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'fuxingqu'
          },
          {
            id: 130407,
            code: 130407,
            name: '肥乡区',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'feixiangqu'
          },
          {
            id: 130406,
            code: 130406,
            name: '峰峰矿区',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'fengfengkuangqu'
          },
          {
            id: 130408,
            code: 130408,
            name: '永年区',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'yongnianqu'
          },
          {
            id: 130481,
            code: 130481,
            name: '武安市',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'wuanshi'
          },
          {
            id: 130423,
            code: 130423,
            name: '临漳县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'linzhangxian'
          },
          {
            id: 130425,
            code: 130425,
            name: '大名县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'damingxian'
          },
          {
            id: 130424,
            code: 130424,
            name: '成安县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'chenganxian'
          },
          {
            id: 130427,
            code: 130427,
            name: '磁县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'cixian'
          },
          {
            id: 130426,
            code: 130426,
            name: '涉县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'shexian'
          },
          {
            id: 130431,
            code: 130431,
            name: '鸡泽县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'jizexian'
          },
          {
            id: 130430,
            code: 130430,
            name: '邱县',
            childNode: null,
            level: 2,
            parentNode: 130400,
            identification: null,
            isHot: null,
            pinyin: 'qiuxian'
          }
        ],
        level: 1
      },
      {
        name: '邢台市',
        code: '130500',
        pinyin: 'xingtai',
        children: [
          {
            id: 130529,
            code: 130529,
            name: '巨鹿县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'juluxian'
          },
          {
            id: 130528,
            code: 130528,
            name: '宁晋县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'ningjinxian'
          },
          {
            id: 130531,
            code: 130531,
            name: '广宗县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'guangzongxian'
          },
          {
            id: 130530,
            code: 130530,
            name: '新河县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'xinhexian'
          },
          {
            id: 130533,
            code: 130533,
            name: '威县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'weixian'
          },
          {
            id: 130532,
            code: 130532,
            name: '平乡县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'pingxiangxian'
          },
          {
            id: 130535,
            code: 130535,
            name: '临西县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'linxixian'
          },
          {
            id: 130503,
            code: 130503,
            name: '桥西区',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'qiaoxiqu'
          },
          {
            id: 130534,
            code: 130534,
            name: '清河县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'qinghexian'
          },
          {
            id: 130502,
            code: 130502,
            name: '桥东区',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'qiaodongqu'
          },
          {
            id: 130581,
            code: 130581,
            name: '南宫市',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'nangongshi'
          },
          {
            id: 130582,
            code: 130582,
            name: '沙河市',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'shaheshi'
          },
          {
            id: 130521,
            code: 130521,
            name: '邢台县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'xingtaixian'
          },
          {
            id: 130523,
            code: 130523,
            name: '内丘县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'neiqiuxian'
          },
          {
            id: 130522,
            code: 130522,
            name: '临城县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'linchengxian'
          },
          {
            id: 130525,
            code: 130525,
            name: '隆尧县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'longyaoxian'
          },
          {
            id: 130524,
            code: 130524,
            name: '柏乡县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'baixiangxian'
          },
          {
            id: 130527,
            code: 130527,
            name: '南和县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'nanhexian'
          },
          {
            id: 130526,
            code: 130526,
            name: '任县',
            childNode: null,
            level: 2,
            parentNode: 130500,
            identification: null,
            isHot: null,
            pinyin: 'renxian'
          }
        ],
        level: 1
      },
      {
        name: '保定市',
        code: '130600',
        pinyin: 'baoding',
        children: [
          {
            id: 130624,
            code: 130624,
            name: '阜平县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'fupingxian'
          },
          {
            id: 130627,
            code: 130627,
            name: '唐县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'tangxian'
          },
          {
            id: 130626,
            code: 130626,
            name: '定兴县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'dingxingxian'
          },
          {
            id: 130629,
            code: 130629,
            name: '容城县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'rongchengxian'
          },
          {
            id: 130628,
            code: 130628,
            name: '高阳县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'gaoyangxian'
          },
          {
            id: 130631,
            code: 130631,
            name: '望都县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'wangdouxian'
          },
          {
            id: 130630,
            code: 130630,
            name: '涞源县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'laiyuanxian'
          },
          {
            id: 130633,
            code: 130633,
            name: '易县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'yixian'
          },
          {
            id: 130632,
            code: 130632,
            name: '安新县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'anxinxian'
          },
          {
            id: 130635,
            code: 130635,
            name: '蠡县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'lixian'
          },
          {
            id: 130634,
            code: 130634,
            name: '曲阳县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'quyangxian'
          },
          {
            id: 130602,
            code: 130602,
            name: '竞秀区',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'jingxiuqu'
          },
          {
            id: 130637,
            code: 130637,
            name: '博野县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'boyexian'
          },
          {
            id: 130636,
            code: 130636,
            name: '顺平县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'shunpingxian'
          },
          {
            id: 130607,
            code: 130607,
            name: '满城区',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'manchengqu'
          },
          {
            id: 130638,
            code: 130638,
            name: '雄县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'xiongxian'
          },
          {
            id: 130606,
            code: 130606,
            name: '莲池区',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'lianchiqu'
          },
          {
            id: 130609,
            code: 130609,
            name: '徐水区',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'xushuiqu'
          },
          {
            id: 130681,
            code: 130681,
            name: '涿州市',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'zhuozhoushi'
          },
          {
            id: 130683,
            code: 130683,
            name: '安国市',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'anguoshi'
          },
          {
            id: 130682,
            code: 130682,
            name: '定州市',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'dingzhoushi'
          },
          {
            id: 130684,
            code: 130684,
            name: '高碑店市',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'gaobeidianshi'
          },
          {
            id: 130623,
            code: 130623,
            name: '涞水县',
            childNode: null,
            level: 2,
            parentNode: 130600,
            identification: null,
            isHot: null,
            pinyin: 'laishuixian'
          }
        ],
        level: 1
      },
      {
        name: '张家口市',
        code: '130700',
        pinyin: 'zhangjiakou',
        children: [
          {
            id: 130723,
            code: 130723,
            name: '康保县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'kangbaoxian'
          },
          {
            id: 130722,
            code: 130722,
            name: '张北县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'zhangbeixian'
          },
          {
            id: 130725,
            code: 130725,
            name: '尚义县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'shangyixian'
          },
          {
            id: 130724,
            code: 130724,
            name: '沽源县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'guyuanxian'
          },
          {
            id: 130727,
            code: 130727,
            name: '阳原县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'yangyuanxian'
          },
          {
            id: 130726,
            code: 130726,
            name: '蔚县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'weixian'
          },
          {
            id: 130728,
            code: 130728,
            name: '怀安县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'huaianxian'
          },
          {
            id: 130731,
            code: 130731,
            name: '涿鹿县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'zhuoluxian'
          },
          {
            id: 130730,
            code: 130730,
            name: '怀来县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'huailaixian'
          },
          {
            id: 130732,
            code: 130732,
            name: '赤城县',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'chichengxian'
          },
          {
            id: 130703,
            code: 130703,
            name: '桥西区',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'qiaoxiqu'
          },
          {
            id: 130702,
            code: 130702,
            name: '桥东区',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'qiaodongqu'
          },
          {
            id: 130705,
            code: 130705,
            name: '宣化区',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'xuanhuaqu'
          },
          {
            id: 130706,
            code: 130706,
            name: '下花园区',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'xiahuayuanqu'
          },
          {
            id: 130709,
            code: 130709,
            name: '崇礼区',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'chongliqu'
          },
          {
            id: 130708,
            code: 130708,
            name: '万全区',
            childNode: null,
            level: 2,
            parentNode: 130700,
            identification: null,
            isHot: null,
            pinyin: 'wanquanqu'
          }
        ],
        level: 1
      },
      {
        name: '承德市',
        code: '130800',
        pinyin: 'chengde',
        children: [
          {
            id: 130881,
            code: 130881,
            name: '平泉市',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'pingquanshi'
          },
          {
            id: 130803,
            code: 130803,
            name: '双滦区',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'shuangluanqu'
          },
          {
            id: 130802,
            code: 130802,
            name: '双桥区',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'shuangqiaoqu'
          },
          {
            id: 130821,
            code: 130821,
            name: '承德县',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'chengdexian'
          },
          {
            id: 130804,
            code: 130804,
            name: '鹰手营子矿区',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'yingshouyingzikuangqu'
          },
          {
            id: 130822,
            code: 130822,
            name: '兴隆县',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'xinglongxian'
          },
          {
            id: 130825,
            code: 130825,
            name: '隆化县',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'longhuaxian'
          },
          {
            id: 130824,
            code: 130824,
            name: '滦平县',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'luanpingxian'
          },
          {
            id: 130827,
            code: 130827,
            name: '宽城满族自治县',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'kuanchengmanzuzizhixian'
          },
          {
            id: 130826,
            code: 130826,
            name: '丰宁满族自治县',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'fengningmanzuzizhixian'
          },
          {
            id: 130828,
            code: 130828,
            name: '围场满族蒙古族自治县',
            childNode: null,
            level: 2,
            parentNode: 130800,
            identification: null,
            isHot: null,
            pinyin: 'weichangmanzumengguzuzizhixian'
          }
        ],
        level: 1
      },
      {
        name: '沧州市',
        code: '130900',
        pinyin: 'cangzhou',
        children: [
          {
            id: 130981,
            code: 130981,
            name: '泊头市',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'botoushi'
          },
          {
            id: 130983,
            code: 130983,
            name: '黄骅市',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'huanghuashi'
          },
          {
            id: 130982,
            code: 130982,
            name: '任丘市',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'renqiushi'
          },
          {
            id: 130921,
            code: 130921,
            name: '沧县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'cangxian'
          },
          {
            id: 130984,
            code: 130984,
            name: '河间市',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'hejianshi'
          },
          {
            id: 130923,
            code: 130923,
            name: '东光县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'dongguangxian'
          },
          {
            id: 130922,
            code: 130922,
            name: '青县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'qingxian'
          },
          {
            id: 130925,
            code: 130925,
            name: '盐山县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'yanshanxian'
          },
          {
            id: 130924,
            code: 130924,
            name: '海兴县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'haixingxian'
          },
          {
            id: 130927,
            code: 130927,
            name: '南皮县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'nanpixian'
          },
          {
            id: 130926,
            code: 130926,
            name: '肃宁县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'suningxian'
          },
          {
            id: 130929,
            code: 130929,
            name: '献县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'xianxian'
          },
          {
            id: 130928,
            code: 130928,
            name: '吴桥县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'wuqiaoxian'
          },
          {
            id: 130930,
            code: 130930,
            name: '孟村回族自治县',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'mengcunhuizuzizhixian'
          },
          {
            id: 130903,
            code: 130903,
            name: '运河区',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'yunhequ'
          },
          {
            id: 130902,
            code: 130902,
            name: '新华区',
            childNode: null,
            level: 2,
            parentNode: 130900,
            identification: null,
            isHot: null,
            pinyin: 'xinhuaqu'
          }
        ],
        level: 1
      },
      {
        name: '廊坊市',
        code: '131000',
        pinyin: 'langfang',
        children: [
          {
            id: 131025,
            code: 131025,
            name: '大城县',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'daichengxian'
          },
          {
            id: 131024,
            code: 131024,
            name: '香河县',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'xianghexian'
          },
          {
            id: 131026,
            code: 131026,
            name: '文安县',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'wenanxian'
          },
          {
            id: 131028,
            code: 131028,
            name: '大厂回族自治县',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'dachanghuizuzizhixian'
          },
          {
            id: 131082,
            code: 131082,
            name: '三河市',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'sanheshi'
          },
          {
            id: 131003,
            code: 131003,
            name: '广阳区',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'guangyangqu'
          },
          {
            id: 131081,
            code: 131081,
            name: '霸州市',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'bazhoushi'
          },
          {
            id: 131002,
            code: 131002,
            name: '安次区',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'anciqu'
          },
          {
            id: 131023,
            code: 131023,
            name: '永清县',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'yongqingxian'
          },
          {
            id: 131022,
            code: 131022,
            name: '固安县',
            childNode: null,
            level: 2,
            parentNode: 131000,
            identification: null,
            isHot: null,
            pinyin: 'guanxian'
          }
        ],
        level: 1
      },
      {
        name: '衡水市',
        code: '131100',
        pinyin: 'hengshui',
        children: [
          {
            id: 131122,
            code: 131122,
            name: '武邑县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'wuyixian'
          },
          {
            id: 131123,
            code: 131123,
            name: '武强县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'wuqiangxian'
          },
          {
            id: 131121,
            code: 131121,
            name: '枣强县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'zaoqiangxian'
          },
          {
            id: 131126,
            code: 131126,
            name: '故城县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'guchengxian'
          },
          {
            id: 131127,
            code: 131127,
            name: '景县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'jingxian'
          },
          {
            id: 131124,
            code: 131124,
            name: '饶阳县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'raoyangxian'
          },
          {
            id: 131125,
            code: 131125,
            name: '安平县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'anpingxian'
          },
          {
            id: 131128,
            code: 131128,
            name: '阜城县',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'fuchengxian'
          },
          {
            id: 131182,
            code: 131182,
            name: '深州市',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'shenzhoushi'
          },
          {
            id: 131102,
            code: 131102,
            name: '桃城区',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'taochengqu'
          },
          {
            id: 131103,
            code: 131103,
            name: '冀州区',
            childNode: null,
            level: 2,
            parentNode: 131100,
            identification: null,
            isHot: null,
            pinyin: 'jizhouqu'
          }
        ],
        level: 1
      }
    ],
    initial: 'H',
    geometry: {
      type: 'Point',
      coordinates: [114.46978846099962, 38.035989222566194]
    },
    level: 0
  },
  {
    name: '山西省',
    pinyin: 'shanxi',
    code: '140000',
    children: [
      {
        name: '太原市',
        code: '140100',
        pinyin: 'taiyuan',
        children: [
          {
            id: 140181,
            code: 140181,
            name: '古交市',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'gujiaoshi'
          },
          {
            id: 140122,
            code: 140122,
            name: '阳曲县',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'yangquxian'
          },
          {
            id: 140106,
            code: 140106,
            name: '迎泽区',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'yingzequ'
          },
          {
            id: 140123,
            code: 140123,
            name: '娄烦县',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'loufanxian'
          },
          {
            id: 140107,
            code: 140107,
            name: '杏花岭区',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'xinghualingqu'
          },
          {
            id: 140121,
            code: 140121,
            name: '清徐县',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'qingxuxian'
          },
          {
            id: 140105,
            code: 140105,
            name: '小店区',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'xiaodianqu'
          },
          {
            id: 140110,
            code: 140110,
            name: '晋源区',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'jinyuanqu'
          },
          {
            id: 140108,
            code: 140108,
            name: '尖草坪区',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'jiancaopingqu'
          },
          {
            id: 140109,
            code: 140109,
            name: '万柏林区',
            childNode: null,
            level: 2,
            parentNode: 140100,
            identification: null,
            isHot: null,
            pinyin: 'wanbolinqu'
          }
        ],
        level: 1
      },
      {
        name: '大同市',
        code: '140200',
        pinyin: 'datong',
        children: [
          {
            id: 140226,
            code: 140226,
            name: '左云县',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'zuoyunxian'
          },
          {
            id: 140224,
            code: 140224,
            name: '灵丘县',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'lingqiuxian'
          },
          {
            id: 140225,
            code: 140225,
            name: '浑源县',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'hunyuanxian'
          },
          {
            id: 140214,
            code: 140214,
            name: '云冈区',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'yungangqu'
          },
          {
            id: 140215,
            code: 140215,
            name: '云州区',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'yunzhouqu'
          },
          {
            id: 140212,
            code: 140212,
            name: '新荣区',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'xinrongqu'
          },
          {
            id: 140213,
            code: 140213,
            name: '平城区',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'pingchengqu'
          },
          {
            id: 140222,
            code: 140222,
            name: '天镇县',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'tianzhenxian'
          },
          {
            id: 140223,
            code: 140223,
            name: '广灵县',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'guanglingxian'
          },
          {
            id: 140221,
            code: 140221,
            name: '阳高县',
            childNode: null,
            level: 2,
            parentNode: 140200,
            identification: null,
            isHot: null,
            pinyin: 'yanggaoxian'
          }
        ],
        level: 1
      },
      {
        name: '阳泉市',
        code: '140300',
        pinyin: 'yangquan',
        children: [
          {
            id: 140322,
            code: 140322,
            name: '盂县',
            childNode: null,
            level: 2,
            parentNode: 140300,
            identification: null,
            isHot: null,
            pinyin: 'yuxian'
          },
          {
            id: 140321,
            code: 140321,
            name: '平定县',
            childNode: null,
            level: 2,
            parentNode: 140300,
            identification: null,
            isHot: null,
            pinyin: 'pingdingxian'
          },
          {
            id: 140311,
            code: 140311,
            name: '郊区',
            childNode: null,
            level: 2,
            parentNode: 140300,
            identification: null,
            isHot: null,
            pinyin: 'jiaoqu'
          },
          {
            id: 140302,
            code: 140302,
            name: '城区',
            childNode: null,
            level: 2,
            parentNode: 140300,
            identification: null,
            isHot: null,
            pinyin: 'chengqu'
          },
          {
            id: 140303,
            code: 140303,
            name: '矿区',
            childNode: null,
            level: 2,
            parentNode: 140300,
            identification: null,
            isHot: null,
            pinyin: 'kuangqu'
          }
        ],
        level: 1
      },
      {
        name: '长治市',
        code: '140400',
        children: [
          {
            id: 140402,
            code: 140402,
            name: '潞州区',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'luzhouqu'
          },
          {
            id: 140481,
            code: 140481,
            name: '潞城区',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'luchengqu'
          },
          {
            id: 140423,
            code: 140423,
            name: '襄垣县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'xiangyuanxian'
          },
          {
            id: 140421,
            code: 140421,
            name: '上党区',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'shangdangqu'
          },
          {
            id: 140426,
            code: 140426,
            name: '黎城县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'lichengxian'
          },
          {
            id: 140427,
            code: 140427,
            name: '壶关县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'huguanxian'
          },
          {
            id: 140424,
            code: 140424,
            name: '屯留区',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'tunliuqu'
          },
          {
            id: 140425,
            code: 140425,
            name: '平顺县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'pingshunxian'
          },
          {
            id: 140430,
            code: 140430,
            name: '沁县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'qinxian'
          },
          {
            id: 140431,
            code: 140431,
            name: '沁源县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'qinyuanxian'
          },
          {
            id: 140428,
            code: 140428,
            name: '长子县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'zhangzixian'
          },
          {
            id: 140429,
            code: 140429,
            name: '武乡县',
            childNode: null,
            level: 2,
            parentNode: 140400,
            identification: null,
            isHot: null,
            pinyin: 'wuxiangxian'
          }
        ],
        pinyin: 'changzhishi',
        level: 1
      },
      {
        name: '朔州市',
        code: '140600',
        children: [
          {
            id: 140602,
            code: 140602,
            name: '朔城区',
            childNode: null,
            level: 2,
            parentNode: 140600,
            identification: null,
            isHot: null,
            pinyin: 'shuochengqu'
          },
          {
            id: 140603,
            code: 140603,
            name: '平鲁区',
            childNode: null,
            level: 2,
            parentNode: 140600,
            identification: null,
            isHot: null,
            pinyin: 'pingluqu'
          },
          {
            id: 140681,
            code: 140681,
            name: '怀仁市',
            childNode: null,
            level: 2,
            parentNode: 140600,
            identification: null,
            isHot: null,
            pinyin: 'huairenshi'
          },
          {
            id: 140622,
            code: 140622,
            name: '应县',
            childNode: null,
            level: 2,
            parentNode: 140600,
            identification: null,
            isHot: null,
            pinyin: 'yingxian'
          },
          {
            id: 140623,
            code: 140623,
            name: '右玉县',
            childNode: null,
            level: 2,
            parentNode: 140600,
            identification: null,
            isHot: null,
            pinyin: 'youyuxian'
          },
          {
            id: 140621,
            code: 140621,
            name: '山阴县',
            childNode: null,
            level: 2,
            parentNode: 140600,
            identification: null,
            isHot: null,
            pinyin: 'shanyinxian'
          }
        ],
        pinyin: 'shuozhoushi',
        level: 1
      },
      {
        name: '晋城市',
        code: '140700',
        children: [
          {
            id: 140722,
            code: 140722,
            name: '左权县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'zuoquanxian'
          },
          {
            id: 140723,
            code: 140723,
            name: '和顺县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'heshunxian'
          },
          {
            id: 140721,
            code: 140721,
            name: '榆社县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'yushexian'
          },
          {
            id: 140726,
            code: 140726,
            name: '太谷县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'taiguxian'
          },
          {
            id: 140727,
            code: 140727,
            name: '祁县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'qixian'
          },
          {
            id: 140724,
            code: 140724,
            name: '昔阳县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'xiyangxian'
          },
          {
            id: 140725,
            code: 140725,
            name: '寿阳县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'shouyangxian'
          },
          {
            id: 140728,
            code: 140728,
            name: '平遥县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'pingyaoxian'
          },
          {
            id: 140729,
            code: 140729,
            name: '灵石县',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'lingshixian'
          },
          {
            id: 140702,
            code: 140702,
            name: '榆次区',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'yuciqu'
          },
          {
            id: 140781,
            code: 140781,
            name: '介休市',
            childNode: null,
            level: 2,
            parentNode: 140700,
            identification: null,
            isHot: null,
            pinyin: 'jiexiushi'
          }
        ],
        pinyin: 'jinchengshi',
        level: 1
      },
      {
        name: '忻州市',
        code: '140900',
        children: [
          {
            id: 140930,
            code: 140930,
            name: '河曲县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'hequxian'
          },
          {
            id: 140931,
            code: 140931,
            name: '保德县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'baodexian'
          },
          {
            id: 140928,
            code: 140928,
            name: '五寨县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'wuzhaixian'
          },
          {
            id: 140929,
            code: 140929,
            name: '岢岚县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'kelanxian'
          },
          {
            id: 140902,
            code: 140902,
            name: '忻府区',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'xinfuqu'
          },
          {
            id: 140932,
            code: 140932,
            name: '偏关县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'pianguanxian'
          },
          {
            id: 140981,
            code: 140981,
            name: '原平市',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'yuanpingshi'
          },
          {
            id: 140922,
            code: 140922,
            name: '五台县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'wutaixian'
          },
          {
            id: 140923,
            code: 140923,
            name: '代县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'daixian'
          },
          {
            id: 140921,
            code: 140921,
            name: '定襄县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'dingxiangxian'
          },
          {
            id: 140926,
            code: 140926,
            name: '静乐县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'jinglexian'
          },
          {
            id: 140927,
            code: 140927,
            name: '神池县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'shenchixian'
          },
          {
            id: 140924,
            code: 140924,
            name: '繁峙县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'fanzhixian'
          },
          {
            id: 140925,
            code: 140925,
            name: '宁武县',
            childNode: null,
            level: 2,
            parentNode: 140900,
            identification: null,
            isHot: null,
            pinyin: 'ningwuxian'
          }
        ],
        pinyin: 'xinzhoushi',
        level: 1
      },
      {
        name: '临汾市',
        code: '141000',
        children: [
          {
            id: 141026,
            code: 141026,
            name: '安泽县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'anzexian'
          },
          {
            id: 141027,
            code: 141027,
            name: '浮山县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'fushanxian'
          },
          {
            id: 141024,
            code: 141024,
            name: '洪洞县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'hongdongxian'
          },
          {
            id: 141025,
            code: 141025,
            name: '古县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'guxian'
          },
          {
            id: 141030,
            code: 141030,
            name: '大宁县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'daningxian'
          },
          {
            id: 141031,
            code: 141031,
            name: '隰县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'xixian'
          },
          {
            id: 141028,
            code: 141028,
            name: '吉县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'jixian'
          },
          {
            id: 141029,
            code: 141029,
            name: '乡宁县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'xiangningxian'
          },
          {
            id: 141034,
            code: 141034,
            name: '汾西县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'fenxixian'
          },
          {
            id: 141002,
            code: 141002,
            name: '尧都区',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'yaodouqu'
          },
          {
            id: 141032,
            code: 141032,
            name: '永和县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'yonghexian'
          },
          {
            id: 141033,
            code: 141033,
            name: '蒲县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'puxian'
          },
          {
            id: 141082,
            code: 141082,
            name: '霍州市',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'huozhoushi'
          },
          {
            id: 141081,
            code: 141081,
            name: '侯马市',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'houmashi'
          },
          {
            id: 141022,
            code: 141022,
            name: '翼城县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'yichengxian'
          },
          {
            id: 141023,
            code: 141023,
            name: '襄汾县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'xiangfenxian'
          },
          {
            id: 141021,
            code: 141021,
            name: '曲沃县',
            childNode: null,
            level: 2,
            parentNode: 141000,
            identification: null,
            isHot: null,
            pinyin: 'quwoxian'
          }
        ],
        pinyin: 'linfenshi',
        level: 1
      },
      {
        name: '吕梁市',
        code: '141100',
        children: [
          {
            id: 141122,
            code: 141122,
            name: '交城县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'jiaochengxian'
          },
          {
            id: 141123,
            code: 141123,
            name: '兴县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'xingxian'
          },
          {
            id: 141121,
            code: 141121,
            name: '文水县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'wenshuixian'
          },
          {
            id: 141126,
            code: 141126,
            name: '石楼县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'shilouxian'
          },
          {
            id: 141127,
            code: 141127,
            name: '岚县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'lanxian'
          },
          {
            id: 141124,
            code: 141124,
            name: '临县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'linxian'
          },
          {
            id: 141125,
            code: 141125,
            name: '柳林县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'liulinxian'
          },
          {
            id: 141130,
            code: 141130,
            name: '交口县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'jiaokouxian'
          },
          {
            id: 141128,
            code: 141128,
            name: '方山县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'fangshanxian'
          },
          {
            id: 141129,
            code: 141129,
            name: '中阳县',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'zhongyangxian'
          },
          {
            id: 141102,
            code: 141102,
            name: '离石区',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'lishiqu'
          },
          {
            id: 141182,
            code: 141182,
            name: '汾阳市',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'fenyangshi'
          },
          {
            id: 141181,
            code: 141181,
            name: '孝义市',
            childNode: null,
            level: 2,
            parentNode: 141100,
            identification: null,
            isHot: null,
            pinyin: 'xiaoyishi'
          }
        ],
        pinyin: 'lüliangshi',
        level: 1
      },
      {
        name: '运城市',
        code: '140800',
        children: [
          {
            id: 140802,
            code: 140802,
            name: '盐湖区',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'yanhuqu'
          },
          {
            id: 140882,
            code: 140882,
            name: '河津市',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'hejinshi'
          },
          {
            id: 140881,
            code: 140881,
            name: '永济市',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'yongjishi'
          },
          {
            id: 140822,
            code: 140822,
            name: '万荣县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'wanrongxian'
          },
          {
            id: 140823,
            code: 140823,
            name: '闻喜县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'wenxixian'
          },
          {
            id: 140821,
            code: 140821,
            name: '临猗县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'linyixian'
          },
          {
            id: 140826,
            code: 140826,
            name: '绛县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'jiangxian'
          },
          {
            id: 140827,
            code: 140827,
            name: '垣曲县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'yuanquxian'
          },
          {
            id: 140824,
            code: 140824,
            name: '稷山县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'jishanxian'
          },
          {
            id: 140825,
            code: 140825,
            name: '新绛县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'xinjiangxian'
          },
          {
            id: 140830,
            code: 140830,
            name: '芮城县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'ruichengxian'
          },
          {
            id: 140828,
            code: 140828,
            name: '夏县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'xiaxian'
          },
          {
            id: 140829,
            code: 140829,
            name: '平陆县',
            childNode: null,
            level: 2,
            parentNode: 140800,
            identification: null,
            isHot: null,
            pinyin: 'pingluxian'
          }
        ],
        pinyin: 'yunchengshi',
        level: 1
      }
    ],
    initial: 'S',
    geometry: {
      type: 'Point',
      coordinates: [112.56269615975782, 37.87341200590405]
    },
    level: 0
  },
  {
    name: '辽宁省',
    pinyin: 'liaoning',
    code: '210000',
    children: [
      {
        name: '沈阳市',
        code: '210100',
        children: [
          {
            id: 210115,
            code: 210115,
            name: '辽中区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'liaozhongqu'
          },
          {
            id: 210114,
            code: 210114,
            name: '于洪区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'yuhongqu'
          },
          {
            id: 210113,
            code: 210113,
            name: '沈北新区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'shenbeixinqu'
          },
          {
            id: 210112,
            code: 210112,
            name: '浑南区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'hunnanqu'
          },
          {
            id: 210181,
            code: 210181,
            name: '新民市',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'xinminshi'
          },
          {
            id: 210123,
            code: 210123,
            name: '康平县',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'kangpingxian'
          },
          {
            id: 210124,
            code: 210124,
            name: '法库县',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'fakuxian'
          },
          {
            id: 210103,
            code: 210103,
            name: '沈河区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'shenhequ'
          },
          {
            id: 210102,
            code: 210102,
            name: '和平区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'hepingqu'
          },
          {
            id: 210106,
            code: 210106,
            name: '铁西区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'tiexiqu'
          },
          {
            id: 210105,
            code: 210105,
            name: '皇姑区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'huangguqu'
          },
          {
            id: 210104,
            code: 210104,
            name: '大东区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'dadongqu'
          },
          {
            id: 210111,
            code: 210111,
            name: '苏家屯区',
            childNode: null,
            level: 2,
            parentNode: 210100,
            identification: null,
            isHot: null,
            pinyin: 'sujiatunqu'
          }
        ],
        pinyin: 'shenyangshi',
        level: 1
      },
      {
        name: '大连市',
        code: '210200',
        children: [
          {
            id: 210211,
            code: 210211,
            name: '甘井子区',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'ganjingziqu'
          },
          {
            id: 210224,
            code: 210224,
            name: '长海县',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'changhaixian'
          },
          {
            id: 210214,
            code: 210214,
            name: '普兰店区',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'pulandianqu'
          },
          {
            id: 210213,
            code: 210213,
            name: '金州区',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'jinzhouqu'
          },
          {
            id: 210212,
            code: 210212,
            name: '旅顺口区',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'lüshunkouqu'
          },
          {
            id: 210283,
            code: 210283,
            name: '庄河市',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'zhuangheshi'
          },
          {
            id: 210203,
            code: 210203,
            name: '西岗区',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'xigangqu'
          },
          {
            id: 210202,
            code: 210202,
            name: '中山区',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'zhongshanqu'
          },
          {
            id: 210281,
            code: 210281,
            name: '瓦房店市',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'wafangdianshi'
          },
          {
            id: 210204,
            code: 210204,
            name: '沙河口区',
            childNode: null,
            level: 2,
            parentNode: 210200,
            identification: null,
            isHot: null,
            pinyin: 'shahekouqu'
          }
        ],
        pinyin: 'dalianshi',
        level: 1
      },
      {
        name: '鞍山市',
        code: '210300',
        children: [
          {
            id: 210323,
            code: 210323,
            name: '岫岩满族自治县',
            childNode: null,
            level: 2,
            parentNode: 210300,
            identification: null,
            isHot: null,
            pinyin: 'xiuyanmanzuzizhixian'
          },
          {
            id: 210321,
            code: 210321,
            name: '台安县',
            childNode: null,
            level: 2,
            parentNode: 210300,
            identification: null,
            isHot: null,
            pinyin: 'taianxian'
          },
          {
            id: 210304,
            code: 210304,
            name: '立山区',
            childNode: null,
            level: 2,
            parentNode: 210300,
            identification: null,
            isHot: null,
            pinyin: 'lishanqu'
          },
          {
            id: 210311,
            code: 210311,
            name: '千山区',
            childNode: null,
            level: 2,
            parentNode: 210300,
            identification: null,
            isHot: null,
            pinyin: 'qianshanqu'
          },
          {
            id: 210303,
            code: 210303,
            name: '铁西区',
            childNode: null,
            level: 2,
            parentNode: 210300,
            identification: null,
            isHot: null,
            pinyin: 'tiexiqu'
          },
          {
            id: 210302,
            code: 210302,
            name: '铁东区',
            childNode: null,
            level: 2,
            parentNode: 210300,
            identification: null,
            isHot: null,
            pinyin: 'tiedongqu'
          },
          {
            id: 210381,
            code: 210381,
            name: '海城市',
            childNode: null,
            level: 2,
            parentNode: 210300,
            identification: null,
            isHot: null,
            pinyin: 'haichengshi'
          }
        ],
        pinyin: 'anshanshi',
        level: 1
      },
      {
        name: '锦州市',
        code: '210700',
        children: [
          {
            id: 210727,
            code: 210727,
            name: '义县',
            childNode: null,
            level: 2,
            parentNode: 210700,
            identification: null,
            isHot: null,
            pinyin: 'yixian'
          },
          {
            id: 210711,
            code: 210711,
            name: '太和区',
            childNode: null,
            level: 2,
            parentNode: 210700,
            identification: null,
            isHot: null,
            pinyin: 'taihequ'
          },
          {
            id: 210726,
            code: 210726,
            name: '黑山县',
            childNode: null,
            level: 2,
            parentNode: 210700,
            identification: null,
            isHot: null,
            pinyin: 'heishanxian'
          },
          {
            id: 210703,
            code: 210703,
            name: '凌河区',
            childNode: null,
            level: 2,
            parentNode: 210700,
            identification: null,
            isHot: null,
            pinyin: 'linghequ'
          },
          {
            id: 210782,
            code: 210782,
            name: '北镇市',
            childNode: null,
            level: 2,
            parentNode: 210700,
            identification: null,
            isHot: null,
            pinyin: 'beizhenshi'
          },
          {
            id: 210702,
            code: 210702,
            name: '古塔区',
            childNode: null,
            level: 2,
            parentNode: 210700,
            identification: null,
            isHot: null,
            pinyin: 'gutaqu'
          },
          {
            id: 210781,
            code: 210781,
            name: '凌海市',
            childNode: null,
            level: 2,
            parentNode: 210700,
            identification: null,
            isHot: null,
            pinyin: 'linghaishi'
          }
        ],
        pinyin: 'jinzhoushi',
        level: 1
      },
      {
        name: '盘锦市',
        code: '211100',
        children: [
          {
            id: 211122,
            code: 211122,
            name: '盘山县',
            childNode: null,
            level: 2,
            parentNode: 211100,
            identification: null,
            isHot: null,
            pinyin: 'panshanxian'
          },
          {
            id: 211104,
            code: 211104,
            name: '大洼区',
            childNode: null,
            level: 2,
            parentNode: 211100,
            identification: null,
            isHot: null,
            pinyin: 'dawaqu'
          },
          {
            id: 211103,
            code: 211103,
            name: '兴隆台区',
            childNode: null,
            level: 2,
            parentNode: 211100,
            identification: null,
            isHot: null,
            pinyin: 'xinglongtaiqu'
          },
          {
            id: 211102,
            code: 211102,
            name: '双台子区',
            childNode: null,
            level: 2,
            parentNode: 211100,
            identification: null,
            isHot: null,
            pinyin: 'shuangtaiziqu'
          }
        ],
        pinyin: 'panjinshi',
        level: 1
      },
      {
        name: '丹东市',
        code: '210600',
        children: [
          {
            id: 210624,
            code: 210624,
            name: '宽甸满族自治县',
            childNode: null,
            level: 2,
            parentNode: 210600,
            identification: null,
            isHot: null,
            pinyin: 'kuandianmanzuzizhixian'
          },
          {
            id: 210603,
            code: 210603,
            name: '振兴区',
            childNode: null,
            level: 2,
            parentNode: 210600,
            identification: null,
            isHot: null,
            pinyin: 'zhenxingqu'
          },
          {
            id: 210682,
            code: 210682,
            name: '凤城市',
            childNode: null,
            level: 2,
            parentNode: 210600,
            identification: null,
            isHot: null,
            pinyin: 'fengchengshi'
          },
          {
            id: 210602,
            code: 210602,
            name: '元宝区',
            childNode: null,
            level: 2,
            parentNode: 210600,
            identification: null,
            isHot: null,
            pinyin: 'yuanbaoqu'
          },
          {
            id: 210681,
            code: 210681,
            name: '东港市',
            childNode: null,
            level: 2,
            parentNode: 210600,
            identification: null,
            isHot: null,
            pinyin: 'donggangshi'
          },
          {
            id: 210604,
            code: 210604,
            name: '振安区',
            childNode: null,
            level: 2,
            parentNode: 210600,
            identification: null,
            isHot: null,
            pinyin: 'zhenanqu'
          }
        ],
        pinyin: 'dandongshi',
        level: 1
      },
      {
        name: '营口市',
        code: '210800',
        children: [
          {
            id: 210803,
            code: 210803,
            name: '西市区',
            childNode: null,
            level: 2,
            parentNode: 210800,
            identification: null,
            isHot: null,
            pinyin: 'xishiqu'
          },
          {
            id: 210882,
            code: 210882,
            name: '大石桥市',
            childNode: null,
            level: 2,
            parentNode: 210800,
            identification: null,
            isHot: null,
            pinyin: 'dashiqiaoshi'
          },
          {
            id: 210802,
            code: 210802,
            name: '站前区',
            childNode: null,
            level: 2,
            parentNode: 210800,
            identification: null,
            isHot: null,
            pinyin: 'zhanqianqu'
          },
          {
            id: 210881,
            code: 210881,
            name: '盖州市',
            childNode: null,
            level: 2,
            parentNode: 210800,
            identification: null,
            isHot: null,
            pinyin: 'gaizhoushi'
          },
          {
            id: 210804,
            code: 210804,
            name: '鲅鱼圈区',
            childNode: null,
            level: 2,
            parentNode: 210800,
            identification: null,
            isHot: null,
            pinyin: 'bayuquanqu'
          },
          {
            id: 210811,
            code: 210811,
            name: '老边区',
            childNode: null,
            level: 2,
            parentNode: 210800,
            identification: null,
            isHot: null,
            pinyin: 'laobianqu'
          }
        ],
        pinyin: 'yingkoushi',
        level: 1
      },
      {
        name: '阜新市',
        code: '210900',
        children: [
          {
            id: 210903,
            code: 210903,
            name: '新邱区',
            childNode: null,
            level: 2,
            parentNode: 210900,
            identification: null,
            isHot: null,
            pinyin: 'xinqiuqu'
          },
          {
            id: 210902,
            code: 210902,
            name: '海州区',
            childNode: null,
            level: 2,
            parentNode: 210900,
            identification: null,
            isHot: null,
            pinyin: 'haizhouqu'
          },
          {
            id: 210922,
            code: 210922,
            name: '彰武县',
            childNode: null,
            level: 2,
            parentNode: 210900,
            identification: null,
            isHot: null,
            pinyin: 'zhangwuxian'
          },
          {
            id: 210921,
            code: 210921,
            name: '阜新蒙古族自治县',
            childNode: null,
            level: 2,
            parentNode: 210900,
            identification: null,
            isHot: null,
            pinyin: 'fuxinmengguzuzizhixian'
          },
          {
            id: 210905,
            code: 210905,
            name: '清河门区',
            childNode: null,
            level: 2,
            parentNode: 210900,
            identification: null,
            isHot: null,
            pinyin: 'qinghemenqu'
          },
          {
            id: 210904,
            code: 210904,
            name: '太平区',
            childNode: null,
            level: 2,
            parentNode: 210900,
            identification: null,
            isHot: null,
            pinyin: 'taipingqu'
          },
          {
            id: 210911,
            code: 210911,
            name: '细河区',
            childNode: null,
            level: 2,
            parentNode: 210900,
            identification: null,
            isHot: null,
            pinyin: 'xihequ'
          }
        ],
        pinyin: 'fuxinshi',
        level: 1
      },
      {
        name: '辽阳市',
        code: '211000',
        children: [
          {
            id: 211011,
            code: 211011,
            name: '太子河区',
            childNode: null,
            level: 2,
            parentNode: 211000,
            identification: null,
            isHot: null,
            pinyin: 'taizihequ'
          },
          {
            id: 211003,
            code: 211003,
            name: '文圣区',
            childNode: null,
            level: 2,
            parentNode: 211000,
            identification: null,
            isHot: null,
            pinyin: 'wenshengqu'
          },
          {
            id: 211002,
            code: 211002,
            name: '白塔区',
            childNode: null,
            level: 2,
            parentNode: 211000,
            identification: null,
            isHot: null,
            pinyin: 'baitaqu'
          },
          {
            id: 211081,
            code: 211081,
            name: '灯塔市',
            childNode: null,
            level: 2,
            parentNode: 211000,
            identification: null,
            isHot: null,
            pinyin: 'dengtashi'
          },
          {
            id: 211021,
            code: 211021,
            name: '辽阳县',
            childNode: null,
            level: 2,
            parentNode: 211000,
            identification: null,
            isHot: null,
            pinyin: 'liaoyangxian'
          },
          {
            id: 211005,
            code: 211005,
            name: '弓长岭区',
            childNode: null,
            level: 2,
            parentNode: 211000,
            identification: null,
            isHot: null,
            pinyin: 'gongchanglingqu'
          },
          {
            id: 211004,
            code: 211004,
            name: '宏伟区',
            childNode: null,
            level: 2,
            parentNode: 211000,
            identification: null,
            isHot: null,
            pinyin: 'hongweiqu'
          }
        ],
        pinyin: 'liaoyangshi',
        level: 1
      },
      {
        name: '铁岭市',
        code: '211200',
        children: [
          {
            id: 211282,
            code: 211282,
            name: '开原市',
            childNode: null,
            level: 2,
            parentNode: 211200,
            identification: null,
            isHot: null,
            pinyin: 'kaiyuanshi'
          },
          {
            id: 211202,
            code: 211202,
            name: '银州区',
            childNode: null,
            level: 2,
            parentNode: 211200,
            identification: null,
            isHot: null,
            pinyin: 'yinzhouqu'
          },
          {
            id: 211281,
            code: 211281,
            name: '调兵山市',
            childNode: null,
            level: 2,
            parentNode: 211200,
            identification: null,
            isHot: null,
            pinyin: 'tiaobingshanshi'
          },
          {
            id: 211223,
            code: 211223,
            name: '西丰县',
            childNode: null,
            level: 2,
            parentNode: 211200,
            identification: null,
            isHot: null,
            pinyin: 'xifengxian'
          },
          {
            id: 211221,
            code: 211221,
            name: '铁岭县',
            childNode: null,
            level: 2,
            parentNode: 211200,
            identification: null,
            isHot: null,
            pinyin: 'tielingxian'
          },
          {
            id: 211204,
            code: 211204,
            name: '清河区',
            childNode: null,
            level: 2,
            parentNode: 211200,
            identification: null,
            isHot: null,
            pinyin: 'qinghequ'
          },
          {
            id: 211224,
            code: 211224,
            name: '昌图县',
            childNode: null,
            level: 2,
            parentNode: 211200,
            identification: null,
            isHot: null,
            pinyin: 'changtuxian'
          }
        ],
        pinyin: 'tielingshi',
        level: 1
      },
      {
        name: '朝阳市',
        code: '211300',
        children: [
          {
            id: 211303,
            code: 211303,
            name: '龙城区',
            childNode: null,
            level: 2,
            parentNode: 211300,
            identification: null,
            isHot: null,
            pinyin: 'longchengqu'
          },
          {
            id: 211382,
            code: 211382,
            name: '凌源市',
            childNode: null,
            level: 2,
            parentNode: 211300,
            identification: null,
            isHot: null,
            pinyin: 'lingyuanshi'
          },
          {
            id: 211302,
            code: 211302,
            name: '双塔区',
            childNode: null,
            level: 2,
            parentNode: 211300,
            identification: null,
            isHot: null,
            pinyin: 'shuangtaqu'
          },
          {
            id: 211381,
            code: 211381,
            name: '北票市',
            childNode: null,
            level: 2,
            parentNode: 211300,
            identification: null,
            isHot: null,
            pinyin: 'beipiaoshi'
          },
          {
            id: 211322,
            code: 211322,
            name: '建平县',
            childNode: null,
            level: 2,
            parentNode: 211300,
            identification: null,
            isHot: null,
            pinyin: 'jianpingxian'
          },
          {
            id: 211321,
            code: 211321,
            name: '朝阳县',
            childNode: null,
            level: 2,
            parentNode: 211300,
            identification: null,
            isHot: null,
            pinyin: 'chaoyangxian'
          },
          {
            id: 211324,
            code: 211324,
            name: '喀喇沁左翼蒙古族自治县',
            childNode: null,
            level: 2,
            parentNode: 211300,
            identification: null,
            isHot: null,
            pinyin: 'kalaqinzuoyimengguzuzizhixian'
          }
        ],
        pinyin: 'chaoyangshi',
        level: 1
      },
      {
        name: '葫芦岛市',
        code: '211400',
        children: [
          {
            id: 211403,
            code: 211403,
            name: '龙港区',
            childNode: null,
            level: 2,
            parentNode: 211400,
            identification: null,
            isHot: null,
            pinyin: 'longgangqu'
          },
          {
            id: 211402,
            code: 211402,
            name: '连山区',
            childNode: null,
            level: 2,
            parentNode: 211400,
            identification: null,
            isHot: null,
            pinyin: 'lianshanqu'
          },
          {
            id: 211481,
            code: 211481,
            name: '兴城市',
            childNode: null,
            level: 2,
            parentNode: 211400,
            identification: null,
            isHot: null,
            pinyin: 'xingchengshi'
          },
          {
            id: 211422,
            code: 211422,
            name: '建昌县',
            childNode: null,
            level: 2,
            parentNode: 211400,
            identification: null,
            isHot: null,
            pinyin: 'jianchangxian'
          },
          {
            id: 211421,
            code: 211421,
            name: '绥中县',
            childNode: null,
            level: 2,
            parentNode: 211400,
            identification: null,
            isHot: null,
            pinyin: 'suizhongxian'
          },
          {
            id: 211404,
            code: 211404,
            name: '南票区',
            childNode: null,
            level: 2,
            parentNode: 211400,
            identification: null,
            isHot: null,
            pinyin: 'nanpiaoqu'
          }
        ],
        pinyin: 'huludaoshi',
        level: 1
      }
    ],
    initial: 'L',
    geometry: {
      type: 'Point',
      coordinates: [123.42931774355044, 41.83569965743572]
    },
    level: 0
  },
  {
    name: '吉林省',
    pinyin: 'jilin',
    code: '220000',
    children: [
      {
        name: '长春市',
        code: '220100',
        children: [
          {
            id: 220113,
            code: 220113,
            name: '九台区',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'jiutaiqu'
          },
          {
            id: 220112,
            code: 220112,
            name: '双阳区',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'shuangyangqu'
          },
          {
            id: 220183,
            code: 220183,
            name: '德惠市',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'dehuishi'
          },
          {
            id: 220103,
            code: 220103,
            name: '宽城区',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'kuanchengqu'
          },
          {
            id: 220182,
            code: 220182,
            name: '榆树市',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'yushushi'
          },
          {
            id: 220102,
            code: 220102,
            name: '南关区',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'nanguanqu'
          },
          {
            id: 220122,
            code: 220122,
            name: '农安县',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'nonganxian'
          },
          {
            id: 220106,
            code: 220106,
            name: '绿园区',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'lüyuanqu'
          },
          {
            id: 220105,
            code: 220105,
            name: '二道区',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'erdaoqu'
          },
          {
            id: 220104,
            code: 220104,
            name: '朝阳区',
            childNode: null,
            level: 2,
            parentNode: 220100,
            identification: null,
            isHot: null,
            pinyin: 'chaoyangqu'
          }
        ],
        pinyin: 'changchunshi',
        level: 1
      },
      {
        name: '吉林市',
        code: '220200',
        children: [
          {
            id: 220211,
            code: 220211,
            name: '丰满区',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'fengmanqu'
          },
          {
            id: 220283,
            code: 220283,
            name: '舒兰市',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'shulanshi'
          },
          {
            id: 220203,
            code: 220203,
            name: '龙潭区',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'longtanqu'
          },
          {
            id: 220282,
            code: 220282,
            name: '桦甸市',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'huadianshi'
          },
          {
            id: 220202,
            code: 220202,
            name: '昌邑区',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'changyiqu'
          },
          {
            id: 220281,
            code: 220281,
            name: '蛟河市',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'jiaoheshi'
          },
          {
            id: 220221,
            code: 220221,
            name: '永吉县',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'yongjixian'
          },
          {
            id: 220284,
            code: 220284,
            name: '磐石市',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'panshishi'
          },
          {
            id: 220204,
            code: 220204,
            name: '船营区',
            childNode: null,
            level: 2,
            parentNode: 220200,
            identification: null,
            isHot: null,
            pinyin: 'chuanyingqu'
          }
        ],
        pinyin: 'jilinshi',
        level: 1
      },
      {
        name: '四平市',
        code: '220300',
        children: [
          {
            id: 220323,
            code: 220323,
            name: '伊通满族自治县',
            childNode: null,
            level: 2,
            parentNode: 220300,
            identification: null,
            isHot: null,
            pinyin: 'yitongmanzuzizhixian'
          },
          {
            id: 220322,
            code: 220322,
            name: '梨树县',
            childNode: null,
            level: 2,
            parentNode: 220300,
            identification: null,
            isHot: null,
            pinyin: 'lishuxian'
          },
          {
            id: 220303,
            code: 220303,
            name: '铁东区',
            childNode: null,
            level: 2,
            parentNode: 220300,
            identification: null,
            isHot: null,
            pinyin: 'tiedongqu'
          },
          {
            id: 220382,
            code: 220382,
            name: '双辽市',
            childNode: null,
            level: 2,
            parentNode: 220300,
            identification: null,
            isHot: null,
            pinyin: 'shuangliaoshi'
          },
          {
            id: 220302,
            code: 220302,
            name: '铁西区',
            childNode: null,
            level: 2,
            parentNode: 220300,
            identification: null,
            isHot: null,
            pinyin: 'tiexiqu'
          },
          {
            id: 220381,
            code: 220381,
            name: '公主岭市',
            childNode: null,
            level: 2,
            parentNode: 220300,
            identification: null,
            isHot: null,
            pinyin: 'gongzhulingshi'
          }
        ],
        pinyin: 'sipingshi',
        level: 1
      },
      {
        name: '辽源市',
        code: '220400',
        children: [
          {
            id: 220403,
            code: 220403,
            name: '西安区',
            childNode: null,
            level: 2,
            parentNode: 220400,
            identification: null,
            isHot: null,
            pinyin: 'xianqu'
          },
          {
            id: 220402,
            code: 220402,
            name: '龙山区',
            childNode: null,
            level: 2,
            parentNode: 220400,
            identification: null,
            isHot: null,
            pinyin: 'longshanqu'
          },
          {
            id: 220422,
            code: 220422,
            name: '东辽县',
            childNode: null,
            level: 2,
            parentNode: 220400,
            identification: null,
            isHot: null,
            pinyin: 'dongliaoxian'
          },
          {
            id: 220421,
            code: 220421,
            name: '东丰县',
            childNode: null,
            level: 2,
            parentNode: 220400,
            identification: null,
            isHot: null,
            pinyin: 'dongfengxian'
          }
        ],
        pinyin: 'liaoyuanshi',
        level: 1
      },
      {
        name: '通化市',
        code: '220500',
        children: [
          {
            id: 220503,
            code: 220503,
            name: '二道江区',
            childNode: null,
            level: 2,
            parentNode: 220500,
            identification: null,
            isHot: null,
            pinyin: 'erdaojiangqu'
          },
          {
            id: 220582,
            code: 220582,
            name: '集安市',
            childNode: null,
            level: 2,
            parentNode: 220500,
            identification: null,
            isHot: null,
            pinyin: 'jianshi'
          },
          {
            id: 220502,
            code: 220502,
            name: '东昌区',
            childNode: null,
            level: 2,
            parentNode: 220500,
            identification: null,
            isHot: null,
            pinyin: 'dongchangqu'
          },
          {
            id: 220581,
            code: 220581,
            name: '梅河口市',
            childNode: null,
            level: 2,
            parentNode: 220500,
            identification: null,
            isHot: null,
            pinyin: 'meihekoushi'
          },
          {
            id: 220523,
            code: 220523,
            name: '辉南县',
            childNode: null,
            level: 2,
            parentNode: 220500,
            identification: null,
            isHot: null,
            pinyin: 'huinanxian'
          },
          {
            id: 220521,
            code: 220521,
            name: '通化县',
            childNode: null,
            level: 2,
            parentNode: 220500,
            identification: null,
            isHot: null,
            pinyin: 'tonghuaxian'
          },
          {
            id: 220524,
            code: 220524,
            name: '柳河县',
            childNode: null,
            level: 2,
            parentNode: 220500,
            identification: null,
            isHot: null,
            pinyin: 'liuhexian'
          }
        ],
        pinyin: 'tonghuashi',
        level: 1
      },
      {
        name: '白山市',
        code: '220600',
        children: [
          {
            id: 220602,
            code: 220602,
            name: '浑江区',
            childNode: null,
            level: 2,
            parentNode: 220600,
            identification: null,
            isHot: null,
            pinyin: 'hunjiangqu'
          },
          {
            id: 220681,
            code: 220681,
            name: '临江市',
            childNode: null,
            level: 2,
            parentNode: 220600,
            identification: null,
            isHot: null,
            pinyin: 'linjiangshi'
          },
          {
            id: 220623,
            code: 220623,
            name: '长白朝鲜族自治县',
            childNode: null,
            level: 2,
            parentNode: 220600,
            identification: null,
            isHot: null,
            pinyin: 'changbaichaoxianzuzizhixian'
          },
          {
            id: 220622,
            code: 220622,
            name: '靖宇县',
            childNode: null,
            level: 2,
            parentNode: 220600,
            identification: null,
            isHot: null,
            pinyin: 'jingyuxian'
          },
          {
            id: 220621,
            code: 220621,
            name: '抚松县',
            childNode: null,
            level: 2,
            parentNode: 220600,
            identification: null,
            isHot: null,
            pinyin: 'fusongxian'
          },
          {
            id: 220605,
            code: 220605,
            name: '江源区',
            childNode: null,
            level: 2,
            parentNode: 220600,
            identification: null,
            isHot: null,
            pinyin: 'jiangyuanqu'
          }
        ],
        pinyin: 'baishanshi',
        level: 1
      },
      {
        name: '松原市',
        code: '220700',
        children: [
          {
            id: 220723,
            code: 220723,
            name: '乾安县',
            childNode: null,
            level: 2,
            parentNode: 220700,
            identification: null,
            isHot: null,
            pinyin: 'qiananxian'
          },
          {
            id: 220722,
            code: 220722,
            name: '长岭县',
            childNode: null,
            level: 2,
            parentNode: 220700,
            identification: null,
            isHot: null,
            pinyin: 'changlingxian'
          },
          {
            id: 220721,
            code: 220721,
            name: '前郭尔罗斯蒙古族自治县',
            childNode: null,
            level: 2,
            parentNode: 220700,
            identification: null,
            isHot: null,
            pinyin: 'qianguoerluosimengguzuzizhixian'
          },
          {
            id: 220702,
            code: 220702,
            name: '宁江区',
            childNode: null,
            level: 2,
            parentNode: 220700,
            identification: null,
            isHot: null,
            pinyin: 'ningjiangqu'
          },
          {
            id: 220781,
            code: 220781,
            name: '扶余市',
            childNode: null,
            level: 2,
            parentNode: 220700,
            identification: null,
            isHot: null,
            pinyin: 'fuyushi'
          }
        ],
        pinyin: 'songyuanshi',
        level: 1
      },
      {
        name: '白城市',
        code: '220800',
        children: [
          {
            id: 220882,
            code: 220882,
            name: '大安市',
            childNode: null,
            level: 2,
            parentNode: 220800,
            identification: null,
            isHot: null,
            pinyin: 'daanshi'
          },
          {
            id: 220802,
            code: 220802,
            name: '洮北区',
            childNode: null,
            level: 2,
            parentNode: 220800,
            identification: null,
            isHot: null,
            pinyin: 'taobeiqu'
          },
          {
            id: 220881,
            code: 220881,
            name: '洮南市',
            childNode: null,
            level: 2,
            parentNode: 220800,
            identification: null,
            isHot: null,
            pinyin: 'taonanshi'
          },
          {
            id: 220822,
            code: 220822,
            name: '通榆县',
            childNode: null,
            level: 2,
            parentNode: 220800,
            identification: null,
            isHot: null,
            pinyin: 'tongyuxian'
          },
          {
            id: 220821,
            code: 220821,
            name: '镇赉县',
            childNode: null,
            level: 2,
            parentNode: 220800,
            identification: null,
            isHot: null,
            pinyin: 'zhenlaixian'
          }
        ],
        pinyin: 'baichengshi',
        level: 1
      },
      {
        name: '延边朝鲜族自治州',
        code: '222400',
        children: [
          {
            id: 222403,
            code: 222403,
            name: '敦化市',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'dunhuashi'
          },
          {
            id: 222402,
            code: 222402,
            name: '图们市',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'tumenshi'
          },
          {
            id: 222401,
            code: 222401,
            name: '延吉市',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'yanjishi'
          },
          {
            id: 222406,
            code: 222406,
            name: '和龙市',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'helongshi'
          },
          {
            id: 222405,
            code: 222405,
            name: '龙井市',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'longjingshi'
          },
          {
            id: 222404,
            code: 222404,
            name: '珲春市',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'huichunshi'
          },
          {
            id: 222426,
            code: 222426,
            name: '安图县',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'antuxian'
          },
          {
            id: 222424,
            code: 222424,
            name: '汪清县',
            childNode: null,
            level: 2,
            parentNode: 222400,
            identification: null,
            isHot: null,
            pinyin: 'wangqingxian'
          }
        ],
        pinyin: 'yanbianchaoxianzuzizhizhou',
        level: 1
      }
    ],
    initial: 'J',
    geometry: {
      type: 'Point',
      coordinates: [125.3267886240021, 43.89615069141946]
    },
    level: 0
  },
  {
    name: '黑龙江省',
    pinyin: 'heilongjiang',
    code: '230000',
    children: [
      {
        name: '哈尔滨市',
        code: '230100',
        children: [
          {
            id: 230113,
            code: 230113,
            name: '双城区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'shuangchengqu'
          },
          {
            id: 230112,
            code: 230112,
            name: '阿城区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'achengqu'
          },
          {
            id: 230183,
            code: 230183,
            name: '尚志市',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'shangzhishi'
          },
          {
            id: 230123,
            code: 230123,
            name: '依兰县',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'yilanxian'
          },
          {
            id: 230184,
            code: 230184,
            name: '五常市',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'wuchangshi'
          },
          {
            id: 230127,
            code: 230127,
            name: '木兰县',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'mulanxian'
          },
          {
            id: 230126,
            code: 230126,
            name: '巴彦县',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'bayanxian'
          },
          {
            id: 230125,
            code: 230125,
            name: '宾县',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'binxian'
          },
          {
            id: 230124,
            code: 230124,
            name: '方正县',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'fangzhengxian'
          },
          {
            id: 230129,
            code: 230129,
            name: '延寿县',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'yanshouxian'
          },
          {
            id: 230128,
            code: 230128,
            name: '通河县',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'tonghexian'
          },
          {
            id: 230103,
            code: 230103,
            name: '南岗区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'nangangqu'
          },
          {
            id: 230102,
            code: 230102,
            name: '道里区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'daoliqu'
          },
          {
            id: 230104,
            code: 230104,
            name: '道外区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'daowaiqu'
          },
          {
            id: 230111,
            code: 230111,
            name: '呼兰区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'hulanqu'
          },
          {
            id: 230110,
            code: 230110,
            name: '香坊区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'xiangfangqu'
          },
          {
            id: 230109,
            code: 230109,
            name: '松北区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'songbeiqu'
          },
          {
            id: 230108,
            code: 230108,
            name: '平房区',
            childNode: null,
            level: 2,
            parentNode: 230100,
            identification: null,
            isHot: null,
            pinyin: 'pingfangqu'
          }
        ],
        pinyin: 'haerbinshi',
        level: 1
      },
      {
        name: '齐齐哈尔市',
        code: '230200',
        children: [
          {
            id: 230208,
            code: 230208,
            name: '梅里斯达斡尔族区',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'meilisidawoerzuqu'
          },
          {
            id: 230281,
            code: 230281,
            name: '讷河市',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'neheshi'
          },
          {
            id: 230223,
            code: 230223,
            name: '依安县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'yianxian'
          },
          {
            id: 230221,
            code: 230221,
            name: '龙江县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'longjiangxian'
          },
          {
            id: 230227,
            code: 230227,
            name: '富裕县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'fuyuxian'
          },
          {
            id: 230225,
            code: 230225,
            name: '甘南县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'gannanxian'
          },
          {
            id: 230224,
            code: 230224,
            name: '泰来县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'tailaixian'
          },
          {
            id: 230231,
            code: 230231,
            name: '拜泉县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'baiquanxian'
          },
          {
            id: 230230,
            code: 230230,
            name: '克东县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'kedongxian'
          },
          {
            id: 230229,
            code: 230229,
            name: '克山县',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'keshanxian'
          },
          {
            id: 230203,
            code: 230203,
            name: '建华区',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'jianhuaqu'
          },
          {
            id: 230202,
            code: 230202,
            name: '龙沙区',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'longshaqu'
          },
          {
            id: 230207,
            code: 230207,
            name: '碾子山区',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'nianzishanqu'
          },
          {
            id: 230206,
            code: 230206,
            name: '富拉尔基区',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'fulaerjiqu'
          },
          {
            id: 230205,
            code: 230205,
            name: '昂昂溪区',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'angangxiqu'
          },
          {
            id: 230204,
            code: 230204,
            name: '铁锋区',
            childNode: null,
            level: 2,
            parentNode: 230200,
            identification: null,
            isHot: null,
            pinyin: 'tiefengqu'
          }
        ],
        pinyin: 'qiqihaershi',
        level: 1
      },
      {
        name: '鸡西市',
        code: '230300',
        children: [
          {
            id: 230307,
            code: 230307,
            name: '麻山区',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'mashanqu'
          },
          {
            id: 230306,
            code: 230306,
            name: '城子河区',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'chengzihequ'
          },
          {
            id: 230321,
            code: 230321,
            name: '鸡东县',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'jidongxian'
          },
          {
            id: 230305,
            code: 230305,
            name: '梨树区',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'lishuqu'
          },
          {
            id: 230304,
            code: 230304,
            name: '滴道区',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'didaoqu'
          },
          {
            id: 230303,
            code: 230303,
            name: '恒山区',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'hengshanqu'
          },
          {
            id: 230382,
            code: 230382,
            name: '密山市',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'mishanshi'
          },
          {
            id: 230302,
            code: 230302,
            name: '鸡冠区',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'jiguanqu'
          },
          {
            id: 230381,
            code: 230381,
            name: '虎林市',
            childNode: null,
            level: 2,
            parentNode: 230300,
            identification: null,
            isHot: null,
            pinyin: 'hulinshi'
          }
        ],
        pinyin: 'jixishi',
        level: 1
      },
      {
        name: '鹤岗市',
        code: '230400',
        children: [
          {
            id: 230403,
            code: 230403,
            name: '工农区',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'gongnongqu'
          },
          {
            id: 230402,
            code: 230402,
            name: '向阳区',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'xiangyangqu'
          },
          {
            id: 230407,
            code: 230407,
            name: '兴山区',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'xingshanqu'
          },
          {
            id: 230422,
            code: 230422,
            name: '绥滨县',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'suibinxian'
          },
          {
            id: 230406,
            code: 230406,
            name: '东山区',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'dongshanqu'
          },
          {
            id: 230421,
            code: 230421,
            name: '萝北县',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'luobeixian'
          },
          {
            id: 230405,
            code: 230405,
            name: '兴安区',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'xinganqu'
          },
          {
            id: 230404,
            code: 230404,
            name: '南山区',
            childNode: null,
            level: 2,
            parentNode: 230400,
            identification: null,
            isHot: null,
            pinyin: 'nanshanqu'
          }
        ],
        pinyin: 'hegangshi',
        level: 1
      },
      {
        name: '双鸭山市',
        code: '230500',
        children: [
          {
            id: 230503,
            code: 230503,
            name: '岭东区',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'lingdongqu'
          },
          {
            id: 230502,
            code: 230502,
            name: '尖山区',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'jianshanqu'
          },
          {
            id: 230523,
            code: 230523,
            name: '宝清县',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'baoqingxian'
          },
          {
            id: 230522,
            code: 230522,
            name: '友谊县',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'youyixian'
          },
          {
            id: 230506,
            code: 230506,
            name: '宝山区',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'baoshanqu'
          },
          {
            id: 230521,
            code: 230521,
            name: '集贤县',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'jixianxian'
          },
          {
            id: 230505,
            code: 230505,
            name: '四方台区',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'sifangtaiqu'
          },
          {
            id: 230524,
            code: 230524,
            name: '饶河县',
            childNode: null,
            level: 2,
            parentNode: 230500,
            identification: null,
            isHot: null,
            pinyin: 'raohexian'
          }
        ],
        pinyin: 'shuangyashanshi',
        level: 1
      },
      {
        name: '大庆市',
        code: '230600',
        children: [
          {
            id: 230624,
            code: 230624,
            name: '杜尔伯特蒙古族自治县',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'duerbotemengguzuzizhixian'
          },
          {
            id: 230603,
            code: 230603,
            name: '龙凤区',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'longfengqu'
          },
          {
            id: 230602,
            code: 230602,
            name: '萨尔图区',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'saertuqu'
          },
          {
            id: 230623,
            code: 230623,
            name: '林甸县',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'lindianxian'
          },
          {
            id: 230622,
            code: 230622,
            name: '肇源县',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'zhaoyuanxian'
          },
          {
            id: 230606,
            code: 230606,
            name: '大同区',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'datongqu'
          },
          {
            id: 230621,
            code: 230621,
            name: '肇州县',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'zhaozhouxian'
          },
          {
            id: 230605,
            code: 230605,
            name: '红岗区',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'honggangqu'
          },
          {
            id: 230604,
            code: 230604,
            name: '让胡路区',
            childNode: null,
            level: 2,
            parentNode: 230600,
            identification: null,
            isHot: null,
            pinyin: 'ranghuluqu'
          }
        ],
        pinyin: 'daqingshi',
        level: 1
      },
      {
        name: '伊春市',
        code: '230700',
        children: [
          {
            id: 230722,
            code: 230722,
            name: '嘉荫县',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'jiayinxian'
          },
          {
            id: 230703,
            code: 230703,
            name: '南岔区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'nanchaqu'
          },
          {
            id: 230702,
            code: 230702,
            name: '伊春区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'yichunqu'
          },
          {
            id: 230707,
            code: 230707,
            name: '新青区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'xinqingqu'
          },
          {
            id: 230706,
            code: 230706,
            name: '翠峦区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'cuiluanqu'
          },
          {
            id: 230705,
            code: 230705,
            name: '西林区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'xilinqu'
          },
          {
            id: 230704,
            code: 230704,
            name: '友好区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'youhaoqu'
          },
          {
            id: 230711,
            code: 230711,
            name: '乌马河区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'wumahequ'
          },
          {
            id: 230710,
            code: 230710,
            name: '五营区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'wuyingqu'
          },
          {
            id: 230709,
            code: 230709,
            name: '金山屯区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'jinshantunqu'
          },
          {
            id: 230708,
            code: 230708,
            name: '美溪区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'meixiqu'
          },
          {
            id: 230715,
            code: 230715,
            name: '红星区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'hongxingqu'
          },
          {
            id: 230714,
            code: 230714,
            name: '乌伊岭区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'wuyilingqu'
          },
          {
            id: 230713,
            code: 230713,
            name: '带岭区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'dailingqu'
          },
          {
            id: 230712,
            code: 230712,
            name: '汤旺河区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'tangwanghequ'
          },
          {
            id: 230781,
            code: 230781,
            name: '铁力市',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'tielishi'
          },
          {
            id: 230716,
            code: 230716,
            name: '上甘岭区',
            childNode: null,
            level: 2,
            parentNode: 230700,
            identification: null,
            isHot: null,
            pinyin: 'shangganlingqu'
          }
        ],
        pinyin: 'yichunshi',
        level: 1
      },
      {
        name: '佳木斯市',
        code: '230800',
        children: [
          {
            id: 230883,
            code: 230883,
            name: '抚远市',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'fuyuanshi'
          },
          {
            id: 230803,
            code: 230803,
            name: '向阳区',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'xiangyangqu'
          },
          {
            id: 230882,
            code: 230882,
            name: '富锦市',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'fujinshi'
          },
          {
            id: 230881,
            code: 230881,
            name: '同江市',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'tongjiangshi'
          },
          {
            id: 230822,
            code: 230822,
            name: '桦南县',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'huananxian'
          },
          {
            id: 230805,
            code: 230805,
            name: '东风区',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'dongfengqu'
          },
          {
            id: 230804,
            code: 230804,
            name: '前进区',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'qianjinqu'
          },
          {
            id: 230811,
            code: 230811,
            name: '郊区',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'jiaoqu'
          },
          {
            id: 230826,
            code: 230826,
            name: '桦川县',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'huachuanxian'
          },
          {
            id: 230828,
            code: 230828,
            name: '汤原县',
            childNode: null,
            level: 2,
            parentNode: 230800,
            identification: null,
            isHot: null,
            pinyin: 'tangyuanxian'
          }
        ],
        pinyin: 'jiamusishi',
        level: 1
      },
      {
        name: '七台河市',
        code: '230900',
        children: [
          {
            id: 230903,
            code: 230903,
            name: '桃山区',
            childNode: null,
            level: 2,
            parentNode: 230900,
            identification: null,
            isHot: null,
            pinyin: 'taoshanqu'
          },
          {
            id: 230902,
            code: 230902,
            name: '新兴区',
            childNode: null,
            level: 2,
            parentNode: 230900,
            identification: null,
            isHot: null,
            pinyin: 'xinxingqu'
          },
          {
            id: 230921,
            code: 230921,
            name: '勃利县',
            childNode: null,
            level: 2,
            parentNode: 230900,
            identification: null,
            isHot: null,
            pinyin: 'bolixian'
          },
          {
            id: 230904,
            code: 230904,
            name: '茄子河区',
            childNode: null,
            level: 2,
            parentNode: 230900,
            identification: null,
            isHot: null,
            pinyin: 'qiezihequ'
          }
        ],
        pinyin: 'qitaiheshi',
        level: 1
      },
      {
        name: '牡丹江市',
        code: '231000',
        children: [
          {
            id: 231025,
            code: 231025,
            name: '林口县',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'linkouxian'
          },
          {
            id: 231083,
            code: 231083,
            name: '海林市',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'hailinshi'
          },
          {
            id: 231003,
            code: 231003,
            name: '阳明区',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'yangmingqu'
          },
          {
            id: 231002,
            code: 231002,
            name: '东安区',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'donganqu'
          },
          {
            id: 231081,
            code: 231081,
            name: '绥芬河市',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'suifenheshi'
          },
          {
            id: 231086,
            code: 231086,
            name: '东宁市',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'dongningshi'
          },
          {
            id: 231085,
            code: 231085,
            name: '穆棱市',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'mulengshi'
          },
          {
            id: 231005,
            code: 231005,
            name: '西安区',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'xianqu'
          },
          {
            id: 231084,
            code: 231084,
            name: '宁安市',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'ninganshi'
          },
          {
            id: 231004,
            code: 231004,
            name: '爱民区',
            childNode: null,
            level: 2,
            parentNode: 231000,
            identification: null,
            isHot: null,
            pinyin: 'aiminqu'
          }
        ],
        pinyin: 'mudanjiangshi',
        level: 1
      },
      {
        name: '黑河市',
        code: '231100',
        children: [
          {
            id: 231123,
            code: 231123,
            name: '逊克县',
            childNode: null,
            level: 2,
            parentNode: 231100,
            identification: null,
            isHot: null,
            pinyin: 'xunkexian'
          },
          {
            id: 231121,
            code: 231121,
            name: '嫩江县',
            childNode: null,
            level: 2,
            parentNode: 231100,
            identification: null,
            isHot: null,
            pinyin: 'nenjiangxian'
          },
          {
            id: 231124,
            code: 231124,
            name: '孙吴县',
            childNode: null,
            level: 2,
            parentNode: 231100,
            identification: null,
            isHot: null,
            pinyin: 'sunwuxian'
          },
          {
            id: 231182,
            code: 231182,
            name: '五大连池市',
            childNode: null,
            level: 2,
            parentNode: 231100,
            identification: null,
            isHot: null,
            pinyin: 'wudalianchishi'
          },
          {
            id: 231102,
            code: 231102,
            name: '爱辉区',
            childNode: null,
            level: 2,
            parentNode: 231100,
            identification: null,
            isHot: null,
            pinyin: 'aihuiqu'
          },
          {
            id: 231181,
            code: 231181,
            name: '北安市',
            childNode: null,
            level: 2,
            parentNode: 231100,
            identification: null,
            isHot: null,
            pinyin: 'beianshi'
          }
        ],
        pinyin: 'heiheshi',
        level: 1
      },
      {
        name: '绥化市',
        code: '231200',
        children: [
          {
            id: 231283,
            code: 231283,
            name: '海伦市',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'hailunshi'
          },
          {
            id: 231282,
            code: 231282,
            name: '肇东市',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'zhaodongshi'
          },
          {
            id: 231202,
            code: 231202,
            name: '北林区',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'beilinqu'
          },
          {
            id: 231281,
            code: 231281,
            name: '安达市',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'andashi'
          },
          {
            id: 231223,
            code: 231223,
            name: '青冈县',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'qinggangxian'
          },
          {
            id: 231222,
            code: 231222,
            name: '兰西县',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'lanxixian'
          },
          {
            id: 231221,
            code: 231221,
            name: '望奎县',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'wangkuixian'
          },
          {
            id: 231226,
            code: 231226,
            name: '绥棱县',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'suilengxian'
          },
          {
            id: 231225,
            code: 231225,
            name: '明水县',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'mingshuixian'
          },
          {
            id: 231224,
            code: 231224,
            name: '庆安县',
            childNode: null,
            level: 2,
            parentNode: 231200,
            identification: null,
            isHot: null,
            pinyin: 'qinganxian'
          }
        ],
        pinyin: 'suihuashi',
        level: 1
      },
      {
        name: '大兴安岭地区',
        code: '232700',
        children: [
          {
            id: 232722,
            code: 232722,
            name: '塔河县',
            childNode: null,
            level: 2,
            parentNode: 232700,
            identification: null,
            isHot: null,
            pinyin: 'tahexian'
          },
          {
            id: 232721,
            code: 232721,
            name: '呼玛县',
            childNode: null,
            level: 2,
            parentNode: 232700,
            identification: null,
            isHot: null,
            pinyin: 'humaxian'
          },
          {
            id: 232704,
            code: 232704,
            name: '呼中区',
            childNode: null,
            level: 2,
            parentNode: 232700,
            identification: null,
            isHot: null,
            pinyin: 'huzhongqu'
          },
          {
            id: 232761,
            code: 232761,
            name: '加格达奇区',
            childNode: null,
            level: 2,
            parentNode: 232700,
            identification: null,
            isHot: null,
            pinyin: 'jiagedaqiqu'
          },
          {
            id: 232703,
            code: 232703,
            name: '新林区',
            childNode: null,
            level: 2,
            parentNode: 232700,
            identification: null,
            isHot: null,
            pinyin: 'xinlinqu'
          },
          {
            id: 232702,
            code: 232702,
            name: '松岭区',
            childNode: null,
            level: 2,
            parentNode: 232700,
            identification: null,
            isHot: null,
            pinyin: 'songlingqu'
          },
          {
            id: 232701,
            code: 232701,
            name: '漠河市',
            childNode: null,
            level: 2,
            parentNode: 232700,
            identification: null,
            isHot: null,
            pinyin: 'moheshi'
          }
        ],
        pinyin: 'daxinganlingdiqu',
        level: 1
      }
    ],
    initial: 'H',
    geometry: {
      type: 'Point',
      coordinates: [126.66282781298244, 45.74206756834079]
    },
    level: 0
  },
  {
    name: '江苏省',
    pinyin: 'jiangsu',
    code: '320000',
    children: [
      {
        name: '南京市',
        code: '320100',
        children: [
          {
            id: 320116,
            code: 320116,
            name: '六合区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'liuhequ'
          },
          {
            id: 320117,
            code: 320117,
            name: '溧水区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'lishuiqu'
          },
          {
            id: 320118,
            code: 320118,
            name: '高淳区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'gaochunqu'
          },
          {
            id: 320102,
            code: 320102,
            name: '玄武区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'xuanwuqu'
          },
          {
            id: 320113,
            code: 320113,
            name: '栖霞区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'qixiaqu'
          },
          {
            id: 320114,
            code: 320114,
            name: '雨花台区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'yuhuataiqu'
          },
          {
            id: 320115,
            code: 320115,
            name: '江宁区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'jiangningqu'
          },
          {
            id: 320111,
            code: 320111,
            name: '浦口区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'pukouqu'
          },
          {
            id: 320104,
            code: 320104,
            name: '秦淮区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'qinhuaiqu'
          },
          {
            id: 320105,
            code: 320105,
            name: '建邺区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'jianyequ'
          },
          {
            id: 320106,
            code: 320106,
            name: '鼓楼区',
            childNode: null,
            level: 2,
            parentNode: 320100,
            identification: null,
            isHot: null,
            pinyin: 'gulouqu'
          }
        ],
        pinyin: 'nanjingshi',
        level: 1
      },
      {
        name: '无锡市',
        code: '320200',
        children: [
          {
            id: 320213,
            code: 320213,
            name: '梁溪区',
            childNode: null,
            level: 2,
            parentNode: 320200,
            identification: null,
            isHot: null,
            pinyin: 'liangxiqu'
          },
          {
            id: 320214,
            code: 320214,
            name: '新吴区',
            childNode: null,
            level: 2,
            parentNode: 320200,
            identification: null,
            isHot: null,
            pinyin: 'xinwuqu'
          },
          {
            id: 320211,
            code: 320211,
            name: '滨湖区',
            childNode: null,
            level: 2,
            parentNode: 320200,
            identification: null,
            isHot: null,
            pinyin: 'binhuqu'
          },
          {
            id: 320205,
            code: 320205,
            name: '锡山区',
            childNode: null,
            level: 2,
            parentNode: 320200,
            identification: null,
            isHot: null,
            pinyin: 'xishanqu'
          },
          {
            id: 320206,
            code: 320206,
            name: '惠山区',
            childNode: null,
            level: 2,
            parentNode: 320200,
            identification: null,
            isHot: null,
            pinyin: 'huishanqu'
          },
          {
            id: 320281,
            code: 320281,
            name: '江阴市',
            childNode: null,
            level: 2,
            parentNode: 320200,
            identification: null,
            isHot: null,
            pinyin: 'jiangyinshi'
          },
          {
            id: 320282,
            code: 320282,
            name: '宜兴市',
            childNode: null,
            level: 2,
            parentNode: 320200,
            identification: null,
            isHot: null,
            pinyin: 'yixingshi'
          }
        ],
        pinyin: 'wuxishi',
        level: 1
      },
      {
        name: '徐州市',
        code: '320300',
        children: [
          {
            id: 320324,
            code: 320324,
            name: '睢宁县',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'suiningxian'
          },
          {
            id: 320311,
            code: 320311,
            name: '泉山区',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'quanshanqu'
          },
          {
            id: 320321,
            code: 320321,
            name: '丰县',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'fengxian'
          },
          {
            id: 320305,
            code: 320305,
            name: '贾汪区',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'jiawangqu'
          },
          {
            id: 320322,
            code: 320322,
            name: '沛县',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'peixian'
          },
          {
            id: 320381,
            code: 320381,
            name: '新沂市',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'xinyishi'
          },
          {
            id: 320382,
            code: 320382,
            name: '邳州市',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'pizhoushi'
          },
          {
            id: 320302,
            code: 320302,
            name: '鼓楼区',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'gulouqu'
          },
          {
            id: 320303,
            code: 320303,
            name: '云龙区',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'yunlongqu'
          },
          {
            id: 320312,
            code: 320312,
            name: '铜山区',
            childNode: null,
            level: 2,
            parentNode: 320300,
            identification: null,
            isHot: null,
            pinyin: 'tongshanqu'
          }
        ],
        pinyin: 'xuzhoushi',
        level: 1
      },
      {
        name: '常州市',
        code: '320400',
        children: [
          {
            id: 320404,
            code: 320404,
            name: '钟楼区',
            childNode: null,
            level: 2,
            parentNode: 320400,
            identification: null,
            isHot: null,
            pinyin: 'zhonglouqu'
          },
          {
            id: 320481,
            code: 320481,
            name: '溧阳市',
            childNode: null,
            level: 2,
            parentNode: 320400,
            identification: null,
            isHot: null,
            pinyin: 'liyangshi'
          },
          {
            id: 320402,
            code: 320402,
            name: '天宁区',
            childNode: null,
            level: 2,
            parentNode: 320400,
            identification: null,
            isHot: null,
            pinyin: 'tianningqu'
          },
          {
            id: 320412,
            code: 320412,
            name: '武进区',
            childNode: null,
            level: 2,
            parentNode: 320400,
            identification: null,
            isHot: null,
            pinyin: 'wujinqu'
          },
          {
            id: 320413,
            code: 320413,
            name: '金坛区',
            childNode: null,
            level: 2,
            parentNode: 320400,
            identification: null,
            isHot: null,
            pinyin: 'jintanqu'
          },
          {
            id: 320411,
            code: 320411,
            name: '新北区',
            childNode: null,
            level: 2,
            parentNode: 320400,
            identification: null,
            isHot: null,
            pinyin: 'xinbeiqu'
          }
        ],
        pinyin: 'changzhoushi',
        level: 1
      },
      {
        name: '苏州市',
        code: '320500',
        children: [
          {
            id: 320581,
            code: 320581,
            name: '常熟市',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'changshushi'
          },
          {
            id: 320582,
            code: 320582,
            name: '张家港市',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'zhangjiagangshi'
          },
          {
            id: 320583,
            code: 320583,
            name: '昆山市',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'kunshanshi'
          },
          {
            id: 320508,
            code: 320508,
            name: '姑苏区',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'gusuqu'
          },
          {
            id: 320509,
            code: 320509,
            name: '吴江区',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'wujiangqu'
          },
          {
            id: 320585,
            code: 320585,
            name: '太仓市',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'taicangshi'
          },
          {
            id: 320505,
            code: 320505,
            name: '虎丘区',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'huqiuqu'
          },
          {
            id: 320506,
            code: 320506,
            name: '吴中区',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'wuzhongqu'
          },
          {
            id: 320571,
            code: 320571,
            name: '苏州工业园区',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'suzhougongyeyuanqu'
          },
          {
            id: 320507,
            code: 320507,
            name: '相城区',
            childNode: null,
            level: 2,
            parentNode: 320500,
            identification: null,
            isHot: null,
            pinyin: 'xiangchengqu'
          }
        ],
        pinyin: 'suzhoushi',
        level: 1
      },
      {
        name: '南通市',
        code: '320600',
        children: [
          {
            id: 320612,
            code: 320612,
            name: '通州区',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'tongzhouqu'
          },
          {
            id: 320611,
            code: 320611,
            name: '港闸区',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'gangzhaqu'
          },
          {
            id: 320684,
            code: 320684,
            name: '海门市',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'haimenshi'
          },
          {
            id: 320685,
            code: 320685,
            name: '海安市',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'haianshi'
          },
          {
            id: 320623,
            code: 320623,
            name: '如东县',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'rudongxian'
          },
          {
            id: 320681,
            code: 320681,
            name: '启东市',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'qidongshi'
          },
          {
            id: 320682,
            code: 320682,
            name: '如皋市',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'rugaoshi'
          },
          {
            id: 320602,
            code: 320602,
            name: '崇川区',
            childNode: null,
            level: 2,
            parentNode: 320600,
            identification: null,
            isHot: null,
            pinyin: 'chongchuanqu'
          }
        ],
        pinyin: 'nantongshi',
        level: 1
      },
      {
        name: '连云港市',
        code: '320700',
        children: [
          {
            id: 320724,
            code: 320724,
            name: '灌南县',
            childNode: null,
            level: 2,
            parentNode: 320700,
            identification: null,
            isHot: null,
            pinyin: 'guannanxian'
          },
          {
            id: 320722,
            code: 320722,
            name: '东海县',
            childNode: null,
            level: 2,
            parentNode: 320700,
            identification: null,
            isHot: null,
            pinyin: 'donghaixian'
          },
          {
            id: 320706,
            code: 320706,
            name: '海州区',
            childNode: null,
            level: 2,
            parentNode: 320700,
            identification: null,
            isHot: null,
            pinyin: 'haizhouqu'
          },
          {
            id: 320723,
            code: 320723,
            name: '灌云县',
            childNode: null,
            level: 2,
            parentNode: 320700,
            identification: null,
            isHot: null,
            pinyin: 'guanyunxian'
          },
          {
            id: 320707,
            code: 320707,
            name: '赣榆区',
            childNode: null,
            level: 2,
            parentNode: 320700,
            identification: null,
            isHot: null,
            pinyin: 'ganyuqu'
          },
          {
            id: 320703,
            code: 320703,
            name: '连云区',
            childNode: null,
            level: 2,
            parentNode: 320700,
            identification: null,
            isHot: null,
            pinyin: 'lianyunqu'
          }
        ],
        pinyin: 'lianyungangshi',
        level: 1
      },
      {
        name: '淮安市',
        code: '320800',
        children: [
          {
            id: 320804,
            code: 320804,
            name: '淮阴区',
            childNode: null,
            level: 2,
            parentNode: 320800,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinqu'
          },
          {
            id: 320803,
            code: 320803,
            name: '淮安区',
            childNode: null,
            level: 2,
            parentNode: 320800,
            identification: null,
            isHot: null,
            pinyin: 'huaianqu'
          },
          {
            id: 320812,
            code: 320812,
            name: '清江浦区',
            childNode: null,
            level: 2,
            parentNode: 320800,
            identification: null,
            isHot: null,
            pinyin: 'qingjiangpuqu'
          },
          {
            id: 320813,
            code: 320813,
            name: '洪泽区',
            childNode: null,
            level: 2,
            parentNode: 320800,
            identification: null,
            isHot: null,
            pinyin: 'hongzequ'
          },
          {
            id: 320830,
            code: 320830,
            name: '盱眙县',
            childNode: null,
            level: 2,
            parentNode: 320800,
            identification: null,
            isHot: null,
            pinyin: 'xuyixian'
          },
          {
            id: 320831,
            code: 320831,
            name: '金湖县',
            childNode: null,
            level: 2,
            parentNode: 320800,
            identification: null,
            isHot: null,
            pinyin: 'jinhuxian'
          },
          {
            id: 320826,
            code: 320826,
            name: '涟水县',
            childNode: null,
            level: 2,
            parentNode: 320800,
            identification: null,
            isHot: null,
            pinyin: 'lianshuixian'
          }
        ],
        pinyin: 'huaianshi',
        level: 1
      },
      {
        name: '盐城市',
        code: '320900',
        children: [
          {
            id: 320981,
            code: 320981,
            name: '东台市',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'dongtaishi'
          },
          {
            id: 320902,
            code: 320902,
            name: '亭湖区',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'tinghuqu'
          },
          {
            id: 320903,
            code: 320903,
            name: '盐都区',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'yandouqu'
          },
          {
            id: 320924,
            code: 320924,
            name: '射阳县',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'sheyangxian'
          },
          {
            id: 320925,
            code: 320925,
            name: '建湖县',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'jianhuxian'
          },
          {
            id: 320904,
            code: 320904,
            name: '大丰区',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'dafengqu'
          },
          {
            id: 320921,
            code: 320921,
            name: '响水县',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'xiangshuixian'
          },
          {
            id: 320922,
            code: 320922,
            name: '滨海县',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'binhaixian'
          },
          {
            id: 320923,
            code: 320923,
            name: '阜宁县',
            childNode: null,
            level: 2,
            parentNode: 320900,
            identification: null,
            isHot: null,
            pinyin: 'funingxian'
          }
        ],
        pinyin: 'yanchengshi',
        level: 1
      },
      {
        name: '扬州市',
        code: '321000',
        children: [
          {
            id: 321012,
            code: 321012,
            name: '江都区',
            childNode: null,
            level: 2,
            parentNode: 321000,
            identification: null,
            isHot: null,
            pinyin: 'jiangdouqu'
          },
          {
            id: 321084,
            code: 321084,
            name: '高邮市',
            childNode: null,
            level: 2,
            parentNode: 321000,
            identification: null,
            isHot: null,
            pinyin: 'gaoyoushi'
          },
          {
            id: 321023,
            code: 321023,
            name: '宝应县',
            childNode: null,
            level: 2,
            parentNode: 321000,
            identification: null,
            isHot: null,
            pinyin: 'baoyingxian'
          },
          {
            id: 321081,
            code: 321081,
            name: '仪征市',
            childNode: null,
            level: 2,
            parentNode: 321000,
            identification: null,
            isHot: null,
            pinyin: 'yizhengshi'
          },
          {
            id: 321002,
            code: 321002,
            name: '广陵区',
            childNode: null,
            level: 2,
            parentNode: 321000,
            identification: null,
            isHot: null,
            pinyin: 'guanglingqu'
          },
          {
            id: 321003,
            code: 321003,
            name: '邗江区',
            childNode: null,
            level: 2,
            parentNode: 321000,
            identification: null,
            isHot: null,
            pinyin: 'hanjiangqu'
          }
        ],
        pinyin: 'yangzhoushi',
        level: 1
      },
      {
        name: '镇江市',
        code: '321100',
        children: [
          {
            id: 321111,
            code: 321111,
            name: '润州区',
            childNode: null,
            level: 2,
            parentNode: 321100,
            identification: null,
            isHot: null,
            pinyin: 'runzhouqu'
          },
          {
            id: 321181,
            code: 321181,
            name: '丹阳市',
            childNode: null,
            level: 2,
            parentNode: 321100,
            identification: null,
            isHot: null,
            pinyin: 'danyangshi'
          },
          {
            id: 321182,
            code: 321182,
            name: '扬中市',
            childNode: null,
            level: 2,
            parentNode: 321100,
            identification: null,
            isHot: null,
            pinyin: 'yangzhongshi'
          },
          {
            id: 321102,
            code: 321102,
            name: '京口区',
            childNode: null,
            level: 2,
            parentNode: 321100,
            identification: null,
            isHot: null,
            pinyin: 'jingkouqu'
          },
          {
            id: 321183,
            code: 321183,
            name: '句容市',
            childNode: null,
            level: 2,
            parentNode: 321100,
            identification: null,
            isHot: null,
            pinyin: 'jurongshi'
          },
          {
            id: 321112,
            code: 321112,
            name: '丹徒区',
            childNode: null,
            level: 2,
            parentNode: 321100,
            identification: null,
            isHot: null,
            pinyin: 'dantuqu'
          }
        ],
        pinyin: 'zhenjiangshi',
        level: 1
      },
      {
        name: '泰州市',
        code: '321200',
        children: [
          {
            id: 321204,
            code: 321204,
            name: '姜堰区',
            childNode: null,
            level: 2,
            parentNode: 321200,
            identification: null,
            isHot: null,
            pinyin: 'jiangyanqu'
          },
          {
            id: 321281,
            code: 321281,
            name: '兴化市',
            childNode: null,
            level: 2,
            parentNode: 321200,
            identification: null,
            isHot: null,
            pinyin: 'xinghuashi'
          },
          {
            id: 321282,
            code: 321282,
            name: '靖江市',
            childNode: null,
            level: 2,
            parentNode: 321200,
            identification: null,
            isHot: null,
            pinyin: 'jingjiangshi'
          },
          {
            id: 321202,
            code: 321202,
            name: '海陵区',
            childNode: null,
            level: 2,
            parentNode: 321200,
            identification: null,
            isHot: null,
            pinyin: 'hailingqu'
          },
          {
            id: 321283,
            code: 321283,
            name: '泰兴市',
            childNode: null,
            level: 2,
            parentNode: 321200,
            identification: null,
            isHot: null,
            pinyin: 'taixingshi'
          },
          {
            id: 321203,
            code: 321203,
            name: '高港区',
            childNode: null,
            level: 2,
            parentNode: 321200,
            identification: null,
            isHot: null,
            pinyin: 'gaogangqu'
          }
        ],
        pinyin: 'taizhoushi',
        level: 1
      },
      {
        name: '宿迁市',
        code: '321300',
        children: [
          {
            id: 321302,
            code: 321302,
            name: '宿城区',
            childNode: null,
            level: 2,
            parentNode: 321300,
            identification: null,
            isHot: null,
            pinyin: 'suchengqu'
          },
          {
            id: 321324,
            code: 321324,
            name: '泗洪县',
            childNode: null,
            level: 2,
            parentNode: 321300,
            identification: null,
            isHot: null,
            pinyin: 'sihongxian'
          },
          {
            id: 321311,
            code: 321311,
            name: '宿豫区',
            childNode: null,
            level: 2,
            parentNode: 321300,
            identification: null,
            isHot: null,
            pinyin: 'suyuqu'
          },
          {
            id: 321322,
            code: 321322,
            name: '沭阳县',
            childNode: null,
            level: 2,
            parentNode: 321300,
            identification: null,
            isHot: null,
            pinyin: 'shuyangxian'
          },
          {
            id: 321323,
            code: 321323,
            name: '泗阳县',
            childNode: null,
            level: 2,
            parentNode: 321300,
            identification: null,
            isHot: null,
            pinyin: 'siyangxian'
          }
        ],
        pinyin: 'suqianshi',
        level: 1
      }
    ],
    initial: 'J',
    geometry: {
      type: 'Point',
      coordinates: [118.7629700440127, 32.06072884819916]
    },
    level: 0
  },
  {
    name: '浙江省',
    pinyin: 'zhejiang',
    code: '330000',
    children: [
      {
        name: '杭州市',
        code: '330100',
        children: [
          {
            id: 330182,
            code: 330182,
            name: '建德市',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'jiandeshi'
          },
          {
            id: 330102,
            code: 330102,
            name: '上城区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'shangchengqu'
          },
          {
            id: 330112,
            code: 330112,
            name: '临安区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'linanqu'
          },
          {
            id: 330109,
            code: 330109,
            name: '萧山区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'xiaoshanqu'
          },
          {
            id: 330108,
            code: 330108,
            name: '滨江区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'binjiangqu'
          },
          {
            id: 330127,
            code: 330127,
            name: '淳安县',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'chunanxian'
          },
          {
            id: 330111,
            code: 330111,
            name: '富阳区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'fuyangqu'
          },
          {
            id: 330110,
            code: 330110,
            name: '余杭区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'yuhangqu'
          },
          {
            id: 330105,
            code: 330105,
            name: '拱墅区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'gongshuqu'
          },
          {
            id: 330122,
            code: 330122,
            name: '桐庐县',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'tongluxian'
          },
          {
            id: 330106,
            code: 330106,
            name: '西湖区',
            childNode: null,
            level: 2,
            parentNode: 330100,
            identification: null,
            isHot: null,
            pinyin: 'xihuqu'
          }
        ],
        pinyin: 'hangzhoushi',
        level: 1
      },
      {
        name: '宁波市',
        code: '330200',
        children: [
          {
            id: 330213,
            code: 330213,
            name: '奉化区',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'fenghuaqu'
          },
          {
            id: 330212,
            code: 330212,
            name: '鄞州区',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'yinzhouqu'
          },
          {
            id: 330225,
            code: 330225,
            name: '象山县',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'xiangshanxian'
          },
          {
            id: 330211,
            code: 330211,
            name: '镇海区',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'zhenhaiqu'
          },
          {
            id: 330226,
            code: 330226,
            name: '宁海县',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'ninghaixian'
          },
          {
            id: 330205,
            code: 330205,
            name: '江北区',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'jiangbeiqu'
          },
          {
            id: 330206,
            code: 330206,
            name: '北仑区',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'beilunqu'
          },
          {
            id: 330281,
            code: 330281,
            name: '余姚市',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'yuyaoshi'
          },
          {
            id: 330203,
            code: 330203,
            name: '海曙区',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'haishuqu'
          },
          {
            id: 330282,
            code: 330282,
            name: '慈溪市',
            childNode: null,
            level: 2,
            parentNode: 330200,
            identification: null,
            isHot: null,
            pinyin: 'cixishi'
          }
        ],
        pinyin: 'ningboshi',
        level: 1
      },
      {
        name: '温州市',
        code: '330300',
        children: [
          {
            id: 330324,
            code: 330324,
            name: '永嘉县',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'yongjiaxian'
          },
          {
            id: 330327,
            code: 330327,
            name: '苍南县',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'cangnanxian'
          },
          {
            id: 330326,
            code: 330326,
            name: '平阳县',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'pingyangxian'
          },
          {
            id: 330305,
            code: 330305,
            name: '洞头区',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'dongtouqu'
          },
          {
            id: 330304,
            code: 330304,
            name: '瓯海区',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'ouhaiqu'
          },
          {
            id: 330381,
            code: 330381,
            name: '瑞安市',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'ruianshi'
          },
          {
            id: 330303,
            code: 330303,
            name: '龙湾区',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'longwanqu'
          },
          {
            id: 330382,
            code: 330382,
            name: '乐清市',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'leqingshi'
          },
          {
            id: 330302,
            code: 330302,
            name: '鹿城区',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'luchengqu'
          },
          {
            id: 330329,
            code: 330329,
            name: '泰顺县',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'taishunxian'
          },
          {
            id: 330328,
            code: 330328,
            name: '文成县',
            childNode: null,
            level: 2,
            parentNode: 330300,
            identification: null,
            isHot: null,
            pinyin: 'wenchengxian'
          }
        ],
        pinyin: 'wenzhoushi',
        level: 1
      },
      {
        name: '嘉兴市',
        code: '330400',
        children: [
          {
            id: 330421,
            code: 330421,
            name: '嘉善县',
            childNode: null,
            level: 2,
            parentNode: 330400,
            identification: null,
            isHot: null,
            pinyin: 'jiashanxian'
          },
          {
            id: 330481,
            code: 330481,
            name: '海宁市',
            childNode: null,
            level: 2,
            parentNode: 330400,
            identification: null,
            isHot: null,
            pinyin: 'hainingshi'
          },
          {
            id: 330483,
            code: 330483,
            name: '桐乡市',
            childNode: null,
            level: 2,
            parentNode: 330400,
            identification: null,
            isHot: null,
            pinyin: 'tongxiangshi'
          },
          {
            id: 330482,
            code: 330482,
            name: '平湖市',
            childNode: null,
            level: 2,
            parentNode: 330400,
            identification: null,
            isHot: null,
            pinyin: 'pinghushi'
          },
          {
            id: 330402,
            code: 330402,
            name: '南湖区',
            childNode: null,
            level: 2,
            parentNode: 330400,
            identification: null,
            isHot: null,
            pinyin: 'nanhuqu'
          },
          {
            id: 330424,
            code: 330424,
            name: '海盐县',
            childNode: null,
            level: 2,
            parentNode: 330400,
            identification: null,
            isHot: null,
            pinyin: 'haiyanxian'
          },
          {
            id: 330411,
            code: 330411,
            name: '秀洲区',
            childNode: null,
            level: 2,
            parentNode: 330400,
            identification: null,
            isHot: null,
            pinyin: 'xiuzhouqu'
          }
        ],
        pinyin: 'jiaxingshi',
        level: 1
      },
      {
        name: '湖州市',
        code: '330500',
        children: [
          {
            id: 330503,
            code: 330503,
            name: '南浔区',
            childNode: null,
            level: 2,
            parentNode: 330500,
            identification: null,
            isHot: null,
            pinyin: 'nanxunqu'
          },
          {
            id: 330502,
            code: 330502,
            name: '吴兴区',
            childNode: null,
            level: 2,
            parentNode: 330500,
            identification: null,
            isHot: null,
            pinyin: 'wuxingqu'
          },
          {
            id: 330521,
            code: 330521,
            name: '德清县',
            childNode: null,
            level: 2,
            parentNode: 330500,
            identification: null,
            isHot: null,
            pinyin: 'deqingxian'
          },
          {
            id: 330523,
            code: 330523,
            name: '安吉县',
            childNode: null,
            level: 2,
            parentNode: 330500,
            identification: null,
            isHot: null,
            pinyin: 'anjixian'
          },
          {
            id: 330522,
            code: 330522,
            name: '长兴县',
            childNode: null,
            level: 2,
            parentNode: 330500,
            identification: null,
            isHot: null,
            pinyin: 'changxingxian'
          }
        ],
        pinyin: 'huzhoushi',
        level: 1
      },
      {
        name: '绍兴市',
        code: '330600',
        children: [
          {
            id: 330624,
            code: 330624,
            name: '新昌县',
            childNode: null,
            level: 2,
            parentNode: 330600,
            identification: null,
            isHot: null,
            pinyin: 'xinchangxian'
          },
          {
            id: 330604,
            code: 330604,
            name: '上虞区',
            childNode: null,
            level: 2,
            parentNode: 330600,
            identification: null,
            isHot: null,
            pinyin: 'shangyuqu'
          },
          {
            id: 330681,
            code: 330681,
            name: '诸暨市',
            childNode: null,
            level: 2,
            parentNode: 330600,
            identification: null,
            isHot: null,
            pinyin: 'zhujishi'
          },
          {
            id: 330683,
            code: 330683,
            name: '嵊州市',
            childNode: null,
            level: 2,
            parentNode: 330600,
            identification: null,
            isHot: null,
            pinyin: 'shengzhoushi'
          },
          {
            id: 330603,
            code: 330603,
            name: '柯桥区',
            childNode: null,
            level: 2,
            parentNode: 330600,
            identification: null,
            isHot: null,
            pinyin: 'keqiaoqu'
          },
          {
            id: 330602,
            code: 330602,
            name: '越城区',
            childNode: null,
            level: 2,
            parentNode: 330600,
            identification: null,
            isHot: null,
            pinyin: 'yuechengqu'
          }
        ],
        pinyin: 'shaoxingshi',
        level: 1
      },
      {
        name: '金华市',
        code: '330700',
        children: [
          {
            id: 330727,
            code: 330727,
            name: '磐安县',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'pananxian'
          },
          {
            id: 330726,
            code: 330726,
            name: '浦江县',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'pujiangxian'
          },
          {
            id: 330784,
            code: 330784,
            name: '永康市',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'yongkangshi'
          },
          {
            id: 330723,
            code: 330723,
            name: '武义县',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'wuyixian'
          },
          {
            id: 330781,
            code: 330781,
            name: '兰溪市',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'lanxishi'
          },
          {
            id: 330783,
            code: 330783,
            name: '东阳市',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'dongyangshi'
          },
          {
            id: 330703,
            code: 330703,
            name: '金东区',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'jindongqu'
          },
          {
            id: 330782,
            code: 330782,
            name: '义乌市',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'yiwushi'
          },
          {
            id: 330702,
            code: 330702,
            name: '婺城区',
            childNode: null,
            level: 2,
            parentNode: 330700,
            identification: null,
            isHot: null,
            pinyin: 'wuchengqu'
          }
        ],
        pinyin: 'jinhuashi',
        level: 1
      },
      {
        name: '衢州市',
        code: '330800',
        children: [
          {
            id: 330822,
            code: 330822,
            name: '常山县',
            childNode: null,
            level: 2,
            parentNode: 330800,
            identification: null,
            isHot: null,
            pinyin: 'changshanxian'
          },
          {
            id: 330881,
            code: 330881,
            name: '江山市',
            childNode: null,
            level: 2,
            parentNode: 330800,
            identification: null,
            isHot: null,
            pinyin: 'jiangshanshi'
          },
          {
            id: 330803,
            code: 330803,
            name: '衢江区',
            childNode: null,
            level: 2,
            parentNode: 330800,
            identification: null,
            isHot: null,
            pinyin: 'qujiangqu'
          },
          {
            id: 330802,
            code: 330802,
            name: '柯城区',
            childNode: null,
            level: 2,
            parentNode: 330800,
            identification: null,
            isHot: null,
            pinyin: 'kechengqu'
          },
          {
            id: 330825,
            code: 330825,
            name: '龙游县',
            childNode: null,
            level: 2,
            parentNode: 330800,
            identification: null,
            isHot: null,
            pinyin: 'longyouxian'
          },
          {
            id: 330824,
            code: 330824,
            name: '开化县',
            childNode: null,
            level: 2,
            parentNode: 330800,
            identification: null,
            isHot: null,
            pinyin: 'kaihuaxian'
          }
        ],
        pinyin: 'quzhoushi',
        level: 1
      },
      {
        name: '舟山市',
        code: '330900',
        children: [
          {
            id: 330903,
            code: 330903,
            name: '普陀区',
            childNode: null,
            level: 2,
            parentNode: 330900,
            identification: null,
            isHot: null,
            pinyin: 'putuoqu'
          },
          {
            id: 330902,
            code: 330902,
            name: '定海区',
            childNode: null,
            level: 2,
            parentNode: 330900,
            identification: null,
            isHot: null,
            pinyin: 'dinghaiqu'
          },
          {
            id: 330921,
            code: 330921,
            name: '岱山县',
            childNode: null,
            level: 2,
            parentNode: 330900,
            identification: null,
            isHot: null,
            pinyin: 'daishanxian'
          },
          {
            id: 330922,
            code: 330922,
            name: '嵊泗县',
            childNode: null,
            level: 2,
            parentNode: 330900,
            identification: null,
            isHot: null,
            pinyin: 'shengsixian'
          }
        ],
        pinyin: 'zhoushanshi',
        level: 1
      },
      {
        name: '台州市',
        code: '331000',
        children: [
          {
            id: 331024,
            code: 331024,
            name: '仙居县',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'xianjuxian'
          },
          {
            id: 331004,
            code: 331004,
            name: '路桥区',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'luqiaoqu'
          },
          {
            id: 331023,
            code: 331023,
            name: '天台县',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'tiantaixian'
          },
          {
            id: 331022,
            code: 331022,
            name: '三门县',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'sanmenxian'
          },
          {
            id: 331081,
            code: 331081,
            name: '温岭市',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'wenlingshi'
          },
          {
            id: 331083,
            code: 331083,
            name: '玉环市',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'yuhuanshi'
          },
          {
            id: 331003,
            code: 331003,
            name: '黄岩区',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'huangyanqu'
          },
          {
            id: 331082,
            code: 331082,
            name: '临海市',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'linhaishi'
          },
          {
            id: 331002,
            code: 331002,
            name: '椒江区',
            childNode: null,
            level: 2,
            parentNode: 331000,
            identification: null,
            isHot: null,
            pinyin: 'jiaojiangqu'
          }
        ],
        pinyin: 'taizhoushi',
        level: 1
      }
    ],
    initial: 'Z',
    geometry: {
      type: 'Point',
      coordinates: [120.15361063976376, 30.265561248912437]
    },
    level: 0
  },
  {
    name: '安徽省',
    pinyin: 'anhui',
    code: '340000',
    children: [
      {
        name: '合肥市',
        code: '340100',
        children: [
          {
            id: 340181,
            code: 340181,
            name: '巢湖市',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'chaohushi'
          },
          {
            id: 340103,
            code: 340103,
            name: '庐阳区',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'luyangqu'
          },
          {
            id: 340102,
            code: 340102,
            name: '瑶海区',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'yaohaiqu'
          },
          {
            id: 340124,
            code: 340124,
            name: '庐江县',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'lujiangxian'
          },
          {
            id: 340111,
            code: 340111,
            name: '包河区',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'baohequ'
          },
          {
            id: 340121,
            code: 340121,
            name: '长丰县',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'changfengxian'
          },
          {
            id: 340104,
            code: 340104,
            name: '蜀山区',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'shushanqu'
          },
          {
            id: 340123,
            code: 340123,
            name: '肥西县',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'feixixian'
          },
          {
            id: 340122,
            code: 340122,
            name: '肥东县',
            childNode: null,
            level: 2,
            parentNode: 340100,
            identification: null,
            isHot: null,
            pinyin: 'feidongxian'
          }
        ],
        pinyin: 'hefeishi',
        level: 1
      },
      {
        name: '芜湖市',
        code: '340200',
        children: [
          {
            id: 340225,
            code: 340225,
            name: '无为县',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'wuweixian'
          },
          {
            id: 340208,
            code: 340208,
            name: '三山区',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'sanshanqu'
          },
          {
            id: 340221,
            code: 340221,
            name: '芜湖县',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'wuhuxian'
          },
          {
            id: 340223,
            code: 340223,
            name: '南陵县',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'nanlingxian'
          },
          {
            id: 340207,
            code: 340207,
            name: '鸠江区',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'jiujiangqu'
          },
          {
            id: 340222,
            code: 340222,
            name: '繁昌县',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'fanchangxian'
          },
          {
            id: 340203,
            code: 340203,
            name: '弋江区',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'yijiangqu'
          },
          {
            id: 340202,
            code: 340202,
            name: '镜湖区',
            childNode: null,
            level: 2,
            parentNode: 340200,
            identification: null,
            isHot: null,
            pinyin: 'jinghuqu'
          }
        ],
        pinyin: 'wuhushi',
        level: 1
      },
      {
        name: '蚌埠市',
        code: '340300',
        children: [
          {
            id: 340311,
            code: 340311,
            name: '淮上区',
            childNode: null,
            level: 2,
            parentNode: 340300,
            identification: null,
            isHot: null,
            pinyin: 'huaishangqu'
          },
          {
            id: 340321,
            code: 340321,
            name: '怀远县',
            childNode: null,
            level: 2,
            parentNode: 340300,
            identification: null,
            isHot: null,
            pinyin: 'huaiyuanxian'
          },
          {
            id: 340304,
            code: 340304,
            name: '禹会区',
            childNode: null,
            level: 2,
            parentNode: 340300,
            identification: null,
            isHot: null,
            pinyin: 'yuhuiqu'
          },
          {
            id: 340323,
            code: 340323,
            name: '固镇县',
            childNode: null,
            level: 2,
            parentNode: 340300,
            identification: null,
            isHot: null,
            pinyin: 'guzhenxian'
          },
          {
            id: 340322,
            code: 340322,
            name: '五河县',
            childNode: null,
            level: 2,
            parentNode: 340300,
            identification: null,
            isHot: null,
            pinyin: 'wuhexian'
          },
          {
            id: 340303,
            code: 340303,
            name: '蚌山区',
            childNode: null,
            level: 2,
            parentNode: 340300,
            identification: null,
            isHot: null,
            pinyin: 'bangshanqu'
          },
          {
            id: 340302,
            code: 340302,
            name: '龙子湖区',
            childNode: null,
            level: 2,
            parentNode: 340300,
            identification: null,
            isHot: null,
            pinyin: 'longzihuqu'
          }
        ],
        pinyin: 'bengbushi',
        level: 1
      },
      {
        name: '淮南市',
        code: '340400',
        children: [
          {
            id: 340421,
            code: 340421,
            name: '凤台县',
            childNode: null,
            level: 2,
            parentNode: 340400,
            identification: null,
            isHot: null,
            pinyin: 'fengtaixian'
          },
          {
            id: 340405,
            code: 340405,
            name: '八公山区',
            childNode: null,
            level: 2,
            parentNode: 340400,
            identification: null,
            isHot: null,
            pinyin: 'bagongshanqu'
          },
          {
            id: 340404,
            code: 340404,
            name: '谢家集区',
            childNode: null,
            level: 2,
            parentNode: 340400,
            identification: null,
            isHot: null,
            pinyin: 'xiejiajiqu'
          },
          {
            id: 340422,
            code: 340422,
            name: '寿县',
            childNode: null,
            level: 2,
            parentNode: 340400,
            identification: null,
            isHot: null,
            pinyin: 'shouxian'
          },
          {
            id: 340406,
            code: 340406,
            name: '潘集区',
            childNode: null,
            level: 2,
            parentNode: 340400,
            identification: null,
            isHot: null,
            pinyin: 'panjiqu'
          },
          {
            id: 340403,
            code: 340403,
            name: '田家庵区',
            childNode: null,
            level: 2,
            parentNode: 340400,
            identification: null,
            isHot: null,
            pinyin: 'tianjiaanqu'
          },
          {
            id: 340402,
            code: 340402,
            name: '大通区',
            childNode: null,
            level: 2,
            parentNode: 340400,
            identification: null,
            isHot: null,
            pinyin: 'datongqu'
          }
        ],
        pinyin: 'huainanshi',
        level: 1
      },
      {
        name: '马鞍山市',
        code: '340500',
        children: [
          {
            id: 340503,
            code: 340503,
            name: '花山区',
            childNode: null,
            level: 2,
            parentNode: 340500,
            identification: null,
            isHot: null,
            pinyin: 'huashanqu'
          },
          {
            id: 340521,
            code: 340521,
            name: '当涂县',
            childNode: null,
            level: 2,
            parentNode: 340500,
            identification: null,
            isHot: null,
            pinyin: 'dangtuxian'
          },
          {
            id: 340504,
            code: 340504,
            name: '雨山区',
            childNode: null,
            level: 2,
            parentNode: 340500,
            identification: null,
            isHot: null,
            pinyin: 'yushanqu'
          },
          {
            id: 340523,
            code: 340523,
            name: '和县',
            childNode: null,
            level: 2,
            parentNode: 340500,
            identification: null,
            isHot: null,
            pinyin: 'hexian'
          },
          {
            id: 340522,
            code: 340522,
            name: '含山县',
            childNode: null,
            level: 2,
            parentNode: 340500,
            identification: null,
            isHot: null,
            pinyin: 'hanshanxian'
          },
          {
            id: 340506,
            code: 340506,
            name: '博望区',
            childNode: null,
            level: 2,
            parentNode: 340500,
            identification: null,
            isHot: null,
            pinyin: 'bowangqu'
          }
        ],
        pinyin: 'maanshanshi',
        level: 1
      },
      {
        name: '淮北市',
        code: '340600',
        children: [
          {
            id: 340621,
            code: 340621,
            name: '濉溪县',
            childNode: null,
            level: 2,
            parentNode: 340600,
            identification: null,
            isHot: null,
            pinyin: 'suixixian'
          },
          {
            id: 340604,
            code: 340604,
            name: '烈山区',
            childNode: null,
            level: 2,
            parentNode: 340600,
            identification: null,
            isHot: null,
            pinyin: 'lieshanqu'
          },
          {
            id: 340603,
            code: 340603,
            name: '相山区',
            childNode: null,
            level: 2,
            parentNode: 340600,
            identification: null,
            isHot: null,
            pinyin: 'xiangshanqu'
          },
          {
            id: 340602,
            code: 340602,
            name: '杜集区',
            childNode: null,
            level: 2,
            parentNode: 340600,
            identification: null,
            isHot: null,
            pinyin: 'dujiqu'
          }
        ],
        pinyin: 'huaibeishi',
        level: 1
      },
      {
        name: '铜陵市',
        code: '340700',
        children: [
          {
            id: 340711,
            code: 340711,
            name: '郊区',
            childNode: null,
            level: 2,
            parentNode: 340700,
            identification: null,
            isHot: null,
            pinyin: 'jiaoqu'
          },
          {
            id: 340705,
            code: 340705,
            name: '铜官区',
            childNode: null,
            level: 2,
            parentNode: 340700,
            identification: null,
            isHot: null,
            pinyin: 'tongguanqu'
          },
          {
            id: 340722,
            code: 340722,
            name: '枞阳县',
            childNode: null,
            level: 2,
            parentNode: 340700,
            identification: null,
            isHot: null,
            pinyin: 'zongyangxian'
          },
          {
            id: 340706,
            code: 340706,
            name: '义安区',
            childNode: null,
            level: 2,
            parentNode: 340700,
            identification: null,
            isHot: null,
            pinyin: 'yianqu'
          }
        ],
        pinyin: 'tonglingshi',
        level: 1
      },
      {
        name: '安庆市',
        code: '340800',
        children: [
          {
            id: 340822,
            code: 340822,
            name: '怀宁县',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'huainingxian'
          },
          {
            id: 340881,
            code: 340881,
            name: '桐城市',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'tongchengshi'
          },
          {
            id: 340803,
            code: 340803,
            name: '大观区',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'daguanqu'
          },
          {
            id: 340802,
            code: 340802,
            name: '迎江区',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'yingjiangqu'
          },
          {
            id: 340828,
            code: 340828,
            name: '岳西县',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'yuexixian'
          },
          {
            id: 340825,
            code: 340825,
            name: '太湖县',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'taihuxian'
          },
          {
            id: 340824,
            code: 340824,
            name: '潜山市',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'qianshanshi'
          },
          {
            id: 340827,
            code: 340827,
            name: '望江县',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'wangjiangxian'
          },
          {
            id: 340811,
            code: 340811,
            name: '宜秀区',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'yixiuqu'
          },
          {
            id: 340826,
            code: 340826,
            name: '宿松县',
            childNode: null,
            level: 2,
            parentNode: 340800,
            identification: null,
            isHot: null,
            pinyin: 'susongxian'
          }
        ],
        pinyin: 'anqingshi',
        level: 1
      },
      {
        name: '黄山市',
        code: '341000',
        children: [
          {
            id: 341024,
            code: 341024,
            name: '祁门县',
            childNode: null,
            level: 2,
            parentNode: 341000,
            identification: null,
            isHot: null,
            pinyin: 'qimenxian'
          },
          {
            id: 341021,
            code: 341021,
            name: '歙县',
            childNode: null,
            level: 2,
            parentNode: 341000,
            identification: null,
            isHot: null,
            pinyin: 'xixian'
          },
          {
            id: 341004,
            code: 341004,
            name: '徽州区',
            childNode: null,
            level: 2,
            parentNode: 341000,
            identification: null,
            isHot: null,
            pinyin: 'huizhouqu'
          },
          {
            id: 341023,
            code: 341023,
            name: '黟县',
            childNode: null,
            level: 2,
            parentNode: 341000,
            identification: null,
            isHot: null,
            pinyin: 'yixian'
          },
          {
            id: 341022,
            code: 341022,
            name: '休宁县',
            childNode: null,
            level: 2,
            parentNode: 341000,
            identification: null,
            isHot: null,
            pinyin: 'xiuningxian'
          },
          {
            id: 341003,
            code: 341003,
            name: '黄山区',
            childNode: null,
            level: 2,
            parentNode: 341000,
            identification: null,
            isHot: null,
            pinyin: 'huangshanqu'
          },
          {
            id: 341002,
            code: 341002,
            name: '屯溪区',
            childNode: null,
            level: 2,
            parentNode: 341000,
            identification: null,
            isHot: null,
            pinyin: 'tunxiqu'
          }
        ],
        pinyin: 'huangshanshi',
        level: 1
      },
      {
        name: '滁州市',
        code: '341100',
        children: [
          {
            id: 341125,
            code: 341125,
            name: '定远县',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'dingyuanxian'
          },
          {
            id: 341124,
            code: 341124,
            name: '全椒县',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'quanjiaoxian'
          },
          {
            id: 341126,
            code: 341126,
            name: '凤阳县',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'fengyangxian'
          },
          {
            id: 341122,
            code: 341122,
            name: '来安县',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'laianxian'
          },
          {
            id: 341181,
            code: 341181,
            name: '天长市',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'tianchangshi'
          },
          {
            id: 341103,
            code: 341103,
            name: '南谯区',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'nanqiaoqu'
          },
          {
            id: 341182,
            code: 341182,
            name: '明光市',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'mingguangshi'
          },
          {
            id: 341102,
            code: 341102,
            name: '琅琊区',
            childNode: null,
            level: 2,
            parentNode: 341100,
            identification: null,
            isHot: null,
            pinyin: 'langyaqu'
          }
        ],
        pinyin: 'chuzhoushi',
        level: 1
      },
      {
        name: '阜阳市',
        code: '341200',
        children: [
          {
            id: 341221,
            code: 341221,
            name: '临泉县',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'linquanxian'
          },
          {
            id: 341204,
            code: 341204,
            name: '颍泉区',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'yingquanqu'
          },
          {
            id: 341222,
            code: 341222,
            name: '太和县',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'taihexian'
          },
          {
            id: 341203,
            code: 341203,
            name: '颍东区',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'yingdongqu'
          },
          {
            id: 341282,
            code: 341282,
            name: '界首市',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'jieshoushi'
          },
          {
            id: 341202,
            code: 341202,
            name: '颍州区',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'yingzhouqu'
          },
          {
            id: 341225,
            code: 341225,
            name: '阜南县',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'funanxian'
          },
          {
            id: 341226,
            code: 341226,
            name: '颍上县',
            childNode: null,
            level: 2,
            parentNode: 341200,
            identification: null,
            isHot: null,
            pinyin: 'yingshangxian'
          }
        ],
        pinyin: 'fuyangshi',
        level: 1
      },
      {
        name: '宿州市',
        code: '341300',
        children: [
          {
            id: 341302,
            code: 341302,
            name: '埇桥区',
            childNode: null,
            level: 2,
            parentNode: 341300,
            identification: null,
            isHot: null,
            pinyin: 'yongqiaoqu'
          },
          {
            id: 341324,
            code: 341324,
            name: '泗县',
            childNode: null,
            level: 2,
            parentNode: 341300,
            identification: null,
            isHot: null,
            pinyin: 'sixian'
          },
          {
            id: 341321,
            code: 341321,
            name: '砀山县',
            childNode: null,
            level: 2,
            parentNode: 341300,
            identification: null,
            isHot: null,
            pinyin: 'dangshanxian'
          },
          {
            id: 341323,
            code: 341323,
            name: '灵璧县',
            childNode: null,
            level: 2,
            parentNode: 341300,
            identification: null,
            isHot: null,
            pinyin: 'lingbixian'
          },
          {
            id: 341322,
            code: 341322,
            name: '萧县',
            childNode: null,
            level: 2,
            parentNode: 341300,
            identification: null,
            isHot: null,
            pinyin: 'xiaoxian'
          }
        ],
        pinyin: 'suzhoushi',
        level: 1
      },
      {
        name: '六安市',
        code: '341500',
        children: [
          {
            id: 341525,
            code: 341525,
            name: '霍山县',
            childNode: null,
            level: 2,
            parentNode: 341500,
            identification: null,
            isHot: null,
            pinyin: 'huoshanxian'
          },
          {
            id: 341524,
            code: 341524,
            name: '金寨县',
            childNode: null,
            level: 2,
            parentNode: 341500,
            identification: null,
            isHot: null,
            pinyin: 'jinzhaixian'
          },
          {
            id: 341504,
            code: 341504,
            name: '叶集区',
            childNode: null,
            level: 2,
            parentNode: 341500,
            identification: null,
            isHot: null,
            pinyin: 'yejiqu'
          },
          {
            id: 341523,
            code: 341523,
            name: '舒城县',
            childNode: null,
            level: 2,
            parentNode: 341500,
            identification: null,
            isHot: null,
            pinyin: 'shuchengxian'
          },
          {
            id: 341522,
            code: 341522,
            name: '霍邱县',
            childNode: null,
            level: 2,
            parentNode: 341500,
            identification: null,
            isHot: null,
            pinyin: 'huoqiuxian'
          },
          {
            id: 341503,
            code: 341503,
            name: '裕安区',
            childNode: null,
            level: 2,
            parentNode: 341500,
            identification: null,
            isHot: null,
            pinyin: 'yuanqu'
          },
          {
            id: 341502,
            code: 341502,
            name: '金安区',
            childNode: null,
            level: 2,
            parentNode: 341500,
            identification: null,
            isHot: null,
            pinyin: 'jinanqu'
          }
        ],
        pinyin: 'luanshi',
        level: 1
      },
      {
        name: '亳州市',
        code: '341600',
        children: [
          {
            id: 341621,
            code: 341621,
            name: '涡阳县',
            childNode: null,
            level: 2,
            parentNode: 341600,
            identification: null,
            isHot: null,
            pinyin: 'woyangxian'
          },
          {
            id: 341623,
            code: 341623,
            name: '利辛县',
            childNode: null,
            level: 2,
            parentNode: 341600,
            identification: null,
            isHot: null,
            pinyin: 'lixinxian'
          },
          {
            id: 341622,
            code: 341622,
            name: '蒙城县',
            childNode: null,
            level: 2,
            parentNode: 341600,
            identification: null,
            isHot: null,
            pinyin: 'mengchengxian'
          },
          {
            id: 341602,
            code: 341602,
            name: '谯城区',
            childNode: null,
            level: 2,
            parentNode: 341600,
            identification: null,
            isHot: null,
            pinyin: 'qiaochengqu'
          }
        ],
        pinyin: 'bozhoushi',
        level: 1
      },
      {
        name: '池州市',
        code: '341700',
        children: [
          {
            id: 341702,
            code: 341702,
            name: '贵池区',
            childNode: null,
            level: 2,
            parentNode: 341700,
            identification: null,
            isHot: null,
            pinyin: 'guichiqu'
          },
          {
            id: 341721,
            code: 341721,
            name: '东至县',
            childNode: null,
            level: 2,
            parentNode: 341700,
            identification: null,
            isHot: null,
            pinyin: 'dongzhixian'
          },
          {
            id: 341723,
            code: 341723,
            name: '青阳县',
            childNode: null,
            level: 2,
            parentNode: 341700,
            identification: null,
            isHot: null,
            pinyin: 'qingyangxian'
          },
          {
            id: 341722,
            code: 341722,
            name: '石台县',
            childNode: null,
            level: 2,
            parentNode: 341700,
            identification: null,
            isHot: null,
            pinyin: 'shitaixian'
          }
        ],
        pinyin: 'chizhoushi',
        level: 1
      },
      {
        name: '宣城市',
        code: '341800',
        children: [
          {
            id: 341825,
            code: 341825,
            name: '旌德县',
            childNode: null,
            level: 2,
            parentNode: 341800,
            identification: null,
            isHot: null,
            pinyin: 'jingdexian'
          },
          {
            id: 341824,
            code: 341824,
            name: '绩溪县',
            childNode: null,
            level: 2,
            parentNode: 341800,
            identification: null,
            isHot: null,
            pinyin: 'jixixian'
          },
          {
            id: 341821,
            code: 341821,
            name: '郎溪县',
            childNode: null,
            level: 2,
            parentNode: 341800,
            identification: null,
            isHot: null,
            pinyin: 'langxixian'
          },
          {
            id: 341823,
            code: 341823,
            name: '泾县',
            childNode: null,
            level: 2,
            parentNode: 341800,
            identification: null,
            isHot: null,
            pinyin: 'jingxian'
          },
          {
            id: 341822,
            code: 341822,
            name: '广德县',
            childNode: null,
            level: 2,
            parentNode: 341800,
            identification: null,
            isHot: null,
            pinyin: 'guangdexian'
          },
          {
            id: 341881,
            code: 341881,
            name: '宁国市',
            childNode: null,
            level: 2,
            parentNode: 341800,
            identification: null,
            isHot: null,
            pinyin: 'ningguoshi'
          },
          {
            id: 341802,
            code: 341802,
            name: '宣州区',
            childNode: null,
            level: 2,
            parentNode: 341800,
            identification: null,
            isHot: null,
            pinyin: 'xuanzhouqu'
          }
        ],
        pinyin: 'xuanchengshi',
        level: 1
      }
    ],
    initial: 'A',
    geometry: {
      type: 'Point',
      coordinates: [117.28563781780022, 31.861561596670047]
    },
    level: 0
  },
  {
    name: '福建省',
    pinyin: 'fujian',
    code: '350000',
    children: [
      {
        name: '福州市',
        code: '350100',
        children: [
          {
            id: 350181,
            code: 350181,
            name: '福清市',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'fuqingshi'
          },
          {
            id: 350112,
            code: 350112,
            name: '长乐区',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'changlequ'
          },
          {
            id: 350125,
            code: 350125,
            name: '永泰县',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'yongtaixian'
          },
          {
            id: 350124,
            code: 350124,
            name: '闽清县',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'minqingxian'
          },
          {
            id: 350121,
            code: 350121,
            name: '闽侯县',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'minhouxian'
          },
          {
            id: 350123,
            code: 350123,
            name: '罗源县',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'luoyuanxian'
          },
          {
            id: 350122,
            code: 350122,
            name: '连江县',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'lianjiangxian'
          },
          {
            id: 350103,
            code: 350103,
            name: '台江区',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'taijiangqu'
          },
          {
            id: 350102,
            code: 350102,
            name: '鼓楼区',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'gulouqu'
          },
          {
            id: 350128,
            code: 350128,
            name: '平潭县',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'pingtanxian'
          },
          {
            id: 350111,
            code: 350111,
            name: '晋安区',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'jinanqu'
          },
          {
            id: 350105,
            code: 350105,
            name: '马尾区',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'maweiqu'
          },
          {
            id: 350104,
            code: 350104,
            name: '仓山区',
            childNode: null,
            level: 2,
            parentNode: 350100,
            identification: null,
            isHot: null,
            pinyin: 'cangshanqu'
          }
        ],
        pinyin: 'fuzhoushi',
        level: 1
      },
      {
        name: '厦门市',
        code: '350200',
        children: [
          {
            id: 350213,
            code: 350213,
            name: '翔安区',
            childNode: null,
            level: 2,
            parentNode: 350200,
            identification: null,
            isHot: null,
            pinyin: 'xianganqu'
          },
          {
            id: 350212,
            code: 350212,
            name: '同安区',
            childNode: null,
            level: 2,
            parentNode: 350200,
            identification: null,
            isHot: null,
            pinyin: 'tonganqu'
          },
          {
            id: 350211,
            code: 350211,
            name: '集美区',
            childNode: null,
            level: 2,
            parentNode: 350200,
            identification: null,
            isHot: null,
            pinyin: 'jimeiqu'
          },
          {
            id: 350205,
            code: 350205,
            name: '海沧区',
            childNode: null,
            level: 2,
            parentNode: 350200,
            identification: null,
            isHot: null,
            pinyin: 'haicangqu'
          },
          {
            id: 350206,
            code: 350206,
            name: '湖里区',
            childNode: null,
            level: 2,
            parentNode: 350200,
            identification: null,
            isHot: null,
            pinyin: 'huliqu'
          },
          {
            id: 350203,
            code: 350203,
            name: '思明区',
            childNode: null,
            level: 2,
            parentNode: 350200,
            identification: null,
            isHot: null,
            pinyin: 'simingqu'
          }
        ],
        pinyin: 'xiamenshi',
        level: 1
      },
      {
        name: '莆田市',
        code: '350300',
        children: [
          {
            id: 350305,
            code: 350305,
            name: '秀屿区',
            childNode: null,
            level: 2,
            parentNode: 350300,
            identification: null,
            isHot: null,
            pinyin: 'xiuyuqu'
          },
          {
            id: 350304,
            code: 350304,
            name: '荔城区',
            childNode: null,
            level: 2,
            parentNode: 350300,
            identification: null,
            isHot: null,
            pinyin: 'lichengqu'
          },
          {
            id: 350322,
            code: 350322,
            name: '仙游县',
            childNode: null,
            level: 2,
            parentNode: 350300,
            identification: null,
            isHot: null,
            pinyin: 'xianyouxian'
          },
          {
            id: 350303,
            code: 350303,
            name: '涵江区',
            childNode: null,
            level: 2,
            parentNode: 350300,
            identification: null,
            isHot: null,
            pinyin: 'hanjiangqu'
          },
          {
            id: 350302,
            code: 350302,
            name: '城厢区',
            childNode: null,
            level: 2,
            parentNode: 350300,
            identification: null,
            isHot: null,
            pinyin: 'chengxiangqu'
          }
        ],
        pinyin: 'putianshi',
        level: 1
      },
      {
        name: '三明市',
        code: '350400',
        children: [
          {
            id: 350421,
            code: 350421,
            name: '明溪县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'mingxixian'
          },
          {
            id: 350423,
            code: 350423,
            name: '清流县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'qingliuxian'
          },
          {
            id: 350481,
            code: 350481,
            name: '永安市',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'yonganshi'
          },
          {
            id: 350403,
            code: 350403,
            name: '三元区',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'sanyuanqu'
          },
          {
            id: 350402,
            code: 350402,
            name: '梅列区',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'meiliequ'
          },
          {
            id: 350429,
            code: 350429,
            name: '泰宁县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'tainingxian'
          },
          {
            id: 350428,
            code: 350428,
            name: '将乐县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'jianglexian'
          },
          {
            id: 350430,
            code: 350430,
            name: '建宁县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'jianningxian'
          },
          {
            id: 350425,
            code: 350425,
            name: '大田县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'datianxian'
          },
          {
            id: 350424,
            code: 350424,
            name: '宁化县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'ninghuaxian'
          },
          {
            id: 350427,
            code: 350427,
            name: '沙县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'shaxian'
          },
          {
            id: 350426,
            code: 350426,
            name: '尤溪县',
            childNode: null,
            level: 2,
            parentNode: 350400,
            identification: null,
            isHot: null,
            pinyin: 'youxixian'
          }
        ],
        pinyin: 'sanmingshi',
        level: 1
      },
      {
        name: '泉州市',
        code: '350500',
        children: [
          {
            id: 350581,
            code: 350581,
            name: '石狮市',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'shishishi'
          },
          {
            id: 350583,
            code: 350583,
            name: '南安市',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'nananshi'
          },
          {
            id: 350503,
            code: 350503,
            name: '丰泽区',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'fengzequ'
          },
          {
            id: 350582,
            code: 350582,
            name: '晋江市',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'jinjiangshi'
          },
          {
            id: 350502,
            code: 350502,
            name: '鲤城区',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'lichengqu'
          },
          {
            id: 350525,
            code: 350525,
            name: '永春县',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'yongchunxian'
          },
          {
            id: 350524,
            code: 350524,
            name: '安溪县',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'anxixian'
          },
          {
            id: 350526,
            code: 350526,
            name: '德化县',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'dehuaxian'
          },
          {
            id: 350521,
            code: 350521,
            name: '惠安县',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'huianxian'
          },
          {
            id: 350505,
            code: 350505,
            name: '泉港区',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'quangangqu'
          },
          {
            id: 350504,
            code: 350504,
            name: '洛江区',
            childNode: null,
            level: 2,
            parentNode: 350500,
            identification: null,
            isHot: null,
            pinyin: 'luojiangqu'
          }
        ],
        pinyin: 'quanzhoushi',
        level: 1
      },
      {
        name: '漳州市',
        code: '350600',
        children: [
          {
            id: 350629,
            code: 350629,
            name: '华安县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'huaanxian'
          },
          {
            id: 350628,
            code: 350628,
            name: '平和县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'pinghexian'
          },
          {
            id: 350625,
            code: 350625,
            name: '长泰县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'changtaixian'
          },
          {
            id: 350624,
            code: 350624,
            name: '诏安县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'zhaoanxian'
          },
          {
            id: 350627,
            code: 350627,
            name: '南靖县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'nanjingxian'
          },
          {
            id: 350626,
            code: 350626,
            name: '东山县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'dongshanxian'
          },
          {
            id: 350623,
            code: 350623,
            name: '漳浦县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'zhangpuxian'
          },
          {
            id: 350622,
            code: 350622,
            name: '云霄县',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'yunxiaoxian'
          },
          {
            id: 350681,
            code: 350681,
            name: '龙海市',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'longhaishi'
          },
          {
            id: 350603,
            code: 350603,
            name: '龙文区',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'longwenqu'
          },
          {
            id: 350602,
            code: 350602,
            name: '芗城区',
            childNode: null,
            level: 2,
            parentNode: 350600,
            identification: null,
            isHot: null,
            pinyin: 'xiangchengqu'
          }
        ],
        pinyin: 'zhangzhoushi',
        level: 1
      },
      {
        name: '南平市',
        code: '350700',
        children: [
          {
            id: 350725,
            code: 350725,
            name: '政和县',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'zhenghexian'
          },
          {
            id: 350724,
            code: 350724,
            name: '松溪县',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'songxixian'
          },
          {
            id: 350721,
            code: 350721,
            name: '顺昌县',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'shunchangxian'
          },
          {
            id: 350723,
            code: 350723,
            name: '光泽县',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'guangzexian'
          },
          {
            id: 350722,
            code: 350722,
            name: '浦城县',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'puchengxian'
          },
          {
            id: 350781,
            code: 350781,
            name: '邵武市',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'shaowushi'
          },
          {
            id: 350783,
            code: 350783,
            name: '建瓯市',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'jianoushi'
          },
          {
            id: 350703,
            code: 350703,
            name: '建阳区',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'jianyangqu'
          },
          {
            id: 350782,
            code: 350782,
            name: '武夷山市',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'wuyishanshi'
          },
          {
            id: 350702,
            code: 350702,
            name: '延平区',
            childNode: null,
            level: 2,
            parentNode: 350700,
            identification: null,
            isHot: null,
            pinyin: 'yanpingqu'
          }
        ],
        pinyin: 'nanpingshi',
        level: 1
      },
      {
        name: '龙岩市',
        code: '350800',
        children: [
          {
            id: 350821,
            code: 350821,
            name: '长汀县',
            childNode: null,
            level: 2,
            parentNode: 350800,
            identification: null,
            isHot: null,
            pinyin: 'changtingxian'
          },
          {
            id: 350823,
            code: 350823,
            name: '上杭县',
            childNode: null,
            level: 2,
            parentNode: 350800,
            identification: null,
            isHot: null,
            pinyin: 'shanghangxian'
          },
          {
            id: 350881,
            code: 350881,
            name: '漳平市',
            childNode: null,
            level: 2,
            parentNode: 350800,
            identification: null,
            isHot: null,
            pinyin: 'zhangpingshi'
          },
          {
            id: 350803,
            code: 350803,
            name: '永定区',
            childNode: null,
            level: 2,
            parentNode: 350800,
            identification: null,
            isHot: null,
            pinyin: 'yongdingqu'
          },
          {
            id: 350802,
            code: 350802,
            name: '新罗区',
            childNode: null,
            level: 2,
            parentNode: 350800,
            identification: null,
            isHot: null,
            pinyin: 'xinluoqu'
          },
          {
            id: 350825,
            code: 350825,
            name: '连城县',
            childNode: null,
            level: 2,
            parentNode: 350800,
            identification: null,
            isHot: null,
            pinyin: 'lianchengxian'
          },
          {
            id: 350824,
            code: 350824,
            name: '武平县',
            childNode: null,
            level: 2,
            parentNode: 350800,
            identification: null,
            isHot: null,
            pinyin: 'wupingxian'
          }
        ],
        pinyin: 'longyanshi',
        level: 1
      },
      {
        name: '宁德市',
        code: '350900',
        children: [
          {
            id: 350981,
            code: 350981,
            name: '福安市',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'fuanshi'
          },
          {
            id: 350982,
            code: 350982,
            name: '福鼎市',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'fudingshi'
          },
          {
            id: 350902,
            code: 350902,
            name: '蕉城区',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'jiaochengqu'
          },
          {
            id: 350925,
            code: 350925,
            name: '周宁县',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'zhouningxian'
          },
          {
            id: 350924,
            code: 350924,
            name: '寿宁县',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'shouningxian'
          },
          {
            id: 350926,
            code: 350926,
            name: '柘荣县',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'zherongxian'
          },
          {
            id: 350921,
            code: 350921,
            name: '霞浦县',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'xiapuxian'
          },
          {
            id: 350923,
            code: 350923,
            name: '屏南县',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'pingnanxian'
          },
          {
            id: 350922,
            code: 350922,
            name: '古田县',
            childNode: null,
            level: 2,
            parentNode: 350900,
            identification: null,
            isHot: null,
            pinyin: 'gutianxian'
          }
        ],
        pinyin: 'ningdeshi',
        level: 1
      }
    ],
    initial: 'F',
    geometry: {
      type: 'Point',
      coordinates: [119.29658670159886, 26.099818113964062]
    },
    level: 0
  },
  {
    name: '江西省',
    pinyin: 'jiangxi',
    code: '360000',
    children: [
      {
        name: '南昌市',
        code: '360100',
        children: [
          {
            id: 360103,
            code: 360103,
            name: '西湖区',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'xihuqu'
          },
          {
            id: 360102,
            code: 360102,
            name: '东湖区',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'donghuqu'
          },
          {
            id: 360112,
            code: 360112,
            name: '新建区',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'xinjianqu'
          },
          {
            id: 360124,
            code: 360124,
            name: '进贤县',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'jinxianxian'
          },
          {
            id: 360111,
            code: 360111,
            name: '青山湖区',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'qingshanhuqu'
          },
          {
            id: 360121,
            code: 360121,
            name: '南昌县',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'nanchangxian'
          },
          {
            id: 360105,
            code: 360105,
            name: '湾里区',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'wanliqu'
          },
          {
            id: 360104,
            code: 360104,
            name: '青云谱区',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'qingyunpuqu'
          },
          {
            id: 360123,
            code: 360123,
            name: '安义县',
            childNode: null,
            level: 2,
            parentNode: 360100,
            identification: null,
            isHot: null,
            pinyin: 'anyixian'
          }
        ],
        pinyin: 'nanchangshi',
        level: 1
      },
      {
        name: '景德镇市',
        code: '360200',
        children: [
          {
            id: 360222,
            code: 360222,
            name: '浮梁县',
            childNode: null,
            level: 2,
            parentNode: 360200,
            identification: null,
            isHot: null,
            pinyin: 'fuliangxian'
          },
          {
            id: 360281,
            code: 360281,
            name: '乐平市',
            childNode: null,
            level: 2,
            parentNode: 360200,
            identification: null,
            isHot: null,
            pinyin: 'lepingshi'
          },
          {
            id: 360203,
            code: 360203,
            name: '珠山区',
            childNode: null,
            level: 2,
            parentNode: 360200,
            identification: null,
            isHot: null,
            pinyin: 'zhushanqu'
          },
          {
            id: 360202,
            code: 360202,
            name: '昌江区',
            childNode: null,
            level: 2,
            parentNode: 360200,
            identification: null,
            isHot: null,
            pinyin: 'changjiangqu'
          }
        ],
        pinyin: 'jingdezhenshi',
        level: 1
      },
      {
        name: '萍乡市',
        code: '360300',
        children: [
          {
            id: 360321,
            code: 360321,
            name: '莲花县',
            childNode: null,
            level: 2,
            parentNode: 360300,
            identification: null,
            isHot: null,
            pinyin: 'lianhuaxian'
          },
          {
            id: 360323,
            code: 360323,
            name: '芦溪县',
            childNode: null,
            level: 2,
            parentNode: 360300,
            identification: null,
            isHot: null,
            pinyin: 'luxixian'
          },
          {
            id: 360322,
            code: 360322,
            name: '上栗县',
            childNode: null,
            level: 2,
            parentNode: 360300,
            identification: null,
            isHot: null,
            pinyin: 'shanglixian'
          },
          {
            id: 360302,
            code: 360302,
            name: '安源区',
            childNode: null,
            level: 2,
            parentNode: 360300,
            identification: null,
            isHot: null,
            pinyin: 'anyuanqu'
          },
          {
            id: 360313,
            code: 360313,
            name: '湘东区',
            childNode: null,
            level: 2,
            parentNode: 360300,
            identification: null,
            isHot: null,
            pinyin: 'xiangdongqu'
          }
        ],
        pinyin: 'pingxiangshi',
        level: 1
      },
      {
        name: '九江市',
        code: '360400',
        children: [
          {
            id: 360423,
            code: 360423,
            name: '武宁县',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'wuningxian'
          },
          {
            id: 360481,
            code: 360481,
            name: '瑞昌市',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'ruichangshi'
          },
          {
            id: 360483,
            code: 360483,
            name: '庐山市',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'lushanshi'
          },
          {
            id: 360482,
            code: 360482,
            name: '共青城市',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'gongqingchengshi'
          },
          {
            id: 360429,
            code: 360429,
            name: '湖口县',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'hukouxian'
          },
          {
            id: 360428,
            code: 360428,
            name: '都昌县',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'douchangxian'
          },
          {
            id: 360430,
            code: 360430,
            name: '彭泽县',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'pengzexian'
          },
          {
            id: 360425,
            code: 360425,
            name: '永修县',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'yongxiuxian'
          },
          {
            id: 360424,
            code: 360424,
            name: '修水县',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'xiushuixian'
          },
          {
            id: 360426,
            code: 360426,
            name: '德安县',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'deanxian'
          },
          {
            id: 360404,
            code: 360404,
            name: '柴桑区',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'chaisangqu'
          },
          {
            id: 360403,
            code: 360403,
            name: '浔阳区',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'xunyangqu'
          },
          {
            id: 360402,
            code: 360402,
            name: '濂溪区',
            childNode: null,
            level: 2,
            parentNode: 360400,
            identification: null,
            isHot: null,
            pinyin: 'lianxiqu'
          }
        ],
        pinyin: 'jiujiangshi',
        level: 1
      },
      {
        name: '新余市',
        code: '360500',
        children: [
          {
            id: 360502,
            code: 360502,
            name: '渝水区',
            childNode: null,
            level: 2,
            parentNode: 360500,
            identification: null,
            isHot: null,
            pinyin: 'yushuiqu'
          },
          {
            id: 360521,
            code: 360521,
            name: '分宜县',
            childNode: null,
            level: 2,
            parentNode: 360500,
            identification: null,
            isHot: null,
            pinyin: 'fenyixian'
          }
        ],
        pinyin: 'xinyushi',
        level: 1
      },
      {
        name: '鹰潭市',
        code: '360600',
        children: [
          {
            id: 360681,
            code: 360681,
            name: '贵溪市',
            childNode: null,
            level: 2,
            parentNode: 360600,
            identification: null,
            isHot: null,
            pinyin: 'guixishi'
          },
          {
            id: 360603,
            code: 360603,
            name: '余江区',
            childNode: null,
            level: 2,
            parentNode: 360600,
            identification: null,
            isHot: null,
            pinyin: 'yujiangqu'
          },
          {
            id: 360602,
            code: 360602,
            name: '月湖区',
            childNode: null,
            level: 2,
            parentNode: 360600,
            identification: null,
            isHot: null,
            pinyin: 'yuehuqu'
          }
        ],
        pinyin: 'yingtanshi',
        level: 1
      },
      {
        name: '赣州市',
        code: '360700',
        children: [
          {
            id: 360704,
            code: 360704,
            name: '赣县区',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'ganxianqu'
          },
          {
            id: 360781,
            code: 360781,
            name: '瑞金市',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'ruijinshi'
          },
          {
            id: 360725,
            code: 360725,
            name: '崇义县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'chongyixian'
          },
          {
            id: 360724,
            code: 360724,
            name: '上犹县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'shangyouxian'
          },
          {
            id: 360727,
            code: 360727,
            name: '龙南县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'longnanxian'
          },
          {
            id: 360726,
            code: 360726,
            name: '安远县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'anyuanxian'
          },
          {
            id: 360723,
            code: 360723,
            name: '大余县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'dayuxian'
          },
          {
            id: 360722,
            code: 360722,
            name: '信丰县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'xinfengxian'
          },
          {
            id: 360733,
            code: 360733,
            name: '会昌县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'huichangxian'
          },
          {
            id: 360732,
            code: 360732,
            name: '兴国县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'xingguoxian'
          },
          {
            id: 360735,
            code: 360735,
            name: '石城县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'shichengxian'
          },
          {
            id: 360703,
            code: 360703,
            name: '南康区',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'nankangqu'
          },
          {
            id: 360734,
            code: 360734,
            name: '寻乌县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'xunwuxian'
          },
          {
            id: 360702,
            code: 360702,
            name: '章贡区',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'zhanggongqu'
          },
          {
            id: 360729,
            code: 360729,
            name: '全南县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'quannanxian'
          },
          {
            id: 360728,
            code: 360728,
            name: '定南县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'dingnanxian'
          },
          {
            id: 360731,
            code: 360731,
            name: '于都县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'yudouxian'
          },
          {
            id: 360730,
            code: 360730,
            name: '宁都县',
            childNode: null,
            level: 2,
            parentNode: 360700,
            identification: null,
            isHot: null,
            pinyin: 'ningdouxian'
          }
        ],
        pinyin: 'ganzhoushi',
        level: 1
      },
      {
        name: '宜春市',
        code: '360800',
        children: [
          {
            id: 360803,
            code: 360803,
            name: '青原区',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'qingyuanqu'
          },
          {
            id: 360802,
            code: 360802,
            name: '吉州区',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'jizhouqu'
          },
          {
            id: 360821,
            code: 360821,
            name: '吉安县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'jianxian'
          },
          {
            id: 360823,
            code: 360823,
            name: '峡江县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'xiajiangxian'
          },
          {
            id: 360822,
            code: 360822,
            name: '吉水县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'jishuixian'
          },
          {
            id: 360881,
            code: 360881,
            name: '井冈山市',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'jinggangshanshi'
          },
          {
            id: 360829,
            code: 360829,
            name: '安福县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'anfuxian'
          },
          {
            id: 360828,
            code: 360828,
            name: '万安县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'wananxian'
          },
          {
            id: 360830,
            code: 360830,
            name: '永新县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'yongxinxian'
          },
          {
            id: 360825,
            code: 360825,
            name: '永丰县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'yongfengxian'
          },
          {
            id: 360824,
            code: 360824,
            name: '新干县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'xinganxian'
          },
          {
            id: 360827,
            code: 360827,
            name: '遂川县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'suichuanxian'
          },
          {
            id: 360826,
            code: 360826,
            name: '泰和县',
            childNode: null,
            level: 2,
            parentNode: 360800,
            identification: null,
            isHot: null,
            pinyin: 'taihexian'
          }
        ],
        pinyin: 'yichunshi',
        level: 1
      },
      {
        name: '上饶市',
        code: '360900',
        children: [
          {
            id: 360981,
            code: 360981,
            name: '丰城市',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'fengchengshi'
          },
          {
            id: 360983,
            code: 360983,
            name: '高安市',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'gaoanshi'
          },
          {
            id: 360982,
            code: 360982,
            name: '樟树市',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'zhangshushi'
          },
          {
            id: 360902,
            code: 360902,
            name: '袁州区',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'yuanzhouqu'
          },
          {
            id: 360925,
            code: 360925,
            name: '靖安县',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'jinganxian'
          },
          {
            id: 360924,
            code: 360924,
            name: '宜丰县',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'yifengxian'
          },
          {
            id: 360926,
            code: 360926,
            name: '铜鼓县',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'tongguxian'
          },
          {
            id: 360921,
            code: 360921,
            name: '奉新县',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'fengxinxian'
          },
          {
            id: 360923,
            code: 360923,
            name: '上高县',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'shanggaoxian'
          },
          {
            id: 360922,
            code: 360922,
            name: '万载县',
            childNode: null,
            level: 2,
            parentNode: 360900,
            identification: null,
            isHot: null,
            pinyin: 'wanzaixian'
          }
        ],
        pinyin: 'shangraoshi',
        level: 1
      },
      {
        name: '吉安市',
        code: '361000',
        children: [
          {
            id: 361028,
            code: 361028,
            name: '资溪县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'zixixian'
          },
          {
            id: 361030,
            code: 361030,
            name: '广昌县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'guangchangxian'
          },
          {
            id: 361025,
            code: 361025,
            name: '乐安县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'leanxian'
          },
          {
            id: 361024,
            code: 361024,
            name: '崇仁县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'chongrenxian'
          },
          {
            id: 361027,
            code: 361027,
            name: '金溪县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'jinxixian'
          },
          {
            id: 361026,
            code: 361026,
            name: '宜黄县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'yihuangxian'
          },
          {
            id: 361021,
            code: 361021,
            name: '南城县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'nanchengxian'
          },
          {
            id: 361023,
            code: 361023,
            name: '南丰县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'nanfengxian'
          },
          {
            id: 361022,
            code: 361022,
            name: '黎川县',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'lichuanxian'
          },
          {
            id: 361003,
            code: 361003,
            name: '东乡区',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'dongxiangqu'
          },
          {
            id: 361002,
            code: 361002,
            name: '临川区',
            childNode: null,
            level: 2,
            parentNode: 361000,
            identification: null,
            isHot: null,
            pinyin: 'linchuanqu'
          }
        ],
        pinyin: 'jianshi',
        level: 1
      },
      {
        name: '抚州市',
        code: '361100',
        children: [
          {
            id: 361125,
            code: 361125,
            name: '横峰县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'hengfengxian'
          },
          {
            id: 361124,
            code: 361124,
            name: '铅山县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'yanshanxian'
          },
          {
            id: 361127,
            code: 361127,
            name: '余干县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'yuganxian'
          },
          {
            id: 361126,
            code: 361126,
            name: '弋阳县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'yiyangxian'
          },
          {
            id: 361121,
            code: 361121,
            name: '上饶县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'shangraoxian'
          },
          {
            id: 361123,
            code: 361123,
            name: '玉山县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'yushanxian'
          },
          {
            id: 361181,
            code: 361181,
            name: '德兴市',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'dexingshi'
          },
          {
            id: 361103,
            code: 361103,
            name: '广丰区',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'guangfengqu'
          },
          {
            id: 361102,
            code: 361102,
            name: '信州区',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'xinzhouqu'
          },
          {
            id: 361129,
            code: 361129,
            name: '万年县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'wannianxian'
          },
          {
            id: 361128,
            code: 361128,
            name: '鄱阳县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'poyangxian'
          },
          {
            id: 361130,
            code: 361130,
            name: '婺源县',
            childNode: null,
            level: 2,
            parentNode: 361100,
            identification: null,
            isHot: null,
            pinyin: 'wuyuanxian'
          }
        ],
        pinyin: 'fuzhoushi',
        level: 1
      }
    ],
    initial: 'J',
    geometry: {
      type: 'Point',
      coordinates: [115.91001467793501, 28.674149716934828]
    },
    level: 0
  },
  {
    name: '山东省',
    pinyin: 'shandong',
    code: '370000',
    children: [
      {
        name: '济南市',
        code: '370100',
        children: [
          {
            id: 370113,
            code: 370113,
            name: '长清区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'changqingqu'
          },
          {
            id: 370112,
            code: 370112,
            name: '历城区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'lichengqu'
          },
          {
            id: 370115,
            code: 370115,
            name: '济阳区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'jiyangqu'
          },
          {
            id: 370114,
            code: 370114,
            name: '章丘区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'zhangqiuqu'
          },
          {
            id: 370124,
            code: 370124,
            name: '平阴县',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'pingyinxian'
          },
          {
            id: 370191,
            code: 370191,
            name: '槐荫一区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinyiqu'
          },
          {
            id: 370126,
            code: 370126,
            name: '商河县',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'shanghexian'
          },
          {
            id: 370196,
            code: 370196,
            name: '槐荫六区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinliuqu'
          },
          {
            id: 370103,
            code: 370103,
            name: '市中区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'shizhongqu'
          },
          {
            id: 370102,
            code: 370102,
            name: '历下区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'lixiaqu'
          },
          {
            id: 370193,
            code: 370193,
            name: '槐荫三区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinsanqu'
          },
          {
            id: 370192,
            code: 370192,
            name: '槐荫二区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinerqu'
          },
          {
            id: 370195,
            code: 370195,
            name: '槐荫五区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinwuqu'
          },
          {
            id: 370194,
            code: 370194,
            name: '槐荫四区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinsiqu'
          },
          {
            id: 370105,
            code: 370105,
            name: '天桥区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'tianqiaoqu'
          },
          {
            id: 370104,
            code: 370104,
            name: '槐荫区',
            childNode: null,
            level: 2,
            parentNode: 370100,
            identification: null,
            isHot: null,
            pinyin: 'huaiyinqu'
          }
        ],
        pinyin: 'jinanshi',
        level: 1
      },
      {
        name: '青岛市',
        code: '370200',
        children: [
          {
            id: 370213,
            code: 370213,
            name: '李沧区',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'licangqu'
          },
          {
            id: 370212,
            code: 370212,
            name: '崂山区',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'laoshanqu'
          },
          {
            id: 370215,
            code: 370215,
            name: '即墨区',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'jimoqu'
          },
          {
            id: 370214,
            code: 370214,
            name: '城阳区',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'chengyangqu'
          },
          {
            id: 370211,
            code: 370211,
            name: '黄岛区',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'huangdaoqu'
          },
          {
            id: 370285,
            code: 370285,
            name: '莱西市',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'laixishi'
          },
          {
            id: 370281,
            code: 370281,
            name: '胶州市',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'jiaozhoushi'
          },
          {
            id: 370283,
            code: 370283,
            name: '平度市',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'pingdushi'
          },
          {
            id: 370203,
            code: 370203,
            name: '市北区',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'shibeiqu'
          },
          {
            id: 370202,
            code: 370202,
            name: '市南区',
            childNode: null,
            level: 2,
            parentNode: 370200,
            identification: null,
            isHot: null,
            pinyin: 'shinanqu'
          }
        ],
        pinyin: 'qingdaoshi',
        level: 1
      },
      {
        name: '淄博市',
        code: '370300',
        children: [
          {
            id: 370321,
            code: 370321,
            name: '桓台县',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'huantaixian'
          },
          {
            id: 370305,
            code: 370305,
            name: '临淄区',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'linziqu'
          },
          {
            id: 370304,
            code: 370304,
            name: '博山区',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'boshanqu'
          },
          {
            id: 370323,
            code: 370323,
            name: '沂源县',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'yiyuanxian'
          },
          {
            id: 370322,
            code: 370322,
            name: '高青县',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'gaoqingxian'
          },
          {
            id: 370306,
            code: 370306,
            name: '周村区',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'zhoucunqu'
          },
          {
            id: 370303,
            code: 370303,
            name: '张店区',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'zhangdianqu'
          },
          {
            id: 370302,
            code: 370302,
            name: '淄川区',
            childNode: null,
            level: 2,
            parentNode: 370300,
            identification: null,
            isHot: null,
            pinyin: 'zichuanqu'
          }
        ],
        pinyin: 'ziboshi',
        level: 1
      },
      {
        name: '枣庄市',
        code: '370400',
        children: [
          {
            id: 370405,
            code: 370405,
            name: '台儿庄区',
            childNode: null,
            level: 2,
            parentNode: 370400,
            identification: null,
            isHot: null,
            pinyin: 'taierzhuangqu'
          },
          {
            id: 370404,
            code: 370404,
            name: '峄城区',
            childNode: null,
            level: 2,
            parentNode: 370400,
            identification: null,
            isHot: null,
            pinyin: 'yichengqu'
          },
          {
            id: 370406,
            code: 370406,
            name: '山亭区',
            childNode: null,
            level: 2,
            parentNode: 370400,
            identification: null,
            isHot: null,
            pinyin: 'shantingqu'
          },
          {
            id: 370481,
            code: 370481,
            name: '滕州市',
            childNode: null,
            level: 2,
            parentNode: 370400,
            identification: null,
            isHot: null,
            pinyin: 'tengzhoushi'
          },
          {
            id: 370403,
            code: 370403,
            name: '薛城区',
            childNode: null,
            level: 2,
            parentNode: 370400,
            identification: null,
            isHot: null,
            pinyin: 'xuechengqu'
          },
          {
            id: 370402,
            code: 370402,
            name: '市中区',
            childNode: null,
            level: 2,
            parentNode: 370400,
            identification: null,
            isHot: null,
            pinyin: 'shizhongqu'
          }
        ],
        pinyin: 'zaozhuangshi',
        level: 1
      },
      {
        name: '东营市',
        code: '370500',
        children: [
          {
            id: 370503,
            code: 370503,
            name: '河口区',
            childNode: null,
            level: 2,
            parentNode: 370500,
            identification: null,
            isHot: null,
            pinyin: 'hekouqu'
          },
          {
            id: 370502,
            code: 370502,
            name: '东营区',
            childNode: null,
            level: 2,
            parentNode: 370500,
            identification: null,
            isHot: null,
            pinyin: 'dongyingqu'
          },
          {
            id: 370505,
            code: 370505,
            name: '垦利区',
            childNode: null,
            level: 2,
            parentNode: 370500,
            identification: null,
            isHot: null,
            pinyin: 'kenliqu'
          },
          {
            id: 370523,
            code: 370523,
            name: '广饶县',
            childNode: null,
            level: 2,
            parentNode: 370500,
            identification: null,
            isHot: null,
            pinyin: 'guangraoxian'
          },
          {
            id: 370522,
            code: 370522,
            name: '利津县',
            childNode: null,
            level: 2,
            parentNode: 370500,
            identification: null,
            isHot: null,
            pinyin: 'lijinxian'
          }
        ],
        pinyin: 'dongyingshi',
        level: 1
      },
      {
        name: '烟台市',
        code: '370600',
        children: [
          {
            id: 370613,
            code: 370613,
            name: '莱山区',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'laishanqu'
          },
          {
            id: 370612,
            code: 370612,
            name: '牟平区',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'mupingqu'
          },
          {
            id: 370611,
            code: 370611,
            name: '福山区',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'fushanqu'
          },
          {
            id: 370685,
            code: 370685,
            name: '招远市',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'zhaoyuanshi'
          },
          {
            id: 370684,
            code: 370684,
            name: '蓬莱市',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'penglaishi'
          },
          {
            id: 370687,
            code: 370687,
            name: '海阳市',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'haiyangshi'
          },
          {
            id: 370686,
            code: 370686,
            name: '栖霞市',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'qixiashi'
          },
          {
            id: 370681,
            code: 370681,
            name: '龙口市',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'longkoushi'
          },
          {
            id: 370683,
            code: 370683,
            name: '莱州市',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'laizhoushi'
          },
          {
            id: 370682,
            code: 370682,
            name: '莱阳市',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'laiyangshi'
          },
          {
            id: 370634,
            code: 370634,
            name: '长岛县',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'changdaoxian'
          },
          {
            id: 370602,
            code: 370602,
            name: '芝罘区',
            childNode: null,
            level: 2,
            parentNode: 370600,
            identification: null,
            isHot: null,
            pinyin: 'zhifuqu'
          }
        ],
        pinyin: 'yantaishi',
        level: 1
      },
      {
        name: '潍坊市',
        code: '370700',
        children: [
          {
            id: 370725,
            code: 370725,
            name: '昌乐县',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'changlexian'
          },
          {
            id: 370724,
            code: 370724,
            name: '临朐县',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'linquxian'
          },
          {
            id: 370785,
            code: 370785,
            name: '高密市',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'gaomishi'
          },
          {
            id: 370705,
            code: 370705,
            name: '奎文区',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'kuiwenqu'
          },
          {
            id: 370784,
            code: 370784,
            name: '安丘市',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'anqiushi'
          },
          {
            id: 370704,
            code: 370704,
            name: '坊子区',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'fangziqu'
          },
          {
            id: 370786,
            code: 370786,
            name: '昌邑市',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'changyishi'
          },
          {
            id: 370781,
            code: 370781,
            name: '青州市',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'qingzhoushi'
          },
          {
            id: 370783,
            code: 370783,
            name: '寿光市',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'shouguangshi'
          },
          {
            id: 370703,
            code: 370703,
            name: '寒亭区',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'hantingqu'
          },
          {
            id: 370782,
            code: 370782,
            name: '诸城市',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'zhuchengshi'
          },
          {
            id: 370702,
            code: 370702,
            name: '潍城区',
            childNode: null,
            level: 2,
            parentNode: 370700,
            identification: null,
            isHot: null,
            pinyin: 'weichengqu'
          }
        ],
        pinyin: 'weifangshi',
        level: 1
      },
      {
        name: '济宁市',
        code: '370800',
        children: [
          {
            id: 370881,
            code: 370881,
            name: '曲阜市',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'qufushi'
          },
          {
            id: 370832,
            code: 370832,
            name: '梁山县',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'liangshanxian'
          },
          {
            id: 370883,
            code: 370883,
            name: '邹城市',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'zouchengshi'
          },
          {
            id: 370829,
            code: 370829,
            name: '嘉祥县',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'jiaxiangxian'
          },
          {
            id: 370828,
            code: 370828,
            name: '金乡县',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'jinxiangxian'
          },
          {
            id: 370812,
            code: 370812,
            name: '兖州区',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'yanzhouqu'
          },
          {
            id: 370831,
            code: 370831,
            name: '泗水县',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'sishuixian'
          },
          {
            id: 370830,
            code: 370830,
            name: '汶上县',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'wenshangxian'
          },
          {
            id: 370827,
            code: 370827,
            name: '鱼台县',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'yutaixian'
          },
          {
            id: 370811,
            code: 370811,
            name: '任城区',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'renchengqu'
          },
          {
            id: 370826,
            code: 370826,
            name: '微山县',
            childNode: null,
            level: 2,
            parentNode: 370800,
            identification: null,
            isHot: null,
            pinyin: 'weishanxian'
          }
        ],
        pinyin: 'jiningshi',
        level: 1
      },
      {
        name: '泰安市',
        code: '370900',
        children: [
          {
            id: 370983,
            code: 370983,
            name: '肥城市',
            childNode: null,
            level: 2,
            parentNode: 370900,
            identification: null,
            isHot: null,
            pinyin: 'feichengshi'
          },
          {
            id: 370982,
            code: 370982,
            name: '新泰市',
            childNode: null,
            level: 2,
            parentNode: 370900,
            identification: null,
            isHot: null,
            pinyin: 'xintaishi'
          },
          {
            id: 370902,
            code: 370902,
            name: '泰山区',
            childNode: null,
            level: 2,
            parentNode: 370900,
            identification: null,
            isHot: null,
            pinyin: 'taishanqu'
          },
          {
            id: 370911,
            code: 370911,
            name: '岱岳区',
            childNode: null,
            level: 2,
            parentNode: 370900,
            identification: null,
            isHot: null,
            pinyin: 'daiyuequ'
          },
          {
            id: 370921,
            code: 370921,
            name: '宁阳县',
            childNode: null,
            level: 2,
            parentNode: 370900,
            identification: null,
            isHot: null,
            pinyin: 'ningyangxian'
          },
          {
            id: 370923,
            code: 370923,
            name: '东平县',
            childNode: null,
            level: 2,
            parentNode: 370900,
            identification: null,
            isHot: null,
            pinyin: 'dongpingxian'
          }
        ],
        pinyin: 'taianshi',
        level: 1
      },
      {
        name: '威海市',
        code: '371000',
        children: [
          {
            id: 371083,
            code: 371083,
            name: '乳山市',
            childNode: null,
            level: 2,
            parentNode: 371000,
            identification: null,
            isHot: null,
            pinyin: 'rushanshi'
          },
          {
            id: 371003,
            code: 371003,
            name: '文登区',
            childNode: null,
            level: 2,
            parentNode: 371000,
            identification: null,
            isHot: null,
            pinyin: 'wendengqu'
          },
          {
            id: 371082,
            code: 371082,
            name: '荣成市',
            childNode: null,
            level: 2,
            parentNode: 371000,
            identification: null,
            isHot: null,
            pinyin: 'rongchengshi'
          },
          {
            id: 371002,
            code: 371002,
            name: '环翠区',
            childNode: null,
            level: 2,
            parentNode: 371000,
            identification: null,
            isHot: null,
            pinyin: 'huancuiqu'
          }
        ],
        pinyin: 'weihaishi',
        level: 1
      },
      {
        name: '日照市',
        code: '371100',
        children: [
          {
            id: 371121,
            code: 371121,
            name: '五莲县',
            childNode: null,
            level: 2,
            parentNode: 371100,
            identification: null,
            isHot: null,
            pinyin: 'wulianxian'
          },
          {
            id: 371122,
            code: 371122,
            name: '莒县',
            childNode: null,
            level: 2,
            parentNode: 371100,
            identification: null,
            isHot: null,
            pinyin: 'juxian'
          },
          {
            id: 371103,
            code: 371103,
            name: '岚山区',
            childNode: null,
            level: 2,
            parentNode: 371100,
            identification: null,
            isHot: null,
            pinyin: 'lanshanqu'
          },
          {
            id: 371102,
            code: 371102,
            name: '东港区',
            childNode: null,
            level: 2,
            parentNode: 371100,
            identification: null,
            isHot: null,
            pinyin: 'donggangqu'
          }
        ],
        pinyin: 'rizhaoshi',
        level: 1
      },
      {
        name: '莱芜市',
        code: '371200',
        children: [],
        pinyin: 'laiwushi',
        level: 1
      },
      {
        name: '临沂市',
        code: '371300',
        children: [
          {
            id: 371302,
            code: 371302,
            name: '兰山区',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'lanshanqu'
          },
          {
            id: 371329,
            code: 371329,
            name: '临沭县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'linshuxian'
          },
          {
            id: 371328,
            code: 371328,
            name: '蒙阴县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'mengyinxian'
          },
          {
            id: 371312,
            code: 371312,
            name: '河东区',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'hedongqu'
          },
          {
            id: 371325,
            code: 371325,
            name: '费县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'feixian'
          },
          {
            id: 371324,
            code: 371324,
            name: '兰陵县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'lanlingxian'
          },
          {
            id: 371327,
            code: 371327,
            name: '莒南县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'junanxian'
          },
          {
            id: 371311,
            code: 371311,
            name: '罗庄区',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'luozhuangqu'
          },
          {
            id: 371326,
            code: 371326,
            name: '平邑县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'pingyixian'
          },
          {
            id: 371321,
            code: 371321,
            name: '沂南县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'yinanxian'
          },
          {
            id: 371323,
            code: 371323,
            name: '沂水县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'yishuixian'
          },
          {
            id: 371322,
            code: 371322,
            name: '郯城县',
            childNode: null,
            level: 2,
            parentNode: 371300,
            identification: null,
            isHot: null,
            pinyin: 'tanchengxian'
          }
        ],
        pinyin: 'linyishi',
        level: 1
      },
      {
        name: '德州市',
        code: '371400',
        children: [
          {
            id: 371428,
            code: 371428,
            name: '武城县',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'wuchengxian'
          },
          {
            id: 371425,
            code: 371425,
            name: '齐河县',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'qihexian'
          },
          {
            id: 371424,
            code: 371424,
            name: '临邑县',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'linyixian'
          },
          {
            id: 371427,
            code: 371427,
            name: '夏津县',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'xiajinxian'
          },
          {
            id: 371426,
            code: 371426,
            name: '平原县',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'pingyuanxian'
          },
          {
            id: 371423,
            code: 371423,
            name: '庆云县',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'qingyunxian'
          },
          {
            id: 371422,
            code: 371422,
            name: '宁津县',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'ningjinxian'
          },
          {
            id: 371481,
            code: 371481,
            name: '乐陵市',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'lelingshi'
          },
          {
            id: 371403,
            code: 371403,
            name: '陵城区',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'lingchengqu'
          },
          {
            id: 371482,
            code: 371482,
            name: '禹城市',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'yuchengshi'
          },
          {
            id: 371402,
            code: 371402,
            name: '德城区',
            childNode: null,
            level: 2,
            parentNode: 371400,
            identification: null,
            isHot: null,
            pinyin: 'dechengqu'
          }
        ],
        pinyin: 'dezhoushi',
        level: 1
      },
      {
        name: '聊城市',
        code: '371500',
        children: [
          {
            id: 371525,
            code: 371525,
            name: '冠县',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'guanxian'
          },
          {
            id: 371524,
            code: 371524,
            name: '东阿县',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'dongexian'
          },
          {
            id: 371526,
            code: 371526,
            name: '高唐县',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'gaotangxian'
          },
          {
            id: 371521,
            code: 371521,
            name: '阳谷县',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'yangguxian'
          },
          {
            id: 371523,
            code: 371523,
            name: '茌平县',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'chipingxian'
          },
          {
            id: 371522,
            code: 371522,
            name: '莘县',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'shenxian'
          },
          {
            id: 371581,
            code: 371581,
            name: '临清市',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'linqingshi'
          },
          {
            id: 371502,
            code: 371502,
            name: '东昌府区',
            childNode: null,
            level: 2,
            parentNode: 371500,
            identification: null,
            isHot: null,
            pinyin: 'dongchangfuqu'
          }
        ],
        pinyin: 'liaochengshi',
        level: 1
      },
      {
        name: '滨州市',
        code: '371600',
        children: [
          {
            id: 371621,
            code: 371621,
            name: '惠民县',
            childNode: null,
            level: 2,
            parentNode: 371600,
            identification: null,
            isHot: null,
            pinyin: 'huiminxian'
          },
          {
            id: 371623,
            code: 371623,
            name: '无棣县',
            childNode: null,
            level: 2,
            parentNode: 371600,
            identification: null,
            isHot: null,
            pinyin: 'wudixian'
          },
          {
            id: 371622,
            code: 371622,
            name: '阳信县',
            childNode: null,
            level: 2,
            parentNode: 371600,
            identification: null,
            isHot: null,
            pinyin: 'yangxinxian'
          },
          {
            id: 371603,
            code: 371603,
            name: '沾化区',
            childNode: null,
            level: 2,
            parentNode: 371600,
            identification: null,
            isHot: null,
            pinyin: 'zhanhuaqu'
          },
          {
            id: 371602,
            code: 371602,
            name: '滨城区',
            childNode: null,
            level: 2,
            parentNode: 371600,
            identification: null,
            isHot: null,
            pinyin: 'binchengqu'
          },
          {
            id: 371625,
            code: 371625,
            name: '博兴县',
            childNode: null,
            level: 2,
            parentNode: 371600,
            identification: null,
            isHot: null,
            pinyin: 'boxingxian'
          },
          {
            id: 371626,
            code: 371626,
            name: '邹平市',
            childNode: null,
            level: 2,
            parentNode: 371600,
            identification: null,
            isHot: null,
            pinyin: 'zoupingshi'
          }
        ],
        pinyin: 'binzhoushi',
        level: 1
      },
      {
        name: '菏泽市',
        code: '371700',
        children: [
          {
            id: 371703,
            code: 371703,
            name: '定陶区',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'dingtaoqu'
          },
          {
            id: 371702,
            code: 371702,
            name: '牡丹区',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'mudanqu'
          },
          {
            id: 371728,
            code: 371728,
            name: '东明县',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'dongmingxian'
          },
          {
            id: 371725,
            code: 371725,
            name: '郓城县',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'yunchengxian'
          },
          {
            id: 371724,
            code: 371724,
            name: '巨野县',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'juyexian'
          },
          {
            id: 371726,
            code: 371726,
            name: '鄄城县',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'juanchengxian'
          },
          {
            id: 371721,
            code: 371721,
            name: '曹县',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'caoxian'
          },
          {
            id: 371723,
            code: 371723,
            name: '成武县',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'chengwuxian'
          },
          {
            id: 371722,
            code: 371722,
            name: '单县',
            childNode: null,
            level: 2,
            parentNode: 371700,
            identification: null,
            isHot: null,
            pinyin: 'danxian'
          }
        ],
        pinyin: 'hezeshi',
        level: 1
      }
    ],
    initial: 'S',
    geometry: {
      type: 'Point',
      coordinates: [117.02058767266881, 36.66825585550151]
    },
    level: 0
  },
  {
    name: '河南省',
    pinyin: 'henan',
    code: '410000',
    children: [
      {
        name: '郑州市',
        code: '410100',
        children: [
          {
            id: 410182,
            code: 410182,
            name: '荥阳市',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'xingyangshi'
          },
          {
            id: 410102,
            code: 410102,
            name: '中原区',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'zhongyuanqu'
          },
          {
            id: 410183,
            code: 410183,
            name: '新密市',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'xinmishi'
          },
          {
            id: 410103,
            code: 410103,
            name: '二七区',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'erqiqu'
          },
          {
            id: 410181,
            code: 410181,
            name: '巩义市',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'gongyishi'
          },
          {
            id: 410108,
            code: 410108,
            name: '惠济区',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'huijiqu'
          },
          {
            id: 410122,
            code: 410122,
            name: '中牟县',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'zhongmuxian'
          },
          {
            id: 410106,
            code: 410106,
            name: '上街区',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'shangjiequ'
          },
          {
            id: 410184,
            code: 410184,
            name: '新郑市',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'xinzhengshi'
          },
          {
            id: 410104,
            code: 410104,
            name: '管城回族区',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'guanchenghuizuqu'
          },
          {
            id: 410185,
            code: 410185,
            name: '登封市',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'dengfengshi'
          },
          {
            id: 410105,
            code: 410105,
            name: '金水区',
            childNode: null,
            level: 2,
            parentNode: 410100,
            identification: null,
            isHot: null,
            pinyin: 'jinshuiqu'
          }
        ],
        pinyin: 'zhengzhoushi',
        level: 1
      },
      {
        name: '开封市',
        code: '410200',
        children: [
          {
            id: 410212,
            code: 410212,
            name: '祥符区',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'xiangfuqu'
          },
          {
            id: 410225,
            code: 410225,
            name: '兰考县',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'lankaoxian'
          },
          {
            id: 410222,
            code: 410222,
            name: '通许县',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'tongxuxian'
          },
          {
            id: 410223,
            code: 410223,
            name: '尉氏县',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'weishixian'
          },
          {
            id: 410204,
            code: 410204,
            name: '鼓楼区',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'gulouqu'
          },
          {
            id: 410221,
            code: 410221,
            name: '杞县',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'qixian'
          },
          {
            id: 410205,
            code: 410205,
            name: '禹王台区',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'yuwangtaiqu'
          },
          {
            id: 410202,
            code: 410202,
            name: '龙亭区',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'longtingqu'
          },
          {
            id: 410203,
            code: 410203,
            name: '顺河回族区',
            childNode: null,
            level: 2,
            parentNode: 410200,
            identification: null,
            isHot: null,
            pinyin: 'shunhehuizuqu'
          }
        ],
        pinyin: 'kaifengshi',
        level: 1
      },
      {
        name: '洛阳市',
        code: '410300',
        children: [
          {
            id: 410311,
            code: 410311,
            name: '洛龙区',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'luolongqu'
          },
          {
            id: 410306,
            code: 410306,
            name: '吉利区',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'jiliqu'
          },
          {
            id: 410304,
            code: 410304,
            name: '瀍河回族区',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'chanhehuizuqu'
          },
          {
            id: 410305,
            code: 410305,
            name: '涧西区',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'jianxiqu'
          },
          {
            id: 410381,
            code: 410381,
            name: '偃师市',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'yanshishi'
          },
          {
            id: 410326,
            code: 410326,
            name: '汝阳县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'ruyangxian'
          },
          {
            id: 410327,
            code: 410327,
            name: '宜阳县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'yiyangxian'
          },
          {
            id: 410324,
            code: 410324,
            name: '栾川县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'luanchuanxian'
          },
          {
            id: 410325,
            code: 410325,
            name: '嵩县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'songxian'
          },
          {
            id: 410322,
            code: 410322,
            name: '孟津县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'mengjinxian'
          },
          {
            id: 410323,
            code: 410323,
            name: '新安县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'xinanxian'
          },
          {
            id: 410302,
            code: 410302,
            name: '老城区',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'laochengqu'
          },
          {
            id: 410303,
            code: 410303,
            name: '西工区',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'xigongqu'
          },
          {
            id: 410328,
            code: 410328,
            name: '洛宁县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'luoningxian'
          },
          {
            id: 410329,
            code: 410329,
            name: '伊川县',
            childNode: null,
            level: 2,
            parentNode: 410300,
            identification: null,
            isHot: null,
            pinyin: 'yichuanxian'
          }
        ],
        pinyin: 'luoyangshi',
        level: 1
      },
      {
        name: '平顶山市',
        code: '410400',
        children: [
          {
            id: 410422,
            code: 410422,
            name: '叶县',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'yexian'
          },
          {
            id: 410423,
            code: 410423,
            name: '鲁山县',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'lushanxian'
          },
          {
            id: 410404,
            code: 410404,
            name: '石龙区',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'shilongqu'
          },
          {
            id: 410421,
            code: 410421,
            name: '宝丰县',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'baofengxian'
          },
          {
            id: 410482,
            code: 410482,
            name: '汝州市',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'ruzhoushi'
          },
          {
            id: 410402,
            code: 410402,
            name: '新华区',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'xinhuaqu'
          },
          {
            id: 410403,
            code: 410403,
            name: '卫东区',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'weidongqu'
          },
          {
            id: 410481,
            code: 410481,
            name: '舞钢市',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'wugangshi'
          },
          {
            id: 410411,
            code: 410411,
            name: '湛河区',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'zhanhequ'
          },
          {
            id: 410425,
            code: 410425,
            name: '郏县',
            childNode: null,
            level: 2,
            parentNode: 410400,
            identification: null,
            isHot: null,
            pinyin: 'jiaxian'
          }
        ],
        pinyin: 'pingdingshanshi',
        level: 1
      },
      {
        name: '安阳市',
        code: '410500',
        children: [
          {
            id: 410502,
            code: 410502,
            name: '文峰区',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'wenfengqu'
          },
          {
            id: 410503,
            code: 410503,
            name: '北关区',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'beiguanqu'
          },
          {
            id: 410581,
            code: 410581,
            name: '林州市',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'linzhoushi'
          },
          {
            id: 410526,
            code: 410526,
            name: '滑县',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'huaxian'
          },
          {
            id: 410527,
            code: 410527,
            name: '内黄县',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'neihuangxian'
          },
          {
            id: 410522,
            code: 410522,
            name: '安阳县',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'anyangxian'
          },
          {
            id: 410506,
            code: 410506,
            name: '龙安区',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'longanqu'
          },
          {
            id: 410523,
            code: 410523,
            name: '汤阴县',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'tangyinxian'
          },
          {
            id: 410505,
            code: 410505,
            name: '殷都区',
            childNode: null,
            level: 2,
            parentNode: 410500,
            identification: null,
            isHot: null,
            pinyin: 'yindouqu'
          }
        ],
        pinyin: 'anyangshi',
        level: 1
      },
      {
        name: '鹤壁市',
        code: '410600',
        children: [
          {
            id: 410611,
            code: 410611,
            name: '淇滨区',
            childNode: null,
            level: 2,
            parentNode: 410600,
            identification: null,
            isHot: null,
            pinyin: 'qibinqu'
          },
          {
            id: 410622,
            code: 410622,
            name: '淇县',
            childNode: null,
            level: 2,
            parentNode: 410600,
            identification: null,
            isHot: null,
            pinyin: 'qixian'
          },
          {
            id: 410621,
            code: 410621,
            name: '浚县',
            childNode: null,
            level: 2,
            parentNode: 410600,
            identification: null,
            isHot: null,
            pinyin: 'junxian'
          },
          {
            id: 410602,
            code: 410602,
            name: '鹤山区',
            childNode: null,
            level: 2,
            parentNode: 410600,
            identification: null,
            isHot: null,
            pinyin: 'heshanqu'
          },
          {
            id: 410603,
            code: 410603,
            name: '山城区',
            childNode: null,
            level: 2,
            parentNode: 410600,
            identification: null,
            isHot: null,
            pinyin: 'shanchengqu'
          }
        ],
        pinyin: 'hebishi',
        level: 1
      },
      {
        name: '新乡市',
        code: '410700',
        children: [
          {
            id: 410726,
            code: 410726,
            name: '延津县',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'yanjinxian'
          },
          {
            id: 410727,
            code: 410727,
            name: '封丘县',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'fengqiuxian'
          },
          {
            id: 410711,
            code: 410711,
            name: '牧野区',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'muyequ'
          },
          {
            id: 410724,
            code: 410724,
            name: '获嘉县',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'huojiaxian'
          },
          {
            id: 410725,
            code: 410725,
            name: '原阳县',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'yuanyangxian'
          },
          {
            id: 410704,
            code: 410704,
            name: '凤泉区',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'fengquanqu'
          },
          {
            id: 410721,
            code: 410721,
            name: '新乡县',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'xinxiangxian'
          },
          {
            id: 410782,
            code: 410782,
            name: '辉县市',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'huixianshi'
          },
          {
            id: 410702,
            code: 410702,
            name: '红旗区',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'hongqiqu'
          },
          {
            id: 410703,
            code: 410703,
            name: '卫滨区',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'weibinqu'
          },
          {
            id: 410781,
            code: 410781,
            name: '卫辉市',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'weihuishi'
          },
          {
            id: 410728,
            code: 410728,
            name: '长垣县',
            childNode: null,
            level: 2,
            parentNode: 410700,
            identification: null,
            isHot: null,
            pinyin: 'changyuanxian'
          }
        ],
        pinyin: 'xinxiangshi',
        level: 1
      },
      {
        name: '焦作市',
        code: '410800',
        children: [
          {
            id: 410822,
            code: 410822,
            name: '博爱县',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'boaixian'
          },
          {
            id: 410823,
            code: 410823,
            name: '武陟县',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'wuzhixian'
          },
          {
            id: 410804,
            code: 410804,
            name: '马村区',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'macunqu'
          },
          {
            id: 410821,
            code: 410821,
            name: '修武县',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'xiuwuxian'
          },
          {
            id: 410882,
            code: 410882,
            name: '沁阳市',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'qinyangshi'
          },
          {
            id: 410802,
            code: 410802,
            name: '解放区',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'jiefangqu'
          },
          {
            id: 410883,
            code: 410883,
            name: '孟州市',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'mengzhoushi'
          },
          {
            id: 410803,
            code: 410803,
            name: '中站区',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'zhongzhanqu'
          },
          {
            id: 410811,
            code: 410811,
            name: '山阳区',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'shanyangqu'
          },
          {
            id: 410825,
            code: 410825,
            name: '温县',
            childNode: null,
            level: 2,
            parentNode: 410800,
            identification: null,
            isHot: null,
            pinyin: 'wenxian'
          }
        ],
        pinyin: 'jiaozuoshi',
        level: 1
      },
      {
        name: '濮阳市',
        code: '410900',
        children: [
          {
            id: 410902,
            code: 410902,
            name: '华龙区',
            childNode: null,
            level: 2,
            parentNode: 410900,
            identification: null,
            isHot: null,
            pinyin: 'hualongqu'
          },
          {
            id: 410928,
            code: 410928,
            name: '濮阳县',
            childNode: null,
            level: 2,
            parentNode: 410900,
            identification: null,
            isHot: null,
            pinyin: 'puyangxian'
          },
          {
            id: 410926,
            code: 410926,
            name: '范县',
            childNode: null,
            level: 2,
            parentNode: 410900,
            identification: null,
            isHot: null,
            pinyin: 'fanxian'
          },
          {
            id: 410927,
            code: 410927,
            name: '台前县',
            childNode: null,
            level: 2,
            parentNode: 410900,
            identification: null,
            isHot: null,
            pinyin: 'taiqianxian'
          },
          {
            id: 410922,
            code: 410922,
            name: '清丰县',
            childNode: null,
            level: 2,
            parentNode: 410900,
            identification: null,
            isHot: null,
            pinyin: 'qingfengxian'
          },
          {
            id: 410923,
            code: 410923,
            name: '南乐县',
            childNode: null,
            level: 2,
            parentNode: 410900,
            identification: null,
            isHot: null,
            pinyin: 'nanlexian'
          }
        ],
        pinyin: 'puyangshi',
        level: 1
      },
      {
        name: '许昌市',
        code: '411000',
        children: [
          {
            id: 411024,
            code: 411024,
            name: '鄢陵县',
            childNode: null,
            level: 2,
            parentNode: 411000,
            identification: null,
            isHot: null,
            pinyin: 'yanlingxian'
          },
          {
            id: 411025,
            code: 411025,
            name: '襄城县',
            childNode: null,
            level: 2,
            parentNode: 411000,
            identification: null,
            isHot: null,
            pinyin: 'xiangchengxian'
          },
          {
            id: 411082,
            code: 411082,
            name: '长葛市',
            childNode: null,
            level: 2,
            parentNode: 411000,
            identification: null,
            isHot: null,
            pinyin: 'changgeshi'
          },
          {
            id: 411002,
            code: 411002,
            name: '魏都区',
            childNode: null,
            level: 2,
            parentNode: 411000,
            identification: null,
            isHot: null,
            pinyin: 'weidouqu'
          },
          {
            id: 411003,
            code: 411003,
            name: '建安区',
            childNode: null,
            level: 2,
            parentNode: 411000,
            identification: null,
            isHot: null,
            pinyin: 'jiananqu'
          },
          {
            id: 411081,
            code: 411081,
            name: '禹州市',
            childNode: null,
            level: 2,
            parentNode: 411000,
            identification: null,
            isHot: null,
            pinyin: 'yuzhoushi'
          }
        ],
        pinyin: 'xuchangshi',
        level: 1
      },
      {
        name: '漯河市',
        code: '411100',
        children: [
          {
            id: 411122,
            code: 411122,
            name: '临颍县',
            childNode: null,
            level: 2,
            parentNode: 411100,
            identification: null,
            isHot: null,
            pinyin: 'linyingxian'
          },
          {
            id: 411104,
            code: 411104,
            name: '召陵区',
            childNode: null,
            level: 2,
            parentNode: 411100,
            identification: null,
            isHot: null,
            pinyin: 'zhaolingqu'
          },
          {
            id: 411121,
            code: 411121,
            name: '舞阳县',
            childNode: null,
            level: 2,
            parentNode: 411100,
            identification: null,
            isHot: null,
            pinyin: 'wuyangxian'
          },
          {
            id: 411102,
            code: 411102,
            name: '源汇区',
            childNode: null,
            level: 2,
            parentNode: 411100,
            identification: null,
            isHot: null,
            pinyin: 'yuanhuiqu'
          },
          {
            id: 411103,
            code: 411103,
            name: '郾城区',
            childNode: null,
            level: 2,
            parentNode: 411100,
            identification: null,
            isHot: null,
            pinyin: 'yanchengqu'
          }
        ],
        pinyin: 'luoheshi',
        level: 1
      }
    ],
    initial: 'H',
    geometry: {
      type: 'Point',
      coordinates: [113.75322100736093, 34.76571169607132]
    },
    level: 0
  },
  {
    name: '湖北省',
    pinyin: 'hubei',
    code: '420000',
    children: [
      {
        name: '武汉市',
        code: '420100',
        children: [
          {
            id: 420102,
            code: 420102,
            name: '江岸区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'jianganqu'
          },
          {
            id: 420103,
            code: 420103,
            name: '江汉区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'jianghanqu'
          },
          {
            id: 420111,
            code: 420111,
            name: '洪山区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'hongshanqu'
          },
          {
            id: 420106,
            code: 420106,
            name: '武昌区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'wuchangqu'
          },
          {
            id: 420107,
            code: 420107,
            name: '青山区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'qingshanqu'
          },
          {
            id: 420104,
            code: 420104,
            name: '硚口区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'qiaokouqu'
          },
          {
            id: 420105,
            code: 420105,
            name: '汉阳区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'hanyangqu'
          },
          {
            id: 420116,
            code: 420116,
            name: '黄陂区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'huangbeiqu'
          },
          {
            id: 420117,
            code: 420117,
            name: '新洲区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'xinzhouqu'
          },
          {
            id: 420114,
            code: 420114,
            name: '蔡甸区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'caidianqu'
          },
          {
            id: 420115,
            code: 420115,
            name: '江夏区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'jiangxiaqu'
          },
          {
            id: 420112,
            code: 420112,
            name: '东西湖区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'dongxihuqu'
          },
          {
            id: 420113,
            code: 420113,
            name: '汉南区',
            childNode: null,
            level: 2,
            parentNode: 420100,
            identification: null,
            isHot: null,
            pinyin: 'hannanqu'
          }
        ],
        pinyin: 'wuhanshi',
        level: 1
      },
      {
        name: '黄石市',
        code: '420200',
        children: [
          {
            id: 420222,
            code: 420222,
            name: '阳新县',
            childNode: null,
            level: 2,
            parentNode: 420200,
            identification: null,
            isHot: null,
            pinyin: 'yangxinxian'
          },
          {
            id: 420204,
            code: 420204,
            name: '下陆区',
            childNode: null,
            level: 2,
            parentNode: 420200,
            identification: null,
            isHot: null,
            pinyin: 'xialuqu'
          },
          {
            id: 420205,
            code: 420205,
            name: '铁山区',
            childNode: null,
            level: 2,
            parentNode: 420200,
            identification: null,
            isHot: null,
            pinyin: 'tieshanqu'
          },
          {
            id: 420202,
            code: 420202,
            name: '黄石港区',
            childNode: null,
            level: 2,
            parentNode: 420200,
            identification: null,
            isHot: null,
            pinyin: 'huangshigangqu'
          },
          {
            id: 420203,
            code: 420203,
            name: '西塞山区',
            childNode: null,
            level: 2,
            parentNode: 420200,
            identification: null,
            isHot: null,
            pinyin: 'xisaishanqu'
          },
          {
            id: 420281,
            code: 420281,
            name: '大冶市',
            childNode: null,
            level: 2,
            parentNode: 420200,
            identification: null,
            isHot: null,
            pinyin: 'dayeshi'
          }
        ],
        pinyin: 'huangshishi',
        level: 1
      },
      {
        name: '十堰市',
        code: '420300',
        children: [
          {
            id: 420324,
            code: 420324,
            name: '竹溪县',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'zhuxixian'
          },
          {
            id: 420325,
            code: 420325,
            name: '房县',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'fangxian'
          },
          {
            id: 420322,
            code: 420322,
            name: '郧西县',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'yunxixian'
          },
          {
            id: 420323,
            code: 420323,
            name: '竹山县',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'zhushanxian'
          },
          {
            id: 420304,
            code: 420304,
            name: '郧阳区',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'yunyangqu'
          },
          {
            id: 420302,
            code: 420302,
            name: '茅箭区',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'maojianqu'
          },
          {
            id: 420303,
            code: 420303,
            name: '张湾区',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'zhangwanqu'
          },
          {
            id: 420381,
            code: 420381,
            name: '丹江口市',
            childNode: null,
            level: 2,
            parentNode: 420300,
            identification: null,
            isHot: null,
            pinyin: 'danjiangkoushi'
          }
        ],
        pinyin: 'shiyanshi',
        level: 1
      },
      {
        name: '荆州市',
        code: '421000',
        children: [
          {
            id: 421024,
            code: 421024,
            name: '江陵县',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'jianglingxian'
          },
          {
            id: 421022,
            code: 421022,
            name: '公安县',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'gonganxian'
          },
          {
            id: 421087,
            code: 421087,
            name: '松滋市',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'songzishi'
          },
          {
            id: 421023,
            code: 421023,
            name: '监利县',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'jianlixian'
          },
          {
            id: 421002,
            code: 421002,
            name: '沙市区',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'shashiqu'
          },
          {
            id: 421083,
            code: 421083,
            name: '洪湖市',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'honghushi'
          },
          {
            id: 421003,
            code: 421003,
            name: '荆州区',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'jingzhouqu'
          },
          {
            id: 421081,
            code: 421081,
            name: '石首市',
            childNode: null,
            level: 2,
            parentNode: 421000,
            identification: null,
            isHot: null,
            pinyin: 'shishoushi'
          }
        ],
        pinyin: 'jingzhoushi',
        level: 1
      },
      {
        name: '宜昌市',
        code: '420500',
        children: [
          {
            id: 420582,
            code: 420582,
            name: '当阳市',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'dangyangshi'
          },
          {
            id: 420583,
            code: 420583,
            name: '枝江市',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'zhijiangshi'
          },
          {
            id: 420581,
            code: 420581,
            name: '宜都市',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'yidushi'
          },
          {
            id: 420526,
            code: 420526,
            name: '兴山县',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'xingshanxian'
          },
          {
            id: 420527,
            code: 420527,
            name: '秭归县',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'ziguixian'
          },
          {
            id: 420525,
            code: 420525,
            name: '远安县',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'yuananxian'
          },
          {
            id: 420502,
            code: 420502,
            name: '西陵区',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'xilingqu'
          },
          {
            id: 420503,
            code: 420503,
            name: '伍家岗区',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'wujiagangqu'
          },
          {
            id: 420528,
            code: 420528,
            name: '长阳土家族自治县',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'changyangtujiazuzizhixian'
          },
          {
            id: 420529,
            code: 420529,
            name: '五峰土家族自治县',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'wufengtujiazuzizhixian'
          },
          {
            id: 420506,
            code: 420506,
            name: '夷陵区',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'yilingqu'
          },
          {
            id: 420504,
            code: 420504,
            name: '点军区',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'dianjunqu'
          },
          {
            id: 420505,
            code: 420505,
            name: '猇亭区',
            childNode: null,
            level: 2,
            parentNode: 420500,
            identification: null,
            isHot: null,
            pinyin: 'xiaotingqu'
          }
        ],
        pinyin: 'yichangshi',
        level: 1
      },
      {
        name: '襄阳市',
        code: '420600',
        children: [
          {
            id: 420626,
            code: 420626,
            name: '保康县',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'baokangxian'
          },
          {
            id: 420624,
            code: 420624,
            name: '南漳县',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'nanzhangxian'
          },
          {
            id: 420625,
            code: 420625,
            name: '谷城县',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'guchengxian'
          },
          {
            id: 420606,
            code: 420606,
            name: '樊城区',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'fanchengqu'
          },
          {
            id: 420607,
            code: 420607,
            name: '襄州区',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'xiangzhouqu'
          },
          {
            id: 420684,
            code: 420684,
            name: '宜城市',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'yichengshi'
          },
          {
            id: 420682,
            code: 420682,
            name: '老河口市',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'laohekoushi'
          },
          {
            id: 420602,
            code: 420602,
            name: '襄城区',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'xiangchengqu'
          },
          {
            id: 420683,
            code: 420683,
            name: '枣阳市',
            childNode: null,
            level: 2,
            parentNode: 420600,
            identification: null,
            isHot: null,
            pinyin: 'zaoyangshi'
          }
        ],
        pinyin: 'xiangyangshi',
        level: 1
      },
      {
        name: '黄冈市',
        code: '421100',
        children: [
          {
            id: 421126,
            code: 421126,
            name: '蕲春县',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'qichunxian'
          },
          {
            id: 421127,
            code: 421127,
            name: '黄梅县',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'huangmeixian'
          },
          {
            id: 421124,
            code: 421124,
            name: '英山县',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'yingshanxian'
          },
          {
            id: 421125,
            code: 421125,
            name: '浠水县',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'xishuixian'
          },
          {
            id: 421122,
            code: 421122,
            name: '红安县',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'honganxian'
          },
          {
            id: 421123,
            code: 421123,
            name: '罗田县',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'luotianxian'
          },
          {
            id: 421121,
            code: 421121,
            name: '团风县',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'tuanfengxian'
          },
          {
            id: 421182,
            code: 421182,
            name: '武穴市',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'wuxueshi'
          },
          {
            id: 421102,
            code: 421102,
            name: '黄州区',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'huangzhouqu'
          },
          {
            id: 421181,
            code: 421181,
            name: '麻城市',
            childNode: null,
            level: 2,
            parentNode: 421100,
            identification: null,
            isHot: null,
            pinyin: 'machengshi'
          }
        ],
        pinyin: 'huanggangshi',
        level: 1
      },
      {
        name: '荆门市',
        code: '421200',
        children: [
          {
            id: 421222,
            code: 421222,
            name: '通城县',
            childNode: null,
            level: 2,
            parentNode: 421200,
            identification: null,
            isHot: null,
            pinyin: 'tongchengxian'
          },
          {
            id: 421223,
            code: 421223,
            name: '崇阳县',
            childNode: null,
            level: 2,
            parentNode: 421200,
            identification: null,
            isHot: null,
            pinyin: 'chongyangxian'
          },
          {
            id: 421221,
            code: 421221,
            name: '嘉鱼县',
            childNode: null,
            level: 2,
            parentNode: 421200,
            identification: null,
            isHot: null,
            pinyin: 'jiayuxian'
          },
          {
            id: 421202,
            code: 421202,
            name: '咸安区',
            childNode: null,
            level: 2,
            parentNode: 421200,
            identification: null,
            isHot: null,
            pinyin: 'xiananqu'
          },
          {
            id: 421281,
            code: 421281,
            name: '赤壁市',
            childNode: null,
            level: 2,
            parentNode: 421200,
            identification: null,
            isHot: null,
            pinyin: 'chibishi'
          },
          {
            id: 421224,
            code: 421224,
            name: '通山县',
            childNode: null,
            level: 2,
            parentNode: 421200,
            identification: null,
            isHot: null,
            pinyin: 'tongshanxian'
          }
        ],
        pinyin: 'jingmenshi',
        level: 1
      },
      {
        name: '咸宁市',
        code: '421300',
        children: [
          {
            id: 421303,
            code: 421303,
            name: '曾都区',
            childNode: null,
            level: 2,
            parentNode: 421300,
            identification: null,
            isHot: null,
            pinyin: 'cengdouqu'
          },
          {
            id: 421381,
            code: 421381,
            name: '广水市',
            childNode: null,
            level: 2,
            parentNode: 421300,
            identification: null,
            isHot: null,
            pinyin: 'guangshuishi'
          },
          {
            id: 421321,
            code: 421321,
            name: '随县',
            childNode: null,
            level: 2,
            parentNode: 421300,
            identification: null,
            isHot: null,
            pinyin: 'suixian'
          }
        ],
        pinyin: 'xianningshi',
        level: 1
      },
      {
        name: '孝感市',
        code: '421400',
        children: [],
        pinyin: 'xiaoganshi',
        level: 1
      },
      {
        name: '随州市',
        code: '421300',
        children: [
          {
            id: 421303,
            code: 421303,
            name: '曾都区',
            childNode: null,
            level: 2,
            parentNode: 421300,
            identification: null,
            isHot: null,
            pinyin: 'cengdouqu'
          },
          {
            id: 421381,
            code: 421381,
            name: '广水市',
            childNode: null,
            level: 2,
            parentNode: 421300,
            identification: null,
            isHot: null,
            pinyin: 'guangshuishi'
          },
          {
            id: 421321,
            code: 421321,
            name: '随县',
            childNode: null,
            level: 2,
            parentNode: 421300,
            identification: null,
            isHot: null,
            pinyin: 'suixian'
          }
        ],
        pinyin: 'suizhoushi',
        level: 1
      }
    ],
    initial: 'H',
    geometry: {
      type: 'Point',
      coordinates: [114.34234086448247, 30.54539260186849]
    },
    level: 0
  },
  {
    name: '湖南省',
    pinyin: 'hunan',
    code: '430000',
    children: [
      {
        name: '长沙市',
        code: '430100',
        children: [
          {
            id: 430182,
            code: 430182,
            name: '宁乡市',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'ningxiangshi'
          },
          {
            id: 430102,
            code: 430102,
            name: '芙蓉区',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'furongqu'
          },
          {
            id: 430103,
            code: 430103,
            name: '天心区',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'tianxinqu'
          },
          {
            id: 430181,
            code: 430181,
            name: '浏阳市',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'liuyangshi'
          },
          {
            id: 430112,
            code: 430112,
            name: '望城区',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'wangchengqu'
          },
          {
            id: 430111,
            code: 430111,
            name: '雨花区',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'yuhuaqu'
          },
          {
            id: 430104,
            code: 430104,
            name: '岳麓区',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'yueluqu'
          },
          {
            id: 430121,
            code: 430121,
            name: '长沙县',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'changshaxian'
          },
          {
            id: 430105,
            code: 430105,
            name: '开福区',
            childNode: null,
            level: 2,
            parentNode: 430100,
            identification: null,
            isHot: null,
            pinyin: 'kaifuqu'
          }
        ],
        pinyin: 'changshashi',
        level: 1
      },
      {
        name: '株洲市',
        code: '430200',
        children: [
          {
            id: 430211,
            code: 430211,
            name: '天元区',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'tianyuanqu'
          },
          {
            id: 430224,
            code: 430224,
            name: '茶陵县',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'chalingxian'
          },
          {
            id: 430225,
            code: 430225,
            name: '炎陵县',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'yanlingxian'
          },
          {
            id: 430223,
            code: 430223,
            name: '攸县',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'youxian'
          },
          {
            id: 430204,
            code: 430204,
            name: '石峰区',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'shifengqu'
          },
          {
            id: 430221,
            code: 430221,
            name: '渌口区',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'lukouqu'
          },
          {
            id: 430202,
            code: 430202,
            name: '荷塘区',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'hetangqu'
          },
          {
            id: 430203,
            code: 430203,
            name: '芦淞区',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'lusongqu'
          },
          {
            id: 430281,
            code: 430281,
            name: '醴陵市',
            childNode: null,
            level: 2,
            parentNode: 430200,
            identification: null,
            isHot: null,
            pinyin: 'lilingshi'
          }
        ],
        pinyin: 'zhuzhoushi',
        level: 1
      },
      {
        name: '湘潭市',
        code: '430300',
        children: [
          {
            id: 430304,
            code: 430304,
            name: '岳塘区',
            childNode: null,
            level: 2,
            parentNode: 430300,
            identification: null,
            isHot: null,
            pinyin: 'yuetangqu'
          },
          {
            id: 430321,
            code: 430321,
            name: '湘潭县',
            childNode: null,
            level: 2,
            parentNode: 430300,
            identification: null,
            isHot: null,
            pinyin: 'xiangtanxian'
          },
          {
            id: 430382,
            code: 430382,
            name: '韶山市',
            childNode: null,
            level: 2,
            parentNode: 430300,
            identification: null,
            isHot: null,
            pinyin: 'shaoshanshi'
          },
          {
            id: 430302,
            code: 430302,
            name: '雨湖区',
            childNode: null,
            level: 2,
            parentNode: 430300,
            identification: null,
            isHot: null,
            pinyin: 'yuhuqu'
          },
          {
            id: 430381,
            code: 430381,
            name: '湘乡市',
            childNode: null,
            level: 2,
            parentNode: 430300,
            identification: null,
            isHot: null,
            pinyin: 'xiangxiangshi'
          }
        ],
        pinyin: 'xiangtanshi',
        level: 1
      },
      {
        name: '衡阳市',
        code: '430400',
        children: [
          {
            id: 430422,
            code: 430422,
            name: '衡南县',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'hengnanxian'
          },
          {
            id: 430406,
            code: 430406,
            name: '雁峰区',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'yanfengqu'
          },
          {
            id: 430423,
            code: 430423,
            name: '衡山县',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'hengshanxian'
          },
          {
            id: 430407,
            code: 430407,
            name: '石鼓区',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'shiguqu'
          },
          {
            id: 430421,
            code: 430421,
            name: '衡阳县',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'hengyangxian'
          },
          {
            id: 430405,
            code: 430405,
            name: '珠晖区',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'zhuhuiqu'
          },
          {
            id: 430482,
            code: 430482,
            name: '常宁市',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'changningshi'
          },
          {
            id: 430481,
            code: 430481,
            name: '耒阳市',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'leiyangshi'
          },
          {
            id: 430412,
            code: 430412,
            name: '南岳区',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'nanyuequ'
          },
          {
            id: 430426,
            code: 430426,
            name: '祁东县',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'qidongxian'
          },
          {
            id: 430424,
            code: 430424,
            name: '衡东县',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'hengdongxian'
          },
          {
            id: 430408,
            code: 430408,
            name: '蒸湘区',
            childNode: null,
            level: 2,
            parentNode: 430400,
            identification: null,
            isHot: null,
            pinyin: 'zhengxiangqu'
          }
        ],
        pinyin: 'hengyangshi',
        level: 1
      },
      {
        name: '邵阳市',
        code: '430500',
        children: [
          {
            id: 430502,
            code: 430502,
            name: '双清区',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'shuangqingqu'
          },
          {
            id: 430503,
            code: 430503,
            name: '大祥区',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'daxiangqu'
          },
          {
            id: 430581,
            code: 430581,
            name: '武冈市',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'wugangshi'
          },
          {
            id: 430528,
            code: 430528,
            name: '新宁县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'xinningxian'
          },
          {
            id: 430529,
            code: 430529,
            name: '城步苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'chengbumiaozuzizhixian'
          },
          {
            id: 430527,
            code: 430527,
            name: '绥宁县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'suiningxian'
          },
          {
            id: 430511,
            code: 430511,
            name: '北塔区',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'beitaqu'
          },
          {
            id: 430524,
            code: 430524,
            name: '隆回县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'longhuixian'
          },
          {
            id: 430525,
            code: 430525,
            name: '洞口县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'dongkouxian'
          },
          {
            id: 430522,
            code: 430522,
            name: '新邵县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'xinshaoxian'
          },
          {
            id: 430523,
            code: 430523,
            name: '邵阳县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'shaoyangxian'
          },
          {
            id: 430521,
            code: 430521,
            name: '邵东县',
            childNode: null,
            level: 2,
            parentNode: 430500,
            identification: null,
            isHot: null,
            pinyin: 'shaodongxian'
          }
        ],
        pinyin: 'shaoyangshi',
        level: 1
      },
      {
        name: '岳阳市',
        code: '430600',
        children: [
          {
            id: 430626,
            code: 430626,
            name: '平江县',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'pingjiangxian'
          },
          {
            id: 430611,
            code: 430611,
            name: '君山区',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'junshanqu'
          },
          {
            id: 430624,
            code: 430624,
            name: '湘阴县',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'xiangyinxian'
          },
          {
            id: 430623,
            code: 430623,
            name: '华容县',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'huarongxian'
          },
          {
            id: 430621,
            code: 430621,
            name: '岳阳县',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'yueyangxian'
          },
          {
            id: 430682,
            code: 430682,
            name: '临湘市',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'linxiangshi'
          },
          {
            id: 430602,
            code: 430602,
            name: '岳阳楼区',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'yueyanglouqu'
          },
          {
            id: 430603,
            code: 430603,
            name: '云溪区',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'yunxiqu'
          },
          {
            id: 430681,
            code: 430681,
            name: '汨罗市',
            childNode: null,
            level: 2,
            parentNode: 430600,
            identification: null,
            isHot: null,
            pinyin: 'miluoshi'
          }
        ],
        pinyin: 'yueyangshi',
        level: 1
      },
      {
        name: '常德市',
        code: '430700',
        children: [
          {
            id: 430726,
            code: 430726,
            name: '石门县',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'shimenxian'
          },
          {
            id: 430724,
            code: 430724,
            name: '临澧县',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'linlixian'
          },
          {
            id: 430725,
            code: 430725,
            name: '桃源县',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'taoyuanxian'
          },
          {
            id: 430722,
            code: 430722,
            name: '汉寿县',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'hanshouxian'
          },
          {
            id: 430723,
            code: 430723,
            name: '澧县',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'lixian'
          },
          {
            id: 430721,
            code: 430721,
            name: '安乡县',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'anxiangxian'
          },
          {
            id: 430702,
            code: 430702,
            name: '武陵区',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'wulingqu'
          },
          {
            id: 430703,
            code: 430703,
            name: '鼎城区',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'dingchengqu'
          },
          {
            id: 430781,
            code: 430781,
            name: '津市市',
            childNode: null,
            level: 2,
            parentNode: 430700,
            identification: null,
            isHot: null,
            pinyin: 'jinshishi'
          }
        ],
        pinyin: 'changdeshi',
        level: 1
      },
      {
        name: '张家界市',
        code: '430800',
        children: [
          {
            id: 430822,
            code: 430822,
            name: '桑植县',
            childNode: null,
            level: 2,
            parentNode: 430800,
            identification: null,
            isHot: null,
            pinyin: 'sangzhixian'
          },
          {
            id: 430821,
            code: 430821,
            name: '慈利县',
            childNode: null,
            level: 2,
            parentNode: 430800,
            identification: null,
            isHot: null,
            pinyin: 'cilixian'
          },
          {
            id: 430802,
            code: 430802,
            name: '永定区',
            childNode: null,
            level: 2,
            parentNode: 430800,
            identification: null,
            isHot: null,
            pinyin: 'yongdingqu'
          },
          {
            id: 430811,
            code: 430811,
            name: '武陵源区',
            childNode: null,
            level: 2,
            parentNode: 430800,
            identification: null,
            isHot: null,
            pinyin: 'wulingyuanqu'
          }
        ],
        pinyin: 'zhangjiajieshi',
        level: 1
      },
      {
        name: '益阳市',
        code: '430900',
        children: [
          {
            id: 430902,
            code: 430902,
            name: '资阳区',
            childNode: null,
            level: 2,
            parentNode: 430900,
            identification: null,
            isHot: null,
            pinyin: 'ziyangqu'
          },
          {
            id: 430903,
            code: 430903,
            name: '赫山区',
            childNode: null,
            level: 2,
            parentNode: 430900,
            identification: null,
            isHot: null,
            pinyin: 'heshanqu'
          },
          {
            id: 430981,
            code: 430981,
            name: '沅江市',
            childNode: null,
            level: 2,
            parentNode: 430900,
            identification: null,
            isHot: null,
            pinyin: 'yuanjiangshi'
          },
          {
            id: 430922,
            code: 430922,
            name: '桃江县',
            childNode: null,
            level: 2,
            parentNode: 430900,
            identification: null,
            isHot: null,
            pinyin: 'taojiangxian'
          },
          {
            id: 430923,
            code: 430923,
            name: '安化县',
            childNode: null,
            level: 2,
            parentNode: 430900,
            identification: null,
            isHot: null,
            pinyin: 'anhuaxian'
          },
          {
            id: 430921,
            code: 430921,
            name: '南县',
            childNode: null,
            level: 2,
            parentNode: 430900,
            identification: null,
            isHot: null,
            pinyin: 'nanxian'
          }
        ],
        pinyin: 'yiyangshi',
        level: 1
      },
      {
        name: '郴州市',
        code: '431000',
        children: [
          {
            id: 431028,
            code: 431028,
            name: '安仁县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'anrenxian'
          },
          {
            id: 431026,
            code: 431026,
            name: '汝城县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'ruchengxian'
          },
          {
            id: 431027,
            code: 431027,
            name: '桂东县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'guidongxian'
          },
          {
            id: 431024,
            code: 431024,
            name: '嘉禾县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'jiahexian'
          },
          {
            id: 431025,
            code: 431025,
            name: '临武县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'linwuxian'
          },
          {
            id: 431022,
            code: 431022,
            name: '宜章县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'yizhangxian'
          },
          {
            id: 431023,
            code: 431023,
            name: '永兴县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'yongxingxian'
          },
          {
            id: 431021,
            code: 431021,
            name: '桂阳县',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'guiyangxian'
          },
          {
            id: 431002,
            code: 431002,
            name: '北湖区',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'beihuqu'
          },
          {
            id: 431003,
            code: 431003,
            name: '苏仙区',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'suxianqu'
          },
          {
            id: 431081,
            code: 431081,
            name: '资兴市',
            childNode: null,
            level: 2,
            parentNode: 431000,
            identification: null,
            isHot: null,
            pinyin: 'zixingshi'
          }
        ],
        pinyin: 'chenzhoushi',
        level: 1
      },
      {
        name: '永州市',
        code: '431100',
        children: [
          {
            id: 431126,
            code: 431126,
            name: '宁远县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'ningyuanxian'
          },
          {
            id: 431127,
            code: 431127,
            name: '蓝山县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'lanshanxian'
          },
          {
            id: 431124,
            code: 431124,
            name: '道县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'daoxian'
          },
          {
            id: 431125,
            code: 431125,
            name: '江永县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'jiangyongxian'
          },
          {
            id: 431122,
            code: 431122,
            name: '东安县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'donganxian'
          },
          {
            id: 431123,
            code: 431123,
            name: '双牌县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'shuangpaixian'
          },
          {
            id: 431121,
            code: 431121,
            name: '祁阳县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'qiyangxian'
          },
          {
            id: 431102,
            code: 431102,
            name: '零陵区',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'linglingqu'
          },
          {
            id: 431103,
            code: 431103,
            name: '冷水滩区',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'lengshuitanqu'
          },
          {
            id: 431128,
            code: 431128,
            name: '新田县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'xintianxian'
          },
          {
            id: 431129,
            code: 431129,
            name: '江华瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 431100,
            identification: null,
            isHot: null,
            pinyin: 'jianghuayaozuzizhixian'
          }
        ],
        pinyin: 'yongzhoushi',
        level: 1
      },
      {
        name: '怀化市',
        code: '431200',
        children: [
          {
            id: 431222,
            code: 431222,
            name: '沅陵县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'yuanlingxian'
          },
          {
            id: 431223,
            code: 431223,
            name: '辰溪县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'chenxixian'
          },
          {
            id: 431221,
            code: 431221,
            name: '中方县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'zhongfangxian'
          },
          {
            id: 431202,
            code: 431202,
            name: '鹤城区',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'hechengqu'
          },
          {
            id: 431281,
            code: 431281,
            name: '洪江市',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'hongjiangshi'
          },
          {
            id: 431230,
            code: 431230,
            name: '通道侗族自治县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'tongdaodongzuzizhixian'
          },
          {
            id: 431228,
            code: 431228,
            name: '芷江侗族自治县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'zhijiangdongzuzizhixian'
          },
          {
            id: 431229,
            code: 431229,
            name: '靖州苗族侗族自治县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'jingzhoumiaozudongzuzizhixian'
          },
          {
            id: 431226,
            code: 431226,
            name: '麻阳苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'mayangmiaozuzizhixian'
          },
          {
            id: 431227,
            code: 431227,
            name: '新晃侗族自治县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'xinhuangdongzuzizhixian'
          },
          {
            id: 431224,
            code: 431224,
            name: '溆浦县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'xupuxian'
          },
          {
            id: 431225,
            code: 431225,
            name: '会同县',
            childNode: null,
            level: 2,
            parentNode: 431200,
            identification: null,
            isHot: null,
            pinyin: 'huitongxian'
          }
        ],
        pinyin: 'huaihuashi',
        level: 1
      },
      {
        name: '娄底市',
        code: '431300',
        children: [
          {
            id: 431382,
            code: 431382,
            name: '涟源市',
            childNode: null,
            level: 2,
            parentNode: 431300,
            identification: null,
            isHot: null,
            pinyin: 'lianyuanshi'
          },
          {
            id: 431302,
            code: 431302,
            name: '娄星区',
            childNode: null,
            level: 2,
            parentNode: 431300,
            identification: null,
            isHot: null,
            pinyin: 'louxingqu'
          },
          {
            id: 431381,
            code: 431381,
            name: '冷水江市',
            childNode: null,
            level: 2,
            parentNode: 431300,
            identification: null,
            isHot: null,
            pinyin: 'lengshuijiangshi'
          },
          {
            id: 431322,
            code: 431322,
            name: '新化县',
            childNode: null,
            level: 2,
            parentNode: 431300,
            identification: null,
            isHot: null,
            pinyin: 'xinhuaxian'
          },
          {
            id: 431321,
            code: 431321,
            name: '双峰县',
            childNode: null,
            level: 2,
            parentNode: 431300,
            identification: null,
            isHot: null,
            pinyin: 'shuangfengxian'
          }
        ],
        pinyin: 'loudishi',
        level: 1
      },
      {
        name: '湘西土家族苗族自治州',
        code: '431400',
        children: [],
        pinyin: 'xiangxitujiazumiaozuzizhizhou',
        level: 1
      }
    ],
    initial: 'H',
    geometry: {
      type: 'Point',
      coordinates: [112.98337606496642, 28.112628979699224]
    },
    level: 0
  },
  {
    name: '广东省',
    pinyin: 'guangdong',
    code: '440000',
    children: [
      {
        name: '广州市',
        code: '440100',
        children: [
          {
            id: 440118,
            code: 440118,
            name: '增城区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'zengchengqu'
          },
          {
            id: 440103,
            code: 440103,
            name: '荔湾区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'liwanqu'
          },
          {
            id: 440117,
            code: 440117,
            name: '从化区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'conghuaqu'
          },
          {
            id: 440114,
            code: 440114,
            name: '花都区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'huadouqu'
          },
          {
            id: 440115,
            code: 440115,
            name: '南沙区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'nanshaqu'
          },
          {
            id: 440112,
            code: 440112,
            name: '黄埔区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'huangpuqu'
          },
          {
            id: 440113,
            code: 440113,
            name: '番禺区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'panyuqu'
          },
          {
            id: 440111,
            code: 440111,
            name: '白云区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'baiyunqu'
          },
          {
            id: 440106,
            code: 440106,
            name: '天河区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'tianhequ'
          },
          {
            id: 440104,
            code: 440104,
            name: '越秀区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'yuexiuqu'
          },
          {
            id: 440105,
            code: 440105,
            name: '海珠区',
            childNode: null,
            level: 2,
            parentNode: 440100,
            identification: null,
            isHot: null,
            pinyin: 'haizhuqu'
          }
        ],
        pinyin: 'guangzhoushi',
        level: 1
      },
      {
        name: '韶关市',
        code: '440200',
        children: [
          {
            id: 440229,
            code: 440229,
            name: '翁源县',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'wengyuanxian'
          },
          {
            id: 440224,
            code: 440224,
            name: '仁化县',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'renhuaxian'
          },
          {
            id: 440222,
            code: 440222,
            name: '始兴县',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'shixingxian'
          },
          {
            id: 440204,
            code: 440204,
            name: '浈江区',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'zhenjiangqu'
          },
          {
            id: 440205,
            code: 440205,
            name: '曲江区',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'qujiangqu'
          },
          {
            id: 440282,
            code: 440282,
            name: '南雄市',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'nanxiongshi'
          },
          {
            id: 440203,
            code: 440203,
            name: '武江区',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'wujiangqu'
          },
          {
            id: 440232,
            code: 440232,
            name: '乳源瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'ruyuanyaozuzizhixian'
          },
          {
            id: 440281,
            code: 440281,
            name: '乐昌市',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'lechangshi'
          },
          {
            id: 440233,
            code: 440233,
            name: '新丰县',
            childNode: null,
            level: 2,
            parentNode: 440200,
            identification: null,
            isHot: null,
            pinyin: 'xinfengxian'
          }
        ],
        pinyin: 'shaoguanshi',
        level: 1
      },
      {
        name: '深圳市',
        code: '440300',
        children: [
          {
            id: 440310,
            code: 440310,
            name: '坪山区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'pingshanqu'
          },
          {
            id: 440311,
            code: 440311,
            name: '光明区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'guangmingqu'
          },
          {
            id: 440308,
            code: 440308,
            name: '盐田区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'yantianqu'
          },
          {
            id: 440309,
            code: 440309,
            name: '龙华区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'longhuaqu'
          },
          {
            id: 440306,
            code: 440306,
            name: '宝安区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'baoanqu'
          },
          {
            id: 440307,
            code: 440307,
            name: '龙岗区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'longgangqu'
          },
          {
            id: 440304,
            code: 440304,
            name: '福田区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'futianqu'
          },
          {
            id: 440305,
            code: 440305,
            name: '南山区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'nanshanqu'
          },
          {
            id: 440303,
            code: 440303,
            name: '罗湖区',
            childNode: null,
            level: 2,
            parentNode: 440300,
            identification: null,
            isHot: null,
            pinyin: 'luohuqu'
          }
        ],
        pinyin: 'shenzhenshi',
        level: 1
      },
      {
        name: '珠海市',
        code: '440400',
        children: [
          {
            id: 440404,
            code: 440404,
            name: '金湾区',
            childNode: null,
            level: 2,
            parentNode: 440400,
            identification: null,
            isHot: null,
            pinyin: 'jinwanqu'
          },
          {
            id: 440499,
            code: 440499,
            name: '香洲区',
            childNode: null,
            level: 2,
            parentNode: 440400,
            identification: null,
            isHot: null,
            pinyin: 'xiangzhouqu'
          },
          {
            id: 440403,
            code: 440403,
            name: '斗门区',
            childNode: null,
            level: 2,
            parentNode: 440400,
            identification: null,
            isHot: null,
            pinyin: 'doumenqu'
          }
        ],
        pinyin: 'zhuhaishi',
        level: 1
      },
      {
        name: '汕头市',
        code: '440500',
        children: [
          {
            id: 440514,
            code: 440514,
            name: '潮南区',
            childNode: null,
            level: 2,
            parentNode: 440500,
            identification: null,
            isHot: null,
            pinyin: 'chaonanqu'
          },
          {
            id: 440515,
            code: 440515,
            name: '澄海区',
            childNode: null,
            level: 2,
            parentNode: 440500,
            identification: null,
            isHot: null,
            pinyin: 'chenghaiqu'
          },
          {
            id: 440512,
            code: 440512,
            name: '濠江区',
            childNode: null,
            level: 2,
            parentNode: 440500,
            identification: null,
            isHot: null,
            pinyin: 'haojiangqu'
          },
          {
            id: 440513,
            code: 440513,
            name: '潮阳区',
            childNode: null,
            level: 2,
            parentNode: 440500,
            identification: null,
            isHot: null,
            pinyin: 'chaoyangqu'
          },
          {
            id: 440511,
            code: 440511,
            name: '金平区',
            childNode: null,
            level: 2,
            parentNode: 440500,
            identification: null,
            isHot: null,
            pinyin: 'jinpingqu'
          },
          {
            id: 440523,
            code: 440523,
            name: '南澳县',
            childNode: null,
            level: 2,
            parentNode: 440500,
            identification: null,
            isHot: null,
            pinyin: 'nanaoxian'
          },
          {
            id: 440507,
            code: 440507,
            name: '龙湖区',
            childNode: null,
            level: 2,
            parentNode: 440500,
            identification: null,
            isHot: null,
            pinyin: 'longhuqu'
          }
        ],
        pinyin: 'shantoushi',
        level: 1
      },
      {
        name: '佛山市',
        code: '440600',
        children: [
          {
            id: 440608,
            code: 440608,
            name: '高明区',
            childNode: null,
            level: 2,
            parentNode: 440600,
            identification: null,
            isHot: null,
            pinyin: 'gaomingqu'
          },
          {
            id: 440606,
            code: 440606,
            name: '顺德区',
            childNode: null,
            level: 2,
            parentNode: 440600,
            identification: null,
            isHot: null,
            pinyin: 'shundequ'
          },
          {
            id: 440607,
            code: 440607,
            name: '三水区',
            childNode: null,
            level: 2,
            parentNode: 440600,
            identification: null,
            isHot: null,
            pinyin: 'sanshuiqu'
          },
          {
            id: 440604,
            code: 440604,
            name: '禅城区',
            childNode: null,
            level: 2,
            parentNode: 440600,
            identification: null,
            isHot: null,
            pinyin: 'chanchengqu'
          },
          {
            id: 440605,
            code: 440605,
            name: '南海区',
            childNode: null,
            level: 2,
            parentNode: 440600,
            identification: null,
            isHot: null,
            pinyin: 'nanhaiqu'
          }
        ],
        pinyin: 'foshanshi',
        level: 1
      },
      {
        name: '江门市',
        code: '440700',
        children: [
          {
            id: 440784,
            code: 440784,
            name: '鹤山市',
            childNode: null,
            level: 2,
            parentNode: 440700,
            identification: null,
            isHot: null,
            pinyin: 'heshanshi'
          },
          {
            id: 440704,
            code: 440704,
            name: '江海区',
            childNode: null,
            level: 2,
            parentNode: 440700,
            identification: null,
            isHot: null,
            pinyin: 'jianghaiqu'
          },
          {
            id: 440785,
            code: 440785,
            name: '恩平市',
            childNode: null,
            level: 2,
            parentNode: 440700,
            identification: null,
            isHot: null,
            pinyin: 'enpingshi'
          },
          {
            id: 440705,
            code: 440705,
            name: '新会区',
            childNode: null,
            level: 2,
            parentNode: 440700,
            identification: null,
            isHot: null,
            pinyin: 'xinhuiqu'
          },
          {
            id: 440783,
            code: 440783,
            name: '开平市',
            childNode: null,
            level: 2,
            parentNode: 440700,
            identification: null,
            isHot: null,
            pinyin: 'kaipingshi'
          },
          {
            id: 440703,
            code: 440703,
            name: '蓬江区',
            childNode: null,
            level: 2,
            parentNode: 440700,
            identification: null,
            isHot: null,
            pinyin: 'pengjiangqu'
          },
          {
            id: 440781,
            code: 440781,
            name: '台山市',
            childNode: null,
            level: 2,
            parentNode: 440700,
            identification: null,
            isHot: null,
            pinyin: 'taishanshi'
          }
        ],
        pinyin: 'jiangmenshi',
        level: 1
      },
      {
        name: '湛江市',
        code: '440800',
        children: [
          {
            id: 440823,
            code: 440823,
            name: '遂溪县',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'suixixian'
          },
          {
            id: 440804,
            code: 440804,
            name: '坡头区',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'potouqu'
          },
          {
            id: 440882,
            code: 440882,
            name: '雷州市',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'leizhoushi'
          },
          {
            id: 440802,
            code: 440802,
            name: '赤坎区',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'chikanqu'
          },
          {
            id: 440883,
            code: 440883,
            name: '吴川市',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'wuchuanshi'
          },
          {
            id: 440803,
            code: 440803,
            name: '霞山区',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'xiashanqu'
          },
          {
            id: 440881,
            code: 440881,
            name: '廉江市',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'lianjiangshi'
          },
          {
            id: 440811,
            code: 440811,
            name: '麻章区',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'mazhangqu'
          },
          {
            id: 440825,
            code: 440825,
            name: '徐闻县',
            childNode: null,
            level: 2,
            parentNode: 440800,
            identification: null,
            isHot: null,
            pinyin: 'xuwenxian'
          }
        ],
        pinyin: 'zhanjiangshi',
        level: 1
      },
      {
        name: '茂名市',
        code: '440900',
        children: [
          {
            id: 440982,
            code: 440982,
            name: '化州市',
            childNode: null,
            level: 2,
            parentNode: 440900,
            identification: null,
            isHot: null,
            pinyin: 'huazhoushi'
          },
          {
            id: 440902,
            code: 440902,
            name: '茂南区',
            childNode: null,
            level: 2,
            parentNode: 440900,
            identification: null,
            isHot: null,
            pinyin: 'maonanqu'
          },
          {
            id: 440983,
            code: 440983,
            name: '信宜市',
            childNode: null,
            level: 2,
            parentNode: 440900,
            identification: null,
            isHot: null,
            pinyin: 'xinyishi'
          },
          {
            id: 440981,
            code: 440981,
            name: '高州市',
            childNode: null,
            level: 2,
            parentNode: 440900,
            identification: null,
            isHot: null,
            pinyin: 'gaozhoushi'
          },
          {
            id: 440904,
            code: 440904,
            name: '电白区',
            childNode: null,
            level: 2,
            parentNode: 440900,
            identification: null,
            isHot: null,
            pinyin: 'dianbaiqu'
          }
        ],
        pinyin: 'maomingshi',
        level: 1
      },
      {
        name: '肇庆市',
        code: '441200',
        children: [
          {
            id: 441223,
            code: 441223,
            name: '广宁县',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'guangningxian'
          },
          {
            id: 441284,
            code: 441284,
            name: '四会市',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'sihuishi'
          },
          {
            id: 441204,
            code: 441204,
            name: '高要区',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'gaoyaoqu'
          },
          {
            id: 441202,
            code: 441202,
            name: '端州区',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'duanzhouqu'
          },
          {
            id: 441203,
            code: 441203,
            name: '鼎湖区',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'dinghuqu'
          },
          {
            id: 441226,
            code: 441226,
            name: '德庆县',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'deqingxian'
          },
          {
            id: 441224,
            code: 441224,
            name: '怀集县',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'huaijixian'
          },
          {
            id: 441225,
            code: 441225,
            name: '封开县',
            childNode: null,
            level: 2,
            parentNode: 441200,
            identification: null,
            isHot: null,
            pinyin: 'fengkaixian'
          }
        ],
        pinyin: 'zhaoqingshi',
        level: 1
      },
      {
        name: '惠州市',
        code: '441300',
        children: [
          {
            id: 441302,
            code: 441302,
            name: '惠城区',
            childNode: null,
            level: 2,
            parentNode: 441300,
            identification: null,
            isHot: null,
            pinyin: 'huichengqu'
          },
          {
            id: 441303,
            code: 441303,
            name: '惠阳区',
            childNode: null,
            level: 2,
            parentNode: 441300,
            identification: null,
            isHot: null,
            pinyin: 'huiyangqu'
          },
          {
            id: 441324,
            code: 441324,
            name: '龙门县',
            childNode: null,
            level: 2,
            parentNode: 441300,
            identification: null,
            isHot: null,
            pinyin: 'longmenxian'
          },
          {
            id: 441322,
            code: 441322,
            name: '博罗县',
            childNode: null,
            level: 2,
            parentNode: 441300,
            identification: null,
            isHot: null,
            pinyin: 'boluoxian'
          },
          {
            id: 441323,
            code: 441323,
            name: '惠东县',
            childNode: null,
            level: 2,
            parentNode: 441300,
            identification: null,
            isHot: null,
            pinyin: 'huidongxian'
          }
        ],
        pinyin: 'huizhoushi',
        level: 1
      },
      {
        name: '梅州市',
        code: '441400',
        children: [
          {
            id: 441426,
            code: 441426,
            name: '平远县',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'pingyuanxian'
          },
          {
            id: 441427,
            code: 441427,
            name: '蕉岭县',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'jiaolingxian'
          },
          {
            id: 441424,
            code: 441424,
            name: '五华县',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'wuhuaxian'
          },
          {
            id: 441422,
            code: 441422,
            name: '大埔县',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'dapuxian'
          },
          {
            id: 441423,
            code: 441423,
            name: '丰顺县',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'fengshunxian'
          },
          {
            id: 441402,
            code: 441402,
            name: '梅江区',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'meijiangqu'
          },
          {
            id: 441403,
            code: 441403,
            name: '梅县区',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'meixianqu'
          },
          {
            id: 441481,
            code: 441481,
            name: '兴宁市',
            childNode: null,
            level: 2,
            parentNode: 441400,
            identification: null,
            isHot: null,
            pinyin: 'xingningshi'
          }
        ],
        pinyin: 'meizhoushi',
        level: 1
      },
      {
        name: '汕尾市',
        code: '441500',
        children: [
          {
            id: 441523,
            code: 441523,
            name: '陆河县',
            childNode: null,
            level: 2,
            parentNode: 441500,
            identification: null,
            isHot: null,
            pinyin: 'luhexian'
          },
          {
            id: 441521,
            code: 441521,
            name: '海丰县',
            childNode: null,
            level: 2,
            parentNode: 441500,
            identification: null,
            isHot: null,
            pinyin: 'haifengxian'
          },
          {
            id: 441502,
            code: 441502,
            name: '城区',
            childNode: null,
            level: 2,
            parentNode: 441500,
            identification: null,
            isHot: null,
            pinyin: 'chengqu'
          },
          {
            id: 441581,
            code: 441581,
            name: '陆丰市',
            childNode: null,
            level: 2,
            parentNode: 441500,
            identification: null,
            isHot: null,
            pinyin: 'lufengshi'
          }
        ],
        pinyin: 'shanweishi',
        level: 1
      },
      {
        name: '河源市',
        code: '441600',
        children: [
          {
            id: 441622,
            code: 441622,
            name: '龙川县',
            childNode: null,
            level: 2,
            parentNode: 441600,
            identification: null,
            isHot: null,
            pinyin: 'longchuanxian'
          },
          {
            id: 441623,
            code: 441623,
            name: '连平县',
            childNode: null,
            level: 2,
            parentNode: 441600,
            identification: null,
            isHot: null,
            pinyin: 'lianpingxian'
          },
          {
            id: 441621,
            code: 441621,
            name: '紫金县',
            childNode: null,
            level: 2,
            parentNode: 441600,
            identification: null,
            isHot: null,
            pinyin: 'zijinxian'
          },
          {
            id: 441602,
            code: 441602,
            name: '源城区',
            childNode: null,
            level: 2,
            parentNode: 441600,
            identification: null,
            isHot: null,
            pinyin: 'yuanchengqu'
          },
          {
            id: 441624,
            code: 441624,
            name: '和平县',
            childNode: null,
            level: 2,
            parentNode: 441600,
            identification: null,
            isHot: null,
            pinyin: 'hepingxian'
          },
          {
            id: 441625,
            code: 441625,
            name: '东源县',
            childNode: null,
            level: 2,
            parentNode: 441600,
            identification: null,
            isHot: null,
            pinyin: 'dongyuanxian'
          }
        ],
        pinyin: 'heyuanshi',
        level: 1
      },
      {
        name: '阳江市',
        code: '441700',
        children: [
          {
            id: 441702,
            code: 441702,
            name: '江城区',
            childNode: null,
            level: 2,
            parentNode: 441700,
            identification: null,
            isHot: null,
            pinyin: 'jiangchengqu'
          },
          {
            id: 441781,
            code: 441781,
            name: '阳春市',
            childNode: null,
            level: 2,
            parentNode: 441700,
            identification: null,
            isHot: null,
            pinyin: 'yangchunshi'
          },
          {
            id: 441704,
            code: 441704,
            name: '阳东区',
            childNode: null,
            level: 2,
            parentNode: 441700,
            identification: null,
            isHot: null,
            pinyin: 'yangdongqu'
          },
          {
            id: 441721,
            code: 441721,
            name: '阳西县',
            childNode: null,
            level: 2,
            parentNode: 441700,
            identification: null,
            isHot: null,
            pinyin: 'yangxixian'
          }
        ],
        pinyin: 'yangjiangshi',
        level: 1
      },
      {
        name: '清远市',
        code: '441800',
        children: [
          {
            id: 441826,
            code: 441826,
            name: '连南瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'liannanyaozuzizhixian'
          },
          {
            id: 441825,
            code: 441825,
            name: '连山壮族瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'lianshanzhuangzuyaozuzizhixian'
          },
          {
            id: 441823,
            code: 441823,
            name: '阳山县',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'yangshanxian'
          },
          {
            id: 441821,
            code: 441821,
            name: '佛冈县',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'fogangxian'
          },
          {
            id: 441882,
            code: 441882,
            name: '连州市',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'lianzhoushi'
          },
          {
            id: 441802,
            code: 441802,
            name: '清城区',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'qingchengqu'
          },
          {
            id: 441803,
            code: 441803,
            name: '清新区',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'qingxinqu'
          },
          {
            id: 441881,
            code: 441881,
            name: '英德市',
            childNode: null,
            level: 2,
            parentNode: 441800,
            identification: null,
            isHot: null,
            pinyin: 'yingdeshi'
          }
        ],
        pinyin: 'qingyuanshi',
        level: 1
      },
      {
        name: '东莞市',
        code: '441900',
        children: [
          {
            id: 441926,
            code: 441926,
            name: '沙田镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'shatianzhen'
          },
          {
            id: 441927,
            code: 441927,
            name: '道滘镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'daojiaozhen'
          },
          {
            id: 441924,
            code: 441924,
            name: '虎门镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'humenzhen'
          },
          {
            id: 441925,
            code: 441925,
            name: '厚街镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'houjiezhen'
          },
          {
            id: 441922,
            code: 441922,
            name: '大岭山镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'dalingshanzhen'
          },
          {
            id: 441923,
            code: 441923,
            name: '长安镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'changanzhen'
          },
          {
            id: 441920,
            code: 441920,
            name: '塘厦镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'tangshazhen'
          },
          {
            id: 441921,
            code: 441921,
            name: '凤岗镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'fenggangzhen'
          },
          {
            id: 441934,
            code: 441934,
            name: '虎门港管委会',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'humengangguanweihui'
          },
          {
            id: 441935,
            code: 441935,
            name: '东莞生态园',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'dongguanshengtaiyuan'
          },
          {
            id: 441932,
            code: 441932,
            name: '高埗镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'gaobuzhen'
          },
          {
            id: 441933,
            code: 441933,
            name: '松山湖管委会',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'songshanhuguanweihui'
          },
          {
            id: 441930,
            code: 441930,
            name: '望牛墩镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'wangniudunzhen'
          },
          {
            id: 441931,
            code: 441931,
            name: '中堂镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'zhongtangzhen'
          },
          {
            id: 441928,
            code: 441928,
            name: '洪梅镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'hongmeizhen'
          },
          {
            id: 441929,
            code: 441929,
            name: '麻涌镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'mayongzhen'
          },
          {
            id: 441902,
            code: 441902,
            name: '南城街道',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'nanchengjiedao'
          },
          {
            id: 441903,
            code: 441903,
            name: '万江街道',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'wanjiangjiedao'
          },
          {
            id: 441901,
            code: 441901,
            name: '东城街道',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'dongchengjiedao'
          },
          {
            id: 441910,
            code: 441910,
            name: '横沥镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'henglizhen'
          },
          {
            id: 441911,
            code: 441911,
            name: '桥头镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'qiaotouzhen'
          },
          {
            id: 441908,
            code: 441908,
            name: '石排镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'shipaizhen'
          },
          {
            id: 441909,
            code: 441909,
            name: '企石镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'qishizhen'
          },
          {
            id: 441906,
            code: 441906,
            name: '石龙镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'shilongzhen'
          },
          {
            id: 441907,
            code: 441907,
            name: '茶山镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'chashanzhen'
          },
          {
            id: 441904,
            code: 441904,
            name: '莞城街道',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'wanchengjiedao'
          },
          {
            id: 441905,
            code: 441905,
            name: '石碣镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'shijiezhen'
          },
          {
            id: 441918,
            code: 441918,
            name: '黄江镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'huangjiangzhen'
          },
          {
            id: 441919,
            code: 441919,
            name: '清溪镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'qingxizhen'
          },
          {
            id: 441916,
            code: 441916,
            name: '樟木头镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'zhangmutouzhen'
          },
          {
            id: 441917,
            code: 441917,
            name: '大朗镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'dalangzhen'
          },
          {
            id: 441914,
            code: 441914,
            name: '常平镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'changpingzhen'
          },
          {
            id: 441915,
            code: 441915,
            name: '寮步镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'liaobuzhen'
          },
          {
            id: 441912,
            code: 441912,
            name: '谢岗镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'xiegangzhen'
          },
          {
            id: 441913,
            code: 441913,
            name: '东坑镇',
            childNode: null,
            level: 2,
            parentNode: 441900,
            identification: null,
            isHot: null,
            pinyin: 'dongkengzhen'
          }
        ],
        pinyin: 'dongguanshi',
        level: 1
      },
      {
        name: '中山市',
        code: '442000',
        children: [
          {
            id: 442022,
            code: 442022,
            name: '神湾镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'shenwanzhen'
          },
          {
            id: 442023,
            code: 442023,
            name: '坦洲镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'tanzhouzhen'
          },
          {
            id: 442020,
            code: 442020,
            name: '三乡镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'sanxiangzhen'
          },
          {
            id: 442021,
            code: 442021,
            name: '板芙镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'banfuzhen'
          },
          {
            id: 442018,
            code: 442018,
            name: '大涌镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'dayongzhen'
          },
          {
            id: 442019,
            code: 442019,
            name: '沙溪镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'shaxizhen'
          },
          {
            id: 442016,
            code: 442016,
            name: '三角镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'sanjiaozhen'
          },
          {
            id: 442017,
            code: 442017,
            name: '港口镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'gangkouzhen'
          },
          {
            id: 442024,
            code: 442024,
            name: '东升镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'dongshengzhen'
          },
          {
            id: 442006,
            code: 442006,
            name: '火炬开发区街道',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'huojukaifaqujiedao'
          },
          {
            id: 442007,
            code: 442007,
            name: '民众镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'minzhongzhen'
          },
          {
            id: 442004,
            code: 442004,
            name: '南区街道',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'nanqujiedao'
          },
          {
            id: 442005,
            code: 442005,
            name: '五桂山街道',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'wuguishanjiedao'
          },
          {
            id: 442002,
            code: 442002,
            name: '东区街道',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'dongqujiedao'
          },
          {
            id: 442003,
            code: 442003,
            name: '西区街道',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'xiqujiedao'
          },
          {
            id: 442001,
            code: 442001,
            name: '石岐区街道',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'shiqiqujiedao'
          },
          {
            id: 442014,
            code: 442014,
            name: '古镇镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'guzhenzhen'
          },
          {
            id: 442015,
            code: 442015,
            name: '横栏镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'henglanzhen'
          },
          {
            id: 442012,
            code: 442012,
            name: '阜沙镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'fushazhen'
          },
          {
            id: 442013,
            code: 442013,
            name: '小榄镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'xiaolanzhen'
          },
          {
            id: 442010,
            code: 442010,
            name: '南头镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'nantouzhen'
          },
          {
            id: 442011,
            code: 442011,
            name: '东凤镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'dongfengzhen'
          },
          {
            id: 442008,
            code: 442008,
            name: '南朗镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'nanlangzhen'
          },
          {
            id: 442009,
            code: 442009,
            name: '黄圃镇',
            childNode: null,
            level: 2,
            parentNode: 442000,
            identification: null,
            isHot: null,
            pinyin: 'huangpuzhen'
          }
        ],
        pinyin: 'zhongshanshi',
        level: 1
      },
      {
        name: '潮州市',
        code: '445100',
        children: [
          {
            id: 445122,
            code: 445122,
            name: '饶平县',
            childNode: null,
            level: 2,
            parentNode: 445100,
            identification: null,
            isHot: null,
            pinyin: 'raopingxian'
          },
          {
            id: 445102,
            code: 445102,
            name: '湘桥区',
            childNode: null,
            level: 2,
            parentNode: 445100,
            identification: null,
            isHot: null,
            pinyin: 'xiangqiaoqu'
          },
          {
            id: 445103,
            code: 445103,
            name: '潮安区',
            childNode: null,
            level: 2,
            parentNode: 445100,
            identification: null,
            isHot: null,
            pinyin: 'chaoanqu'
          }
        ],
        pinyin: 'chaozhoushi',
        level: 1
      },
      {
        name: '揭阳市',
        code: '445200',
        children: [
          {
            id: 445222,
            code: 445222,
            name: '揭西县',
            childNode: null,
            level: 2,
            parentNode: 445200,
            identification: null,
            isHot: null,
            pinyin: 'jiexixian'
          },
          {
            id: 445202,
            code: 445202,
            name: '榕城区',
            childNode: null,
            level: 2,
            parentNode: 445200,
            identification: null,
            isHot: null,
            pinyin: 'rongchengqu'
          },
          {
            id: 445203,
            code: 445203,
            name: '揭东区',
            childNode: null,
            level: 2,
            parentNode: 445200,
            identification: null,
            isHot: null,
            pinyin: 'jiedongqu'
          },
          {
            id: 445281,
            code: 445281,
            name: '普宁市',
            childNode: null,
            level: 2,
            parentNode: 445200,
            identification: null,
            isHot: null,
            pinyin: 'puningshi'
          },
          {
            id: 445224,
            code: 445224,
            name: '惠来县',
            childNode: null,
            level: 2,
            parentNode: 445200,
            identification: null,
            isHot: null,
            pinyin: 'huilaixian'
          }
        ],
        pinyin: 'jieyangshi',
        level: 1
      },
      {
        name: '云浮市',
        code: '445300',
        children: [
          {
            id: 445302,
            code: 445302,
            name: '云城区',
            childNode: null,
            level: 2,
            parentNode: 445300,
            identification: null,
            isHot: null,
            pinyin: 'yunchengqu'
          },
          {
            id: 445303,
            code: 445303,
            name: '云安区',
            childNode: null,
            level: 2,
            parentNode: 445300,
            identification: null,
            isHot: null,
            pinyin: 'yunanqu'
          },
          {
            id: 445381,
            code: 445381,
            name: '罗定市',
            childNode: null,
            level: 2,
            parentNode: 445300,
            identification: null,
            isHot: null,
            pinyin: 'luodingshi'
          },
          {
            id: 445322,
            code: 445322,
            name: '郁南县',
            childNode: null,
            level: 2,
            parentNode: 445300,
            identification: null,
            isHot: null,
            pinyin: 'yunanxian'
          },
          {
            id: 445321,
            code: 445321,
            name: '新兴县',
            childNode: null,
            level: 2,
            parentNode: 445300,
            identification: null,
            isHot: null,
            pinyin: 'xinxingxian'
          }
        ],
        pinyin: 'yunfushi',
        level: 1
      }
    ],
    initial: 'G',
    geometry: {
      type: 'Point',
      coordinates: [113.26626598346166, 23.131708402987094]
    },
    level: 0
  },
  {
    name: '海南省',
    pinyin: 'hainan',
    code: '460000',
    children: [
      {
        name: '海口市',
        code: '460100',
        children: [
          {
            id: 460108,
            code: 460108,
            name: '美兰区',
            childNode: null,
            level: 2,
            parentNode: 460100,
            identification: null,
            isHot: null,
            pinyin: 'meilanqu'
          },
          {
            id: 460107,
            code: 460107,
            name: '琼山区',
            childNode: null,
            level: 2,
            parentNode: 460100,
            identification: null,
            isHot: null,
            pinyin: 'qiongshanqu'
          },
          {
            id: 460106,
            code: 460106,
            name: '龙华区',
            childNode: null,
            level: 2,
            parentNode: 460100,
            identification: null,
            isHot: null,
            pinyin: 'longhuaqu'
          },
          {
            id: 460105,
            code: 460105,
            name: '秀英区',
            childNode: null,
            level: 2,
            parentNode: 460100,
            identification: null,
            isHot: null,
            pinyin: 'xiuyingqu'
          }
        ],
        pinyin: 'haikoushi',
        level: 1
      },
      {
        name: '三亚市',
        code: '460200',
        children: [
          {
            id: 460205,
            code: 460205,
            name: '崖州区',
            childNode: null,
            level: 2,
            parentNode: 460200,
            identification: null,
            isHot: null,
            pinyin: 'yazhouqu'
          },
          {
            id: 460204,
            code: 460204,
            name: '天涯区',
            childNode: null,
            level: 2,
            parentNode: 460200,
            identification: null,
            isHot: null,
            pinyin: 'tianyaqu'
          },
          {
            id: 460203,
            code: 460203,
            name: '吉阳区',
            childNode: null,
            level: 2,
            parentNode: 460200,
            identification: null,
            isHot: null,
            pinyin: 'jiyangqu'
          },
          {
            id: 460202,
            code: 460202,
            name: '海棠区',
            childNode: null,
            level: 2,
            parentNode: 460200,
            identification: null,
            isHot: null,
            pinyin: 'haitangqu'
          }
        ],
        pinyin: 'sanyashi',
        level: 1
      },
      {
        name: '三沙市',
        code: '460300',
        children: [
          {
            id: 460303,
            code: 460303,
            name: '中沙群岛的岛礁及其海域',
            childNode: null,
            level: 2,
            parentNode: 460300,
            identification: null,
            isHot: null,
            pinyin: 'zhongshaqundaodedaojiaojiqihaiyu'
          },
          {
            id: 460302,
            code: 460302,
            name: '西沙群岛',
            childNode: null,
            level: 2,
            parentNode: 460300,
            identification: null,
            isHot: null,
            pinyin: 'xishaqundao'
          },
          {
            id: 460301,
            code: 460301,
            name: '南沙群岛',
            childNode: null,
            level: 2,
            parentNode: 460300,
            identification: null,
            isHot: null,
            pinyin: 'nanshaqundao'
          }
        ],
        pinyin: 'sanshashi',
        level: 1
      },
      {
        name: '儋州市',
        code: '460400',
        children: [
          {
            id: 460417,
            code: 460417,
            name: '三都镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'sandouzhen'
          },
          {
            id: 460416,
            code: 460416,
            name: '新州镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'xinzhouzhen'
          },
          {
            id: 460407,
            code: 460407,
            name: '光村镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'guangcunzhen'
          },
          {
            id: 460406,
            code: 460406,
            name: '峨蔓镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'emanzhen'
          },
          {
            id: 460405,
            code: 460405,
            name: '木棠镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'mutangzhen'
          },
          {
            id: 460404,
            code: 460404,
            name: '排浦镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'paipuzhen'
          },
          {
            id: 460403,
            code: 460403,
            name: '中和镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'zhonghezhen'
          },
          {
            id: 460402,
            code: 460402,
            name: '白马井镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'baimajingzhen'
          },
          {
            id: 460401,
            code: 460401,
            name: '那大镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'nadazhen'
          },
          {
            id: 460415,
            code: 460415,
            name: '王五镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'wangwuzhen'
          },
          {
            id: 460414,
            code: 460414,
            name: '东成镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'dongchengzhen'
          },
          {
            id: 460413,
            code: 460413,
            name: '大成镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'dachengzhen'
          },
          {
            id: 460412,
            code: 460412,
            name: '雅星镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'yaxingzhen'
          },
          {
            id: 460411,
            code: 460411,
            name: '南丰镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'nanfengzhen'
          },
          {
            id: 460410,
            code: 460410,
            name: '兰洋镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'lanyangzhen'
          },
          {
            id: 460409,
            code: 460409,
            name: '和庆镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'heqingzhen'
          },
          {
            id: 460408,
            code: 460408,
            name: '海头镇',
            childNode: null,
            level: 2,
            parentNode: 460400,
            identification: null,
            isHot: null,
            pinyin: 'haitouzhen'
          }
        ],
        pinyin: 'danzhoushi',
        level: 1
      },
      {
        name: '五指山市',
        code: '469001',
        children: [],
        pinyin: 'wuzhishanshi',
        level: 1
      },
      {
        name: '琼海市',
        code: '469002',
        children: [],
        pinyin: 'qionghaishi',
        level: 1
      },
      {
        name: '文昌市',
        code: '469005',
        children: [],
        pinyin: 'wenchangshi',
        level: 1
      },
      {
        name: '万宁市',
        code: '469006',
        children: [],
        pinyin: 'wanningshi',
        level: 1
      },
      {
        name: '东方市',
        code: '469007',
        children: [],
        pinyin: 'dongfangshi',
        level: 1
      },
      {
        name: '定安县',
        code: '469021',
        children: [],
        pinyin: 'dinganxian',
        level: 1
      },
      {
        name: '屯昌县',
        code: '469022',
        children: [],
        pinyin: 'tunchangxian',
        level: 1
      },
      {
        name: '澄迈县',
        code: '469023',
        children: [],
        pinyin: 'chengmaixian',
        level: 1
      },
      {
        name: '临高县',
        code: '469024',
        children: [],
        pinyin: 'lingaoxian',
        level: 1
      },
      {
        name: '白沙黎族自治县',
        code: '469025',
        children: [],
        pinyin: 'baishalizuzizhixian',
        level: 1
      },
      {
        name: '昌江黎族自治县',
        code: '469026',
        children: [],
        pinyin: 'changjianglizuzizhixian',
        level: 1
      },
      {
        name: '乐东黎族自治县',
        code: '469027',
        children: [],
        pinyin: 'ledonglizuzizhixian',
        level: 1
      },
      {
        name: '陵水黎族自治县',
        code: '469028',
        children: [],
        pinyin: 'lingshuilizuzizhixian',
        level: 1
      },
      {
        name: '保亭黎族苗族自治县',
        code: '469029',
        children: [],
        pinyin: 'baotinglizumiaozuzizhixian',
        level: 1
      }
    ],
    initial: 'H',
    geometry: {
      type: 'Point',
      coordinates: [110.34869772801542, 20.02002709724895]
    },
    level: 0
  },
  {
    name: '四川省',
    pinyin: 'sichuan',
    code: '510000',
    children: [
      {
        name: '成都市',
        code: '510100',
        children: [
          {
            id: 510183,
            code: 510183,
            name: '邛崃市',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'qionglaishi'
          },
          {
            id: 510182,
            code: 510182,
            name: '彭州市',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'pengzhoushi'
          },
          {
            id: 510181,
            code: 510181,
            name: '都江堰市',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'dujiangyanshi'
          },
          {
            id: 510117,
            code: 510117,
            name: '郫都区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'pidouqu'
          },
          {
            id: 510116,
            code: 510116,
            name: '双流区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'shuangliuqu'
          },
          {
            id: 510115,
            code: 510115,
            name: '温江区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'wenjiangqu'
          },
          {
            id: 510114,
            code: 510114,
            name: '新都区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'xindouqu'
          },
          {
            id: 510113,
            code: 510113,
            name: '青白江区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'qingbaijiangqu'
          },
          {
            id: 510112,
            code: 510112,
            name: '龙泉驿区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'longquanyiqu'
          },
          {
            id: 510185,
            code: 510185,
            name: '简阳市',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'jianyangshi'
          },
          {
            id: 510121,
            code: 510121,
            name: '金堂县',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'jintangxian'
          },
          {
            id: 510184,
            code: 510184,
            name: '崇州市',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'chongzhoushi'
          },
          {
            id: 510132,
            code: 510132,
            name: '新津县',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'xinjinxian'
          },
          {
            id: 510131,
            code: 510131,
            name: '蒲江县',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'pujiangxian'
          },
          {
            id: 510129,
            code: 510129,
            name: '大邑县',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'dayixian'
          },
          {
            id: 510108,
            code: 510108,
            name: '成华区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'chenghuaqu'
          },
          {
            id: 510107,
            code: 510107,
            name: '武侯区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'wuhouqu'
          },
          {
            id: 510106,
            code: 510106,
            name: '金牛区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'jinniuqu'
          },
          {
            id: 510105,
            code: 510105,
            name: '青羊区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'qingyangqu'
          },
          {
            id: 510104,
            code: 510104,
            name: '锦江区',
            childNode: null,
            level: 2,
            parentNode: 510100,
            identification: null,
            isHot: null,
            pinyin: 'jinjiangqu'
          }
        ],
        pinyin: 'chengdushi',
        level: 1
      },
      {
        name: '自贡市',
        code: '510300',
        children: [
          {
            id: 510311,
            code: 510311,
            name: '沿滩区',
            childNode: null,
            level: 2,
            parentNode: 510300,
            identification: null,
            isHot: null,
            pinyin: 'yantanqu'
          },
          {
            id: 510322,
            code: 510322,
            name: '富顺县',
            childNode: null,
            level: 2,
            parentNode: 510300,
            identification: null,
            isHot: null,
            pinyin: 'fushunxian'
          },
          {
            id: 510321,
            code: 510321,
            name: '荣县',
            childNode: null,
            level: 2,
            parentNode: 510300,
            identification: null,
            isHot: null,
            pinyin: 'rongxian'
          },
          {
            id: 510304,
            code: 510304,
            name: '大安区',
            childNode: null,
            level: 2,
            parentNode: 510300,
            identification: null,
            isHot: null,
            pinyin: 'daanqu'
          },
          {
            id: 510303,
            code: 510303,
            name: '贡井区',
            childNode: null,
            level: 2,
            parentNode: 510300,
            identification: null,
            isHot: null,
            pinyin: 'gongjingqu'
          },
          {
            id: 510302,
            code: 510302,
            name: '自流井区',
            childNode: null,
            level: 2,
            parentNode: 510300,
            identification: null,
            isHot: null,
            pinyin: 'ziliujingqu'
          }
        ],
        pinyin: 'zigongshi',
        level: 1
      },
      {
        name: '攀枝花市',
        code: '510400',
        children: [
          {
            id: 510422,
            code: 510422,
            name: '盐边县',
            childNode: null,
            level: 2,
            parentNode: 510400,
            identification: null,
            isHot: null,
            pinyin: 'yanbianxian'
          },
          {
            id: 510421,
            code: 510421,
            name: '米易县',
            childNode: null,
            level: 2,
            parentNode: 510400,
            identification: null,
            isHot: null,
            pinyin: 'miyixian'
          },
          {
            id: 510403,
            code: 510403,
            name: '西区',
            childNode: null,
            level: 2,
            parentNode: 510400,
            identification: null,
            isHot: null,
            pinyin: 'xiqu'
          },
          {
            id: 510402,
            code: 510402,
            name: '东区',
            childNode: null,
            level: 2,
            parentNode: 510400,
            identification: null,
            isHot: null,
            pinyin: 'dongqu'
          },
          {
            id: 510411,
            code: 510411,
            name: '仁和区',
            childNode: null,
            level: 2,
            parentNode: 510400,
            identification: null,
            isHot: null,
            pinyin: 'renhequ'
          }
        ],
        pinyin: 'panzhihuashi',
        level: 1
      },
      {
        name: '泸州市',
        code: '510500',
        children: [
          {
            id: 510503,
            code: 510503,
            name: '纳溪区',
            childNode: null,
            level: 2,
            parentNode: 510500,
            identification: null,
            isHot: null,
            pinyin: 'naxiqu'
          },
          {
            id: 510502,
            code: 510502,
            name: '江阳区',
            childNode: null,
            level: 2,
            parentNode: 510500,
            identification: null,
            isHot: null,
            pinyin: 'jiangyangqu'
          },
          {
            id: 510525,
            code: 510525,
            name: '古蔺县',
            childNode: null,
            level: 2,
            parentNode: 510500,
            identification: null,
            isHot: null,
            pinyin: 'gulinxian'
          },
          {
            id: 510524,
            code: 510524,
            name: '叙永县',
            childNode: null,
            level: 2,
            parentNode: 510500,
            identification: null,
            isHot: null,
            pinyin: 'xuyongxian'
          },
          {
            id: 510522,
            code: 510522,
            name: '合江县',
            childNode: null,
            level: 2,
            parentNode: 510500,
            identification: null,
            isHot: null,
            pinyin: 'hejiangxian'
          },
          {
            id: 510521,
            code: 510521,
            name: '泸县',
            childNode: null,
            level: 2,
            parentNode: 510500,
            identification: null,
            isHot: null,
            pinyin: 'luxian'
          },
          {
            id: 510504,
            code: 510504,
            name: '龙马潭区',
            childNode: null,
            level: 2,
            parentNode: 510500,
            identification: null,
            isHot: null,
            pinyin: 'longmatanqu'
          }
        ],
        pinyin: 'luzhoushi',
        level: 1
      },
      {
        name: '德阳市',
        code: '510600',
        children: [
          {
            id: 510623,
            code: 510623,
            name: '中江县',
            childNode: null,
            level: 2,
            parentNode: 510600,
            identification: null,
            isHot: null,
            pinyin: 'zhongjiangxian'
          },
          {
            id: 510604,
            code: 510604,
            name: '罗江区',
            childNode: null,
            level: 2,
            parentNode: 510600,
            identification: null,
            isHot: null,
            pinyin: 'luojiangqu'
          },
          {
            id: 510683,
            code: 510683,
            name: '绵竹市',
            childNode: null,
            level: 2,
            parentNode: 510600,
            identification: null,
            isHot: null,
            pinyin: 'mianzhushi'
          },
          {
            id: 510603,
            code: 510603,
            name: '旌阳区',
            childNode: null,
            level: 2,
            parentNode: 510600,
            identification: null,
            isHot: null,
            pinyin: 'jingyangqu'
          },
          {
            id: 510682,
            code: 510682,
            name: '什邡市',
            childNode: null,
            level: 2,
            parentNode: 510600,
            identification: null,
            isHot: null,
            pinyin: 'shenfangshi'
          },
          {
            id: 510681,
            code: 510681,
            name: '广汉市',
            childNode: null,
            level: 2,
            parentNode: 510600,
            identification: null,
            isHot: null,
            pinyin: 'guanghanshi'
          }
        ],
        pinyin: 'deyangshi',
        level: 1
      },
      {
        name: '绵阳市',
        code: '510700',
        children: [
          {
            id: 510727,
            code: 510727,
            name: '平武县',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'pingwuxian'
          },
          {
            id: 510726,
            code: 510726,
            name: '北川羌族自治县',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'beichuanqiangzuzizhixian'
          },
          {
            id: 510725,
            code: 510725,
            name: '梓潼县',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'zitongxian'
          },
          {
            id: 510723,
            code: 510723,
            name: '盐亭县',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'yantingxian'
          },
          {
            id: 510722,
            code: 510722,
            name: '三台县',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'santaixian'
          },
          {
            id: 510705,
            code: 510705,
            name: '安州区',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'anzhouqu'
          },
          {
            id: 510704,
            code: 510704,
            name: '游仙区',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'youxianqu'
          },
          {
            id: 510703,
            code: 510703,
            name: '涪城区',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'fuchengqu'
          },
          {
            id: 510781,
            code: 510781,
            name: '江油市',
            childNode: null,
            level: 2,
            parentNode: 510700,
            identification: null,
            isHot: null,
            pinyin: 'jiangyoushi'
          }
        ],
        pinyin: 'mianyangshi',
        level: 1
      },
      {
        name: '广元市',
        code: '510800',
        children: [
          {
            id: 510823,
            code: 510823,
            name: '剑阁县',
            childNode: null,
            level: 2,
            parentNode: 510800,
            identification: null,
            isHot: null,
            pinyin: 'jiangexian'
          },
          {
            id: 510822,
            code: 510822,
            name: '青川县',
            childNode: null,
            level: 2,
            parentNode: 510800,
            identification: null,
            isHot: null,
            pinyin: 'qingchuanxian'
          },
          {
            id: 510821,
            code: 510821,
            name: '旺苍县',
            childNode: null,
            level: 2,
            parentNode: 510800,
            identification: null,
            isHot: null,
            pinyin: 'wangcangxian'
          },
          {
            id: 510802,
            code: 510802,
            name: '利州区',
            childNode: null,
            level: 2,
            parentNode: 510800,
            identification: null,
            isHot: null,
            pinyin: 'lizhouqu'
          },
          {
            id: 510812,
            code: 510812,
            name: '朝天区',
            childNode: null,
            level: 2,
            parentNode: 510800,
            identification: null,
            isHot: null,
            pinyin: 'chaotianqu'
          },
          {
            id: 510811,
            code: 510811,
            name: '昭化区',
            childNode: null,
            level: 2,
            parentNode: 510800,
            identification: null,
            isHot: null,
            pinyin: 'zhaohuaqu'
          },
          {
            id: 510824,
            code: 510824,
            name: '苍溪县',
            childNode: null,
            level: 2,
            parentNode: 510800,
            identification: null,
            isHot: null,
            pinyin: 'cangxixian'
          }
        ],
        pinyin: 'guangyuanshi',
        level: 1
      },
      {
        name: '遂宁市',
        code: '510900',
        children: [
          {
            id: 510903,
            code: 510903,
            name: '船山区',
            childNode: null,
            level: 2,
            parentNode: 510900,
            identification: null,
            isHot: null,
            pinyin: 'chuanshanqu'
          },
          {
            id: 510923,
            code: 510923,
            name: '大英县',
            childNode: null,
            level: 2,
            parentNode: 510900,
            identification: null,
            isHot: null,
            pinyin: 'dayingxian'
          },
          {
            id: 510922,
            code: 510922,
            name: '射洪县',
            childNode: null,
            level: 2,
            parentNode: 510900,
            identification: null,
            isHot: null,
            pinyin: 'shehongxian'
          },
          {
            id: 510921,
            code: 510921,
            name: '蓬溪县',
            childNode: null,
            level: 2,
            parentNode: 510900,
            identification: null,
            isHot: null,
            pinyin: 'pengxixian'
          },
          {
            id: 510904,
            code: 510904,
            name: '安居区',
            childNode: null,
            level: 2,
            parentNode: 510900,
            identification: null,
            isHot: null,
            pinyin: 'anjuqu'
          }
        ],
        pinyin: 'suiningshi',
        level: 1
      },
      {
        name: '内江市',
        code: '511000',
        children: [
          {
            id: 511011,
            code: 511011,
            name: '东兴区',
            childNode: null,
            level: 2,
            parentNode: 511000,
            identification: null,
            isHot: null,
            pinyin: 'dongxingqu'
          },
          {
            id: 511025,
            code: 511025,
            name: '资中县',
            childNode: null,
            level: 2,
            parentNode: 511000,
            identification: null,
            isHot: null,
            pinyin: 'zizhongxian'
          },
          {
            id: 511024,
            code: 511024,
            name: '威远县',
            childNode: null,
            level: 2,
            parentNode: 511000,
            identification: null,
            isHot: null,
            pinyin: 'weiyuanxian'
          },
          {
            id: 511083,
            code: 511083,
            name: '隆昌市',
            childNode: null,
            level: 2,
            parentNode: 511000,
            identification: null,
            isHot: null,
            pinyin: 'longchangshi'
          },
          {
            id: 511002,
            code: 511002,
            name: '市中区',
            childNode: null,
            level: 2,
            parentNode: 511000,
            identification: null,
            isHot: null,
            pinyin: 'shizhongqu'
          }
        ],
        pinyin: 'neijiangshi',
        level: 1
      },
      {
        name: '乐山市',
        code: '511100',
        children: [
          {
            id: 511111,
            code: 511111,
            name: '沙湾区',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'shawanqu'
          },
          {
            id: 511126,
            code: 511126,
            name: '夹江县',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'jiajiangxian'
          },
          {
            id: 511124,
            code: 511124,
            name: '井研县',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'jingyanxian'
          },
          {
            id: 511123,
            code: 511123,
            name: '犍为县',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'qianweixian'
          },
          {
            id: 511102,
            code: 511102,
            name: '市中区',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'shizhongqu'
          },
          {
            id: 511181,
            code: 511181,
            name: '峨眉山市',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'emeishanshi'
          },
          {
            id: 511133,
            code: 511133,
            name: '马边彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'mabianyizuzizhixian'
          },
          {
            id: 511132,
            code: 511132,
            name: '峨边彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'ebianyizuzizhixian'
          },
          {
            id: 511129,
            code: 511129,
            name: '沐川县',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'muchuanxian'
          },
          {
            id: 511113,
            code: 511113,
            name: '金口河区',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'jinkouhequ'
          },
          {
            id: 511112,
            code: 511112,
            name: '五通桥区',
            childNode: null,
            level: 2,
            parentNode: 511100,
            identification: null,
            isHot: null,
            pinyin: 'wutongqiaoqu'
          }
        ],
        pinyin: 'leshanshi',
        level: 1
      },
      {
        name: '南充市',
        code: '511300',
        children: [
          {
            id: 511303,
            code: 511303,
            name: '高坪区',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'gaopingqu'
          },
          {
            id: 511302,
            code: 511302,
            name: '顺庆区',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'shunqingqu'
          },
          {
            id: 511381,
            code: 511381,
            name: '阆中市',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'langzhongshi'
          },
          {
            id: 511325,
            code: 511325,
            name: '西充县',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'xichongxian'
          },
          {
            id: 511324,
            code: 511324,
            name: '仪陇县',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'yilongxian'
          },
          {
            id: 511323,
            code: 511323,
            name: '蓬安县',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'penganxian'
          },
          {
            id: 511322,
            code: 511322,
            name: '营山县',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'yingshanxian'
          },
          {
            id: 511321,
            code: 511321,
            name: '南部县',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'nanbuxian'
          },
          {
            id: 511304,
            code: 511304,
            name: '嘉陵区',
            childNode: null,
            level: 2,
            parentNode: 511300,
            identification: null,
            isHot: null,
            pinyin: 'jialingqu'
          }
        ],
        pinyin: 'nanchongshi',
        level: 1
      },
      {
        name: '眉山市',
        code: '511400',
        children: [
          {
            id: 511425,
            code: 511425,
            name: '青神县',
            childNode: null,
            level: 2,
            parentNode: 511400,
            identification: null,
            isHot: null,
            pinyin: 'qingshenxian'
          },
          {
            id: 511424,
            code: 511424,
            name: '丹棱县',
            childNode: null,
            level: 2,
            parentNode: 511400,
            identification: null,
            isHot: null,
            pinyin: 'danlengxian'
          },
          {
            id: 511423,
            code: 511423,
            name: '洪雅县',
            childNode: null,
            level: 2,
            parentNode: 511400,
            identification: null,
            isHot: null,
            pinyin: 'hongyaxian'
          },
          {
            id: 511421,
            code: 511421,
            name: '仁寿县',
            childNode: null,
            level: 2,
            parentNode: 511400,
            identification: null,
            isHot: null,
            pinyin: 'renshouxian'
          },
          {
            id: 511403,
            code: 511403,
            name: '彭山区',
            childNode: null,
            level: 2,
            parentNode: 511400,
            identification: null,
            isHot: null,
            pinyin: 'pengshanqu'
          },
          {
            id: 511402,
            code: 511402,
            name: '东坡区',
            childNode: null,
            level: 2,
            parentNode: 511400,
            identification: null,
            isHot: null,
            pinyin: 'dongpoqu'
          }
        ],
        pinyin: 'meishanshi',
        level: 1
      },
      {
        name: '宜宾市',
        code: '511500',
        children: [
          {
            id: 511527,
            code: 511527,
            name: '筠连县',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'yunlianxian'
          },
          {
            id: 511526,
            code: 511526,
            name: '珙县',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'gongxian'
          },
          {
            id: 511525,
            code: 511525,
            name: '高县',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'gaoxian'
          },
          {
            id: 511524,
            code: 511524,
            name: '长宁县',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'changningxian'
          },
          {
            id: 511523,
            code: 511523,
            name: '江安县',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'jianganxian'
          },
          {
            id: 511521,
            code: 511521,
            name: '叙州区',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'xuzhouqu'
          },
          {
            id: 511503,
            code: 511503,
            name: '南溪区',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'nanxiqu'
          },
          {
            id: 511502,
            code: 511502,
            name: '翠屏区',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'cuipingqu'
          },
          {
            id: 511529,
            code: 511529,
            name: '屏山县',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'pingshanxian'
          },
          {
            id: 511528,
            code: 511528,
            name: '兴文县',
            childNode: null,
            level: 2,
            parentNode: 511500,
            identification: null,
            isHot: null,
            pinyin: 'xingwenxian'
          }
        ],
        pinyin: 'yibinshi',
        level: 1
      },
      {
        name: '广安市',
        code: '511600',
        children: [
          {
            id: 511623,
            code: 511623,
            name: '邻水县',
            childNode: null,
            level: 2,
            parentNode: 511600,
            identification: null,
            isHot: null,
            pinyin: 'linshuixian'
          },
          {
            id: 511622,
            code: 511622,
            name: '武胜县',
            childNode: null,
            level: 2,
            parentNode: 511600,
            identification: null,
            isHot: null,
            pinyin: 'wushengxian'
          },
          {
            id: 511621,
            code: 511621,
            name: '岳池县',
            childNode: null,
            level: 2,
            parentNode: 511600,
            identification: null,
            isHot: null,
            pinyin: 'yuechixian'
          },
          {
            id: 511603,
            code: 511603,
            name: '前锋区',
            childNode: null,
            level: 2,
            parentNode: 511600,
            identification: null,
            isHot: null,
            pinyin: 'qianfengqu'
          },
          {
            id: 511602,
            code: 511602,
            name: '广安区',
            childNode: null,
            level: 2,
            parentNode: 511600,
            identification: null,
            isHot: null,
            pinyin: 'guanganqu'
          },
          {
            id: 511681,
            code: 511681,
            name: '华蓥市',
            childNode: null,
            level: 2,
            parentNode: 511600,
            identification: null,
            isHot: null,
            pinyin: 'huayingshi'
          }
        ],
        pinyin: 'guanganshi',
        level: 1
      },
      {
        name: '达州市',
        code: '511700',
        children: [
          {
            id: 511703,
            code: 511703,
            name: '达川区',
            childNode: null,
            level: 2,
            parentNode: 511700,
            identification: null,
            isHot: null,
            pinyin: 'dachuanqu'
          },
          {
            id: 511702,
            code: 511702,
            name: '通川区',
            childNode: null,
            level: 2,
            parentNode: 511700,
            identification: null,
            isHot: null,
            pinyin: 'tongchuanqu'
          },
          {
            id: 511781,
            code: 511781,
            name: '万源市',
            childNode: null,
            level: 2,
            parentNode: 511700,
            identification: null,
            isHot: null,
            pinyin: 'wanyuanshi'
          },
          {
            id: 511725,
            code: 511725,
            name: '渠县',
            childNode: null,
            level: 2,
            parentNode: 511700,
            identification: null,
            isHot: null,
            pinyin: 'quxian'
          },
          {
            id: 511724,
            code: 511724,
            name: '大竹县',
            childNode: null,
            level: 2,
            parentNode: 511700,
            identification: null,
            isHot: null,
            pinyin: 'dazhuxian'
          },
          {
            id: 511723,
            code: 511723,
            name: '开江县',
            childNode: null,
            level: 2,
            parentNode: 511700,
            identification: null,
            isHot: null,
            pinyin: 'kaijiangxian'
          },
          {
            id: 511722,
            code: 511722,
            name: '宣汉县',
            childNode: null,
            level: 2,
            parentNode: 511700,
            identification: null,
            isHot: null,
            pinyin: 'xuanhanxian'
          }
        ],
        pinyin: 'dazhoushi',
        level: 1
      },
      {
        name: '雅安市',
        code: '511800',
        children: [
          {
            id: 511827,
            code: 511827,
            name: '宝兴县',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'baoxingxian'
          },
          {
            id: 511826,
            code: 511826,
            name: '芦山县',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'lushanxian'
          },
          {
            id: 511825,
            code: 511825,
            name: '天全县',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'tianquanxian'
          },
          {
            id: 511824,
            code: 511824,
            name: '石棉县',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'shimianxian'
          },
          {
            id: 511823,
            code: 511823,
            name: '汉源县',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'hanyuanxian'
          },
          {
            id: 511822,
            code: 511822,
            name: '荥经县',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'yingjingxian'
          },
          {
            id: 511803,
            code: 511803,
            name: '名山区',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'mingshanqu'
          },
          {
            id: 511802,
            code: 511802,
            name: '雨城区',
            childNode: null,
            level: 2,
            parentNode: 511800,
            identification: null,
            isHot: null,
            pinyin: 'yuchengqu'
          }
        ],
        pinyin: 'yaanshi',
        level: 1
      },
      {
        name: '巴中市',
        code: '511900',
        children: [
          {
            id: 511923,
            code: 511923,
            name: '平昌县',
            childNode: null,
            level: 2,
            parentNode: 511900,
            identification: null,
            isHot: null,
            pinyin: 'pingchangxian'
          },
          {
            id: 511922,
            code: 511922,
            name: '南江县',
            childNode: null,
            level: 2,
            parentNode: 511900,
            identification: null,
            isHot: null,
            pinyin: 'nanjiangxian'
          },
          {
            id: 511921,
            code: 511921,
            name: '通江县',
            childNode: null,
            level: 2,
            parentNode: 511900,
            identification: null,
            isHot: null,
            pinyin: 'tongjiangxian'
          },
          {
            id: 511903,
            code: 511903,
            name: '恩阳区',
            childNode: null,
            level: 2,
            parentNode: 511900,
            identification: null,
            isHot: null,
            pinyin: 'enyangqu'
          },
          {
            id: 511902,
            code: 511902,
            name: '巴州区',
            childNode: null,
            level: 2,
            parentNode: 511900,
            identification: null,
            isHot: null,
            pinyin: 'bazhouqu'
          }
        ],
        pinyin: 'bazhongshi',
        level: 1
      },
      {
        name: '资阳市',
        code: '512000',
        children: [
          {
            id: 512022,
            code: 512022,
            name: '乐至县',
            childNode: null,
            level: 2,
            parentNode: 512000,
            identification: null,
            isHot: null,
            pinyin: 'lezhixian'
          },
          {
            id: 512021,
            code: 512021,
            name: '安岳县',
            childNode: null,
            level: 2,
            parentNode: 512000,
            identification: null,
            isHot: null,
            pinyin: 'anyuexian'
          },
          {
            id: 512002,
            code: 512002,
            name: '雁江区',
            childNode: null,
            level: 2,
            parentNode: 512000,
            identification: null,
            isHot: null,
            pinyin: 'yanjiangqu'
          }
        ],
        pinyin: 'ziyangshi',
        level: 1
      },
      {
        name: '阿坝藏族羌族自治州',
        code: '513200',
        children: [
          {
            id: 513223,
            code: 513223,
            name: '茂县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'maoxian'
          },
          {
            id: 513222,
            code: 513222,
            name: '理县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'lixian'
          },
          {
            id: 513221,
            code: 513221,
            name: '汶川县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'wenchuanxian'
          },
          {
            id: 513231,
            code: 513231,
            name: '阿坝县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'abaxian'
          },
          {
            id: 513230,
            code: 513230,
            name: '壤塘县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'rangtangxian'
          },
          {
            id: 513228,
            code: 513228,
            name: '黑水县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'heishuixian'
          },
          {
            id: 513227,
            code: 513227,
            name: '小金县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'xiaojinxian'
          },
          {
            id: 513226,
            code: 513226,
            name: '金川县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'jinchuanxian'
          },
          {
            id: 513225,
            code: 513225,
            name: '九寨沟县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'jiuzhaigouxian'
          },
          {
            id: 513224,
            code: 513224,
            name: '松潘县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'songpanxian'
          },
          {
            id: 513233,
            code: 513233,
            name: '红原县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'hongyuanxian'
          },
          {
            id: 513201,
            code: 513201,
            name: '马尔康市',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'maerkangshi'
          },
          {
            id: 513232,
            code: 513232,
            name: '若尔盖县',
            childNode: null,
            level: 2,
            parentNode: 513200,
            identification: null,
            isHot: null,
            pinyin: 'ruoergaixian'
          }
        ],
        pinyin: 'abazangzuqiangzuzizhizhou',
        level: 1
      },
      {
        name: '甘孜藏族自治州',
        code: '513300',
        children: [
          {
            id: 513327,
            code: 513327,
            name: '炉霍县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'luhuoxian'
          },
          {
            id: 513326,
            code: 513326,
            name: '道孚县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'daofuxian'
          },
          {
            id: 513325,
            code: 513325,
            name: '雅江县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'yajiangxian'
          },
          {
            id: 513324,
            code: 513324,
            name: '九龙县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'jiulongxian'
          },
          {
            id: 513323,
            code: 513323,
            name: '丹巴县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'danbaxian'
          },
          {
            id: 513322,
            code: 513322,
            name: '泸定县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'ludingxian'
          },
          {
            id: 513335,
            code: 513335,
            name: '巴塘县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'batangxian'
          },
          {
            id: 513334,
            code: 513334,
            name: '理塘县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'litangxian'
          },
          {
            id: 513333,
            code: 513333,
            name: '色达县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'sedaxian'
          },
          {
            id: 513301,
            code: 513301,
            name: '康定市',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'kangdingshi'
          },
          {
            id: 513332,
            code: 513332,
            name: '石渠县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'shiquxian'
          },
          {
            id: 513331,
            code: 513331,
            name: '白玉县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'baiyuxian'
          },
          {
            id: 513330,
            code: 513330,
            name: '德格县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'degexian'
          },
          {
            id: 513329,
            code: 513329,
            name: '新龙县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'xinlongxian'
          },
          {
            id: 513328,
            code: 513328,
            name: '甘孜县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'ganzixian'
          },
          {
            id: 513338,
            code: 513338,
            name: '得荣县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'derongxian'
          },
          {
            id: 513337,
            code: 513337,
            name: '稻城县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'daochengxian'
          },
          {
            id: 513336,
            code: 513336,
            name: '乡城县',
            childNode: null,
            level: 2,
            parentNode: 513300,
            identification: null,
            isHot: null,
            pinyin: 'xiangchengxian'
          }
        ],
        pinyin: 'ganzizangzuzizhizhou',
        level: 1
      },
      {
        name: '凉山彝族自治州',
        code: '513400',
        children: [
          {
            id: 513423,
            code: 513423,
            name: '盐源县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'yanyuanxian'
          },
          {
            id: 513422,
            code: 513422,
            name: '木里藏族自治县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'mulizangzuzizhixian'
          },
          {
            id: 513431,
            code: 513431,
            name: '昭觉县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'zhaojuexian'
          },
          {
            id: 513430,
            code: 513430,
            name: '金阳县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'jinyangxian'
          },
          {
            id: 513429,
            code: 513429,
            name: '布拖县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'butuoxian'
          },
          {
            id: 513428,
            code: 513428,
            name: '普格县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'pugexian'
          },
          {
            id: 513427,
            code: 513427,
            name: '宁南县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'ningnanxian'
          },
          {
            id: 513426,
            code: 513426,
            name: '会东县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'huidongxian'
          },
          {
            id: 513425,
            code: 513425,
            name: '会理县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'huilixian'
          },
          {
            id: 513424,
            code: 513424,
            name: '德昌县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'dechangxian'
          },
          {
            id: 513437,
            code: 513437,
            name: '雷波县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'leiboxian'
          },
          {
            id: 513436,
            code: 513436,
            name: '美姑县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'meiguxian'
          },
          {
            id: 513435,
            code: 513435,
            name: '甘洛县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'ganluoxian'
          },
          {
            id: 513434,
            code: 513434,
            name: '越西县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'yuexixian'
          },
          {
            id: 513433,
            code: 513433,
            name: '冕宁县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'mianningxian'
          },
          {
            id: 513401,
            code: 513401,
            name: '西昌市',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'xichangshi'
          },
          {
            id: 513432,
            code: 513432,
            name: '喜德县',
            childNode: null,
            level: 2,
            parentNode: 513400,
            identification: null,
            isHot: null,
            pinyin: 'xidexian'
          }
        ],
        pinyin: 'liangshanyizuzizhizhou',
        level: 1
      }
    ],
    initial: 'S',
    geometry: {
      type: 'Point',
      coordinates: [104.07573361373043, 30.650892065754245]
    },
    level: 0
  },
  {
    name: '贵州省',
    pinyin: 'guizhou',
    code: '520000',
    children: [
      {
        name: '贵阳市',
        code: '520100',
        children: [
          {
            id: 520103,
            code: 520103,
            name: '云岩区',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'yunyanqu'
          },
          {
            id: 520102,
            code: 520102,
            name: '南明区',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'nanmingqu'
          },
          {
            id: 520181,
            code: 520181,
            name: '清镇市',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'qingzhenshi'
          },
          {
            id: 520115,
            code: 520115,
            name: '观山湖区',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'guanshanhuqu'
          },
          {
            id: 520113,
            code: 520113,
            name: '白云区',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'baiyunqu'
          },
          {
            id: 520112,
            code: 520112,
            name: '乌当区',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'wudangqu'
          },
          {
            id: 520111,
            code: 520111,
            name: '花溪区',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'huaxiqu'
          },
          {
            id: 520123,
            code: 520123,
            name: '修文县',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'xiuwenxian'
          },
          {
            id: 520122,
            code: 520122,
            name: '息烽县',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'xifengxian'
          },
          {
            id: 520121,
            code: 520121,
            name: '开阳县',
            childNode: null,
            level: 2,
            parentNode: 520100,
            identification: null,
            isHot: null,
            pinyin: 'kaiyangxian'
          }
        ],
        pinyin: 'guiyangshi',
        level: 1
      },
      {
        name: '六盘水市',
        code: '520200',
        children: [
          {
            id: 520221,
            code: 520221,
            name: '水城县',
            childNode: null,
            level: 2,
            parentNode: 520200,
            identification: null,
            isHot: null,
            pinyin: 'shuichengxian'
          },
          {
            id: 520203,
            code: 520203,
            name: '六枝特区',
            childNode: null,
            level: 2,
            parentNode: 520200,
            identification: null,
            isHot: null,
            pinyin: 'liuzhitequ'
          },
          {
            id: 520281,
            code: 520281,
            name: '盘州市',
            childNode: null,
            level: 2,
            parentNode: 520200,
            identification: null,
            isHot: null,
            pinyin: 'panzhoushi'
          },
          {
            id: 520201,
            code: 520201,
            name: '钟山区',
            childNode: null,
            level: 2,
            parentNode: 520200,
            identification: null,
            isHot: null,
            pinyin: 'zhongshanqu'
          }
        ],
        pinyin: 'liupanshuishi',
        level: 1
      },
      {
        name: '遵义市',
        code: '520300',
        children: [
          {
            id: 520327,
            code: 520327,
            name: '凤冈县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'fenggangxian'
          },
          {
            id: 520326,
            code: 520326,
            name: '务川仡佬族苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'wuchuangelaozumiaozuzizhixian'
          },
          {
            id: 520325,
            code: 520325,
            name: '道真仡佬族苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'daozhengelaozumiaozuzizhixian'
          },
          {
            id: 520324,
            code: 520324,
            name: '正安县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'zhenganxian'
          },
          {
            id: 520323,
            code: 520323,
            name: '绥阳县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'suiyangxian'
          },
          {
            id: 520322,
            code: 520322,
            name: '桐梓县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'tongzixian'
          },
          {
            id: 520303,
            code: 520303,
            name: '汇川区',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'huichuanqu'
          },
          {
            id: 520302,
            code: 520302,
            name: '红花岗区',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'honghuagangqu'
          },
          {
            id: 520330,
            code: 520330,
            name: '习水县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'xishuixian'
          },
          {
            id: 520329,
            code: 520329,
            name: '余庆县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'yuqingxian'
          },
          {
            id: 520328,
            code: 520328,
            name: '湄潭县',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'meitanxian'
          },
          {
            id: 520304,
            code: 520304,
            name: '播州区',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'bozhouqu'
          },
          {
            id: 520382,
            code: 520382,
            name: '仁怀市',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'renhuaishi'
          },
          {
            id: 520381,
            code: 520381,
            name: '赤水市',
            childNode: null,
            level: 2,
            parentNode: 520300,
            identification: null,
            isHot: null,
            pinyin: 'chishuishi'
          }
        ],
        pinyin: 'zunyishi',
        level: 1
      },
      {
        name: '安顺市',
        code: '520400',
        children: [
          {
            id: 520423,
            code: 520423,
            name: '镇宁布依族苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520400,
            identification: null,
            isHot: null,
            pinyin: 'zhenningbuyizumiaozuzizhixian'
          },
          {
            id: 520422,
            code: 520422,
            name: '普定县',
            childNode: null,
            level: 2,
            parentNode: 520400,
            identification: null,
            isHot: null,
            pinyin: 'pudingxian'
          },
          {
            id: 520403,
            code: 520403,
            name: '平坝区',
            childNode: null,
            level: 2,
            parentNode: 520400,
            identification: null,
            isHot: null,
            pinyin: 'pingbaqu'
          },
          {
            id: 520402,
            code: 520402,
            name: '西秀区',
            childNode: null,
            level: 2,
            parentNode: 520400,
            identification: null,
            isHot: null,
            pinyin: 'xixiuqu'
          },
          {
            id: 520425,
            code: 520425,
            name: '紫云苗族布依族自治县',
            childNode: null,
            level: 2,
            parentNode: 520400,
            identification: null,
            isHot: null,
            pinyin: 'ziyunmiaozubuyizuzizhixian'
          },
          {
            id: 520424,
            code: 520424,
            name: '关岭布依族苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520400,
            identification: null,
            isHot: null,
            pinyin: 'guanlingbuyizumiaozuzizhixian'
          }
        ],
        pinyin: 'anshunshi',
        level: 1
      },
      {
        name: '毕节市',
        code: '520500',
        children: [
          {
            id: 520502,
            code: 520502,
            name: '七星关区',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'qixingguanqu'
          },
          {
            id: 520527,
            code: 520527,
            name: '赫章县',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'hezhangxian'
          },
          {
            id: 520526,
            code: 520526,
            name: '威宁彝族回族苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'weiningyizuhuizumiaozuzizhixian'
          },
          {
            id: 520525,
            code: 520525,
            name: '纳雍县',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'nayongxian'
          },
          {
            id: 520524,
            code: 520524,
            name: '织金县',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'zhijinxian'
          },
          {
            id: 520523,
            code: 520523,
            name: '金沙县',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'jinshaxian'
          },
          {
            id: 520522,
            code: 520522,
            name: '黔西县',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'qianxixian'
          },
          {
            id: 520521,
            code: 520521,
            name: '大方县',
            childNode: null,
            level: 2,
            parentNode: 520500,
            identification: null,
            isHot: null,
            pinyin: 'dafangxian'
          }
        ],
        pinyin: 'bijieshi',
        level: 1
      },
      {
        name: '铜仁市',
        code: '520600',
        children: [
          {
            id: 520628,
            code: 520628,
            name: '松桃苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'songtaomiaozuzizhixian'
          },
          {
            id: 520627,
            code: 520627,
            name: '沿河土家族自治县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'yanhetujiazuzizhixian'
          },
          {
            id: 520626,
            code: 520626,
            name: '德江县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'dejiangxian'
          },
          {
            id: 520625,
            code: 520625,
            name: '印江土家族苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'yinjiangtujiazumiaozuzizhixian'
          },
          {
            id: 520624,
            code: 520624,
            name: '思南县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'sinanxian'
          },
          {
            id: 520623,
            code: 520623,
            name: '石阡县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'shiqianxian'
          },
          {
            id: 520622,
            code: 520622,
            name: '玉屏侗族自治县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'yupingdongzuzizhixian'
          },
          {
            id: 520621,
            code: 520621,
            name: '江口县',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'jiangkouxian'
          },
          {
            id: 520603,
            code: 520603,
            name: '万山区',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'wanshanqu'
          },
          {
            id: 520602,
            code: 520602,
            name: '碧江区',
            childNode: null,
            level: 2,
            parentNode: 520600,
            identification: null,
            isHot: null,
            pinyin: 'bijiangqu'
          }
        ],
        pinyin: 'tongrenshi',
        level: 1
      },
      {
        name: '黔西南布依族苗族自治州',
        code: '522300',
        children: [
          {
            id: 522327,
            code: 522327,
            name: '册亨县',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'cehengxian'
          },
          {
            id: 522326,
            code: 522326,
            name: '望谟县',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'wangmoxian'
          },
          {
            id: 522325,
            code: 522325,
            name: '贞丰县',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'zhenfengxian'
          },
          {
            id: 522324,
            code: 522324,
            name: '晴隆县',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'qinglongxian'
          },
          {
            id: 522323,
            code: 522323,
            name: '普安县',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'puanxian'
          },
          {
            id: 522302,
            code: 522302,
            name: '兴仁市',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'xingrenshi'
          },
          {
            id: 522301,
            code: 522301,
            name: '兴义市',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'xingyishi'
          },
          {
            id: 522328,
            code: 522328,
            name: '安龙县',
            childNode: null,
            level: 2,
            parentNode: 522300,
            identification: null,
            isHot: null,
            pinyin: 'anlongxian'
          }
        ],
        pinyin: 'qianxinanbuyizumiaozuzizhizhou',
        level: 1
      },
      {
        name: '黔东南苗族侗族自治州',
        code: '522600',
        children: [
          {
            id: 522631,
            code: 522631,
            name: '黎平县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'lipingxian'
          },
          {
            id: 522630,
            code: 522630,
            name: '台江县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'taijiangxian'
          },
          {
            id: 522629,
            code: 522629,
            name: '剑河县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'jianhexian'
          },
          {
            id: 522628,
            code: 522628,
            name: '锦屏县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'jinpingxian'
          },
          {
            id: 522627,
            code: 522627,
            name: '天柱县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'tianzhuxian'
          },
          {
            id: 522626,
            code: 522626,
            name: '岑巩县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'cengongxian'
          },
          {
            id: 522625,
            code: 522625,
            name: '镇远县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'zhenyuanxian'
          },
          {
            id: 522624,
            code: 522624,
            name: '三穗县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'sansuixian'
          },
          {
            id: 522636,
            code: 522636,
            name: '丹寨县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'danzhaixian'
          },
          {
            id: 522635,
            code: 522635,
            name: '麻江县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'majiangxian'
          },
          {
            id: 522634,
            code: 522634,
            name: '雷山县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'leishanxian'
          },
          {
            id: 522633,
            code: 522633,
            name: '从江县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'congjiangxian'
          },
          {
            id: 522601,
            code: 522601,
            name: '凯里市',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'kailishi'
          },
          {
            id: 522632,
            code: 522632,
            name: '榕江县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'rongjiangxian'
          },
          {
            id: 522623,
            code: 522623,
            name: '施秉县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'shibingxian'
          },
          {
            id: 522622,
            code: 522622,
            name: '黄平县',
            childNode: null,
            level: 2,
            parentNode: 522600,
            identification: null,
            isHot: null,
            pinyin: 'huangpingxian'
          }
        ],
        pinyin: 'qiandongnanmiaozudongzuzizhizhou',
        level: 1
      },
      {
        name: '黔南布依族苗族自治州',
        code: '522700',
        children: [
          {
            id: 522727,
            code: 522727,
            name: '平塘县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'pingtangxian'
          },
          {
            id: 522726,
            code: 522726,
            name: '独山县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'dushanxian'
          },
          {
            id: 522725,
            code: 522725,
            name: '瓮安县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'wenganxian'
          },
          {
            id: 522723,
            code: 522723,
            name: '贵定县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'guidingxian'
          },
          {
            id: 522722,
            code: 522722,
            name: '荔波县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'liboxian'
          },
          {
            id: 522702,
            code: 522702,
            name: '福泉市',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'fuquanshi'
          },
          {
            id: 522701,
            code: 522701,
            name: '都匀市',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'douyunshi'
          },
          {
            id: 522732,
            code: 522732,
            name: '三都水族自治县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'sandoushuizuzizhixian'
          },
          {
            id: 522731,
            code: 522731,
            name: '惠水县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'huishuixian'
          },
          {
            id: 522730,
            code: 522730,
            name: '龙里县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'longlixian'
          },
          {
            id: 522729,
            code: 522729,
            name: '长顺县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'changshunxian'
          },
          {
            id: 522728,
            code: 522728,
            name: '罗甸县',
            childNode: null,
            level: 2,
            parentNode: 522700,
            identification: null,
            isHot: null,
            pinyin: 'luodianxian'
          }
        ],
        pinyin: 'qiannanbuyizumiaozuzizhizhou',
        level: 1
      }
    ],
    initial: 'G',
    geometry: {
      type: 'Point',
      coordinates: [106.70720996711137, 26.598192968730064]
    },
    level: 0
  },
  {
    name: '云南省',
    pinyin: 'yunnan',
    code: '530000',
    children: [
      {
        name: '昆明市',
        code: '530100',
        children: [
          {
            id: 530124,
            code: 530124,
            name: '富民县',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'fuminxian'
          },
          {
            id: 530125,
            code: 530125,
            name: '宜良县',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'yiliangxian'
          },
          {
            id: 530126,
            code: 530126,
            name: '石林彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'shilinyizuzizhixian'
          },
          {
            id: 530127,
            code: 530127,
            name: '嵩明县',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'songmingxian'
          },
          {
            id: 530112,
            code: 530112,
            name: '西山区',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'xishanqu'
          },
          {
            id: 530113,
            code: 530113,
            name: '东川区',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'dongchuanqu'
          },
          {
            id: 530114,
            code: 530114,
            name: '呈贡区',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'chenggongqu'
          },
          {
            id: 530115,
            code: 530115,
            name: '晋宁区',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'jinningqu'
          },
          {
            id: 530181,
            code: 530181,
            name: '安宁市',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'anningshi'
          },
          {
            id: 530111,
            code: 530111,
            name: '官渡区',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'guanduqu'
          },
          {
            id: 530128,
            code: 530128,
            name: '禄劝彝族苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'luquanyizumiaozuzizhixian'
          },
          {
            id: 530129,
            code: 530129,
            name: '寻甸回族彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'xundianhuizuyizuzizhixian'
          },
          {
            id: 530102,
            code: 530102,
            name: '五华区',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'wuhuaqu'
          },
          {
            id: 530103,
            code: 530103,
            name: '盘龙区',
            childNode: null,
            level: 2,
            parentNode: 530100,
            identification: null,
            isHot: null,
            pinyin: 'panlongqu'
          }
        ],
        pinyin: 'kunmingshi',
        level: 1
      },
      {
        name: '曲靖市',
        code: '530300',
        children: [
          {
            id: 530381,
            code: 530381,
            name: '宣威市',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'xuanweishi'
          },
          {
            id: 530302,
            code: 530302,
            name: '麒麟区',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'qilinqu'
          },
          {
            id: 530303,
            code: 530303,
            name: '沾益区',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'zhanyiqu'
          },
          {
            id: 530304,
            code: 530304,
            name: '马龙区',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'malongqu'
          },
          {
            id: 530322,
            code: 530322,
            name: '陆良县',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'luliangxian'
          },
          {
            id: 530323,
            code: 530323,
            name: '师宗县',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'shizongxian'
          },
          {
            id: 530324,
            code: 530324,
            name: '罗平县',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'luopingxian'
          },
          {
            id: 530325,
            code: 530325,
            name: '富源县',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'fuyuanxian'
          },
          {
            id: 530326,
            code: 530326,
            name: '会泽县',
            childNode: null,
            level: 2,
            parentNode: 530300,
            identification: null,
            isHot: null,
            pinyin: 'huizexian'
          }
        ],
        pinyin: 'qujingshi',
        level: 1
      },
      {
        name: '玉溪市',
        code: '530400',
        children: [
          {
            id: 530424,
            code: 530424,
            name: '华宁县',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'huaningxian'
          },
          {
            id: 530425,
            code: 530425,
            name: '易门县',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'yimenxian'
          },
          {
            id: 530426,
            code: 530426,
            name: '峨山彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'eshanyizuzizhixian'
          },
          {
            id: 530427,
            code: 530427,
            name: '新平彝族傣族自治县',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'xinpingyizudaizuzizhixian'
          },
          {
            id: 530428,
            code: 530428,
            name: '元江哈尼族彝族傣族自治县',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'yuanjianghanizuyizudaizuzizhixian'
          },
          {
            id: 530402,
            code: 530402,
            name: '红塔区',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'hongtaqu'
          },
          {
            id: 530403,
            code: 530403,
            name: '江川区',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'jiangchuanqu'
          },
          {
            id: 530422,
            code: 530422,
            name: '澄江县',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'chengjiangxian'
          },
          {
            id: 530423,
            code: 530423,
            name: '通海县',
            childNode: null,
            level: 2,
            parentNode: 530400,
            identification: null,
            isHot: null,
            pinyin: 'tonghaixian'
          }
        ],
        pinyin: 'yuxishi',
        level: 1
      },
      {
        name: '保山市',
        code: '530500',
        children: [
          {
            id: 530521,
            code: 530521,
            name: '施甸县',
            childNode: null,
            level: 2,
            parentNode: 530500,
            identification: null,
            isHot: null,
            pinyin: 'shidianxian'
          },
          {
            id: 530523,
            code: 530523,
            name: '龙陵县',
            childNode: null,
            level: 2,
            parentNode: 530500,
            identification: null,
            isHot: null,
            pinyin: 'longlingxian'
          },
          {
            id: 530524,
            code: 530524,
            name: '昌宁县',
            childNode: null,
            level: 2,
            parentNode: 530500,
            identification: null,
            isHot: null,
            pinyin: 'changningxian'
          },
          {
            id: 530581,
            code: 530581,
            name: '腾冲市',
            childNode: null,
            level: 2,
            parentNode: 530500,
            identification: null,
            isHot: null,
            pinyin: 'tengchongshi'
          },
          {
            id: 530502,
            code: 530502,
            name: '隆阳区',
            childNode: null,
            level: 2,
            parentNode: 530500,
            identification: null,
            isHot: null,
            pinyin: 'longyangqu'
          }
        ],
        pinyin: 'baoshanshi',
        level: 1
      },
      {
        name: '昭通市',
        code: '530600',
        children: [
          {
            id: 530602,
            code: 530602,
            name: '昭阳区',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'zhaoyangqu'
          },
          {
            id: 530621,
            code: 530621,
            name: '鲁甸县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'ludianxian'
          },
          {
            id: 530622,
            code: 530622,
            name: '巧家县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'qiaojiaxian'
          },
          {
            id: 530623,
            code: 530623,
            name: '盐津县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'yanjinxian'
          },
          {
            id: 530624,
            code: 530624,
            name: '大关县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'daguanxian'
          },
          {
            id: 530625,
            code: 530625,
            name: '永善县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'yongshanxian'
          },
          {
            id: 530626,
            code: 530626,
            name: '绥江县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'suijiangxian'
          },
          {
            id: 530627,
            code: 530627,
            name: '镇雄县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'zhenxiongxian'
          },
          {
            id: 530628,
            code: 530628,
            name: '彝良县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'yiliangxian'
          },
          {
            id: 530629,
            code: 530629,
            name: '威信县',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'weixinxian'
          },
          {
            id: 530630,
            code: 530630,
            name: '水富市',
            childNode: null,
            level: 2,
            parentNode: 530600,
            identification: null,
            isHot: null,
            pinyin: 'shuifushi'
          }
        ],
        pinyin: 'zhaotongshi',
        level: 1
      },
      {
        name: '丽江市',
        code: '530700',
        children: [
          {
            id: 530702,
            code: 530702,
            name: '古城区',
            childNode: null,
            level: 2,
            parentNode: 530700,
            identification: null,
            isHot: null,
            pinyin: 'guchengqu'
          },
          {
            id: 530721,
            code: 530721,
            name: '玉龙纳西族自治县',
            childNode: null,
            level: 2,
            parentNode: 530700,
            identification: null,
            isHot: null,
            pinyin: 'yulongnaxizuzizhixian'
          },
          {
            id: 530722,
            code: 530722,
            name: '永胜县',
            childNode: null,
            level: 2,
            parentNode: 530700,
            identification: null,
            isHot: null,
            pinyin: 'yongshengxian'
          },
          {
            id: 530723,
            code: 530723,
            name: '华坪县',
            childNode: null,
            level: 2,
            parentNode: 530700,
            identification: null,
            isHot: null,
            pinyin: 'huapingxian'
          },
          {
            id: 530724,
            code: 530724,
            name: '宁蒗彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530700,
            identification: null,
            isHot: null,
            pinyin: 'ninglangyizuzizhixian'
          }
        ],
        pinyin: 'lijiangshi',
        level: 1
      },
      {
        name: '普洱市',
        code: '530800',
        children: [
          {
            id: 530824,
            code: 530824,
            name: '景谷傣族彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'jinggudaizuyizuzizhixian'
          },
          {
            id: 530825,
            code: 530825,
            name: '镇沅彝族哈尼族拉祜族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'zhenyuanyizuhanizulahuzuzizhixian'
          },
          {
            id: 530826,
            code: 530826,
            name: '江城哈尼族彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'jiangchenghanizuyizuzizhixian'
          },
          {
            id: 530827,
            code: 530827,
            name: '孟连傣族拉祜族佤族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'mengliandaizulahuzuwazuzizhixian'
          },
          {
            id: 530828,
            code: 530828,
            name: '澜沧拉祜族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'lancanglahuzuzizhixian'
          },
          {
            id: 530829,
            code: 530829,
            name: '西盟佤族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'ximengwazuzizhixian'
          },
          {
            id: 530802,
            code: 530802,
            name: '思茅区',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'simaoqu'
          },
          {
            id: 530821,
            code: 530821,
            name: '宁洱哈尼族彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'ningerhanizuyizuzizhixian'
          },
          {
            id: 530822,
            code: 530822,
            name: '墨江哈尼族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'mojianghanizuzizhixian'
          },
          {
            id: 530823,
            code: 530823,
            name: '景东彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 530800,
            identification: null,
            isHot: null,
            pinyin: 'jingdongyizuzizhixian'
          }
        ],
        pinyin: 'puershi',
        level: 1
      },
      {
        name: '临沧市',
        code: '530900',
        children: [
          {
            id: 530921,
            code: 530921,
            name: '凤庆县',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'fengqingxian'
          },
          {
            id: 530922,
            code: 530922,
            name: '云县',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'yunxian'
          },
          {
            id: 530923,
            code: 530923,
            name: '永德县',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'yongdexian'
          },
          {
            id: 530924,
            code: 530924,
            name: '镇康县',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'zhenkangxian'
          },
          {
            id: 530925,
            code: 530925,
            name: '双江拉祜族佤族布朗族傣族自治县',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'shuangjianglahuzuwazubulangzudaizuzizhixian'
          },
          {
            id: 530926,
            code: 530926,
            name: '耿马傣族佤族自治县',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'gengmadaizuwazuzizhixian'
          },
          {
            id: 530927,
            code: 530927,
            name: '沧源佤族自治县',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'cangyuanwazuzizhixian'
          },
          {
            id: 530902,
            code: 530902,
            name: '临翔区',
            childNode: null,
            level: 2,
            parentNode: 530900,
            identification: null,
            isHot: null,
            pinyin: 'linxiangqu'
          }
        ],
        pinyin: 'lincangshi',
        level: 1
      },
      {
        name: '楚雄彝族自治州',
        code: '532300',
        children: [
          {
            id: 532328,
            code: 532328,
            name: '元谋县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'yuanmouxian'
          },
          {
            id: 532329,
            code: 532329,
            name: '武定县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'wudingxian'
          },
          {
            id: 532331,
            code: 532331,
            name: '禄丰县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'lufengxian'
          },
          {
            id: 532301,
            code: 532301,
            name: '楚雄市',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'chuxiongshi'
          },
          {
            id: 532322,
            code: 532322,
            name: '双柏县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'shuangbaixian'
          },
          {
            id: 532323,
            code: 532323,
            name: '牟定县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'mudingxian'
          },
          {
            id: 532324,
            code: 532324,
            name: '南华县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'nanhuaxian'
          },
          {
            id: 532325,
            code: 532325,
            name: '姚安县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'yaoanxian'
          },
          {
            id: 532326,
            code: 532326,
            name: '大姚县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'dayaoxian'
          },
          {
            id: 532327,
            code: 532327,
            name: '永仁县',
            childNode: null,
            level: 2,
            parentNode: 532300,
            identification: null,
            isHot: null,
            pinyin: 'yongrenxian'
          }
        ],
        pinyin: 'chuxiongyizuzizhizhou',
        level: 1
      },
      {
        name: '红河哈尼族彝族自治州',
        code: '532500',
        children: [
          {
            id: 532523,
            code: 532523,
            name: '屏边苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'pingbianmiaozuzizhixian'
          },
          {
            id: 532524,
            code: 532524,
            name: '建水县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'jianshuixian'
          },
          {
            id: 532525,
            code: 532525,
            name: '石屏县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'shipingxian'
          },
          {
            id: 532527,
            code: 532527,
            name: '泸西县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'luxixian'
          },
          {
            id: 532504,
            code: 532504,
            name: '弥勒市',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'mileshi'
          },
          {
            id: 532528,
            code: 532528,
            name: '元阳县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'yuanyangxian'
          },
          {
            id: 532529,
            code: 532529,
            name: '红河县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'honghexian'
          },
          {
            id: 532530,
            code: 532530,
            name: '金平苗族瑶族傣族自治县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'jinpingmiaozuyaozudaizuzizhixian'
          },
          {
            id: 532531,
            code: 532531,
            name: '绿春县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'lüchunxian'
          },
          {
            id: 532532,
            code: 532532,
            name: '河口瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'hekouyaozuzizhixian'
          },
          {
            id: 532501,
            code: 532501,
            name: '个旧市',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'gejiushi'
          },
          {
            id: 532502,
            code: 532502,
            name: '开远市',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'kaiyuanshi'
          },
          {
            id: 532503,
            code: 532503,
            name: '蒙自市',
            childNode: null,
            level: 2,
            parentNode: 532500,
            identification: null,
            isHot: null,
            pinyin: 'mengzishi'
          }
        ],
        pinyin: 'honghehanizuyizuzizhizhou',
        level: 1
      },
      {
        name: '文山壮族苗族自治州',
        code: '532600',
        children: [
          {
            id: 532601,
            code: 532601,
            name: '文山市',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'wenshanshi'
          },
          {
            id: 532622,
            code: 532622,
            name: '砚山县',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'yanshanxian'
          },
          {
            id: 532623,
            code: 532623,
            name: '西畴县',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'xichouxian'
          },
          {
            id: 532624,
            code: 532624,
            name: '麻栗坡县',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'malipoxian'
          },
          {
            id: 532625,
            code: 532625,
            name: '马关县',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'maguanxian'
          },
          {
            id: 532626,
            code: 532626,
            name: '丘北县',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'qiubeixian'
          },
          {
            id: 532627,
            code: 532627,
            name: '广南县',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'guangnanxian'
          },
          {
            id: 532628,
            code: 532628,
            name: '富宁县',
            childNode: null,
            level: 2,
            parentNode: 532600,
            identification: null,
            isHot: null,
            pinyin: 'funingxian'
          }
        ],
        pinyin: 'wenshanzhuangzumiaozuzizhizhou',
        level: 1
      },
      {
        name: '西双版纳傣族自治州',
        code: '532800',
        children: [
          {
            id: 532801,
            code: 532801,
            name: '景洪市',
            childNode: null,
            level: 2,
            parentNode: 532800,
            identification: null,
            isHot: null,
            pinyin: 'jinghongshi'
          },
          {
            id: 532822,
            code: 532822,
            name: '勐海县',
            childNode: null,
            level: 2,
            parentNode: 532800,
            identification: null,
            isHot: null,
            pinyin: 'menghaixian'
          },
          {
            id: 532823,
            code: 532823,
            name: '勐腊县',
            childNode: null,
            level: 2,
            parentNode: 532800,
            identification: null,
            isHot: null,
            pinyin: 'menglaxian'
          }
        ],
        pinyin: 'xishuangbannadaizuzizhizhou',
        level: 1
      },
      {
        name: '大理白族自治州',
        code: '532900',
        children: [
          {
            id: 532922,
            code: 532922,
            name: '漾濞彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'yangbiyizuzizhixian'
          },
          {
            id: 532923,
            code: 532923,
            name: '祥云县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'xiangyunxian'
          },
          {
            id: 532924,
            code: 532924,
            name: '宾川县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'binchuanxian'
          },
          {
            id: 532925,
            code: 532925,
            name: '弥渡县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'miduxian'
          },
          {
            id: 532926,
            code: 532926,
            name: '南涧彝族自治县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'nanjianyizuzizhixian'
          },
          {
            id: 532927,
            code: 532927,
            name: '巍山彝族回族自治县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'weishanyizuhuizuzizhixian'
          },
          {
            id: 532928,
            code: 532928,
            name: '永平县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'yongpingxian'
          },
          {
            id: 532929,
            code: 532929,
            name: '云龙县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'yunlongxian'
          },
          {
            id: 532930,
            code: 532930,
            name: '洱源县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'eryuanxian'
          },
          {
            id: 532931,
            code: 532931,
            name: '剑川县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'jianchuanxian'
          },
          {
            id: 532932,
            code: 532932,
            name: '鹤庆县',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'heqingxian'
          },
          {
            id: 532901,
            code: 532901,
            name: '大理市',
            childNode: null,
            level: 2,
            parentNode: 532900,
            identification: null,
            isHot: null,
            pinyin: 'dalishi'
          }
        ],
        pinyin: 'dalibaizuzizhizhou',
        level: 1
      },
      {
        name: '德宏傣族景颇族自治州',
        code: '533100',
        children: [
          {
            id: 533102,
            code: 533102,
            name: '瑞丽市',
            childNode: null,
            level: 2,
            parentNode: 533100,
            identification: null,
            isHot: null,
            pinyin: 'ruilishi'
          },
          {
            id: 533103,
            code: 533103,
            name: '芒市',
            childNode: null,
            level: 2,
            parentNode: 533100,
            identification: null,
            isHot: null,
            pinyin: 'mangshi'
          },
          {
            id: 533122,
            code: 533122,
            name: '梁河县',
            childNode: null,
            level: 2,
            parentNode: 533100,
            identification: null,
            isHot: null,
            pinyin: 'lianghexian'
          },
          {
            id: 533123,
            code: 533123,
            name: '盈江县',
            childNode: null,
            level: 2,
            parentNode: 533100,
            identification: null,
            isHot: null,
            pinyin: 'yingjiangxian'
          },
          {
            id: 533124,
            code: 533124,
            name: '陇川县',
            childNode: null,
            level: 2,
            parentNode: 533100,
            identification: null,
            isHot: null,
            pinyin: 'longchuanxian'
          }
        ],
        pinyin: 'dehongdaizujingpozuzizhizhou',
        level: 1
      },
      {
        name: '怒江傈僳族自治州',
        code: '533300',
        children: [
          {
            id: 533323,
            code: 533323,
            name: '福贡县',
            childNode: null,
            level: 2,
            parentNode: 533300,
            identification: null,
            isHot: null,
            pinyin: 'fugongxian'
          },
          {
            id: 533324,
            code: 533324,
            name: '贡山独龙族怒族自治县',
            childNode: null,
            level: 2,
            parentNode: 533300,
            identification: null,
            isHot: null,
            pinyin: 'gongshandulongzunuzuzizhixian'
          },
          {
            id: 533325,
            code: 533325,
            name: '兰坪白族普米族自治县',
            childNode: null,
            level: 2,
            parentNode: 533300,
            identification: null,
            isHot: null,
            pinyin: 'lanpingbaizupumizuzizhixian'
          },
          {
            id: 533301,
            code: 533301,
            name: '泸水市',
            childNode: null,
            level: 2,
            parentNode: 533300,
            identification: null,
            isHot: null,
            pinyin: 'lushuishi'
          }
        ],
        pinyin: 'nujianglisuzuzizhizhou',
        level: 1
      },
      {
        name: '迪庆藏族自治州',
        code: '533400',
        children: [
          {
            id: 533401,
            code: 533401,
            name: '香格里拉市',
            childNode: null,
            level: 2,
            parentNode: 533400,
            identification: null,
            isHot: null,
            pinyin: 'xianggelilashi'
          },
          {
            id: 533422,
            code: 533422,
            name: '德钦县',
            childNode: null,
            level: 2,
            parentNode: 533400,
            identification: null,
            isHot: null,
            pinyin: 'deqinxian'
          },
          {
            id: 533423,
            code: 533423,
            name: '维西傈僳族自治县',
            childNode: null,
            level: 2,
            parentNode: 533400,
            identification: null,
            isHot: null,
            pinyin: 'weixilisuzuzizhixian'
          }
        ],
        pinyin: 'diqingzangzuzizhizhou',
        level: 1
      }
    ],
    initial: 'Y',
    geometry: {
      type: 'Point',
      coordinates: [102.70971985565777, 25.04529142584193]
    },
    level: 0
  },
  {
    name: '陕西省',
    pinyin: 'shaanxi',
    code: '610000',
    children: [
      {
        name: '西安市',
        code: '610100',
        children: [
          {
            id: 610122,
            code: 610122,
            name: '蓝田县',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'lantianxian'
          },
          {
            id: 610124,
            code: 610124,
            name: '周至县',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'zhouzhixian'
          },
          {
            id: 610113,
            code: 610113,
            name: '雁塔区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'yantaqu'
          },
          {
            id: 610112,
            code: 610112,
            name: '未央区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'weiyangqu'
          },
          {
            id: 610115,
            code: 610115,
            name: '临潼区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'lintongqu'
          },
          {
            id: 610114,
            code: 610114,
            name: '阎良区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'yanliangqu'
          },
          {
            id: 610117,
            code: 610117,
            name: '高陵区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'gaolingqu'
          },
          {
            id: 610116,
            code: 610116,
            name: '长安区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'changanqu'
          },
          {
            id: 610118,
            code: 610118,
            name: '鄠邑区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'huyiqu'
          },
          {
            id: 610104,
            code: 610104,
            name: '莲湖区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'lianhuqu'
          },
          {
            id: 610111,
            code: 610111,
            name: '灞桥区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'baqiaoqu'
          },
          {
            id: 610103,
            code: 610103,
            name: '碑林区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'beilinqu'
          },
          {
            id: 610102,
            code: 610102,
            name: '新城区',
            childNode: null,
            level: 2,
            parentNode: 610100,
            identification: null,
            isHot: null,
            pinyin: 'xinchengqu'
          }
        ],
        pinyin: 'xianshi',
        level: 1
      },
      {
        name: '铜川市',
        code: '610200',
        children: [
          {
            id: 610203,
            code: 610203,
            name: '印台区',
            childNode: null,
            level: 2,
            parentNode: 610200,
            identification: null,
            isHot: null,
            pinyin: 'yintaiqu'
          },
          {
            id: 610202,
            code: 610202,
            name: '王益区',
            childNode: null,
            level: 2,
            parentNode: 610200,
            identification: null,
            isHot: null,
            pinyin: 'wangyiqu'
          },
          {
            id: 610204,
            code: 610204,
            name: '耀州区',
            childNode: null,
            level: 2,
            parentNode: 610200,
            identification: null,
            isHot: null,
            pinyin: 'yaozhouqu'
          },
          {
            id: 610222,
            code: 610222,
            name: '宜君县',
            childNode: null,
            level: 2,
            parentNode: 610200,
            identification: null,
            isHot: null,
            pinyin: 'yijunxian'
          }
        ],
        pinyin: 'tongchuanshi',
        level: 1
      },
      {
        name: '宝鸡市',
        code: '610300',
        children: [
          {
            id: 610329,
            code: 610329,
            name: '麟游县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'linyouxian'
          },
          {
            id: 610328,
            code: 610328,
            name: '千阳县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'qianyangxian'
          },
          {
            id: 610331,
            code: 610331,
            name: '太白县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'taibaixian'
          },
          {
            id: 610330,
            code: 610330,
            name: '凤县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'fengxian'
          },
          {
            id: 610303,
            code: 610303,
            name: '金台区',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'jintaiqu'
          },
          {
            id: 610302,
            code: 610302,
            name: '渭滨区',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'weibinqu'
          },
          {
            id: 610304,
            code: 610304,
            name: '陈仓区',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'chencangqu'
          },
          {
            id: 610323,
            code: 610323,
            name: '岐山县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'qishanxian'
          },
          {
            id: 610322,
            code: 610322,
            name: '凤翔县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'fengxiangxian'
          },
          {
            id: 610324,
            code: 610324,
            name: '扶风县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'fufengxian'
          },
          {
            id: 610327,
            code: 610327,
            name: '陇县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'longxian'
          },
          {
            id: 610326,
            code: 610326,
            name: '眉县',
            childNode: null,
            level: 2,
            parentNode: 610300,
            identification: null,
            isHot: null,
            pinyin: 'meixian'
          }
        ],
        pinyin: 'baojishi',
        level: 1
      },
      {
        name: '咸阳市',
        code: '610400',
        children: [
          {
            id: 610403,
            code: 610403,
            name: '杨陵区',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'yanglingqu'
          },
          {
            id: 610402,
            code: 610402,
            name: '秦都区',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'qindouqu'
          },
          {
            id: 610404,
            code: 610404,
            name: '渭城区',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'weichengqu'
          },
          {
            id: 610425,
            code: 610425,
            name: '礼泉县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'liquanxian'
          },
          {
            id: 610424,
            code: 610424,
            name: '乾县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'qianxian'
          },
          {
            id: 610426,
            code: 610426,
            name: '永寿县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'yongshouxian'
          },
          {
            id: 610429,
            code: 610429,
            name: '旬邑县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'xunyixian'
          },
          {
            id: 610428,
            code: 610428,
            name: '长武县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'changwuxian'
          },
          {
            id: 610431,
            code: 610431,
            name: '武功县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'wugongxian'
          },
          {
            id: 610430,
            code: 610430,
            name: '淳化县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'chunhuaxian'
          },
          {
            id: 610481,
            code: 610481,
            name: '兴平市',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'xingpingshi'
          },
          {
            id: 610482,
            code: 610482,
            name: '彬州市',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'binzhoushi'
          },
          {
            id: 610423,
            code: 610423,
            name: '泾阳县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'jingyangxian'
          },
          {
            id: 610422,
            code: 610422,
            name: '三原县',
            childNode: null,
            level: 2,
            parentNode: 610400,
            identification: null,
            isHot: null,
            pinyin: 'sanyuanxian'
          }
        ],
        pinyin: 'xianyangshi',
        level: 1
      },
      {
        name: '渭南市',
        code: '610500',
        children: [
          {
            id: 610523,
            code: 610523,
            name: '大荔县',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'dalixian'
          },
          {
            id: 610522,
            code: 610522,
            name: '潼关县',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'tongguanxian'
          },
          {
            id: 610525,
            code: 610525,
            name: '澄城县',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'chengchengxian'
          },
          {
            id: 610524,
            code: 610524,
            name: '合阳县',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'heyangxian'
          },
          {
            id: 610527,
            code: 610527,
            name: '白水县',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'baishuixian'
          },
          {
            id: 610526,
            code: 610526,
            name: '蒲城县',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'puchengxian'
          },
          {
            id: 610528,
            code: 610528,
            name: '富平县',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'fupingxian'
          },
          {
            id: 610581,
            code: 610581,
            name: '韩城市',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'hanchengshi'
          },
          {
            id: 610503,
            code: 610503,
            name: '华州区',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'huazhouqu'
          },
          {
            id: 610582,
            code: 610582,
            name: '华阴市',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'huayinshi'
          },
          {
            id: 610502,
            code: 610502,
            name: '临渭区',
            childNode: null,
            level: 2,
            parentNode: 610500,
            identification: null,
            isHot: null,
            pinyin: 'linweiqu'
          }
        ],
        pinyin: 'weinanshi',
        level: 1
      },
      {
        name: '延安市',
        code: '610600',
        children: [
          {
            id: 610632,
            code: 610632,
            name: '黄陵县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'huanglingxian'
          },
          {
            id: 610603,
            code: 610603,
            name: '安塞区',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'ansaiqu'
          },
          {
            id: 610602,
            code: 610602,
            name: '宝塔区',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'baotaqu'
          },
          {
            id: 610625,
            code: 610625,
            name: '志丹县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'zhidanxian'
          },
          {
            id: 610627,
            code: 610627,
            name: '甘泉县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'ganquanxian'
          },
          {
            id: 610626,
            code: 610626,
            name: '吴起县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'wuqixian'
          },
          {
            id: 610629,
            code: 610629,
            name: '洛川县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'luochuanxian'
          },
          {
            id: 610628,
            code: 610628,
            name: '富县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'fuxian'
          },
          {
            id: 610631,
            code: 610631,
            name: '黄龙县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'huanglongxian'
          },
          {
            id: 610630,
            code: 610630,
            name: '宜川县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'yichuanxian'
          },
          {
            id: 610621,
            code: 610621,
            name: '延长县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'yanchangxian'
          },
          {
            id: 610623,
            code: 610623,
            name: '子长县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'zichangxian'
          },
          {
            id: 610622,
            code: 610622,
            name: '延川县',
            childNode: null,
            level: 2,
            parentNode: 610600,
            identification: null,
            isHot: null,
            pinyin: 'yanchuanxian'
          }
        ],
        pinyin: 'yananshi',
        level: 1
      },
      {
        name: '汉中市',
        code: '610700',
        children: [
          {
            id: 610729,
            code: 610729,
            name: '留坝县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'liubaxian'
          },
          {
            id: 610728,
            code: 610728,
            name: '镇巴县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'zhenbaxian'
          },
          {
            id: 610730,
            code: 610730,
            name: '佛坪县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'fopingxian'
          },
          {
            id: 610703,
            code: 610703,
            name: '南郑区',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'nanzhengqu'
          },
          {
            id: 610702,
            code: 610702,
            name: '汉台区',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'hantaiqu'
          },
          {
            id: 610723,
            code: 610723,
            name: '洋县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'yangxian'
          },
          {
            id: 610722,
            code: 610722,
            name: '城固县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'chengguxian'
          },
          {
            id: 610725,
            code: 610725,
            name: '勉县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'mianxian'
          },
          {
            id: 610724,
            code: 610724,
            name: '西乡县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'xixiangxian'
          },
          {
            id: 610727,
            code: 610727,
            name: '略阳县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'lüeyangxian'
          },
          {
            id: 610726,
            code: 610726,
            name: '宁强县',
            childNode: null,
            level: 2,
            parentNode: 610700,
            identification: null,
            isHot: null,
            pinyin: 'ningqiangxian'
          }
        ],
        pinyin: 'hanzhongshi',
        level: 1
      },
      {
        name: '榆林市',
        code: '610800',
        children: [
          {
            id: 610825,
            code: 610825,
            name: '定边县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'dingbianxian'
          },
          {
            id: 610824,
            code: 610824,
            name: '靖边县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'jingbianxian'
          },
          {
            id: 610827,
            code: 610827,
            name: '米脂县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'mizhixian'
          },
          {
            id: 610826,
            code: 610826,
            name: '绥德县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'suidexian'
          },
          {
            id: 610829,
            code: 610829,
            name: '吴堡县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'wubaoxian'
          },
          {
            id: 610828,
            code: 610828,
            name: '佳县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'jiaxian'
          },
          {
            id: 610831,
            code: 610831,
            name: '子洲县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'zizhouxian'
          },
          {
            id: 610830,
            code: 610830,
            name: '清涧县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'qingjianxian'
          },
          {
            id: 610881,
            code: 610881,
            name: '神木市',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'shenmushi'
          },
          {
            id: 610803,
            code: 610803,
            name: '横山区',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'hengshanqu'
          },
          {
            id: 610802,
            code: 610802,
            name: '榆阳区',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'yuyangqu'
          },
          {
            id: 610822,
            code: 610822,
            name: '府谷县',
            childNode: null,
            level: 2,
            parentNode: 610800,
            identification: null,
            isHot: null,
            pinyin: 'fuguxian'
          }
        ],
        pinyin: 'yulinshi',
        level: 1
      },
      {
        name: '安康市',
        code: '610900',
        children: [
          {
            id: 610921,
            code: 610921,
            name: '汉阴县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'hanyinxian'
          },
          {
            id: 610923,
            code: 610923,
            name: '宁陕县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'ningshanxian'
          },
          {
            id: 610922,
            code: 610922,
            name: '石泉县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'shiquanxian'
          },
          {
            id: 610925,
            code: 610925,
            name: '岚皋县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'langaoxian'
          },
          {
            id: 610924,
            code: 610924,
            name: '紫阳县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'ziyangxian'
          },
          {
            id: 610927,
            code: 610927,
            name: '镇坪县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'zhenpingxian'
          },
          {
            id: 610926,
            code: 610926,
            name: '平利县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'pinglixian'
          },
          {
            id: 610929,
            code: 610929,
            name: '白河县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'baihexian'
          },
          {
            id: 610928,
            code: 610928,
            name: '旬阳县',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'xunyangxian'
          },
          {
            id: 610902,
            code: 610902,
            name: '汉滨区',
            childNode: null,
            level: 2,
            parentNode: 610900,
            identification: null,
            isHot: null,
            pinyin: 'hanbinqu'
          }
        ],
        pinyin: 'ankangshi',
        level: 1
      },
      {
        name: '商洛市',
        code: '611000',
        children: [
          {
            id: 611002,
            code: 611002,
            name: '商州区',
            childNode: null,
            level: 2,
            parentNode: 611000,
            identification: null,
            isHot: null,
            pinyin: 'shangzhouqu'
          },
          {
            id: 611021,
            code: 611021,
            name: '洛南县',
            childNode: null,
            level: 2,
            parentNode: 611000,
            identification: null,
            isHot: null,
            pinyin: 'luonanxian'
          },
          {
            id: 611023,
            code: 611023,
            name: '商南县',
            childNode: null,
            level: 2,
            parentNode: 611000,
            identification: null,
            isHot: null,
            pinyin: 'shangnanxian'
          },
          {
            id: 611022,
            code: 611022,
            name: '丹凤县',
            childNode: null,
            level: 2,
            parentNode: 611000,
            identification: null,
            isHot: null,
            pinyin: 'danfengxian'
          },
          {
            id: 611025,
            code: 611025,
            name: '镇安县',
            childNode: null,
            level: 2,
            parentNode: 611000,
            identification: null,
            isHot: null,
            pinyin: 'zhenanxian'
          },
          {
            id: 611024,
            code: 611024,
            name: '山阳县',
            childNode: null,
            level: 2,
            parentNode: 611000,
            identification: null,
            isHot: null,
            pinyin: 'shanyangxian'
          },
          {
            id: 611026,
            code: 611026,
            name: '柞水县',
            childNode: null,
            level: 2,
            parentNode: 611000,
            identification: null,
            isHot: null,
            pinyin: 'zhashuixian'
          }
        ],
        pinyin: 'shangluoshi',
        level: 1
      }
    ],
    initial: 'S',
    geometry: {
      type: 'Point',
      coordinates: [108.95419625511956, 34.26482400996774]
    },
    level: 0
  },
  {
    name: '甘肃省',
    pinyin: 'gansu',
    code: '620000',
    children: [
      {
        name: '兰州市',
        code: '620100',
        children: [
          {
            id: 620121,
            code: 620121,
            name: '永登县',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'yongdengxian'
          },
          {
            id: 620105,
            code: 620105,
            name: '安宁区',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'anningqu'
          },
          {
            id: 620104,
            code: 620104,
            name: '西固区',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'xiguqu'
          },
          {
            id: 620123,
            code: 620123,
            name: '榆中县',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'yuzhongxian'
          },
          {
            id: 620122,
            code: 620122,
            name: '皋兰县',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'gaolanxian'
          },
          {
            id: 620111,
            code: 620111,
            name: '红古区',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'hongguqu'
          },
          {
            id: 620103,
            code: 620103,
            name: '七里河区',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'qilihequ'
          },
          {
            id: 620102,
            code: 620102,
            name: '城关区',
            childNode: null,
            level: 2,
            parentNode: 620100,
            identification: null,
            isHot: null,
            pinyin: 'chengguanqu'
          }
        ],
        pinyin: 'lanzhoushi',
        level: 1
      },
      {
        name: '嘉峪关市',
        code: '620200',
        children: [
          {
            id: 620201,
            code: 620201,
            name: '市辖区',
            childNode: null,
            level: 2,
            parentNode: 620200,
            identification: null,
            isHot: null,
            pinyin: 'shixiaqu'
          }
        ],
        pinyin: 'jiayuguanshi',
        level: 1
      },
      {
        name: '金昌市',
        code: '620300',
        children: [
          {
            id: 620302,
            code: 620302,
            name: '金川区',
            childNode: null,
            level: 2,
            parentNode: 620300,
            identification: null,
            isHot: null,
            pinyin: 'jinchuanqu'
          },
          {
            id: 620321,
            code: 620321,
            name: '永昌县',
            childNode: null,
            level: 2,
            parentNode: 620300,
            identification: null,
            isHot: null,
            pinyin: 'yongchangxian'
          }
        ],
        pinyin: 'jinchangshi',
        level: 1
      },
      {
        name: '白银市',
        code: '620400',
        children: [
          {
            id: 620403,
            code: 620403,
            name: '平川区',
            childNode: null,
            level: 2,
            parentNode: 620400,
            identification: null,
            isHot: null,
            pinyin: 'pingchuanqu'
          },
          {
            id: 620402,
            code: 620402,
            name: '白银区',
            childNode: null,
            level: 2,
            parentNode: 620400,
            identification: null,
            isHot: null,
            pinyin: 'baiyinqu'
          },
          {
            id: 620421,
            code: 620421,
            name: '靖远县',
            childNode: null,
            level: 2,
            parentNode: 620400,
            identification: null,
            isHot: null,
            pinyin: 'jingyuanxian'
          },
          {
            id: 620423,
            code: 620423,
            name: '景泰县',
            childNode: null,
            level: 2,
            parentNode: 620400,
            identification: null,
            isHot: null,
            pinyin: 'jingtaixian'
          },
          {
            id: 620422,
            code: 620422,
            name: '会宁县',
            childNode: null,
            level: 2,
            parentNode: 620400,
            identification: null,
            isHot: null,
            pinyin: 'huiningxian'
          }
        ],
        pinyin: 'baiyinshi',
        level: 1
      },
      {
        name: '天水市',
        code: '620500',
        children: [
          {
            id: 620521,
            code: 620521,
            name: '清水县',
            childNode: null,
            level: 2,
            parentNode: 620500,
            identification: null,
            isHot: null,
            pinyin: 'qingshuixian'
          },
          {
            id: 620523,
            code: 620523,
            name: '甘谷县',
            childNode: null,
            level: 2,
            parentNode: 620500,
            identification: null,
            isHot: null,
            pinyin: 'ganguxian'
          },
          {
            id: 620522,
            code: 620522,
            name: '秦安县',
            childNode: null,
            level: 2,
            parentNode: 620500,
            identification: null,
            isHot: null,
            pinyin: 'qinanxian'
          },
          {
            id: 620525,
            code: 620525,
            name: '张家川回族自治县',
            childNode: null,
            level: 2,
            parentNode: 620500,
            identification: null,
            isHot: null,
            pinyin: 'zhangjiachuanhuizuzizhixian'
          },
          {
            id: 620524,
            code: 620524,
            name: '武山县',
            childNode: null,
            level: 2,
            parentNode: 620500,
            identification: null,
            isHot: null,
            pinyin: 'wushanxian'
          },
          {
            id: 620503,
            code: 620503,
            name: '麦积区',
            childNode: null,
            level: 2,
            parentNode: 620500,
            identification: null,
            isHot: null,
            pinyin: 'maijiqu'
          },
          {
            id: 620502,
            code: 620502,
            name: '秦州区',
            childNode: null,
            level: 2,
            parentNode: 620500,
            identification: null,
            isHot: null,
            pinyin: 'qinzhouqu'
          }
        ],
        pinyin: 'tianshuishi',
        level: 1
      },
      {
        name: '武威市',
        code: '620600',
        children: [
          {
            id: 620602,
            code: 620602,
            name: '凉州区',
            childNode: null,
            level: 2,
            parentNode: 620600,
            identification: null,
            isHot: null,
            pinyin: 'liangzhouqu'
          },
          {
            id: 620621,
            code: 620621,
            name: '民勤县',
            childNode: null,
            level: 2,
            parentNode: 620600,
            identification: null,
            isHot: null,
            pinyin: 'minqinxian'
          },
          {
            id: 620623,
            code: 620623,
            name: '天祝藏族自治县',
            childNode: null,
            level: 2,
            parentNode: 620600,
            identification: null,
            isHot: null,
            pinyin: 'tianzhuzangzuzizhixian'
          },
          {
            id: 620622,
            code: 620622,
            name: '古浪县',
            childNode: null,
            level: 2,
            parentNode: 620600,
            identification: null,
            isHot: null,
            pinyin: 'gulangxian'
          }
        ],
        pinyin: 'wuweishi',
        level: 1
      },
      {
        name: '张掖市',
        code: '620700',
        children: [
          {
            id: 620702,
            code: 620702,
            name: '甘州区',
            childNode: null,
            level: 2,
            parentNode: 620700,
            identification: null,
            isHot: null,
            pinyin: 'ganzhouqu'
          },
          {
            id: 620721,
            code: 620721,
            name: '肃南裕固族自治县',
            childNode: null,
            level: 2,
            parentNode: 620700,
            identification: null,
            isHot: null,
            pinyin: 'sunanyuguzuzizhixian'
          },
          {
            id: 620723,
            code: 620723,
            name: '临泽县',
            childNode: null,
            level: 2,
            parentNode: 620700,
            identification: null,
            isHot: null,
            pinyin: 'linzexian'
          },
          {
            id: 620722,
            code: 620722,
            name: '民乐县',
            childNode: null,
            level: 2,
            parentNode: 620700,
            identification: null,
            isHot: null,
            pinyin: 'minyuexian'
          },
          {
            id: 620725,
            code: 620725,
            name: '山丹县',
            childNode: null,
            level: 2,
            parentNode: 620700,
            identification: null,
            isHot: null,
            pinyin: 'shandanxian'
          },
          {
            id: 620724,
            code: 620724,
            name: '高台县',
            childNode: null,
            level: 2,
            parentNode: 620700,
            identification: null,
            isHot: null,
            pinyin: 'gaotaixian'
          }
        ],
        pinyin: 'zhangyeshi',
        level: 1
      },
      {
        name: '平凉市',
        code: '620800',
        children: [
          {
            id: 620825,
            code: 620825,
            name: '庄浪县',
            childNode: null,
            level: 2,
            parentNode: 620800,
            identification: null,
            isHot: null,
            pinyin: 'zhuanglangxian'
          },
          {
            id: 620826,
            code: 620826,
            name: '静宁县',
            childNode: null,
            level: 2,
            parentNode: 620800,
            identification: null,
            isHot: null,
            pinyin: 'jingningxian'
          },
          {
            id: 620881,
            code: 620881,
            name: '华亭市',
            childNode: null,
            level: 2,
            parentNode: 620800,
            identification: null,
            isHot: null,
            pinyin: 'huatingshi'
          },
          {
            id: 620802,
            code: 620802,
            name: '崆峒区',
            childNode: null,
            level: 2,
            parentNode: 620800,
            identification: null,
            isHot: null,
            pinyin: 'kongtongqu'
          },
          {
            id: 620821,
            code: 620821,
            name: '泾川县',
            childNode: null,
            level: 2,
            parentNode: 620800,
            identification: null,
            isHot: null,
            pinyin: 'jingchuanxian'
          },
          {
            id: 620823,
            code: 620823,
            name: '崇信县',
            childNode: null,
            level: 2,
            parentNode: 620800,
            identification: null,
            isHot: null,
            pinyin: 'chongxinxian'
          },
          {
            id: 620822,
            code: 620822,
            name: '灵台县',
            childNode: null,
            level: 2,
            parentNode: 620800,
            identification: null,
            isHot: null,
            pinyin: 'lingtaixian'
          }
        ],
        pinyin: 'pingliangshi',
        level: 1
      },
      {
        name: '酒泉市',
        code: '620900',
        children: [
          {
            id: 620921,
            code: 620921,
            name: '金塔县',
            childNode: null,
            level: 2,
            parentNode: 620900,
            identification: null,
            isHot: null,
            pinyin: 'jintaxian'
          },
          {
            id: 620923,
            code: 620923,
            name: '肃北蒙古族自治县',
            childNode: null,
            level: 2,
            parentNode: 620900,
            identification: null,
            isHot: null,
            pinyin: 'subeimengguzuzizhixian'
          },
          {
            id: 620922,
            code: 620922,
            name: '瓜州县',
            childNode: null,
            level: 2,
            parentNode: 620900,
            identification: null,
            isHot: null,
            pinyin: 'guazhouxian'
          },
          {
            id: 620924,
            code: 620924,
            name: '阿克塞哈萨克族自治县',
            childNode: null,
            level: 2,
            parentNode: 620900,
            identification: null,
            isHot: null,
            pinyin: 'akesaihasakezuzizhixian'
          },
          {
            id: 620981,
            code: 620981,
            name: '玉门市',
            childNode: null,
            level: 2,
            parentNode: 620900,
            identification: null,
            isHot: null,
            pinyin: 'yumenshi'
          },
          {
            id: 620982,
            code: 620982,
            name: '敦煌市',
            childNode: null,
            level: 2,
            parentNode: 620900,
            identification: null,
            isHot: null,
            pinyin: 'dunhuangshi'
          },
          {
            id: 620902,
            code: 620902,
            name: '肃州区',
            childNode: null,
            level: 2,
            parentNode: 620900,
            identification: null,
            isHot: null,
            pinyin: 'suzhouqu'
          }
        ],
        pinyin: 'jiuquanshi',
        level: 1
      },
      {
        name: '庆阳市',
        code: '621000',
        children: [
          {
            id: 621002,
            code: 621002,
            name: '西峰区',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'xifengqu'
          },
          {
            id: 621021,
            code: 621021,
            name: '庆城县',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'qingchengxian'
          },
          {
            id: 621023,
            code: 621023,
            name: '华池县',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'huachixian'
          },
          {
            id: 621022,
            code: 621022,
            name: '环县',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'huanxian'
          },
          {
            id: 621025,
            code: 621025,
            name: '正宁县',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'zhengningxian'
          },
          {
            id: 621024,
            code: 621024,
            name: '合水县',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'heshuixian'
          },
          {
            id: 621027,
            code: 621027,
            name: '镇原县',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'zhenyuanxian'
          },
          {
            id: 621026,
            code: 621026,
            name: '宁县',
            childNode: null,
            level: 2,
            parentNode: 621000,
            identification: null,
            isHot: null,
            pinyin: 'ningxian'
          }
        ],
        pinyin: 'qingyangshi',
        level: 1
      },
      {
        name: '定西市',
        code: '621100',
        children: [
          {
            id: 621102,
            code: 621102,
            name: '安定区',
            childNode: null,
            level: 2,
            parentNode: 621100,
            identification: null,
            isHot: null,
            pinyin: 'andingqu'
          },
          {
            id: 621121,
            code: 621121,
            name: '通渭县',
            childNode: null,
            level: 2,
            parentNode: 621100,
            identification: null,
            isHot: null,
            pinyin: 'tongweixian'
          },
          {
            id: 621123,
            code: 621123,
            name: '渭源县',
            childNode: null,
            level: 2,
            parentNode: 621100,
            identification: null,
            isHot: null,
            pinyin: 'weiyuanxian'
          },
          {
            id: 621122,
            code: 621122,
            name: '陇西县',
            childNode: null,
            level: 2,
            parentNode: 621100,
            identification: null,
            isHot: null,
            pinyin: 'longxixian'
          },
          {
            id: 621125,
            code: 621125,
            name: '漳县',
            childNode: null,
            level: 2,
            parentNode: 621100,
            identification: null,
            isHot: null,
            pinyin: 'zhangxian'
          },
          {
            id: 621124,
            code: 621124,
            name: '临洮县',
            childNode: null,
            level: 2,
            parentNode: 621100,
            identification: null,
            isHot: null,
            pinyin: 'lintaoxian'
          },
          {
            id: 621126,
            code: 621126,
            name: '岷县',
            childNode: null,
            level: 2,
            parentNode: 621100,
            identification: null,
            isHot: null,
            pinyin: 'minxian'
          }
        ],
        pinyin: 'dingxishi',
        level: 1
      },
      {
        name: '陇南市',
        code: '621200',
        children: [
          {
            id: 621225,
            code: 621225,
            name: '西和县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'xihexian'
          },
          {
            id: 621224,
            code: 621224,
            name: '康县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'kangxian'
          },
          {
            id: 621227,
            code: 621227,
            name: '徽县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'huixian'
          },
          {
            id: 621226,
            code: 621226,
            name: '礼县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'lixian'
          },
          {
            id: 621228,
            code: 621228,
            name: '两当县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'liangdangxian'
          },
          {
            id: 621202,
            code: 621202,
            name: '武都区',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'wudouqu'
          },
          {
            id: 621221,
            code: 621221,
            name: '成县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'chengxian'
          },
          {
            id: 621223,
            code: 621223,
            name: '宕昌县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'dangchangxian'
          },
          {
            id: 621222,
            code: 621222,
            name: '文县',
            childNode: null,
            level: 2,
            parentNode: 621200,
            identification: null,
            isHot: null,
            pinyin: 'wenxian'
          }
        ],
        pinyin: 'longnanshi',
        level: 1
      },
      {
        name: '临夏回族自治州',
        code: '622900',
        children: [
          {
            id: 622921,
            code: 622921,
            name: '临夏县',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'linxiaxian'
          },
          {
            id: 622923,
            code: 622923,
            name: '永靖县',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'yongjingxian'
          },
          {
            id: 622922,
            code: 622922,
            name: '康乐县',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'kanglexian'
          },
          {
            id: 622925,
            code: 622925,
            name: '和政县',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'hezhengxian'
          },
          {
            id: 622924,
            code: 622924,
            name: '广河县',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'guanghexian'
          },
          {
            id: 622927,
            code: 622927,
            name: '积石山保安族东乡族撒拉族自治县',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'jishishanbaoanzudongxiangzusalazuzizhixian'
          },
          {
            id: 622926,
            code: 622926,
            name: '东乡族自治县',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'dongxiangzuzizhixian'
          },
          {
            id: 622901,
            code: 622901,
            name: '临夏市',
            childNode: null,
            level: 2,
            parentNode: 622900,
            identification: null,
            isHot: null,
            pinyin: 'linxiashi'
          }
        ],
        pinyin: 'linxiahuizuzizhizhou',
        level: 1
      },
      {
        name: '甘南藏族自治州',
        code: '623000',
        children: [
          {
            id: 623001,
            code: 623001,
            name: '合作市',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'hezuoshi'
          },
          {
            id: 623021,
            code: 623021,
            name: '临潭县',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'lintanxian'
          },
          {
            id: 623023,
            code: 623023,
            name: '舟曲县',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'zhouquxian'
          },
          {
            id: 623022,
            code: 623022,
            name: '卓尼县',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'zhuonixian'
          },
          {
            id: 623025,
            code: 623025,
            name: '玛曲县',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'maquxian'
          },
          {
            id: 623024,
            code: 623024,
            name: '迭部县',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'diebuxian'
          },
          {
            id: 623027,
            code: 623027,
            name: '夏河县',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'xiahexian'
          },
          {
            id: 623026,
            code: 623026,
            name: '碌曲县',
            childNode: null,
            level: 2,
            parentNode: 623000,
            identification: null,
            isHot: null,
            pinyin: 'luquxian'
          }
        ],
        pinyin: 'gannanzangzuzizhizhou',
        level: 1
      }
    ],
    initial: 'G',
    geometry: {
      type: 'Point',
      coordinates: [103.82631790500267, 36.05940154577663]
    },
    level: 0
  },
  {
    name: '青海省',
    pinyin: 'qinghai',
    code: '630000',
    children: [
      {
        name: '西宁市',
        code: '630100',
        children: [
          {
            id: 630121,
            code: 630121,
            name: '大通回族土族自治县',
            childNode: null,
            level: 2,
            parentNode: 630100,
            identification: null,
            isHot: null,
            pinyin: 'datonghuizutuzuzizhixian'
          },
          {
            id: 630105,
            code: 630105,
            name: '城北区',
            childNode: null,
            level: 2,
            parentNode: 630100,
            identification: null,
            isHot: null,
            pinyin: 'chengbeiqu'
          },
          {
            id: 630104,
            code: 630104,
            name: '城西区',
            childNode: null,
            level: 2,
            parentNode: 630100,
            identification: null,
            isHot: null,
            pinyin: 'chengxiqu'
          },
          {
            id: 630123,
            code: 630123,
            name: '湟源县',
            childNode: null,
            level: 2,
            parentNode: 630100,
            identification: null,
            isHot: null,
            pinyin: 'huangyuanxian'
          },
          {
            id: 630122,
            code: 630122,
            name: '湟中县',
            childNode: null,
            level: 2,
            parentNode: 630100,
            identification: null,
            isHot: null,
            pinyin: 'huangzhongxian'
          },
          {
            id: 630103,
            code: 630103,
            name: '城中区',
            childNode: null,
            level: 2,
            parentNode: 630100,
            identification: null,
            isHot: null,
            pinyin: 'chengzhongqu'
          },
          {
            id: 630102,
            code: 630102,
            name: '城东区',
            childNode: null,
            level: 2,
            parentNode: 630100,
            identification: null,
            isHot: null,
            pinyin: 'chengdongqu'
          }
        ],
        pinyin: 'xiningshi',
        level: 1
      },
      {
        name: '海东市',
        code: '630200',
        children: [
          {
            id: 630203,
            code: 630203,
            name: '平安区',
            childNode: null,
            level: 2,
            parentNode: 630200,
            identification: null,
            isHot: null,
            pinyin: 'pinganqu'
          },
          {
            id: 630202,
            code: 630202,
            name: '乐都区',
            childNode: null,
            level: 2,
            parentNode: 630200,
            identification: null,
            isHot: null,
            pinyin: 'ledouqu'
          },
          {
            id: 630223,
            code: 630223,
            name: '互助土族自治县',
            childNode: null,
            level: 2,
            parentNode: 630200,
            identification: null,
            isHot: null,
            pinyin: 'huzhutuzuzizhixian'
          },
          {
            id: 630222,
            code: 630222,
            name: '民和回族土族自治县',
            childNode: null,
            level: 2,
            parentNode: 630200,
            identification: null,
            isHot: null,
            pinyin: 'minhehuizutuzuzizhixian'
          },
          {
            id: 630225,
            code: 630225,
            name: '循化撒拉族自治县',
            childNode: null,
            level: 2,
            parentNode: 630200,
            identification: null,
            isHot: null,
            pinyin: 'xunhuasalazuzizhixian'
          },
          {
            id: 630224,
            code: 630224,
            name: '化隆回族自治县',
            childNode: null,
            level: 2,
            parentNode: 630200,
            identification: null,
            isHot: null,
            pinyin: 'hualonghuizuzizhixian'
          }
        ],
        pinyin: 'haidongshi',
        level: 1
      },
      {
        name: '海北藏族自治州',
        code: '632200',
        children: [
          {
            id: 632221,
            code: 632221,
            name: '门源回族自治县',
            childNode: null,
            level: 2,
            parentNode: 632200,
            identification: null,
            isHot: null,
            pinyin: 'menyuanhuizuzizhixian'
          },
          {
            id: 632223,
            code: 632223,
            name: '海晏县',
            childNode: null,
            level: 2,
            parentNode: 632200,
            identification: null,
            isHot: null,
            pinyin: 'haiyanxian'
          },
          {
            id: 632222,
            code: 632222,
            name: '祁连县',
            childNode: null,
            level: 2,
            parentNode: 632200,
            identification: null,
            isHot: null,
            pinyin: 'qilianxian'
          },
          {
            id: 632224,
            code: 632224,
            name: '刚察县',
            childNode: null,
            level: 2,
            parentNode: 632200,
            identification: null,
            isHot: null,
            pinyin: 'gangchaxian'
          }
        ],
        pinyin: 'haibeizangzuzizhizhou',
        level: 1
      },
      {
        name: '黄南藏族自治州',
        code: '632300',
        children: [
          {
            id: 632321,
            code: 632321,
            name: '同仁县',
            childNode: null,
            level: 2,
            parentNode: 632300,
            identification: null,
            isHot: null,
            pinyin: 'tongrenxian'
          },
          {
            id: 632323,
            code: 632323,
            name: '泽库县',
            childNode: null,
            level: 2,
            parentNode: 632300,
            identification: null,
            isHot: null,
            pinyin: 'zekuxian'
          },
          {
            id: 632322,
            code: 632322,
            name: '尖扎县',
            childNode: null,
            level: 2,
            parentNode: 632300,
            identification: null,
            isHot: null,
            pinyin: 'jianzhaxian'
          },
          {
            id: 632324,
            code: 632324,
            name: '河南蒙古族自治县',
            childNode: null,
            level: 2,
            parentNode: 632300,
            identification: null,
            isHot: null,
            pinyin: 'henanmengguzuzizhixian'
          }
        ],
        pinyin: 'huangnanzangzuzizhizhou',
        level: 1
      },
      {
        name: '海南藏族自治州',
        code: '632500',
        children: [
          {
            id: 632521,
            code: 632521,
            name: '共和县',
            childNode: null,
            level: 2,
            parentNode: 632500,
            identification: null,
            isHot: null,
            pinyin: 'gonghexian'
          },
          {
            id: 632523,
            code: 632523,
            name: '贵德县',
            childNode: null,
            level: 2,
            parentNode: 632500,
            identification: null,
            isHot: null,
            pinyin: 'guidexian'
          },
          {
            id: 632522,
            code: 632522,
            name: '同德县',
            childNode: null,
            level: 2,
            parentNode: 632500,
            identification: null,
            isHot: null,
            pinyin: 'tongdexian'
          },
          {
            id: 632525,
            code: 632525,
            name: '贵南县',
            childNode: null,
            level: 2,
            parentNode: 632500,
            identification: null,
            isHot: null,
            pinyin: 'guinanxian'
          },
          {
            id: 632524,
            code: 632524,
            name: '兴海县',
            childNode: null,
            level: 2,
            parentNode: 632500,
            identification: null,
            isHot: null,
            pinyin: 'xinghaixian'
          }
        ],
        pinyin: 'hainanzangzuzizhizhou',
        level: 1
      },
      {
        name: '果洛藏族自治州',
        code: '632600',
        children: [
          {
            id: 632621,
            code: 632621,
            name: '玛沁县',
            childNode: null,
            level: 2,
            parentNode: 632600,
            identification: null,
            isHot: null,
            pinyin: 'maqinxian'
          },
          {
            id: 632623,
            code: 632623,
            name: '甘德县',
            childNode: null,
            level: 2,
            parentNode: 632600,
            identification: null,
            isHot: null,
            pinyin: 'gandexian'
          },
          {
            id: 632622,
            code: 632622,
            name: '班玛县',
            childNode: null,
            level: 2,
            parentNode: 632600,
            identification: null,
            isHot: null,
            pinyin: 'banmaxian'
          },
          {
            id: 632625,
            code: 632625,
            name: '久治县',
            childNode: null,
            level: 2,
            parentNode: 632600,
            identification: null,
            isHot: null,
            pinyin: 'jiuzhixian'
          },
          {
            id: 632624,
            code: 632624,
            name: '达日县',
            childNode: null,
            level: 2,
            parentNode: 632600,
            identification: null,
            isHot: null,
            pinyin: 'darixian'
          },
          {
            id: 632626,
            code: 632626,
            name: '玛多县',
            childNode: null,
            level: 2,
            parentNode: 632600,
            identification: null,
            isHot: null,
            pinyin: 'maduoxian'
          }
        ],
        pinyin: 'guoluozangzuzizhizhou',
        level: 1
      },
      {
        name: '玉树藏族自治州',
        code: '632700',
        children: [
          {
            id: 632701,
            code: 632701,
            name: '玉树市',
            childNode: null,
            level: 2,
            parentNode: 632700,
            identification: null,
            isHot: null,
            pinyin: 'yushushi'
          },
          {
            id: 632723,
            code: 632723,
            name: '称多县',
            childNode: null,
            level: 2,
            parentNode: 632700,
            identification: null,
            isHot: null,
            pinyin: 'chengduoxian'
          },
          {
            id: 632722,
            code: 632722,
            name: '杂多县',
            childNode: null,
            level: 2,
            parentNode: 632700,
            identification: null,
            isHot: null,
            pinyin: 'zaduoxian'
          },
          {
            id: 632725,
            code: 632725,
            name: '囊谦县',
            childNode: null,
            level: 2,
            parentNode: 632700,
            identification: null,
            isHot: null,
            pinyin: 'nangqianxian'
          },
          {
            id: 632724,
            code: 632724,
            name: '治多县',
            childNode: null,
            level: 2,
            parentNode: 632700,
            identification: null,
            isHot: null,
            pinyin: 'zhiduoxian'
          },
          {
            id: 632726,
            code: 632726,
            name: '曲麻莱县',
            childNode: null,
            level: 2,
            parentNode: 632700,
            identification: null,
            isHot: null,
            pinyin: 'qumalaixian'
          }
        ],
        pinyin: 'yushuzangzuzizhizhou',
        level: 1
      },
      {
        name: '海西蒙古族藏族自治州',
        code: '632800',
        children: [
          {
            id: 632826,
            code: 632826,
            name: '茫崖市',
            childNode: null,
            level: 2,
            parentNode: 632800,
            identification: null,
            isHot: null,
            pinyin: 'mangyashi'
          },
          {
            id: 632801,
            code: 632801,
            name: '格尔木市',
            childNode: null,
            level: 2,
            parentNode: 632800,
            identification: null,
            isHot: null,
            pinyin: 'geermushi'
          },
          {
            id: 632802,
            code: 632802,
            name: '德令哈市',
            childNode: null,
            level: 2,
            parentNode: 632800,
            identification: null,
            isHot: null,
            pinyin: 'delinghashi'
          },
          {
            id: 632821,
            code: 632821,
            name: '乌兰县',
            childNode: null,
            level: 2,
            parentNode: 632800,
            identification: null,
            isHot: null,
            pinyin: 'wulanxian'
          },
          {
            id: 632823,
            code: 632823,
            name: '天峻县',
            childNode: null,
            level: 2,
            parentNode: 632800,
            identification: null,
            isHot: null,
            pinyin: 'tianjunxian'
          },
          {
            id: 632822,
            code: 632822,
            name: '都兰县',
            childNode: null,
            level: 2,
            parentNode: 632800,
            identification: null,
            isHot: null,
            pinyin: 'doulanxian'
          }
        ],
        pinyin: 'haiximengguzuzangzuzizhizhou',
        level: 1
      }
    ],
    initial: 'Q',
    geometry: {
      type: 'Point',
      coordinates: [101.78009265400627, 36.62085408233055]
    },
    level: 0
  },
  {
    name: '台湾省',
    pinyin: 'taiwan',
    code: '710000',
    children: [
      {
        name: '台北市',
        code: 710100,
        children: [],
        pinyin: 'taibeishi',
        level: 1
      },
      {
        name: '高雄市',
        code: 710200,
        children: [],
        pinyin: 'gaoxiongshi',
        level: 1
      },
      {
        name: '台南市',
        code: 710300,
        children: [],
        pinyin: 'tainanshi',
        level: 1
      },
      {
        name: '台中市',
        code: 710400,
        children: [],
        pinyin: 'taizhongshi',
        level: 1
      },
      {
        name: '南投县',
        code: 710600,
        children: [],
        pinyin: 'nantouxian',
        level: 1
      },
      {
        name: '基隆市',
        code: 710700,
        children: [],
        pinyin: 'jilongshi',
        level: 1
      },
      {
        name: '新竹市',
        code: 710800,
        children: [],
        pinyin: 'xinzhushi',
        level: 1
      },
      {
        name: '嘉义市',
        code: 710900,
        children: [],
        pinyin: 'jiayishi',
        level: 1
      },
      {
        name: '新北市',
        code: 711100,
        children: [],
        pinyin: 'xinbeishi',
        level: 1
      },
      {
        name: '宜兰县',
        code: 711200,
        children: [],
        pinyin: 'yilanxian',
        level: 1
      },
      {
        name: '新竹县',
        code: 711300,
        children: [],
        pinyin: 'xinzhuxian',
        level: 1
      },
      {
        name: '桃园市',
        code: 711420,
        children: [],
        pinyin: 'taoyuanshi',
        level: 1
      },
      {
        name: '苗栗县',
        code: 711500,
        children: [],
        pinyin: 'miaolixian',
        level: 1
      },
      {
        name: '彰化县',
        code: 711700,
        children: [],
        pinyin: 'zhanghuaxian',
        level: 1
      },
      {
        name: '嘉义县',
        code: 711900,
        children: [],
        pinyin: 'jiayixian',
        level: 1
      },
      {
        name: '云林县',
        code: 712100,
        children: [],
        pinyin: 'yunlinxian',
        level: 1
      },
      {
        name: '屏东县',
        code: 712400,
        children: [],
        pinyin: 'pingdongxian',
        level: 1
      },
      {
        name: '台东县',
        code: 712500,
        children: [],
        pinyin: 'taidongxian',
        level: 1
      },
      {
        name: '花莲县',
        code: 712600,
        children: [],
        pinyin: 'hualianxian',
        level: 1
      },
      {
        name: '澎湖县',
        code: 712700,
        children: [],
        pinyin: 'penghuxian',
        level: 1
      }
    ],
    initial: 'T',
    geometry: {
      type: 'Point',
      coordinates: [121.54323092949376, 25.03408618354209]
    },
    level: 0
  },
  {
    name: '内蒙古自治区',
    pinyin: 'neimenggu',
    code: '150000',
    children: [
      {
        name: '呼和浩特市',
        code: '150100',
        children: [
          {
            id: 150102,
            code: 150102,
            name: '新城区',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'xinchengqu'
          },
          {
            id: 150103,
            code: 150103,
            name: '回民区',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'huiminqu'
          },
          {
            id: 150122,
            code: 150122,
            name: '托克托县',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'tuoketuoxian'
          },
          {
            id: 150123,
            code: 150123,
            name: '和林格尔县',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'helingeerxian'
          },
          {
            id: 150104,
            code: 150104,
            name: '玉泉区',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'yuquanqu'
          },
          {
            id: 150121,
            code: 150121,
            name: '土默特左旗',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'tumotezuoqi'
          },
          {
            id: 150105,
            code: 150105,
            name: '赛罕区',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'saihanqu'
          },
          {
            id: 150124,
            code: 150124,
            name: '清水河县',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'qingshuihexian'
          },
          {
            id: 150125,
            code: 150125,
            name: '武川县',
            childNode: null,
            level: 2,
            parentNode: 150100,
            identification: null,
            isHot: null,
            pinyin: 'wuchuanxian'
          }
        ],
        pinyin: 'huhehaoteshi',
        level: 1
      },
      {
        name: '包头市',
        code: '150200',
        children: [
          {
            id: 150202,
            code: 150202,
            name: '东河区',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'donghequ'
          },
          {
            id: 150203,
            code: 150203,
            name: '昆都仑区',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'kundoulunqu'
          },
          {
            id: 150222,
            code: 150222,
            name: '固阳县',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'guyangxian'
          },
          {
            id: 150206,
            code: 150206,
            name: '白云鄂博矿区',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'baiyunebokuangqu'
          },
          {
            id: 150223,
            code: 150223,
            name: '达尔罕茂明安联合旗',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'daerhanmaominganlianheqi'
          },
          {
            id: 150207,
            code: 150207,
            name: '九原区',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'jiuyuanqu'
          },
          {
            id: 150204,
            code: 150204,
            name: '青山区',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'qingshanqu'
          },
          {
            id: 150221,
            code: 150221,
            name: '土默特右旗',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'tumoteyouqi'
          },
          {
            id: 150205,
            code: 150205,
            name: '石拐区',
            childNode: null,
            level: 2,
            parentNode: 150200,
            identification: null,
            isHot: null,
            pinyin: 'shiguaiqu'
          }
        ],
        pinyin: 'baotoushi',
        level: 1
      },
      {
        name: '乌海市',
        code: '150300',
        children: [
          {
            id: 150304,
            code: 150304,
            name: '乌达区',
            childNode: null,
            level: 2,
            parentNode: 150300,
            identification: null,
            isHot: null,
            pinyin: 'wudaqu'
          },
          {
            id: 150302,
            code: 150302,
            name: '海勃湾区',
            childNode: null,
            level: 2,
            parentNode: 150300,
            identification: null,
            isHot: null,
            pinyin: 'haibowanqu'
          },
          {
            id: 150303,
            code: 150303,
            name: '海南区',
            childNode: null,
            level: 2,
            parentNode: 150300,
            identification: null,
            isHot: null,
            pinyin: 'hainanqu'
          }
        ],
        pinyin: 'wuhaishi',
        level: 1
      },
      {
        name: '赤峰市',
        code: '150400',
        children: [
          {
            id: 150402,
            code: 150402,
            name: '红山区',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'hongshanqu'
          },
          {
            id: 150403,
            code: 150403,
            name: '元宝山区',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'yuanbaoshanqu'
          },
          {
            id: 150422,
            code: 150422,
            name: '巴林左旗',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'balinzuoqi'
          },
          {
            id: 150423,
            code: 150423,
            name: '巴林右旗',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'balinyouqi'
          },
          {
            id: 150404,
            code: 150404,
            name: '松山区',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'songshanqu'
          },
          {
            id: 150421,
            code: 150421,
            name: '阿鲁科尔沁旗',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'alukeerqinqi'
          },
          {
            id: 150426,
            code: 150426,
            name: '翁牛特旗',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'wengniuteqi'
          },
          {
            id: 150424,
            code: 150424,
            name: '林西县',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'linxixian'
          },
          {
            id: 150425,
            code: 150425,
            name: '克什克腾旗',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'keshenketengqi'
          },
          {
            id: 150430,
            code: 150430,
            name: '敖汉旗',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'aohanqi'
          },
          {
            id: 150428,
            code: 150428,
            name: '喀喇沁旗',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'kalaqinqi'
          },
          {
            id: 150429,
            code: 150429,
            name: '宁城县',
            childNode: null,
            level: 2,
            parentNode: 150400,
            identification: null,
            isHot: null,
            pinyin: 'ningchengxian'
          }
        ],
        pinyin: 'chifengshi',
        level: 1
      },
      {
        name: '通辽市',
        code: '150500',
        children: [
          {
            id: 150502,
            code: 150502,
            name: '科尔沁区',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'keerqinqu'
          },
          {
            id: 150581,
            code: 150581,
            name: '霍林郭勒市',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'huolinguoleshi'
          },
          {
            id: 150522,
            code: 150522,
            name: '科尔沁左翼后旗',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'keerqinzuoyihouqi'
          },
          {
            id: 150523,
            code: 150523,
            name: '开鲁县',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'kailuxian'
          },
          {
            id: 150521,
            code: 150521,
            name: '科尔沁左翼中旗',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'keerqinzuoyizhongqi'
          },
          {
            id: 150526,
            code: 150526,
            name: '扎鲁特旗',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'zhaluteqi'
          },
          {
            id: 150524,
            code: 150524,
            name: '库伦旗',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'kulunqi'
          },
          {
            id: 150525,
            code: 150525,
            name: '奈曼旗',
            childNode: null,
            level: 2,
            parentNode: 150500,
            identification: null,
            isHot: null,
            pinyin: 'naimanqi'
          }
        ],
        pinyin: 'tongliaoshi',
        level: 1
      },
      {
        name: '鄂尔多斯市',
        code: '150600',
        children: [
          {
            id: 150626,
            code: 150626,
            name: '乌审旗',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'wushenqi'
          },
          {
            id: 150627,
            code: 150627,
            name: '伊金霍洛旗',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'yijinhuoluoqi'
          },
          {
            id: 150624,
            code: 150624,
            name: '鄂托克旗',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'etuokeqi'
          },
          {
            id: 150625,
            code: 150625,
            name: '杭锦旗',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'hangjinqi'
          },
          {
            id: 150602,
            code: 150602,
            name: '东胜区',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'dongshengqu'
          },
          {
            id: 150603,
            code: 150603,
            name: '康巴什区',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'kangbashenqu'
          },
          {
            id: 150622,
            code: 150622,
            name: '准格尔旗',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'zhungeerqi'
          },
          {
            id: 150623,
            code: 150623,
            name: '鄂托克前旗',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'etuokeqianqi'
          },
          {
            id: 150621,
            code: 150621,
            name: '达拉特旗',
            childNode: null,
            level: 2,
            parentNode: 150600,
            identification: null,
            isHot: null,
            pinyin: 'dalateqi'
          }
        ],
        pinyin: 'eerduosishi',
        level: 1
      },
      {
        name: '呼伦贝尔市',
        code: '150700',
        children: [
          {
            id: 150722,
            code: 150722,
            name: '莫力达瓦达斡尔族自治旗',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'molidawadawoerzuzizhiqi'
          },
          {
            id: 150723,
            code: 150723,
            name: '鄂伦春自治旗',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'elunchunzizhiqi'
          },
          {
            id: 150785,
            code: 150785,
            name: '根河市',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'genheshi'
          },
          {
            id: 150726,
            code: 150726,
            name: '新巴尔虎左旗',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'xinbaerhuzuoqi'
          },
          {
            id: 150727,
            code: 150727,
            name: '新巴尔虎右旗',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'xinbaerhuyouqi'
          },
          {
            id: 150724,
            code: 150724,
            name: '鄂温克族自治旗',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'ewenkezuzizhiqi'
          },
          {
            id: 150782,
            code: 150782,
            name: '牙克石市',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'yakeshishi'
          },
          {
            id: 150702,
            code: 150702,
            name: '海拉尔区',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'hailaerqu'
          },
          {
            id: 150783,
            code: 150783,
            name: '扎兰屯市',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'zhalantunshi'
          },
          {
            id: 150703,
            code: 150703,
            name: '扎赉诺尔区',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'zhalainuoerqu'
          },
          {
            id: 150781,
            code: 150781,
            name: '满洲里市',
            childNode: null,
            level: 2,
            parentNode: 150700,
            identification: null,
            isHot: null,
            pinyin: 'manzhoulishi'
          }
        ],
        pinyin: 'hulunbeiershi',
        level: 1
      },
      {
        name: '巴彦淖尔市',
        code: '150800',
        children: [
          {
            id: 150802,
            code: 150802,
            name: '临河区',
            childNode: null,
            level: 2,
            parentNode: 150800,
            identification: null,
            isHot: null,
            pinyin: 'linhequ'
          },
          {
            id: 150822,
            code: 150822,
            name: '磴口县',
            childNode: null,
            level: 2,
            parentNode: 150800,
            identification: null,
            isHot: null,
            pinyin: 'dengkouxian'
          },
          {
            id: 150823,
            code: 150823,
            name: '乌拉特前旗',
            childNode: null,
            level: 2,
            parentNode: 150800,
            identification: null,
            isHot: null,
            pinyin: 'wulateqianqi'
          },
          {
            id: 150821,
            code: 150821,
            name: '五原县',
            childNode: null,
            level: 2,
            parentNode: 150800,
            identification: null,
            isHot: null,
            pinyin: 'wuyuanxian'
          },
          {
            id: 150826,
            code: 150826,
            name: '杭锦后旗',
            childNode: null,
            level: 2,
            parentNode: 150800,
            identification: null,
            isHot: null,
            pinyin: 'hangjinhouqi'
          },
          {
            id: 150824,
            code: 150824,
            name: '乌拉特中旗',
            childNode: null,
            level: 2,
            parentNode: 150800,
            identification: null,
            isHot: null,
            pinyin: 'wulatezhongqi'
          },
          {
            id: 150825,
            code: 150825,
            name: '乌拉特后旗',
            childNode: null,
            level: 2,
            parentNode: 150800,
            identification: null,
            isHot: null,
            pinyin: 'wulatehouqi'
          }
        ],
        pinyin: 'bayannaoershi',
        level: 1
      },
      {
        name: '乌兰察布市',
        code: '150900',
        children: [
          {
            id: 150928,
            code: 150928,
            name: '察哈尔右翼后旗',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'chahaeryouyihouqi'
          },
          {
            id: 150929,
            code: 150929,
            name: '四子王旗',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'siziwangqi'
          },
          {
            id: 150902,
            code: 150902,
            name: '集宁区',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'jiningqu'
          },
          {
            id: 150981,
            code: 150981,
            name: '丰镇市',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'fengzhenshi'
          },
          {
            id: 150922,
            code: 150922,
            name: '化德县',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'huadexian'
          },
          {
            id: 150923,
            code: 150923,
            name: '商都县',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'shangdouxian'
          },
          {
            id: 150921,
            code: 150921,
            name: '卓资县',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'zhuozixian'
          },
          {
            id: 150926,
            code: 150926,
            name: '察哈尔右翼前旗',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'chahaeryouyiqianqi'
          },
          {
            id: 150927,
            code: 150927,
            name: '察哈尔右翼中旗',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'chahaeryouyizhongqi'
          },
          {
            id: 150924,
            code: 150924,
            name: '兴和县',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'xinghexian'
          },
          {
            id: 150925,
            code: 150925,
            name: '凉城县',
            childNode: null,
            level: 2,
            parentNode: 150900,
            identification: null,
            isHot: null,
            pinyin: 'liangchengxian'
          }
        ],
        pinyin: 'wulanchabushi',
        level: 1
      },
      {
        name: '兴安盟',
        code: '152200',
        children: [
          {
            id: 152224,
            code: 152224,
            name: '突泉县',
            childNode: null,
            level: 2,
            parentNode: 152200,
            identification: null,
            isHot: null,
            pinyin: 'tuquanxian'
          },
          {
            id: 152202,
            code: 152202,
            name: '阿尔山市',
            childNode: null,
            level: 2,
            parentNode: 152200,
            identification: null,
            isHot: null,
            pinyin: 'aershanshi'
          },
          {
            id: 152201,
            code: 152201,
            name: '乌兰浩特市',
            childNode: null,
            level: 2,
            parentNode: 152200,
            identification: null,
            isHot: null,
            pinyin: 'wulanhaoteshi'
          },
          {
            id: 152222,
            code: 152222,
            name: '科尔沁右翼中旗',
            childNode: null,
            level: 2,
            parentNode: 152200,
            identification: null,
            isHot: null,
            pinyin: 'keerqinyouyizhongqi'
          },
          {
            id: 152223,
            code: 152223,
            name: '扎赉特旗',
            childNode: null,
            level: 2,
            parentNode: 152200,
            identification: null,
            isHot: null,
            pinyin: 'zhalaiteqi'
          },
          {
            id: 152221,
            code: 152221,
            name: '科尔沁右翼前旗',
            childNode: null,
            level: 2,
            parentNode: 152200,
            identification: null,
            isHot: null,
            pinyin: 'keerqinyouyiqianqi'
          }
        ],
        pinyin: 'xinganmeng',
        level: 1
      },
      {
        name: '锡林郭勒盟',
        code: '152500',
        children: [
          {
            id: 152530,
            code: 152530,
            name: '正蓝旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'zhenglanqi'
          },
          {
            id: 152531,
            code: 152531,
            name: '多伦县',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'duolunxian'
          },
          {
            id: 152528,
            code: 152528,
            name: '镶黄旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'xianghuangqi'
          },
          {
            id: 152529,
            code: 152529,
            name: '正镶白旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'zhengxiangbaiqi'
          },
          {
            id: 152502,
            code: 152502,
            name: '锡林浩特市',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'xilinhaoteshi'
          },
          {
            id: 152501,
            code: 152501,
            name: '二连浩特市',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'erlianhaoteshi'
          },
          {
            id: 152522,
            code: 152522,
            name: '阿巴嘎旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'abagaqi'
          },
          {
            id: 152523,
            code: 152523,
            name: '苏尼特左旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'sunitezuoqi'
          },
          {
            id: 152526,
            code: 152526,
            name: '西乌珠穆沁旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'xiwuzhumuqinqi'
          },
          {
            id: 152527,
            code: 152527,
            name: '太仆寺旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'taipusiqi'
          },
          {
            id: 152524,
            code: 152524,
            name: '苏尼特右旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'suniteyouqi'
          },
          {
            id: 152525,
            code: 152525,
            name: '东乌珠穆沁旗',
            childNode: null,
            level: 2,
            parentNode: 152500,
            identification: null,
            isHot: null,
            pinyin: 'dongwuzhumuqinqi'
          }
        ],
        pinyin: 'xilinguolemeng',
        level: 1
      },
      {
        name: '阿拉善盟',
        code: '152900',
        children: [
          {
            id: 152922,
            code: 152922,
            name: '阿拉善右旗',
            childNode: null,
            level: 2,
            parentNode: 152900,
            identification: null,
            isHot: null,
            pinyin: 'alashanyouqi'
          },
          {
            id: 152923,
            code: 152923,
            name: '额济纳旗',
            childNode: null,
            level: 2,
            parentNode: 152900,
            identification: null,
            isHot: null,
            pinyin: 'ejinaqi'
          },
          {
            id: 152921,
            code: 152921,
            name: '阿拉善左旗',
            childNode: null,
            level: 2,
            parentNode: 152900,
            identification: null,
            isHot: null,
            pinyin: 'alashanzuoqi'
          }
        ],
        pinyin: 'alashanmeng',
        level: 1
      }
    ],
    initial: 'N',
    geometry: {
      type: 'Point',
      coordinates: [111.76520833401071, 40.81732098465668]
    },
    level: 0
  },
  {
    name: '广西壮族自治区',
    pinyin: 'guangxi',
    code: '450000',
    children: [
      {
        name: '南宁市',
        code: '450100',
        children: [
          {
            id: 450102,
            code: 450102,
            name: '兴宁区',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'xingningqu'
          },
          {
            id: 450103,
            code: 450103,
            name: '青秀区',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'qingxiuqu'
          },
          {
            id: 450126,
            code: 450126,
            name: '宾阳县',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'binyangxian'
          },
          {
            id: 450110,
            code: 450110,
            name: '武鸣区',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'wumingqu'
          },
          {
            id: 450127,
            code: 450127,
            name: '横县',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'hengxian'
          },
          {
            id: 450124,
            code: 450124,
            name: '马山县',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'mashanxian'
          },
          {
            id: 450108,
            code: 450108,
            name: '良庆区',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'liangqingqu'
          },
          {
            id: 450125,
            code: 450125,
            name: '上林县',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'shanglinxian'
          },
          {
            id: 450109,
            code: 450109,
            name: '邕宁区',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'yongningqu'
          },
          {
            id: 450123,
            code: 450123,
            name: '隆安县',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'longanxian'
          },
          {
            id: 450107,
            code: 450107,
            name: '西乡塘区',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'xixiangtangqu'
          },
          {
            id: 450105,
            code: 450105,
            name: '江南区',
            childNode: null,
            level: 2,
            parentNode: 450100,
            identification: null,
            isHot: null,
            pinyin: 'jiangnanqu'
          }
        ],
        pinyin: 'nanningshi',
        level: 1
      },
      {
        name: '柳州市',
        code: '450200',
        children: [
          {
            id: 450226,
            code: 450226,
            name: '三江侗族自治县',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'sanjiangdongzuzizhixian'
          },
          {
            id: 450224,
            code: 450224,
            name: '融安县',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'ronganxian'
          },
          {
            id: 450225,
            code: 450225,
            name: '融水苗族自治县',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'rongshuimiaozuzizhixian'
          },
          {
            id: 450222,
            code: 450222,
            name: '柳城县',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'liuchengxian'
          },
          {
            id: 450206,
            code: 450206,
            name: '柳江区',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'liujiangqu'
          },
          {
            id: 450223,
            code: 450223,
            name: '鹿寨县',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'luzhaixian'
          },
          {
            id: 450204,
            code: 450204,
            name: '柳南区',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'liunanqu'
          },
          {
            id: 450205,
            code: 450205,
            name: '柳北区',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'liubeiqu'
          },
          {
            id: 450202,
            code: 450202,
            name: '城中区',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'chengzhongqu'
          },
          {
            id: 450203,
            code: 450203,
            name: '鱼峰区',
            childNode: null,
            level: 2,
            parentNode: 450200,
            identification: null,
            isHot: null,
            pinyin: 'yufengqu'
          }
        ],
        pinyin: 'liuzhoushi',
        level: 1
      },
      {
        name: '桂林市',
        code: '450300',
        children: [
          {
            id: 450311,
            code: 450311,
            name: '雁山区',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'yanshanqu'
          },
          {
            id: 450304,
            code: 450304,
            name: '象山区',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'xiangshanqu'
          },
          {
            id: 450305,
            code: 450305,
            name: '七星区',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'qixingqu'
          },
          {
            id: 450312,
            code: 450312,
            name: '临桂区',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'linguiqu'
          },
          {
            id: 450326,
            code: 450326,
            name: '永福县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'yongfuxian'
          },
          {
            id: 450327,
            code: 450327,
            name: '灌阳县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'guanyangxian'
          },
          {
            id: 450324,
            code: 450324,
            name: '全州县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'quanzhouxian'
          },
          {
            id: 450325,
            code: 450325,
            name: '兴安县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'xinganxian'
          },
          {
            id: 450323,
            code: 450323,
            name: '灵川县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'lingchuanxian'
          },
          {
            id: 450321,
            code: 450321,
            name: '阳朔县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'yangshuoxian'
          },
          {
            id: 450302,
            code: 450302,
            name: '秀峰区',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'xiufengqu'
          },
          {
            id: 450303,
            code: 450303,
            name: '叠彩区',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'diecaiqu'
          },
          {
            id: 450332,
            code: 450332,
            name: '恭城瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'gongchengyaozuzizhixian'
          },
          {
            id: 450330,
            code: 450330,
            name: '平乐县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'pinglexian'
          },
          {
            id: 450331,
            code: 450331,
            name: '荔浦市',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'lipushi'
          },
          {
            id: 450328,
            code: 450328,
            name: '龙胜各族自治县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'longshenggezuzizhixian'
          },
          {
            id: 450329,
            code: 450329,
            name: '资源县',
            childNode: null,
            level: 2,
            parentNode: 450300,
            identification: null,
            isHot: null,
            pinyin: 'ziyuanxian'
          }
        ],
        pinyin: 'guilinshi',
        level: 1
      },
      {
        name: '梧州市',
        code: '450400',
        children: [
          {
            id: 450422,
            code: 450422,
            name: '藤县',
            childNode: null,
            level: 2,
            parentNode: 450400,
            identification: null,
            isHot: null,
            pinyin: 'tengxian'
          },
          {
            id: 450406,
            code: 450406,
            name: '龙圩区',
            childNode: null,
            level: 2,
            parentNode: 450400,
            identification: null,
            isHot: null,
            pinyin: 'longxuqu'
          },
          {
            id: 450423,
            code: 450423,
            name: '蒙山县',
            childNode: null,
            level: 2,
            parentNode: 450400,
            identification: null,
            isHot: null,
            pinyin: 'mengshanxian'
          },
          {
            id: 450421,
            code: 450421,
            name: '苍梧县',
            childNode: null,
            level: 2,
            parentNode: 450400,
            identification: null,
            isHot: null,
            pinyin: 'cangwuxian'
          },
          {
            id: 450405,
            code: 450405,
            name: '长洲区',
            childNode: null,
            level: 2,
            parentNode: 450400,
            identification: null,
            isHot: null,
            pinyin: 'changzhouqu'
          },
          {
            id: 450403,
            code: 450403,
            name: '万秀区',
            childNode: null,
            level: 2,
            parentNode: 450400,
            identification: null,
            isHot: null,
            pinyin: 'wanxiuqu'
          },
          {
            id: 450481,
            code: 450481,
            name: '岑溪市',
            childNode: null,
            level: 2,
            parentNode: 450400,
            identification: null,
            isHot: null,
            pinyin: 'cenxishi'
          }
        ],
        pinyin: 'wuzhoushi',
        level: 1
      },
      {
        name: '北海市',
        code: '450500',
        children: [
          {
            id: 450502,
            code: 450502,
            name: '海城区',
            childNode: null,
            level: 2,
            parentNode: 450500,
            identification: null,
            isHot: null,
            pinyin: 'haichengqu'
          },
          {
            id: 450503,
            code: 450503,
            name: '银海区',
            childNode: null,
            level: 2,
            parentNode: 450500,
            identification: null,
            isHot: null,
            pinyin: 'yinhaiqu'
          },
          {
            id: 450512,
            code: 450512,
            name: '铁山港区',
            childNode: null,
            level: 2,
            parentNode: 450500,
            identification: null,
            isHot: null,
            pinyin: 'tieshangangqu'
          },
          {
            id: 450521,
            code: 450521,
            name: '合浦县',
            childNode: null,
            level: 2,
            parentNode: 450500,
            identification: null,
            isHot: null,
            pinyin: 'hepuxian'
          }
        ],
        pinyin: 'beihaishi',
        level: 1
      },
      {
        name: '防城港市',
        code: '450600',
        children: [
          {
            id: 450621,
            code: 450621,
            name: '上思县',
            childNode: null,
            level: 2,
            parentNode: 450600,
            identification: null,
            isHot: null,
            pinyin: 'shangsixian'
          },
          {
            id: 450602,
            code: 450602,
            name: '港口区',
            childNode: null,
            level: 2,
            parentNode: 450600,
            identification: null,
            isHot: null,
            pinyin: 'gangkouqu'
          },
          {
            id: 450603,
            code: 450603,
            name: '防城区',
            childNode: null,
            level: 2,
            parentNode: 450600,
            identification: null,
            isHot: null,
            pinyin: 'fangchengqu'
          },
          {
            id: 450681,
            code: 450681,
            name: '东兴市',
            childNode: null,
            level: 2,
            parentNode: 450600,
            identification: null,
            isHot: null,
            pinyin: 'dongxingshi'
          }
        ],
        pinyin: 'fangchenggangshi',
        level: 1
      },
      {
        name: '钦州市',
        code: '450700',
        children: [
          {
            id: 450722,
            code: 450722,
            name: '浦北县',
            childNode: null,
            level: 2,
            parentNode: 450700,
            identification: null,
            isHot: null,
            pinyin: 'pubeixian'
          },
          {
            id: 450721,
            code: 450721,
            name: '灵山县',
            childNode: null,
            level: 2,
            parentNode: 450700,
            identification: null,
            isHot: null,
            pinyin: 'lingshanxian'
          },
          {
            id: 450702,
            code: 450702,
            name: '钦南区',
            childNode: null,
            level: 2,
            parentNode: 450700,
            identification: null,
            isHot: null,
            pinyin: 'qinnanqu'
          },
          {
            id: 450703,
            code: 450703,
            name: '钦北区',
            childNode: null,
            level: 2,
            parentNode: 450700,
            identification: null,
            isHot: null,
            pinyin: 'qinbeiqu'
          }
        ],
        pinyin: 'qinzhoushi',
        level: 1
      },
      {
        name: '贵港市',
        code: '450800',
        children: [
          {
            id: 450804,
            code: 450804,
            name: '覃塘区',
            childNode: null,
            level: 2,
            parentNode: 450800,
            identification: null,
            isHot: null,
            pinyin: 'qintangqu'
          },
          {
            id: 450821,
            code: 450821,
            name: '平南县',
            childNode: null,
            level: 2,
            parentNode: 450800,
            identification: null,
            isHot: null,
            pinyin: 'pingnanxian'
          },
          {
            id: 450802,
            code: 450802,
            name: '港北区',
            childNode: null,
            level: 2,
            parentNode: 450800,
            identification: null,
            isHot: null,
            pinyin: 'gangbeiqu'
          },
          {
            id: 450803,
            code: 450803,
            name: '港南区',
            childNode: null,
            level: 2,
            parentNode: 450800,
            identification: null,
            isHot: null,
            pinyin: 'gangnanqu'
          },
          {
            id: 450881,
            code: 450881,
            name: '桂平市',
            childNode: null,
            level: 2,
            parentNode: 450800,
            identification: null,
            isHot: null,
            pinyin: 'guipingshi'
          }
        ],
        pinyin: 'guigangshi',
        level: 1
      },
      {
        name: '玉林市',
        code: '450900',
        children: [
          {
            id: 450902,
            code: 450902,
            name: '玉州区',
            childNode: null,
            level: 2,
            parentNode: 450900,
            identification: null,
            isHot: null,
            pinyin: 'yuzhouqu'
          },
          {
            id: 450903,
            code: 450903,
            name: '福绵区',
            childNode: null,
            level: 2,
            parentNode: 450900,
            identification: null,
            isHot: null,
            pinyin: 'fumianqu'
          },
          {
            id: 450981,
            code: 450981,
            name: '北流市',
            childNode: null,
            level: 2,
            parentNode: 450900,
            identification: null,
            isHot: null,
            pinyin: 'beiliushi'
          },
          {
            id: 450924,
            code: 450924,
            name: '兴业县',
            childNode: null,
            level: 2,
            parentNode: 450900,
            identification: null,
            isHot: null,
            pinyin: 'xingyexian'
          },
          {
            id: 450922,
            code: 450922,
            name: '陆川县',
            childNode: null,
            level: 2,
            parentNode: 450900,
            identification: null,
            isHot: null,
            pinyin: 'luchuanxian'
          },
          {
            id: 450923,
            code: 450923,
            name: '博白县',
            childNode: null,
            level: 2,
            parentNode: 450900,
            identification: null,
            isHot: null,
            pinyin: 'bobaixian'
          },
          {
            id: 450921,
            code: 450921,
            name: '容县',
            childNode: null,
            level: 2,
            parentNode: 450900,
            identification: null,
            isHot: null,
            pinyin: 'rongxian'
          }
        ],
        pinyin: 'yulinshi',
        level: 1
      },
      {
        name: '百色市',
        code: '451000',
        children: [
          {
            id: 451030,
            code: 451030,
            name: '西林县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'xilinxian'
          },
          {
            id: 451031,
            code: 451031,
            name: '隆林各族自治县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'longlingezuzizhixian'
          },
          {
            id: 451028,
            code: 451028,
            name: '乐业县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'leyexian'
          },
          {
            id: 451029,
            code: 451029,
            name: '田林县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'tianlinxian'
          },
          {
            id: 451026,
            code: 451026,
            name: '那坡县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'napoxian'
          },
          {
            id: 451027,
            code: 451027,
            name: '凌云县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'lingyunxian'
          },
          {
            id: 451024,
            code: 451024,
            name: '德保县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'debaoxian'
          },
          {
            id: 451022,
            code: 451022,
            name: '田东县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'tiandongxian'
          },
          {
            id: 451023,
            code: 451023,
            name: '平果县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'pingguoxian'
          },
          {
            id: 451021,
            code: 451021,
            name: '田阳县',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'tianyangxian'
          },
          {
            id: 451002,
            code: 451002,
            name: '右江区',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'youjiangqu'
          },
          {
            id: 451081,
            code: 451081,
            name: '靖西市',
            childNode: null,
            level: 2,
            parentNode: 451000,
            identification: null,
            isHot: null,
            pinyin: 'jingxishi'
          }
        ],
        pinyin: 'baiseshi',
        level: 1
      },
      {
        name: '贺州市',
        code: '451100',
        children: [
          {
            id: 451122,
            code: 451122,
            name: '钟山县',
            childNode: null,
            level: 2,
            parentNode: 451100,
            identification: null,
            isHot: null,
            pinyin: 'zhongshanxian'
          },
          {
            id: 451123,
            code: 451123,
            name: '富川瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 451100,
            identification: null,
            isHot: null,
            pinyin: 'fuchuanyaozuzizhixian'
          },
          {
            id: 451121,
            code: 451121,
            name: '昭平县',
            childNode: null,
            level: 2,
            parentNode: 451100,
            identification: null,
            isHot: null,
            pinyin: 'zhaopingxian'
          },
          {
            id: 451102,
            code: 451102,
            name: '八步区',
            childNode: null,
            level: 2,
            parentNode: 451100,
            identification: null,
            isHot: null,
            pinyin: 'babuqu'
          },
          {
            id: 451103,
            code: 451103,
            name: '平桂区',
            childNode: null,
            level: 2,
            parentNode: 451100,
            identification: null,
            isHot: null,
            pinyin: 'pingguiqu'
          }
        ],
        pinyin: 'hezhoushi',
        level: 1
      },
      {
        name: '河池市',
        code: '451200',
        children: [
          {
            id: 451222,
            code: 451222,
            name: '天峨县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'tianexian'
          },
          {
            id: 451223,
            code: 451223,
            name: '凤山县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'fengshanxian'
          },
          {
            id: 451221,
            code: 451221,
            name: '南丹县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'nandanxian'
          },
          {
            id: 451202,
            code: 451202,
            name: '金城江区',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'jinchengjiangqu'
          },
          {
            id: 451203,
            code: 451203,
            name: '宜州区',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'yizhouqu'
          },
          {
            id: 451228,
            code: 451228,
            name: '都安瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'douanyaozuzizhixian'
          },
          {
            id: 451229,
            code: 451229,
            name: '大化瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'dahuayaozuzizhixian'
          },
          {
            id: 451226,
            code: 451226,
            name: '环江毛南族自治县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'huanjiangmaonanzuzizhixian'
          },
          {
            id: 451227,
            code: 451227,
            name: '巴马瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'bamayaozuzizhixian'
          },
          {
            id: 451224,
            code: 451224,
            name: '东兰县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'donglanxian'
          },
          {
            id: 451225,
            code: 451225,
            name: '罗城仫佬族自治县',
            childNode: null,
            level: 2,
            parentNode: 451200,
            identification: null,
            isHot: null,
            pinyin: 'luochengmulaozuzizhixian'
          }
        ],
        pinyin: 'hechishi',
        level: 1
      },
      {
        name: '来宾市',
        code: '451300',
        children: [
          {
            id: 451302,
            code: 451302,
            name: '兴宾区',
            childNode: null,
            level: 2,
            parentNode: 451300,
            identification: null,
            isHot: null,
            pinyin: 'xingbinqu'
          },
          {
            id: 451381,
            code: 451381,
            name: '合山市',
            childNode: null,
            level: 2,
            parentNode: 451300,
            identification: null,
            isHot: null,
            pinyin: 'heshanshi'
          },
          {
            id: 451324,
            code: 451324,
            name: '金秀瑶族自治县',
            childNode: null,
            level: 2,
            parentNode: 451300,
            identification: null,
            isHot: null,
            pinyin: 'jinxiuyaozuzizhixian'
          },
          {
            id: 451322,
            code: 451322,
            name: '象州县',
            childNode: null,
            level: 2,
            parentNode: 451300,
            identification: null,
            isHot: null,
            pinyin: 'xiangzhouxian'
          },
          {
            id: 451323,
            code: 451323,
            name: '武宣县',
            childNode: null,
            level: 2,
            parentNode: 451300,
            identification: null,
            isHot: null,
            pinyin: 'wuxuanxian'
          },
          {
            id: 451321,
            code: 451321,
            name: '忻城县',
            childNode: null,
            level: 2,
            parentNode: 451300,
            identification: null,
            isHot: null,
            pinyin: 'xinchengxian'
          }
        ],
        pinyin: 'laibinshi',
        level: 1
      },
      {
        name: '崇左市',
        code: '451400',
        children: [
          {
            id: 451424,
            code: 451424,
            name: '大新县',
            childNode: null,
            level: 2,
            parentNode: 451400,
            identification: null,
            isHot: null,
            pinyin: 'daxinxian'
          },
          {
            id: 451425,
            code: 451425,
            name: '天等县',
            childNode: null,
            level: 2,
            parentNode: 451400,
            identification: null,
            isHot: null,
            pinyin: 'tiandengxian'
          },
          {
            id: 451422,
            code: 451422,
            name: '宁明县',
            childNode: null,
            level: 2,
            parentNode: 451400,
            identification: null,
            isHot: null,
            pinyin: 'ningmingxian'
          },
          {
            id: 451423,
            code: 451423,
            name: '龙州县',
            childNode: null,
            level: 2,
            parentNode: 451400,
            identification: null,
            isHot: null,
            pinyin: 'longzhouxian'
          },
          {
            id: 451421,
            code: 451421,
            name: '扶绥县',
            childNode: null,
            level: 2,
            parentNode: 451400,
            identification: null,
            isHot: null,
            pinyin: 'fusuixian'
          },
          {
            id: 451402,
            code: 451402,
            name: '江州区',
            childNode: null,
            level: 2,
            parentNode: 451400,
            identification: null,
            isHot: null,
            pinyin: 'jiangzhouqu'
          },
          {
            id: 451481,
            code: 451481,
            name: '凭祥市',
            childNode: null,
            level: 2,
            parentNode: 451400,
            identification: null,
            isHot: null,
            pinyin: 'pingxiangshi'
          }
        ],
        pinyin: 'chongzuoshi',
        level: 1
      }
    ],
    initial: 'G',
    geometry: {
      type: 'Point',
      coordinates: [108.32753099945795, 22.81520339909254]
    },
    level: 0
  },
  {
    name: '西藏自治区',
    pinyin: 'xizang',
    code: '540000',
    children: [
      {
        name: '拉萨市',
        code: '540100',
        children: [
          {
            id: 540104,
            code: 540104,
            name: '达孜区',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'daziqu'
          },
          {
            id: 540121,
            code: 540121,
            name: '林周县',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'linzhouxian'
          },
          {
            id: 540122,
            code: 540122,
            name: '当雄县',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'dangxiongxian'
          },
          {
            id: 540123,
            code: 540123,
            name: '尼木县',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'nimuxian'
          },
          {
            id: 540124,
            code: 540124,
            name: '曲水县',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'qushuixian'
          },
          {
            id: 540127,
            code: 540127,
            name: '墨竹工卡县',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'mozhugongkaxian'
          },
          {
            id: 540102,
            code: 540102,
            name: '城关区',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'chengguanqu'
          },
          {
            id: 540103,
            code: 540103,
            name: '堆龙德庆区',
            childNode: null,
            level: 2,
            parentNode: 540100,
            identification: null,
            isHot: null,
            pinyin: 'duilongdeqingqu'
          }
        ],
        pinyin: 'lasashi',
        level: 1
      },
      {
        name: '日喀则市',
        code: '540200',
        children: [
          {
            id: 540232,
            code: 540232,
            name: '仲巴县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'zhongbaxian'
          },
          {
            id: 540233,
            code: 540233,
            name: '亚东县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'yadongxian'
          },
          {
            id: 540234,
            code: 540234,
            name: '吉隆县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'jilongxian'
          },
          {
            id: 540202,
            code: 540202,
            name: '桑珠孜区',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'sangzhuziqu'
          },
          {
            id: 540235,
            code: 540235,
            name: '聂拉木县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'nielamuxian'
          },
          {
            id: 540236,
            code: 540236,
            name: '萨嘎县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'sagaxian'
          },
          {
            id: 540237,
            code: 540237,
            name: '岗巴县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'gangbaxian'
          },
          {
            id: 540224,
            code: 540224,
            name: '萨迦县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'sajiaxian'
          },
          {
            id: 540225,
            code: 540225,
            name: '拉孜县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'lazixian'
          },
          {
            id: 540226,
            code: 540226,
            name: '昂仁县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'angrenxian'
          },
          {
            id: 540227,
            code: 540227,
            name: '谢通门县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'xietongmenxian'
          },
          {
            id: 540228,
            code: 540228,
            name: '白朗县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'bailangxian'
          },
          {
            id: 540229,
            code: 540229,
            name: '仁布县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'renbuxian'
          },
          {
            id: 540230,
            code: 540230,
            name: '康马县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'kangmaxian'
          },
          {
            id: 540231,
            code: 540231,
            name: '定结县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'dingjiexian'
          },
          {
            id: 540221,
            code: 540221,
            name: '南木林县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'nanmulinxian'
          },
          {
            id: 540222,
            code: 540222,
            name: '江孜县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'jiangzixian'
          },
          {
            id: 540223,
            code: 540223,
            name: '定日县',
            childNode: null,
            level: 2,
            parentNode: 540200,
            identification: null,
            isHot: null,
            pinyin: 'dingrixian'
          }
        ],
        pinyin: 'rikazeshi',
        level: 1
      },
      {
        name: '昌都市',
        code: '540300',
        children: [
          {
            id: 540328,
            code: 540328,
            name: '芒康县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'mangkangxian'
          },
          {
            id: 540329,
            code: 540329,
            name: '洛隆县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'luolongxian'
          },
          {
            id: 540330,
            code: 540330,
            name: '边坝县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'bianbaxian'
          },
          {
            id: 540302,
            code: 540302,
            name: '卡若区',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'karuoqu'
          },
          {
            id: 540321,
            code: 540321,
            name: '江达县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'jiangdaxian'
          },
          {
            id: 540322,
            code: 540322,
            name: '贡觉县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'gongjuexian'
          },
          {
            id: 540323,
            code: 540323,
            name: '类乌齐县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'leiwuqixian'
          },
          {
            id: 540324,
            code: 540324,
            name: '丁青县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'dingqingxian'
          },
          {
            id: 540325,
            code: 540325,
            name: '察雅县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'chayaxian'
          },
          {
            id: 540326,
            code: 540326,
            name: '八宿县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'basuxian'
          },
          {
            id: 540327,
            code: 540327,
            name: '左贡县',
            childNode: null,
            level: 2,
            parentNode: 540300,
            identification: null,
            isHot: null,
            pinyin: 'zuogongxian'
          }
        ],
        pinyin: 'changdushi',
        level: 1
      },
      {
        name: '山南市',
        code: '540400',
        children: [
          {
            id: 540424,
            code: 540424,
            name: '波密县',
            childNode: null,
            level: 2,
            parentNode: 540400,
            identification: null,
            isHot: null,
            pinyin: 'bomixian'
          },
          {
            id: 540425,
            code: 540425,
            name: '察隅县',
            childNode: null,
            level: 2,
            parentNode: 540400,
            identification: null,
            isHot: null,
            pinyin: 'chayuxian'
          },
          {
            id: 540426,
            code: 540426,
            name: '朗县',
            childNode: null,
            level: 2,
            parentNode: 540400,
            identification: null,
            isHot: null,
            pinyin: 'langxian'
          },
          {
            id: 540402,
            code: 540402,
            name: '巴宜区',
            childNode: null,
            level: 2,
            parentNode: 540400,
            identification: null,
            isHot: null,
            pinyin: 'bayiqu'
          },
          {
            id: 540421,
            code: 540421,
            name: '工布江达县',
            childNode: null,
            level: 2,
            parentNode: 540400,
            identification: null,
            isHot: null,
            pinyin: 'gongbujiangdaxian'
          },
          {
            id: 540422,
            code: 540422,
            name: '米林县',
            childNode: null,
            level: 2,
            parentNode: 540400,
            identification: null,
            isHot: null,
            pinyin: 'milinxian'
          },
          {
            id: 540423,
            code: 540423,
            name: '墨脱县',
            childNode: null,
            level: 2,
            parentNode: 540400,
            identification: null,
            isHot: null,
            pinyin: 'motuoxian'
          }
        ],
        pinyin: 'shannanshi',
        level: 1
      },
      {
        name: '林芝市',
        code: '540500',
        children: [
          {
            id: 540521,
            code: 540521,
            name: '扎囊县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'zhanangxian'
          },
          {
            id: 540522,
            code: 540522,
            name: '贡嘎县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'gonggaxian'
          },
          {
            id: 540523,
            code: 540523,
            name: '桑日县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'sangrixian'
          },
          {
            id: 540524,
            code: 540524,
            name: '琼结县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'qiongjiexian'
          },
          {
            id: 540525,
            code: 540525,
            name: '曲松县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'qusongxian'
          },
          {
            id: 540526,
            code: 540526,
            name: '措美县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'cuomeixian'
          },
          {
            id: 540527,
            code: 540527,
            name: '洛扎县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'luozhaxian'
          },
          {
            id: 540528,
            code: 540528,
            name: '加查县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'jiachaxian'
          },
          {
            id: 540529,
            code: 540529,
            name: '隆子县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'longzixian'
          },
          {
            id: 540530,
            code: 540530,
            name: '错那县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'cuonaxian'
          },
          {
            id: 540531,
            code: 540531,
            name: '浪卡子县',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'langkazixian'
          },
          {
            id: 540502,
            code: 540502,
            name: '乃东区',
            childNode: null,
            level: 2,
            parentNode: 540500,
            identification: null,
            isHot: null,
            pinyin: 'naidongqu'
          }
        ],
        pinyin: 'linzhishi',
        level: 1
      },
      {
        name: '那曲市',
        code: '542400',
        children: [],
        pinyin: 'naqushi',
        level: 1
      },
      {
        name: '阿里地区',
        code: '542500',
        children: [
          {
            id: 542521,
            code: 542521,
            name: '普兰县',
            childNode: null,
            level: 2,
            parentNode: 542500,
            identification: null,
            isHot: null,
            pinyin: 'pulanxian'
          },
          {
            id: 542522,
            code: 542522,
            name: '札达县',
            childNode: null,
            level: 2,
            parentNode: 542500,
            identification: null,
            isHot: null,
            pinyin: 'zhadaxian'
          },
          {
            id: 542523,
            code: 542523,
            name: '噶尔县',
            childNode: null,
            level: 2,
            parentNode: 542500,
            identification: null,
            isHot: null,
            pinyin: 'gaerxian'
          },
          {
            id: 542524,
            code: 542524,
            name: '日土县',
            childNode: null,
            level: 2,
            parentNode: 542500,
            identification: null,
            isHot: null,
            pinyin: 'rituxian'
          },
          {
            id: 542525,
            code: 542525,
            name: '革吉县',
            childNode: null,
            level: 2,
            parentNode: 542500,
            identification: null,
            isHot: null,
            pinyin: 'gejixian'
          },
          {
            id: 542526,
            code: 542526,
            name: '改则县',
            childNode: null,
            level: 2,
            parentNode: 542500,
            identification: null,
            isHot: null,
            pinyin: 'gaizexian'
          },
          {
            id: 542527,
            code: 542527,
            name: '措勤县',
            childNode: null,
            level: 2,
            parentNode: 542500,
            identification: null,
            isHot: null,
            pinyin: 'cuoqinxian'
          }
        ],
        pinyin: 'alidiqu',
        level: 1
      },
      {
        name: '藏北地区',
        code: '542600',
        children: [],
        pinyin: 'cangbeidiqu',
        level: 1
      },
      {
        name: '藏南地区',
        code: '542700',
        children: [],
        pinyin: 'cangnandiqu',
        level: 1
      }
    ],
    initial: 'X',
    geometry: {
      type: 'Point',
      coordinates: [91.11743262019465, 29.647208866012804]
    },
    level: 0
  },
  {
    name: '新疆维吾尔自治区',
    pinyin: 'xinjiang',
    code: 650000,
    children: [
      {
        name: '乌鲁木齐市',
        code: '650100',
        children: [
          {
            id: 650121,
            code: 650121,
            name: '乌鲁木齐县',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'wulumuqixian'
          },
          {
            id: 650105,
            code: 650105,
            name: '水磨沟区',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'shuimogouqu'
          },
          {
            id: 650104,
            code: 650104,
            name: '新市区',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'xinshiqu'
          },
          {
            id: 650107,
            code: 650107,
            name: '达坂城区',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'dabanchengqu'
          },
          {
            id: 650106,
            code: 650106,
            name: '头屯河区',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'toutunhequ'
          },
          {
            id: 650109,
            code: 650109,
            name: '米东区',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'midongqu'
          },
          {
            id: 650103,
            code: 650103,
            name: '沙依巴克区',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'shayibakequ'
          },
          {
            id: 650102,
            code: 650102,
            name: '天山区',
            childNode: null,
            level: 2,
            parentNode: 650100,
            identification: null,
            isHot: null,
            pinyin: 'tianshanqu'
          }
        ],
        pinyin: 'wulumuqishi',
        level: 1
      },
      {
        name: '克拉玛依市',
        code: '650200',
        children: [
          {
            id: 650203,
            code: 650203,
            name: '克拉玛依区',
            childNode: null,
            level: 2,
            parentNode: 650200,
            identification: null,
            isHot: null,
            pinyin: 'kelamayiqu'
          },
          {
            id: 650202,
            code: 650202,
            name: '独山子区',
            childNode: null,
            level: 2,
            parentNode: 650200,
            identification: null,
            isHot: null,
            pinyin: 'dushanziqu'
          },
          {
            id: 650205,
            code: 650205,
            name: '乌尔禾区',
            childNode: null,
            level: 2,
            parentNode: 650200,
            identification: null,
            isHot: null,
            pinyin: 'wuerhequ'
          },
          {
            id: 650204,
            code: 650204,
            name: '白碱滩区',
            childNode: null,
            level: 2,
            parentNode: 650200,
            identification: null,
            isHot: null,
            pinyin: 'baijiantanqu'
          }
        ],
        pinyin: 'kelamayishi',
        level: 1
      },
      {
        name: '吐鲁番市',
        code: '650400',
        children: [
          {
            id: 650402,
            code: 650402,
            name: '高昌区',
            childNode: null,
            level: 2,
            parentNode: 650400,
            identification: null,
            isHot: null,
            pinyin: 'gaochangqu'
          },
          {
            id: 650421,
            code: 650421,
            name: '鄯善县',
            childNode: null,
            level: 2,
            parentNode: 650400,
            identification: null,
            isHot: null,
            pinyin: 'shanshanxian'
          },
          {
            id: 650422,
            code: 650422,
            name: '托克逊县',
            childNode: null,
            level: 2,
            parentNode: 650400,
            identification: null,
            isHot: null,
            pinyin: 'tuokexunxian'
          }
        ],
        pinyin: 'tulufanshi',
        level: 1
      },
      {
        name: '哈密市',
        code: '650500',
        children: [
          {
            id: 650521,
            code: 650521,
            name: '巴里坤哈萨克自治县',
            childNode: null,
            level: 2,
            parentNode: 650500,
            identification: null,
            isHot: null,
            pinyin: 'balikunhasakezizhixian'
          },
          {
            id: 650522,
            code: 650522,
            name: '伊吾县',
            childNode: null,
            level: 2,
            parentNode: 650500,
            identification: null,
            isHot: null,
            pinyin: 'yiwuxian'
          },
          {
            id: 650502,
            code: 650502,
            name: '伊州区',
            childNode: null,
            level: 2,
            parentNode: 650500,
            identification: null,
            isHot: null,
            pinyin: 'yizhouqu'
          }
        ],
        pinyin: 'hamishi',
        level: 1
      },
      {
        name: '昌吉回族自治州',
        code: '652300',
        children: [
          {
            id: 652328,
            code: 652328,
            name: '木垒哈萨克自治县',
            childNode: null,
            level: 2,
            parentNode: 652300,
            identification: null,
            isHot: null,
            pinyin: 'muleihasakezizhixian'
          },
          {
            id: 652301,
            code: 652301,
            name: '昌吉市',
            childNode: null,
            level: 2,
            parentNode: 652300,
            identification: null,
            isHot: null,
            pinyin: 'changjishi'
          },
          {
            id: 652302,
            code: 652302,
            name: '阜康市',
            childNode: null,
            level: 2,
            parentNode: 652300,
            identification: null,
            isHot: null,
            pinyin: 'fukangshi'
          },
          {
            id: 652323,
            code: 652323,
            name: '呼图壁县',
            childNode: null,
            level: 2,
            parentNode: 652300,
            identification: null,
            isHot: null,
            pinyin: 'hutubixian'
          },
          {
            id: 652325,
            code: 652325,
            name: '奇台县',
            childNode: null,
            level: 2,
            parentNode: 652300,
            identification: null,
            isHot: null,
            pinyin: 'qitaixian'
          },
          {
            id: 652324,
            code: 652324,
            name: '玛纳斯县',
            childNode: null,
            level: 2,
            parentNode: 652300,
            identification: null,
            isHot: null,
            pinyin: 'manasixian'
          },
          {
            id: 652327,
            code: 652327,
            name: '吉木萨尔县',
            childNode: null,
            level: 2,
            parentNode: 652300,
            identification: null,
            isHot: null,
            pinyin: 'jimusaerxian'
          }
        ],
        pinyin: 'changjihuizuzizhizhou',
        level: 1
      },
      {
        name: '博尔塔拉蒙古自治州',
        code: '652700',
        children: [
          {
            id: 652701,
            code: 652701,
            name: '博乐市',
            childNode: null,
            level: 2,
            parentNode: 652700,
            identification: null,
            isHot: null,
            pinyin: 'boleshi'
          },
          {
            id: 652702,
            code: 652702,
            name: '阿拉山口市',
            childNode: null,
            level: 2,
            parentNode: 652700,
            identification: null,
            isHot: null,
            pinyin: 'alashankoushi'
          },
          {
            id: 652723,
            code: 652723,
            name: '温泉县',
            childNode: null,
            level: 2,
            parentNode: 652700,
            identification: null,
            isHot: null,
            pinyin: 'wenquanxian'
          },
          {
            id: 652722,
            code: 652722,
            name: '精河县',
            childNode: null,
            level: 2,
            parentNode: 652700,
            identification: null,
            isHot: null,
            pinyin: 'jinghexian'
          }
        ],
        pinyin: 'boertalamengguzizhizhou',
        level: 1
      },
      {
        name: '巴音郭楞蒙古自治州',
        code: '652800',
        children: [
          {
            id: 652825,
            code: 652825,
            name: '且末县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'qiemoxian'
          },
          {
            id: 652824,
            code: 652824,
            name: '若羌县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'ruoqiangxian'
          },
          {
            id: 652827,
            code: 652827,
            name: '和静县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'hejingxian'
          },
          {
            id: 652826,
            code: 652826,
            name: '焉耆回族自治县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'yanqihuizuzizhixian'
          },
          {
            id: 652829,
            code: 652829,
            name: '博湖县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'bohuxian'
          },
          {
            id: 652828,
            code: 652828,
            name: '和硕县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'heshuoxian'
          },
          {
            id: 652801,
            code: 652801,
            name: '库尔勒市',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'kuerleshi'
          },
          {
            id: 652823,
            code: 652823,
            name: '尉犁县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'weilixian'
          },
          {
            id: 652822,
            code: 652822,
            name: '轮台县',
            childNode: null,
            level: 2,
            parentNode: 652800,
            identification: null,
            isHot: null,
            pinyin: 'luntaixian'
          }
        ],
        pinyin: 'bayinguolengmengguzizhizhou',
        level: 1
      },
      {
        name: '阿克苏地区',
        code: '652900',
        children: [
          {
            id: 652923,
            code: 652923,
            name: '库车县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'kuchexian'
          },
          {
            id: 652922,
            code: 652922,
            name: '温宿县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'wensuxian'
          },
          {
            id: 652925,
            code: 652925,
            name: '新和县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'xinhexian'
          },
          {
            id: 652924,
            code: 652924,
            name: '沙雅县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'shayaxian'
          },
          {
            id: 652927,
            code: 652927,
            name: '乌什县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'wushenxian'
          },
          {
            id: 652926,
            code: 652926,
            name: '拜城县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'baichengxian'
          },
          {
            id: 652929,
            code: 652929,
            name: '柯坪县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'kepingxian'
          },
          {
            id: 652928,
            code: 652928,
            name: '阿瓦提县',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'awatixian'
          },
          {
            id: 652901,
            code: 652901,
            name: '阿克苏市',
            childNode: null,
            level: 2,
            parentNode: 652900,
            identification: null,
            isHot: null,
            pinyin: 'akesushi'
          }
        ],
        pinyin: 'akesudiqu',
        level: 1
      },
      {
        name: '克孜勒苏柯尔克孜自治州',
        code: '653000',
        children: [
          {
            id: 653001,
            code: 653001,
            name: '阿图什市',
            childNode: null,
            level: 2,
            parentNode: 653000,
            identification: null,
            isHot: null,
            pinyin: 'atushenshi'
          },
          {
            id: 653023,
            code: 653023,
            name: '阿合奇县',
            childNode: null,
            level: 2,
            parentNode: 653000,
            identification: null,
            isHot: null,
            pinyin: 'aheqixian'
          },
          {
            id: 653022,
            code: 653022,
            name: '阿克陶县',
            childNode: null,
            level: 2,
            parentNode: 653000,
            identification: null,
            isHot: null,
            pinyin: 'aketaoxian'
          },
          {
            id: 653024,
            code: 653024,
            name: '乌恰县',
            childNode: null,
            level: 2,
            parentNode: 653000,
            identification: null,
            isHot: null,
            pinyin: 'wuqiaxian'
          }
        ],
        pinyin: 'kezilesukeerkezizizhizhou',
        level: 1
      },
      {
        name: '喀什地区',
        code: '653100',
        children: [
          {
            id: 653129,
            code: 653129,
            name: '伽师县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'jiashixian'
          },
          {
            id: 653128,
            code: 653128,
            name: '岳普湖县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'yuepuhuxian'
          },
          {
            id: 653131,
            code: 653131,
            name: '塔什库尔干塔吉克自治县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'tashenkuergantajikezizhixian'
          },
          {
            id: 653130,
            code: 653130,
            name: '巴楚县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'bachuxian'
          },
          {
            id: 653101,
            code: 653101,
            name: '喀什市',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'kashenshi'
          },
          {
            id: 653121,
            code: 653121,
            name: '疏附县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'shufuxian'
          },
          {
            id: 653123,
            code: 653123,
            name: '英吉沙县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'yingjishaxian'
          },
          {
            id: 653122,
            code: 653122,
            name: '疏勒县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'shulexian'
          },
          {
            id: 653125,
            code: 653125,
            name: '莎车县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'shachexian'
          },
          {
            id: 653124,
            code: 653124,
            name: '泽普县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'zepuxian'
          },
          {
            id: 653127,
            code: 653127,
            name: '麦盖提县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'maigaitixian'
          },
          {
            id: 653126,
            code: 653126,
            name: '叶城县',
            childNode: null,
            level: 2,
            parentNode: 653100,
            identification: null,
            isHot: null,
            pinyin: 'yechengxian'
          }
        ],
        pinyin: 'kashendiqu',
        level: 1
      },
      {
        name: '和田地区',
        code: '653200',
        children: [
          {
            id: 653225,
            code: 653225,
            name: '策勒县',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'celexian'
          },
          {
            id: 653224,
            code: 653224,
            name: '洛浦县',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'luopuxian'
          },
          {
            id: 653227,
            code: 653227,
            name: '民丰县',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'minfengxian'
          },
          {
            id: 653226,
            code: 653226,
            name: '于田县',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'yutianxian'
          },
          {
            id: 653201,
            code: 653201,
            name: '和田市',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'hetianshi'
          },
          {
            id: 653221,
            code: 653221,
            name: '和田县',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'hetianxian'
          },
          {
            id: 653223,
            code: 653223,
            name: '皮山县',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'pishanxian'
          },
          {
            id: 653222,
            code: 653222,
            name: '墨玉县',
            childNode: null,
            level: 2,
            parentNode: 653200,
            identification: null,
            isHot: null,
            pinyin: 'moyuxian'
          }
        ],
        pinyin: 'hetiandiqu',
        level: 1
      },
      {
        name: '伊犁哈萨克自治州',
        code: '654000',
        children: [
          {
            id: 654025,
            code: 654025,
            name: '新源县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'xinyuanxian'
          },
          {
            id: 654024,
            code: 654024,
            name: '巩留县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'gongliuxian'
          },
          {
            id: 654027,
            code: 654027,
            name: '特克斯县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'tekesixian'
          },
          {
            id: 654026,
            code: 654026,
            name: '昭苏县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'zhaosuxian'
          },
          {
            id: 654028,
            code: 654028,
            name: '尼勒克县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'nilekexian'
          },
          {
            id: 654003,
            code: 654003,
            name: '奎屯市',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'kuitunshi'
          },
          {
            id: 654002,
            code: 654002,
            name: '伊宁市',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'yiningshi'
          },
          {
            id: 654021,
            code: 654021,
            name: '伊宁县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'yiningxian'
          },
          {
            id: 654004,
            code: 654004,
            name: '霍尔果斯市',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'huoerguosishi'
          },
          {
            id: 654023,
            code: 654023,
            name: '霍城县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'huochengxian'
          },
          {
            id: 654022,
            code: 654022,
            name: '察布查尔锡伯自治县',
            childNode: null,
            level: 2,
            parentNode: 654000,
            identification: null,
            isHot: null,
            pinyin: 'chabuchaerxibozizhixian'
          }
        ],
        pinyin: 'yilihasakezizhizhou',
        level: 1
      },
      {
        name: '塔城地区',
        code: '654200',
        children: [
          {
            id: 654201,
            code: 654201,
            name: '塔城市',
            childNode: null,
            level: 2,
            parentNode: 654200,
            identification: null,
            isHot: null,
            pinyin: 'tachengshi'
          },
          {
            id: 654202,
            code: 654202,
            name: '乌苏市',
            childNode: null,
            level: 2,
            parentNode: 654200,
            identification: null,
            isHot: null,
            pinyin: 'wusushi'
          },
          {
            id: 654221,
            code: 654221,
            name: '额敏县',
            childNode: null,
            level: 2,
            parentNode: 654200,
            identification: null,
            isHot: null,
            pinyin: 'eminxian'
          },
          {
            id: 654223,
            code: 654223,
            name: '沙湾县',
            childNode: null,
            level: 2,
            parentNode: 654200,
            identification: null,
            isHot: null,
            pinyin: 'shawanxian'
          },
          {
            id: 654225,
            code: 654225,
            name: '裕民县',
            childNode: null,
            level: 2,
            parentNode: 654200,
            identification: null,
            isHot: null,
            pinyin: 'yuminxian'
          },
          {
            id: 654224,
            code: 654224,
            name: '托里县',
            childNode: null,
            level: 2,
            parentNode: 654200,
            identification: null,
            isHot: null,
            pinyin: 'tuolixian'
          },
          {
            id: 654226,
            code: 654226,
            name: '和布克赛尔蒙古自治县',
            childNode: null,
            level: 2,
            parentNode: 654200,
            identification: null,
            isHot: null,
            pinyin: 'hebukesaiermengguzizhixian'
          }
        ],
        pinyin: 'tachengdiqu',
        level: 1
      },
      {
        name: '阿勒泰地区',
        code: '654300',
        children: [
          {
            id: 654301,
            code: 654301,
            name: '阿勒泰市',
            childNode: null,
            level: 2,
            parentNode: 654300,
            identification: null,
            isHot: null,
            pinyin: 'aletaishi'
          },
          {
            id: 654321,
            code: 654321,
            name: '布尔津县',
            childNode: null,
            level: 2,
            parentNode: 654300,
            identification: null,
            isHot: null,
            pinyin: 'buerjinxian'
          },
          {
            id: 654323,
            code: 654323,
            name: '福海县',
            childNode: null,
            level: 2,
            parentNode: 654300,
            identification: null,
            isHot: null,
            pinyin: 'fuhaixian'
          },
          {
            id: 654322,
            code: 654322,
            name: '富蕴县',
            childNode: null,
            level: 2,
            parentNode: 654300,
            identification: null,
            isHot: null,
            pinyin: 'fuyunxian'
          },
          {
            id: 654325,
            code: 654325,
            name: '青河县',
            childNode: null,
            level: 2,
            parentNode: 654300,
            identification: null,
            isHot: null,
            pinyin: 'qinghexian'
          },
          {
            id: 654324,
            code: 654324,
            name: '哈巴河县',
            childNode: null,
            level: 2,
            parentNode: 654300,
            identification: null,
            isHot: null,
            pinyin: 'habahexian'
          },
          {
            id: 654326,
            code: 654326,
            name: '吉木乃县',
            childNode: null,
            level: 2,
            parentNode: 654300,
            identification: null,
            isHot: null,
            pinyin: 'jimunaixian'
          }
        ],
        pinyin: 'aletaidiqu',
        level: 1
      },
      {
        name: '自治区直辖县级行政区划',
        code: '659000',
        children: [],
        pinyin: 'zizhiquzhixiaxianjixingzhengquhua',
        level: 1
      }
    ],
    initial: 'X',
    geometry: {
      type: 'Point',
      coordinates: [87.62705406243144, 43.793394863149054]
    },
    level: 0
  },
  {
    name: '澳门特别行政区',
    pinyin: 'aomentebiexingzhengqu',
    code: 820000,
    children: [
      {
        name: '澳门特别行政区',
        code: 820100,
        children: [
          {
            id: 820108,
            code: 820108,
            name: '风顺堂区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'fengshuntangqu'
          },
          {
            id: 820104,
            code: 820104,
            name: '望德堂区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'wangdetangqu'
          },
          {
            id: 820105,
            code: 820105,
            name: '花地玛堂区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'huadimatangqu'
          },
          {
            id: 820106,
            code: 820106,
            name: '花王堂区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'huawangtangqu'
          },
          {
            id: 820107,
            code: 820107,
            name: '路凼填海区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'ludangtianhaiqu'
          },
          {
            id: 820101,
            code: 820101,
            name: '嘉模堂区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'jiamotangqu'
          },
          {
            id: 820102,
            code: 820102,
            name: '圣方济各堂区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'shengfangjigetangqu'
          },
          {
            id: 820103,
            code: 820103,
            name: '大堂区',
            childNode: null,
            level: 2,
            parentNode: 820100,
            identification: null,
            isHot: null,
            pinyin: 'datangqu'
          }
        ],
        pinyin: 'aomentebiexingzhengqu',
        level: 1
      }
    ],
    initial: 'A',
    geometry: {
      type: 'Point',
      coordinates: [113.56679917528808, 22.12340556196246]
    },
    level: 0
  },
  {
    name: '香港特别行政区',
    pinyin: 'xianggangtebiexingzhengqu',
    code: 810000,
    children: [
      {
        name: '香港特别行政区',
        code: 810100,
        children: [
          {
            id: 810116,
            code: 810116,
            name: '大埔区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'dapuqu'
          },
          {
            id: 810117,
            code: 810117,
            name: '荃湾区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'quanwanqu'
          },
          {
            id: 810118,
            code: 810118,
            name: '元朗区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'yuanlangqu'
          },
          {
            id: 810112,
            code: 810112,
            name: '北区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'beiqu'
          },
          {
            id: 810113,
            code: 810113,
            name: '西贡区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'xigongqu'
          },
          {
            id: 810114,
            code: 810114,
            name: '沙田区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'shatianqu'
          },
          {
            id: 810115,
            code: 810115,
            name: '屯门区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'tunmenqu'
          },
          {
            id: 810108,
            code: 810108,
            name: '黄大仙区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'huangdaxianqu'
          },
          {
            id: 810109,
            code: 810109,
            name: '油尖旺区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'youjianwangqu'
          },
          {
            id: 810110,
            code: 810110,
            name: '离岛区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'lidaoqu'
          },
          {
            id: 810111,
            code: 810111,
            name: '葵青区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'kuiqingqu'
          },
          {
            id: 810104,
            code: 810104,
            name: '观塘区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'guantangqu'
          },
          {
            id: 810105,
            code: 810105,
            name: '南区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'nanqu'
          },
          {
            id: 810106,
            code: 810106,
            name: '深水埗区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'shenshuibuqu'
          },
          {
            id: 810107,
            code: 810107,
            name: '湾仔区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'wanzaiqu'
          },
          {
            id: 810101,
            code: 810101,
            name: '中西区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'zhongxiqu'
          },
          {
            id: 810102,
            code: 810102,
            name: '东区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'dongqu'
          },
          {
            id: 810103,
            code: 810103,
            name: '九龙城区',
            childNode: null,
            level: 2,
            parentNode: 810100,
            identification: null,
            isHot: null,
            pinyin: 'jiulongchengqu'
          }
        ],
        pinyin: 'xianggangtebiexingzhengqu',
        level: 1
      }
    ],
    initial: 'X',
    geometry: {
      type: 'Point',
      coordinates: [114.09589083874883, 22.277465248899354]
    },
    level: 0
  },
  {
    name: '宁夏回族自治区',
    pinyin: 'ningxia',
    code: 640000,
    children: [
      {
        name: '银川市',
        code: '640100',
        children: [
          {
            id: 640121,
            code: 640121,
            name: '永宁县',
            childNode: null,
            level: 2,
            parentNode: 640100,
            identification: null,
            isHot: null,
            pinyin: 'yongningxian'
          },
          {
            id: 640105,
            code: 640105,
            name: '西夏区',
            childNode: null,
            level: 2,
            parentNode: 640100,
            identification: null,
            isHot: null,
            pinyin: 'xixiaqu'
          },
          {
            id: 640104,
            code: 640104,
            name: '兴庆区',
            childNode: null,
            level: 2,
            parentNode: 640100,
            identification: null,
            isHot: null,
            pinyin: 'xingqingqu'
          },
          {
            id: 640122,
            code: 640122,
            name: '贺兰县',
            childNode: null,
            level: 2,
            parentNode: 640100,
            identification: null,
            isHot: null,
            pinyin: 'helanxian'
          },
          {
            id: 640106,
            code: 640106,
            name: '金凤区',
            childNode: null,
            level: 2,
            parentNode: 640100,
            identification: null,
            isHot: null,
            pinyin: 'jinfengqu'
          },
          {
            id: 640181,
            code: 640181,
            name: '灵武市',
            childNode: null,
            level: 2,
            parentNode: 640100,
            identification: null,
            isHot: null,
            pinyin: 'lingwushi'
          }
        ],
        pinyin: 'yinchuanshi',
        level: 1
      },
      {
        name: '石嘴山市',
        code: '640200',
        children: [
          {
            id: 640202,
            code: 640202,
            name: '大武口区',
            childNode: null,
            level: 2,
            parentNode: 640200,
            identification: null,
            isHot: null,
            pinyin: 'dawukouqu'
          },
          {
            id: 640221,
            code: 640221,
            name: '平罗县',
            childNode: null,
            level: 2,
            parentNode: 640200,
            identification: null,
            isHot: null,
            pinyin: 'pingluoxian'
          },
          {
            id: 640205,
            code: 640205,
            name: '惠农区',
            childNode: null,
            level: 2,
            parentNode: 640200,
            identification: null,
            isHot: null,
            pinyin: 'huinongqu'
          }
        ],
        pinyin: 'shizuishanshi',
        level: 1
      },
      {
        name: '吴忠市',
        code: '640300',
        children: [
          {
            id: 640381,
            code: 640381,
            name: '青铜峡市',
            childNode: null,
            level: 2,
            parentNode: 640300,
            identification: null,
            isHot: null,
            pinyin: 'qingtongxiashi'
          },
          {
            id: 640303,
            code: 640303,
            name: '红寺堡区',
            childNode: null,
            level: 2,
            parentNode: 640300,
            identification: null,
            isHot: null,
            pinyin: 'hongsibaoqu'
          },
          {
            id: 640302,
            code: 640302,
            name: '利通区',
            childNode: null,
            level: 2,
            parentNode: 640300,
            identification: null,
            isHot: null,
            pinyin: 'litongqu'
          },
          {
            id: 640323,
            code: 640323,
            name: '盐池县',
            childNode: null,
            level: 2,
            parentNode: 640300,
            identification: null,
            isHot: null,
            pinyin: 'yanchixian'
          },
          {
            id: 640324,
            code: 640324,
            name: '同心县',
            childNode: null,
            level: 2,
            parentNode: 640300,
            identification: null,
            isHot: null,
            pinyin: 'tongxinxian'
          }
        ],
        pinyin: 'wuzhongshi',
        level: 1
      },
      {
        name: '固原市',
        code: '640400',
        children: [
          {
            id: 640425,
            code: 640425,
            name: '彭阳县',
            childNode: null,
            level: 2,
            parentNode: 640400,
            identification: null,
            isHot: null,
            pinyin: 'pengyangxian'
          },
          {
            id: 640424,
            code: 640424,
            name: '泾源县',
            childNode: null,
            level: 2,
            parentNode: 640400,
            identification: null,
            isHot: null,
            pinyin: 'jingyuanxian'
          },
          {
            id: 640402,
            code: 640402,
            name: '原州区',
            childNode: null,
            level: 2,
            parentNode: 640400,
            identification: null,
            isHot: null,
            pinyin: 'yuanzhouqu'
          },
          {
            id: 640423,
            code: 640423,
            name: '隆德县',
            childNode: null,
            level: 2,
            parentNode: 640400,
            identification: null,
            isHot: null,
            pinyin: 'longdexian'
          },
          {
            id: 640422,
            code: 640422,
            name: '西吉县',
            childNode: null,
            level: 2,
            parentNode: 640400,
            identification: null,
            isHot: null,
            pinyin: 'xijixian'
          }
        ],
        pinyin: 'guyuanshi',
        level: 1
      },
      {
        name: '中卫市',
        code: '640500',
        children: [
          {
            id: 640521,
            code: 640521,
            name: '中宁县',
            childNode: null,
            level: 2,
            parentNode: 640500,
            identification: null,
            isHot: null,
            pinyin: 'zhongningxian'
          },
          {
            id: 640522,
            code: 640522,
            name: '海原县',
            childNode: null,
            level: 2,
            parentNode: 640500,
            identification: null,
            isHot: null,
            pinyin: 'haiyuanxian'
          },
          {
            id: 640502,
            code: 640502,
            name: '沙坡头区',
            childNode: null,
            level: 2,
            parentNode: 640500,
            identification: null,
            isHot: null,
            pinyin: 'shapotouqu'
          }
        ],
        pinyin: 'zhongweishi',
        level: 1
      }
    ],
    initial: 'N',
    geometry: {
      type: 'Point',
      coordinates: [106.25864650484341, 38.47115113338449]
    },
    level: 0
  }
];
