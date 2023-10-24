/*
 * @Author: 苏东鹏
 * @Date: 2023-10-18 10:30:33
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-10-24 15:41:36
 * @Description: Funcity
 */
import LayerManager from './core/LayerManager/index';
import EnvManager from './core/EnvManager';
import FileManager from './core/FileManager';
import VtLayerManager from './core/vtLayer';
import Tools from './utils/Tools';
import Constant from './core/Constant';
import { Funcity as _Funcity } from './core/App';

const Funcity = {
  App: _Funcity,
  Tools,
  Constant,
  LayerManager,
  EnvManager,
  FileManager,
  VtLayerManager
};

export default Funcity;
