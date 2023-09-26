# FunCity
<div style="text-align: center;">
  <img src="/public/favicon.svg" alt="log" width="50%" height="50%" style=" text-align:center"/>
</div>

---

- 编辑地图的样式风格，效果
- 读取geoJson数据
- 使用gltfMarker加入模型
- 兼容BI，为BI地图引擎底座

## 目录
```base 
src
├─assets
│  ├─css      # 依赖的css
│  ├─font     # 字体
│  ├─images   # 图片，创建文件夹进行分组
│  └─scss     # 样式表
├─class
├─components 
│  ├─common   # UI组件
│  ├─other    # 其他组件
│  └─test     # 单元测试
├─config      # 配置项
├─hooks       # 抽离的单例方法
├─router      # 路由
├─store       # 状态
├─utils       # 工具
└─views       # 页面
```


## 命令

```bash
# 进入项目目录
cd vite_harp_template

# 安装依赖
npm install

# 建议不要直接使用 cnpm 安装以来，会有各种诡异的 bug。可以通过如下操作解决 npm 下载速度慢的问题
npm install --registry=http://10.0.2.27:48081/repository/npm-public/

# 启动服务
npm run dev
```

## 发布

```bash
# 构建生产环境
npm run build

```

## 其它

```bash
# 预览发布环境效果
npm run preview

# 代码格式检查
npm run lint

# 代码格式检查并自动修复
npm run lint -- --fix

# 代码提交
npm run commit

# 生成代码提交日志
npm run genlog

```

## Browsers support

Modern browsers and Internet Explorer 10+.

| [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/edge/edge_48x48.png" alt="IE / Edge" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>IE / Edge | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/firefox/firefox_48x48.png" alt="Firefox" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>Firefox | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/chrome/chrome_48x48.png" alt="Chrome" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>Chrome | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/safari/safari_48x48.png" alt="Safari" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>Safari |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IE10, IE11, Edge                                                                                                                                                                                                | last 2 versions                                                                                                                                                                                                   | last 2 versions                                                                                                                                                                                               | last 2 versions                                                                                                                                                                                               |
