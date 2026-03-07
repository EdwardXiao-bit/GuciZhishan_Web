# 古瓷智缮 · 瓷器3D复原系统

基于 SfM/MVS 与多模态深度学习的陶瓷碎片智能拼接还原平台前端。

## 运行环境要求

- **浏览器**：Chrome、Edge 或 Firefox（推荐使用现代浏览器以支持 WebGL/Three.js）
- **网络**：首次打开需从 CDN 加载 Three.js、fullPage.js、Font Awesome 等（可离线缓存后使用）
- **本地运行**：必须通过 **HTTP 服务器** 打开，不能直接双击 `index.html`（避免 CORS 与部分 API 限制）

## 快速启动

### 方式一：npm / npx（推荐）

已配置 `package.json`，在项目根目录执行：

```bash
npm start
```

或直接：

```bash
npx serve . -l 3000
```

然后在浏览器访问：**http://localhost:3000**

### 方式二：Python

若已安装 Python 3：

```bash
# Python 3
python -m http.server 3000
```

然后访问 **http://localhost:3000**

### 方式三：VS Code Live Server

1. 安装扩展 “Live Server”
2. 在项目根目录右键 `index.html` → “Open with Live Server”

## 项目结构

```
├── index.html      # 主页面（开屏、登录、主界面、各功能页）
├── script.js       # 主逻辑（状态、3D 引擎、工程/模型库/社区/学习/用户中心等）
├── style.css       # 样式
├── assets/
│   └── images/     # 图片资源（logo、开屏卡片与轮播图，见 assets/images/README.txt）
├── package.json    # 启动脚本（npm start）
└── README.md       # 本说明
```

## 依赖说明（CDN，无需 npm install）

- **Three.js** 0.128.0：3D 场景、模型加载（GLB/OBJ/STL）
- **fullPage.js** 4.0.20：开屏多屏滚动
- **Font Awesome** 6.4.0：图标
- **Google Fonts**：Noto Serif SC、Inter、Ma Shan Zheng

数据存储在浏览器 **localStorage**，无需后端即可体验大部分功能。

## 图片资源

开屏与首页用到的图片需放在 `assets/images/`，具体列表见 **assets/images/README.txt**。缺少图片时部分区域可能显示占位或空白，不影响整体运行。
