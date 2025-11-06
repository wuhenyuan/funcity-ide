/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 17:12:30
 * @LastEditors: hebaodan 2936408361@qq.com
 * @LastEditTime: 2025-11-06 16:16:53
 * @FilePath: \funcity-ide\src\v3\common\components\PointComponent\NormalPointComponent.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { EntityComponent } from '@/v3/core/component'
export class NormalPointComponent extends EntityComponent {
    private _config?: { config?: any; geojson?: any; options?: any };
    private _options: any | null = null;
    constructor(private initData: any) {
        super();
        console.log('我是海量点NormalPointComponent')
        console.log(initData)
        this._config = initData.config
        this._options = initData.geojson
        this._create(this._config, this._options)
    }

    onStart(): void { }
    private _create(config: any, options: any) {
        console.log("log ~ NormalPointComponent.ts:24 ~ NormalPointComponent ~ _create ~ config: any, options: any:", config, options)

    }
    onTick(deltaTime: number): void { }
}
