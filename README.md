# CYBER PORTFOLIO

赛博朋克风格的静态个人主页，内置 MLP 机器学习交互式可视化项目链接，可直接部署到 GitHub Pages。

## 在线访问

**网站地址：<https://AlwaysHappy13.github.io/My-website/>**

MLP 演示：<https://AlwaysHappy13.github.io/My-website/mlp-visualization/index.html>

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

## 部署信息

本仓库已开启 GitHub Pages，从 `main` 分支根目录部署。

- 仓库地址：<https://github.com/AlwaysHappy13/My-website>
- 网站地址：<https://AlwaysHappy13.github.io/My-website/>
- MLP 源码仓库：<https://github.com/AlwaysHappy13/MLP->
- MLP 站内演示：`/mlp-visualization/index.html`

如需重新配置 Pages：进入仓库 `Settings` → `Pages` → `Build and deployment`，Source 选 `Deploy from a branch`，Branch 选 `main` / `/ (root)`，保存。
