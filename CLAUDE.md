# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个《潜水员戴夫》(Dave the Diver) 游戏助手网页，提供海洋生物图鉴、料理食谱、食材信息和游戏攻略。

### 技术栈
- **纯前端项目**：HTML5 + Tailwind CSS (CDN) + 原生 JavaScript (ES6+)
- **图标库**：Font Awesome 6.4.0 (CDN)
- **测试框架**：Playwright

## 开发命令

### 启动本地服务器
```bash
# 使用 Python (推荐)
npm start

# 或直接使用 Python
python3 -m http.server 8080

# 使用 Node.js serve
npx serve -s . -l 8080

# 使用 PHP
php -S localhost:8080
```

访问 http://localhost:8080

### 测试
```bash
# 安装 Playwright 浏览器 (首次运行需要)
npm run install-browsers

# 运行 Playwright 测试
npm test
```

### 功能测试页面
访问 http://localhost:8080/test.html 查看数据加载和筛选功能测试

## 核心架构

### 数据层 (dave-data.js)
游戏数据存储在全局 `gameData` 对象中，包含三个主要数组：
- `creatures` - 海洋生物数据（id, name, rarity, depth, price, image 等）
- `dishes` - 料理食谱数据（id, name, category, ingredients 数组等）
- `ingredients` - 食材数据（id, name, category, dishes 数组等）

数据关联：
- `dish.ingredients` 引用 `ingredients.id`
- `ingredient.dishes` 引用 `dishes.id`

配置对象：
- `rarityConfig` - 稀有度颜色和标签映射
- `depthConfig` - 深度区域映射

### 应用逻辑层 (app.js)
主要功能函数：
- **渲染函数**：`renderCreatures()`, `renderDishes()`, `renderIngredients()`
- **卡片创建**：`createCreatureCard()`, `createDishCard()`, `createIngredientCard()`
- **筛选函数**：`filterCreatures()`, `filterDishes()`, `filterIngredients()`
- **详情显示**：`showCreatureDetail()`, `showDishDetail()`, `showIngredientDetail()`
- **标签页切换**：`showTab()`
- **模态框控制**：`closeModal()`

状态管理：
- `currentTab` - 当前激活的标签页
- `filteredData` - 筛选后的数据副本

### 页面结构 (index.html)
四个主要标签页：
1. **海洋生物** (#creatures) - 带深度和稀有度筛选
2. **料理食谱** (#dishes) - 带搜索功能
3. **食材图鉴** (#ingredients) - 带搜索功能
4. **游戏攻略** (#guide) - 静态内容

模态框 (#detailModal) - 点击卡片显示详细信息

## 数据添加指南

### 添加海洋生物
在 `dave-data.js` 的 `gameData.creatures` 数组中添加新对象：
```javascript
{
    id: 11, // 唯一 ID
    name: "中文名称",
    englishName: "English Name",
    rarity: "common", // common/uncommon/rare/epic/legendary
    depth: "0-50", // 深度范围字符串
    price: 100,
    description: "描述文本",
    location: "栖息地",
    tips: "捕捉技巧",
    image: "图片 URL"
}
```

### 添加料理
在 `gameData.dishes` 数组中添加，注意 `ingredients` 数组引用食材 ID：
```javascript
{
    id: 9,
    name: "料理名称",
    category: "分类",
    price: 200,
    rating: 4, // 1-5 星
    description: "描述",
    ingredients: [
        { id: 1, name: "食材名", quantity: 2 } // id 必须存在于 ingredients 数组
    ],
    cookingTime: 10,
    customerPreference: "目标顾客",
    image: "图片 URL"
}
```

### 添加食材
在 `gameData.ingredients` 数组中添加，注意 `dishes` 数组引用料理 ID：
```javascript
{
    id: 21,
    name: "食材名称",
    category: "分类",
    description: "描述",
    nutrition: "营养成分",
    season: "季节",
    source: "来源",
    dishes: [1, 2], // 使用此食材的料理 ID 数组
    image: "图片 URL"
}
```

## 样式定制

项目使用 Tailwind CSS，主要通过 CDN 引入。自定义样式在 `<style>` 标签中：
- 稀有度边框颜色：`.rarity-*` 类
- 悬停动画：`.creature-card:hover`, `.dish-card:hover`
- 标签页激活状态：`.tab-active`

## 关键注意事项

1. **图片资源**：当前使用 Unsplash 图片 URL，确保 URL 可访问
2. **数据一致性**：添加新数据时保持 ID 唯一性和引用关系正确
3. **响应式设计**：Tailwind 断点为 `md:` (768px), `lg:` (1024px), `xl:` (1280px)
4. **浏览器兼容**：使用 ES6+ 特性，需现代浏览器支持
5. **CDN 依赖**：Tailwind CSS 和 Font Awesome 通过 CDN 加载，需要网络连接
