# IPengGe — Portfolio

一个纯静态的个人主页 / 作品集，使用原生 HTML、CSS 和 JavaScript 编写，无构建步骤、无第三方依赖。

## 在线地址

<https://ipengge.github.io/>

仓库：<https://github.com/IPengGe/IPengGe.github.io>

## 文件结构

```
.
├── index.html          # 页面内容
├── 404.html            # 自定义 404 页
├── assets/
│   ├── styles.css      # 全部样式与响应式规则
│   ├── main.js         # 主题切换、菜单、滚动动效、复制邮箱
│   └── favicon.svg     # 站点图标
├── .nojekyll           # 告诉 GitHub Pages 不要用 Jekyll 处理
└── README.md
```

## 本地预览

直接双击 `index.html` 即可打开。若想用本地服务器：

```powershell
# 任选一种
python -m http.server 4173
npx --yes serve . -l 4173
```

然后访问 <http://localhost:4173>。

## 修改内容

- **姓名 / 简介 / 项目**：编辑 `index.html` 中对应的文本。项目卡片复制 `<article class="project">...</article>` 即可新增。
- **联系方式**：搜索 `2927531056@qq.com` 和 `https://github.com/IPengGe` 并替换。
- **颜色 / 字体 / 间距**：修改 `assets/styles.css` 顶部 `:root` 中的 CSS 变量。深色主题在 `[data-theme="dark"]` 中。
- **主题偏好**：访问者手动切换后保存在 `localStorage`；首次访问跟随系统设置。

## 部署

站点已通过 GitHub Pages 发布，仓库为 `IPengGe/IPengGe.github.io`，`main` 分支根目录即发布源。

```powershell
git add .
git commit -m "Update portfolio"
git push
```

推送后 GitHub 会自动重新发布，通常 1 分钟内生效。如果本机网络或代理无法直连 GitHub，也可以直接在仓库网页编辑 / 上传文件，Pages 同样会自动重建。

## 说明

- 页面不加载任何外部字体、图片或脚本，离线也能完整显示。
- 已适配手机、平板与桌面，支持键盘导航、`prefers-reduced-motion` 和高对比度模式。
