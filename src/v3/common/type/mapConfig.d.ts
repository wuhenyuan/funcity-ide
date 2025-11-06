/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-10-30 14:48:54
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-10-30 17:04:17
 * @FilePath: \funcity-ide\src\v3\common\type\mapConfig.d.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 根类型：数组里是三种数据块之一
export type MapConfig = Array<CustomGroup | BaseGroup | SystemGroup>;
export type MapGroup = CustomGroup | BaseGroup | SystemGroup;
/** 共有字段 */
interface GroupBase {
    name: string;
    dataType: "custom" | "base" | "system";
    enable: boolean;
}

/** 我的数据:自定义数据块（defaultConfig示例中 layers 为空数组，h后续补充 */
export interface CustomGroup extends GroupBase {
    dataType: "custom";
    layers: unknown[]; // 如后续有自定义结构，可替换为更具体的类型
}

/** fun地球：底图数据块（包含 WMTS 切片图层） */
export interface BaseGroup extends GroupBase {
    dataType: "base";
    layers: TileWmtsLayer[];
}

/** fun城市：城市数据块（系统数据），含城市相关扩展字段 */
export interface SystemGroup extends GroupBase {
    dataType: "system";
    areaCode?: string;               // 例如 "440100"
    styleType?: string;              // 例如 "1"
    layers: unknown[];               // 示例中为空数组
    notPurchaseCityArea?: unknown[];  // 示例中是 []
    notPurchaseTotalPrice?: number;  // 示例中是 0
}

/** WMTS 切片图层 */
export interface TileWmtsLayer {
    id: number;
    subType: "wmts";
    enable: boolean;
    name: string;
    layerType: "TileLayer";
    rightSideOptions: RightSideOptions;
}

/** 右侧配置（请求、样式、归属等） */
export interface RightSideOptions {
    layerFormat: string;        // "png" 等
    subdomains: string[];       // ["a","b","c","d"]
    isBaseLayer: boolean;
    crs: CRS;                   // "EPSG:3857" 等
    attribution: string;        // 版权说明 HTML
    layerName: string;          // 例如 "mars:hfgh"
    maskOptions: MaskOptions;   // 图层滤镜
    url: string;                // WMTS 模板 URL
    token: string;              // 令牌（可为空字符串）
}

/** 坐标参考系 */
export type CRS = "EPSG:3857" | (string & {}); // 允许其他自定义 CRS 文本

/** 滤镜选项（注意含连字符键名需加引号） */
export interface MaskOptions {
    sepia: number;
    brightness: number;
    invert: number;
    saturate: number;
    enable: boolean;
    "hue-rotate": number; // 必须用引号包起来
    contrast: number;
}
// formatLayer 的返回项（base 情况）
export interface WmtsTileLayerNormalized {
    id: number;
    subType: "wmts";
    enable: boolean;
    name: string;
    layerType: "TileLayer";
    rightSideOptions: RightSideOptions; // 已解析为对象
    [k: string]: unknown;               // 允许额外字段向前兼容
}
export interface NormalizedLayer {
    rightSideOptions?: RightSideOptions; // 解析后的对象（能解析则是对象，否则原值）
    [k: string]: unknown;       // 其他字段保持原样透传（id/name/minioUrl/...）
}
/* -----------------------
   小工具：类型守卫（可选）
------------------------*/
