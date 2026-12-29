# HakoBot 企业介绍

面向亚马逊卖家企业客户的网页版 PPT，共 18 页。纯静态页面，不需要构建，直接打开 `index.html` 或部署整个目录即可。

## 操作

| 操作 | 按键 |
| --- | --- |
| 翻页 | 方向键、空格、点击画面左右两侧、触屏左右滑动 |
| 全屏 | `F` |
| 全部页面 | `O` |
| 跳到某一页 | 网址后加 `#页码`，例如 `#8` |
| 导出 PDF | 浏览器打印，一页一张 |

窗口宽度小于 900 像素时，自动改为上下滚动阅读。

## 文件

- `index.html`：全部页面内容
- `assets/`：样式、翻页脚本、字体子集、截图
- `tools/build-assets.sh`：改过文案后运行，重新生成字体子集和单文件版 `dist/HakoBot企业介绍.html`。需要 Node.js、uv 和本机安装的 Noto Sans SC（路径可用 `FONT_DIR` 指定）

演示视频从 [hakobot.pages.dev](https://hakobot.pages.dev) 播放，需要联网。

## 说明

- 截图和示例里的店铺、商品、负责人和数字都是虚构的。真实业务数据不要提交到这个仓库。
- 字体是 Noto Sans SC 的子集，按 [SIL Open Font License 1.1](assets/OFL.txt) 分发。

联系：contact@hako.bot
