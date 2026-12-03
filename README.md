# CYBER PORTFOLIO

赛博朋克风格的静态个人主页，内置 MLP 机器学习交互式可视化项目链接，可直接部署到 GitHub Pages。

## 功能

- 霓虹暗黑视觉：故障风标题、扫描线、透视网格、霓虹光效
- 精选链接：一个卡片直接打开 `mlp-visualization/` 子项目
- 内置 MLP 项目：从零手写前向传播、反向传播与动量 SGD，含决策边界、权重热力图和损失曲线
- 技术栈滚动条、终端打字机、联系方式复制
- 纯静态 HTML/CSS/JS，无构建步骤，适配移动端

## 本地预览

直接双击 `index.html`，或在此目录运行：

```bash
python -m http.server 8000
```

然后访问 http://localhost:8000 。

## 修改配置

编辑 `assets/js/config.js`：

- `githubUsername`：你的 GitHub 用户名
- `email`：联系邮箱
- `skills`：技术栈标签
- `terminalLines`：终端打字机文案

## 部署到 GitHub Pages

1. 在 GitHub 上创建仓库 `AlwaysHappy13.github.io`（公开）。
2. 将本目录所有文件提交到该仓库的 `main` 分支。
3. 进入仓库 `Settings` → `Pages` → `Build and deployment`，Source 选择 `Deploy from a branch`，Branch 选择 `main` / `/ (root)`，保存。
4. 几分钟后访问 `https://AlwaysHappy13.github.io`。

MLP 仓库链接：<https://github.com/AlwaysHappy13/MLP->
MLP 站内演示：`/mlp-visualization/index.html`。
