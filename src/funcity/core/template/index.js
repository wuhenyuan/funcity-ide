// import { cityStyleChat, cityStyleList } from '../../../api/style';

// /*
//  * @Author: chris.c Chris.C@frontop.cn
//  * @Date: 2024-04-18 17:22:32
//  * @LastEditors: chris.c Chris.C@frontop.cn
//  * @LastEditTime: 2024-04-18 17:50:12
//  * @FilePath: \funcity-ide\src\funcity\core\template\index.js
//  * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
//  */
// class TemplateControl {
//   constructor(viewer) {
//     this.viewer = viewer;
//     this.getStyleList();
//   }

//   async getStyleList() {
//     const params = {
//       size: 100,
//       current: 1
//     };
//     const { data } = await cityStyleList(params);
//     const { code, result } = data;
//     if (code !== 200) return;
//     this.styleList = result.records.map((v) => {
//       return {
//         id: v.id,
//         name: v.name
//       };
//     });
//   }

//   async getStyleByName(name) {
//     if (!Array.isArray(this.styleList)) throw new Error('没有模板数据');
//     const id = this.styleList.find((v) => v.name === name);
//     if (!id) throw new Error('没有此模板');
//     const { data } = await cityStyleChat(id.id);
//     return JSON.parse(data.result.mapJson);
//   }
// }

// export default TemplateControl;
