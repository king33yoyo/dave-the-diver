# GitHub Pages 部署指南

本文档说明如何将《潜水员戴夫》游戏助手部署到 GitHub Pages。

## 📋 前置条件

1. **GitHub 账号**：如果没有，请访问 [GitHub](https://github.com) 注册
2. **本地代码**：确保已完成 git 提交

## 🚀 部署步骤

### 步骤 1：创建 GitHub 仓库

1. 访问 [GitHub](https://github.com)
2. 点击右上角的 `+` 按钮，选择 `New repository`
3. 填写仓库信息：
   - **Repository name**: `dave-the-diver` (或任何你喜欢的名字)
   - **Description**: `《潜水员戴夫》游戏助手 - 海洋生物图鉴、料理食谱、食材指南`
   - **Public/Private**: 选择 `Public` (GitHub Pages 需要公开仓库)
   - **不要**勾选 "Add a README file" (我们已经有了)
4. 点击 `Create repository`

### 步骤 2：推送代码到 GitHub

创建仓库后，GitHub 会显示推送指令。在你的本地终端执行：

```bash
# 重命名主分支为 main（GitHub 现在推荐使用 main）
git branch -M main

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/dave-the-diver.git

# 推送代码到 GitHub
git push -u origin main
```

**示例**（如果你的用户名是 `kong`）：
```bash
git remote add origin https://github.com/kong/dave-the-diver.git
git push -u origin main
```

### 步骤 3：启用 GitHub Pages

1. 访问你刚创建的 GitHub 仓库页面
2. 点击 **Settings** 标签
3. 在左侧菜单中找到 **Pages**
4. 配置以下选项：
   - **Source**: 选择 `GitHub Actions`
   - 其他选项保持默认
5. 点击 **Save**（如果有保存按钮）

### 步骤 4：等待自动部署

1. 推送代码后，GitHub Actions 会自动开始部署
2. 在仓库页面点击 **Actions** 标签查看部署进度
3. 部署通常需要 1-3 分钟
4. 部署成功后，会有绿色的 ✓ 标记

### 步骤 5：访问你的网站

部署成功后，你的网站将在以下地址可用：

```
https://YOUR_USERNAME.github.io/dave-the-diver/
```

例如，如果你的用户名是 `kong`：
```
https://kong.github.io/dave-the-diver/
```

## 🔄 更新网站

以后每次你推送代码到 `main` 分支时，GitHub Pages 会自动重新部署：

```bash
# 修改文件后
git add .
git commit -m "Update content"
git push origin main
```

等待几分钟，GitHub Actions 会自动部署你的更新。

## 🛠️ 自定义域名（可选）

如果你想使用自己的域名：

1. 在仓库的 **Settings → Pages** 中
2. 在 **Custom domain** 中输入你的域名
3. 在你的域名 DNS 设置中添加 CNAME 记录：
   - **Name**: `www` (或你的子域名)
   - **Value**: `YOUR_USERNAME.github.io`

## 📊 监控部署

### 查看 Actions 日志
- 访问仓库的 **Actions** 标签
- 点击最近的 workflow run
- 可以看到详细的部署日志

### 部署失败？
如果部署失败，检查：
1. 是否是公开仓库（GitHub Pages 需要公开仓库）
2. GitHub Actions 是否已启用
3. 文件路径是否正确（应该是仓库根目录）

## 🎯 快速命令参考

```bash
# 查看当前状态
git status

# 查看远程仓库
git remote -v

# 查看分支
git branch

# 推送更新
git add .
git commit -m "Your message"
git push origin main
```

## 📝 常见问题

### Q: 为什么需要公开仓库？
A: GitHub Pages 的免费版本只支持公开仓库。

### Q: 部署需要多长时间？
A: 通常 1-3 分钟，首次部署可能需要 5 分钟。

### Q: 如何撤销部署？
A: 在仓库的 **Settings → Pages** 中点击禁用即可。

### Q: 可以修改仓库设置中的 source 为 Deploy from a branch 吗？
A: 可以，但使用 GitHub Actions (我们当前的配置) 更灵活，支持构建流程。

## 🎉 完成！

现在你的《潜水员戴夫》游戏助手应该已经在线上了。分享链接给你的朋友吧！

如果遇到问题，可以：
- 查看 GitHub Actions 日志
- 检查仓库设置
- 参考 [GitHub Pages 官方文档](https://docs.github.com/pages)
