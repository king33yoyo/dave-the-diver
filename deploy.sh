#!/bin/bash

# 《潜水员戴夫》游戏助手 - GitHub 部署脚本
# 使用方法: ./deploy.sh YOUR_GITHUB_USERNAME

set -e

# 检查参数
if [ -z "$1" ]; then
    echo "❌ 错误: 请提供你的 GitHub 用户名"
    echo ""
    echo "使用方法: ./deploy.sh YOUR_GITHUB_USERNAME"
    echo "示例: ./deploy.sh kong"
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME="dave-the-diver"
REPO_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo "================================"
echo "《潜水员戴夫》游戏助手 - 部署到 GitHub"
echo "================================"
echo ""
echo "配置信息:"
echo "  GitHub 用户名: $GITHUB_USERNAME"
echo "  仓库名称: $REPO_NAME"
echo "  仓库 URL: $REPO_URL"
echo ""

# 检查 git 状态
if [ -d ".git" ]; then
    echo "✓ Git 仓库已初始化"
else
    echo "❌ 错误: 当前目录不是 Git 仓库"
    echo "  请在项目根目录运行此脚本"
    exit 1
fi

# 检查是否有未提交的更改
if [ -n "$(git status --porcelain)" ]; then
    echo "⚠️  检测到未提交的更改"
    echo "  正在提交..."
    git add .
    git commit -m "Update before deployment"
fi

# 重命名分支为 main
echo ""
echo "📌 重命名分支为 main..."
git branch -M main 2>/dev/null || echo "  分支可能已经是 main"

# 添加远程仓库
echo ""
echo "🔗 添加远程仓库..."
if git remote get-url origin > /dev/null 2>&1; then
    echo "  远程仓库 'origin' 已存在"
    echo "  更新 URL: $REPO_URL"
    git remote set-url origin "$REPO_URL"
else
    echo "  添加新的远程仓库: $REPO_URL"
    git remote add origin "$REPO_URL"
fi

# 推送代码
echo ""
echo "🚀 推送代码到 GitHub..."
echo "  你可能需要输入 GitHub 用户名和密码/token"
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "================================"
    echo "✅ 代码推送成功！"
    echo "================================"
    echo ""
    echo "下一步:"
    echo "  1. 访问你的仓库: $REPO_URL"
    echo "  2. 进入 Settings → Pages"
    echo "  3. Source 选择 'GitHub Actions'"
    echo "  4. 等待自动部署完成（1-3分钟）"
    echo "  5. 访问: https://$GITHUB_USERNAME.github.io/$REPO_NAME/"
    echo ""
    echo "详细说明请查看: DEPLOYMENT.md"
    echo ""
else
    echo ""
    echo "❌ 推送失败，请检查："
    echo "  1. GitHub 用户名是否正确"
    echo "  2. 仓库是否已在 GitHub 创建"
    echo "  3. 网络连接是否正常"
    echo "  4. GitHub 认证信息（可能需要 Personal Access Token）"
    echo ""
    echo "详细部署说明请查看: DEPLOYMENT.md"
    exit 1
fi
