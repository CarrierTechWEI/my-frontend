# my-frontend

一个最基础的前端项目：**HTML + CSS + 原生 JavaScript**，零依赖、零构建，打开就能用。

适合当作学习前端、或开始一个新页面的起点。

> 🔗 在线预览：<https://carriertechwei.github.io/my-frontend/>

## 功能

- 响应式布局，手机和桌面都正常显示
- 亮色 / 深色主题切换（记住你的选择，默认跟随系统）
- 计数器小演示，数值存在 `localStorage`，刷新不丢
- 无框架、无打包、无 `npm install`

## 本地运行

因为没有任何构建步骤，直接双击 `index.html` 用浏览器打开即可。

如果想用本地服务器访问（更接近线上环境）：

```bash
# 任选其一
npx serve .
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 目录结构

```
my-frontend/
├── index.html        # 页面结构
├── css/
│   └── style.css     # 样式与主题变量
├── js/
│   └── main.js       # 交互逻辑
├── .gitignore
└── README.md
```

## 部署到 GitHub Pages

1. 打开仓库的 **Settings → Pages**
2. 在 **Source** 中选择 `Deploy from a branch`
3. 分支选 `main`，目录选 `/ (root)`，保存
4. 稍等片刻，访问 `https://<你的用户名>.github.io/my-frontend/`

## 技术栈

| 部分 | 说明 |
| --- | --- |
| 结构 | 语义化 HTML5 |
| 样式 | 原生 CSS（自定义属性、`clamp()`、`color-mix()`） |
| 交互 | 原生 JavaScript（IIFE，无依赖） |
| 无障碍 | 语义标签、`aria` 属性、`prefers-reduced-motion` |

## 许可

MIT
