# Peng-Cheng Hang

这是一个无需构建的静态网站。所有站内导航和本地资源均使用相对路径。

## 本地查看与上传

解压后打开 `index.html`。包含数学公式的页面沿用 jsDelivr 上的 MathJax 3，首次加载时需要联网。
英文首选 Times New Roman，汉字首选楷体。设备缺少相应字体时，浏览器会使用备用字体。
新增中文时，可写成 `<span lang="zh-CN">中文</span>`。
首屏背景色由 `cover.css` 中的 `--sky` 控制，四个内页的背景色由 `style.css` 中的 `--bg` 控制。

将本目录中的文件直接放到原仓库的发布根目录，保留 `.nojekyll` 和整个 `assets/` 文件夹。
请使用新版 `index.html` 和 `about.html`，并同时更新其余三个页面。
预览用的单文件页面不需要上传。

## 内容修改位置

| 文件 | 内容 |
| --- | --- |
| `index.html` | 扉页姓名、题句和导航 |
| `about.html` | 原首页的个人简介、教育经历、联系方式和学术资源 |
| `research.html` | 研究方向、合作者、预印本、论文、基金、奖励及笔记 |
| `activities.html` | 会议、学术服务、报告及会员信息 |
| `cute-math.html` | 研讨会简介、手册及日程表 |
| `assets/cover.css` | 扉页配色、文字和布局 |
| `assets/style.css` | 四个内页的共用样式，末尾为小屏布局 |
| `assets/flight.svg` | 扉页飞鹏波纹图案 |
| `assets/favicon.svg`、`favicon.ico` | 浏览器标签页图标及兼容版本 |
| `assets/portrait.webp` | 照片 |
| `assets/mathjax-config.js` | 数学公式的分隔符设置 |
| `assets/abstracts.js` | 摘要的展开与收起 |

## 常见操作

- 搜索栏目名即可定位对应的 HTML 注释。四个内页都有自己的页眉和页脚，可直接在浏览器里打开。
  修改座右铭或统一导航时，请同步修改四个文件。日期在各自的 `footer` 中。
- 新增论文时，在 Preprints 或 Publications 下复制一个完整的 `<div class="paper">` 区块。
  更新编号、作者、标题和链接。摘要链接的 `aria-controls` 和对应摘要的 `id`
  必须相同且在该页唯一。建议使用与论文对应的固定名称，以免重新编号时发生冲突。
  保留链接的原始论文地址，这样即使禁用脚本也能访问论文。
- 新增报告时，复制相应栏目中的 `<div class="dated">` 区块。
  添加研讨会时，复制一届的 `<details>` 区块并修改其 `id`。每位报告人占一个表格行 `<tr>`。
- 行内公式可写为 `$...$`，独立公式可写为 `\[...\]`。在 HTML 源码中，小于号写成 `&lt;`，与号写成 `&amp;`。
