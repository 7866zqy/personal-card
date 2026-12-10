# 个人名片 · 张覃勇

一个用 **HTML / CSS / JavaScript** 手写的个人名片网页，无框架、无外部依赖、无外部图片，双击 `index.html` 即可打开。

**在线预览 → https://7866zqy.github.io/personal-card/**

![桌面效果](preview/desktop.png)

<img src="preview/mobile.png" width="280" alt="手机效果">

---

## 设计要点

| 项目 | 做法 |
| --- | --- |
| 配色 | 背景 `#0a0a0b`、文字 `#f1eee7`——不用纯黑纯白，观感更柔和 |
| 唯一彩色 | 朱红 `#b23a2c`，只用在方印和状态点上 |
| 字号层级 | 姓名 96px / 正文 15.5px / 说明 10px，跨度大才有排版张力 |
| 细节 | 发丝线分隔、四角十字标记、SVG 颗粒噪点 |
| 交互 | 鼠标柔光跟随、联系方式悬停下划线、点击复制、顶部实时时钟 |
| 适配 | 小于 720px 自动变单列；支持系统「减少动态效果」 |

## 文件结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构（姓名、简介、电话、邮箱） |
| `style.css` | 全部样式，颜色集中在顶部 `:root` 变量 |
| `script.js` | 柔光跟随 / 时钟 / 点击复制 |

## 本地预览

- 直接双击 `index.html`
- 或在 VS Code 安装 Live Server 插件，右键 → Open with Live Server

## 修改说明

见 `说明.md`：名字、班级、简介、电话、邮箱都在 `index.html` 里用 ①~⑥ 标注好了。
