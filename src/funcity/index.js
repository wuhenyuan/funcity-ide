/*
 * @Author: 苏东鹏
 * @Date: 2023-10-18 10:30:33
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2023-10-24 09:28:37
 * @Description: Funcity
 */
import LayerManager from './core/LayerManager/index';
import EnvManager from './core/EnvManager';
import FileManager from './core/FileManager';
import VtLayerManager from './core/vtLayer';
import Tools from './utils/Tools';
import Constant from './core/Constant';
import App from './core/App';

const Funcity = {
  App,
  Tools,
  Constant,
  LayerManager,
  EnvManager,
  FileManager,
  VtLayerManager
};

export default Funcity;
