# 喜糖计算器

一个可发布到 GitHub Pages 的静态喜糖测算工具。页面会根据地域、使用场景、人数、桌数、搭配风格和预算策略，自动输出喜糖数量、搭配占比、盒型场景和订购预算。

## 本地文件

- `index.html`：页面结构
- `styles.css`：页面样式与响应式布局
- `app.js`：计算逻辑和交互逻辑
- `喜糖样式/`：糖果图片和单颗糖截图
- `喜糖盒子样式/`：不同风格盒型图片
- `盒子场景样式/`：不同风格场景图片

## GitHub Pages 发布步骤

1. 在 GitHub 新建一个仓库，例如 `xitang-calculator`。
2. 在本地绑定远程仓库：

```bash
git remote add origin git@github.com:你的用户名/xitang-calculator.git
```

3. 提交并推送：

```bash
git add index.html styles.css app.js README.md .gitignore .nojekyll .github 喜糖样式 喜糖盒子样式 盒子场景样式
git commit -m "Configure GitHub Pages for candy calculator"
git push -u origin main
```

4. 打开 GitHub 仓库的 `Settings > Pages`，确认 `Source` 使用 `GitHub Actions`。
5. 等待 `Actions` 里的 `Deploy GitHub Pages` 执行完成。
6. 访问发布地址：

```text
https://你的用户名.github.io/xitang-calculator/
```

## 自定义域名

如果需要绑定自己的域名，可以在 GitHub 仓库的 `Settings > Pages > Custom domain` 中填写域名，并按 GitHub 提示配置 DNS。
