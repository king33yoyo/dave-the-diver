// 潜水员戴夫游戏助手 - 主要应用逻辑
let currentTab = 'creatures';
let filteredData = {
    creatures: [],
    dishes: [],
    ingredients: []
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // 初始化显示数据
    filteredData.creatures = [...gameData.creatures];
    filteredData.dishes = [...gameData.dishes];
    filteredData.ingredients = [...gameData.ingredients];
    
    // 渲染初始内容
    renderCreatures();
    renderDishes();
    renderIngredients();
    
    // 绑定事件监听器
    bindEventListeners();
    
    // 显示默认标签页
    showTab('creatures');
}

function bindEventListeners() {
    // 搜索框事件
    document.getElementById('creatureSearch')?.addEventListener('input', filterCreatures);
    document.getElementById('dishSearch')?.addEventListener('input', filterDishes);
    document.getElementById('ingredientSearch')?.addEventListener('input', filterIngredients);
    
    // 筛选框事件
    document.getElementById('depthFilter')?.addEventListener('change', filterCreatures);
    document.getElementById('rarityFilter')?.addEventListener('change', filterCreatures);
    
    // 模态框关闭事件
    document.getElementById('detailModal')?.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// 标签页切换
function showTab(tabName) {
    // 隐藏所有内容
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // 移除所有标签的激活状态
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('tab-active');
    });
    
    // 显示选中的内容
    document.getElementById(tabName)?.classList.remove('hidden');
    
    // 激活选中的标签
    document.querySelector(`[data-tab="${tabName}"]`)?.classList.add('tab-active');
    
    currentTab = tabName;
}

// 海洋生物相关函数
function renderCreatures() {
    const grid = document.getElementById('creaturesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    filteredData.creatures.forEach(creature => {
        const card = createCreatureCard(creature);
        grid.appendChild(card);
    });
}

function createCreatureCard(creature) {
    const card = document.createElement('div');
    card.className = `creature-card bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 cursor-pointer rarity-${creature.rarity}`;
    
    const rarity = rarityConfig[creature.rarity];
    const depth = depthConfig[creature.depth] || creature.depth;
    
    card.innerHTML = `
        <div class="relative">
            <img src="${creature.image}" alt="${creature.name}" class="w-full h-48 object-cover">
            <div class="absolute top-2 right-2 bg-white bg-opacity-90 rounded-full px-2 py-1 text-xs font-semibold" style="color: ${rarity.color}">
                ${rarity.name}
            </div>
            <div class="absolute bottom-2 left-2 bg-blue-900 bg-opacity-90 text-white rounded px-2 py-1 text-xs">
                <i class="fas fa-water mr-1"></i>${depth}
            </div>
        </div>
        <div class="p-4">
            <h3 class="font-bold text-lg mb-1">${creature.name}</h3>
            <p class="text-gray-600 text-sm mb-2">${creature.englishName}</p>
            <p class="text-sm text-gray-700 mb-3 line-clamp-2">${creature.description}</p>
            <div class="flex justify-between items-center">
                <span class="text-green-600 font-bold">
                    <i class="fas fa-coins mr-1"></i>¥${creature.price}
                </span>
                <span class="text-xs text-gray-500">
                    <i class="fas fa-map-marker-alt mr-1"></i>${creature.location}
                </span>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => showCreatureDetail(creature));
    return card;
}

function filterCreatures() {
    const searchTerm = document.getElementById('creatureSearch')?.value.toLowerCase() || '';
    const depthFilter = document.getElementById('depthFilter')?.value || '';
    const rarityFilter = document.getElementById('rarityFilter')?.value || '';
    
    filteredData.creatures = gameData.creatures.filter(creature => {
        const matchesSearch = creature.name.toLowerCase().includes(searchTerm) ||
                             creature.englishName.toLowerCase().includes(searchTerm) ||
                             creature.description.toLowerCase().includes(searchTerm);
        const matchesDepth = !depthFilter || creature.depth === depthFilter;
        const matchesRarity = !rarityFilter || creature.rarity === rarityFilter;
        
        return matchesSearch && matchesDepth && matchesRarity;
    });
    
    renderCreatures();
}

function showCreatureDetail(creature) {
    const modal = document.getElementById('detailModal');
    const title = document.getElementById('modalTitle');
    const content = document.getElementById('modalContent');
    
    const rarity = rarityConfig[creature.rarity];
    const depth = depthConfig[creature.depth] || creature.depth;
    
    title.innerHTML = `<i class="fas fa-fish mr-2"></i>${creature.name} (${creature.englishName})`;
    
    content.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <img src="${creature.image}" alt="${creature.name}" class="w-full rounded-lg shadow-lg">
            </div>
            <div>
                <div class="mb-4">
                    <span class="inline-block px-3 py-1 rounded-full text-sm font-semibold" style="background-color: ${rarity.color}20; color: ${rarity.color}">
                        ${rarity.name}
                    </span>
                    <span class="ml-2 inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        <i class="fas fa-water mr-1"></i>${depth}
                    </span>
                </div>
                <h4 class="font-bold text-lg mb-2">基本信息</h4>
                <div class="bg-gray-50 rounded p-4 mb-4">
                    <div class="mb-2"><strong>售价：</strong> <span class="text-green-600 font-bold">¥${creature.price}</span></div>
                    <div class="mb-2"><strong>栖息地：</strong> ${creature.location}</div>
                    <div><strong>深度范围：</strong> ${creature.depth}米</div>
                </div>
                <h4 class="font-bold text-lg mb-2">描述</h4>
                <p class="text-gray-700 mb-4">${creature.description}</p>
                <h4 class="font-bold text-lg mb-2">捕捉技巧</h4>
                <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                    <p class="text-gray-700">${creature.tips}</p>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

// 料理相关函数
function renderDishes() {
    const grid = document.getElementById('dishesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    filteredData.dishes.forEach(dish => {
        const card = createDishCard(dish);
        grid.appendChild(card);
    });
}

function createDishCard(dish) {
    const card = document.createElement('div');
    card.className = 'dish-card bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 cursor-pointer';
    
    const stars = '★'.repeat(dish.rating) + '☆'.repeat(5 - dish.rating);
    
    card.innerHTML = `
        <div class="relative">
            <img src="${dish.image}" alt="${dish.name}" class="w-full h-48 object-cover">
            <div class="absolute top-2 right-2 bg-yellow-400 text-white rounded-full px-2 py-1 text-xs font-bold">
                ${stars}
            </div>
            <div class="absolute top-2 left-2 bg-orange-500 text-white rounded px-2 py-1 text-xs">
                ${dish.category}
            </div>
        </div>
        <div class="p-4">
            <h3 class="font-bold text-lg mb-1">${dish.name}</h3>
            <p class="text-gray-600 text-sm mb-2">${dish.description}</p>
            <div class="flex justify-between items-center mb-3">
                <span class="text-green-600 font-bold">
                    <i class="fas fa-coins mr-1"></i>¥${dish.price}
                </span>
                <span class="text-xs text-gray-500">
                    <i class="fas fa-clock mr-1"></i>${dish.cookingTime}分钟
                </span>
            </div>
            <div class="text-sm text-gray-600">
                <i class="fas fa-users mr-1"></i>${dish.customerPreference}
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => showDishDetail(dish));
    return card;
}

function filterDishes() {
    const searchTerm = document.getElementById('dishSearch')?.value.toLowerCase() || '';
    
    filteredData.dishes = gameData.dishes.filter(dish => {
        return dish.name.toLowerCase().includes(searchTerm) ||
               dish.description.toLowerCase().includes(searchTerm) ||
               dish.category.toLowerCase().includes(searchTerm);
    });
    
    renderDishes();
}

function showDishDetail(dish) {
    const modal = document.getElementById('detailModal');
    const title = document.getElementById('modalTitle');
    const content = document.getElementById('modalContent');
    
    const stars = '★'.repeat(dish.rating) + '☆'.repeat(5 - dish.rating);
    
    title.innerHTML = `<i class="fas fa-utensils mr-2"></i>${dish.name}`;
    
    const ingredientsList = dish.ingredients.map(ing => {
        const ingredient = gameData.ingredients.find(i => i.id === ing.id);
        if (ingredient) {
            return `<li class="ingredient-link" onclick="showIngredientDetail(${ingredient.id})">${ingredient.name} x${ing.quantity}</li>`;
        }
        return `<li>${ing.name} x${ing.quantity}</li>`;
    }).join('');
    
    content.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <img src="${dish.image}" alt="${dish.name}" class="w-full rounded-lg shadow-lg">
                <div class="mt-4 flex justify-around text-center">
                    <div>
                        <div class="text-2xl font-bold text-yellow-400">${stars}</div>
                        <div class="text-sm text-gray-600">评价</div>
                    </div>
                    <div>
                        <div class="text-2xl font-bold text-green-600">¥${dish.price}</div>
                        <div class="text-sm text-gray-600">售价</div>
                    </div>
                    <div>
                        <div class="text-2xl font-bold text-blue-600">${dish.cookingTime}</div>
                        <div class="text-sm text-gray-600">制作时间(分)</div>
                    </div>
                </div>
            </div>
            <div>
                <div class="mb-4">
                    <span class="inline-block px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                        ${dish.category}
                    </span>
                </div>
                <h4 class="font-bold text-lg mb-2">料理介绍</h4>
                <p class="text-gray-700 mb-4">${dish.description}</p>
                
                <h4 class="font-bold text-lg mb-2">所需食材</h4>
                <ul class="list-disc pl-6 mb-4">
                    ${ingredientsList}
                </ul>
                
                <h4 class="font-bold text-lg mb-2">目标顾客</h4>
                <div class="bg-blue-50 rounded p-3">
                    <p class="text-gray-700"><i class="fas fa-users mr-2"></i>${dish.customerPreference}</p>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

// 食材相关函数
function renderIngredients() {
    const grid = document.getElementById('ingredientsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    filteredData.ingredients.forEach(ingredient => {
        const card = createIngredientCard(ingredient);
        grid.appendChild(card);
    });
}

function createIngredientCard(ingredient) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-lg';
    
    const relatedDishes = ingredient.dishes ? ingredient.dishes.length : 0;
    
    card.innerHTML = `
        <div class="relative">
            <img src="${ingredient.image}" alt="${ingredient.name}" class="w-full h-48 object-cover">
            <div class="absolute top-2 right-2 bg-green-500 text-white rounded px-2 py-1 text-xs">
                ${ingredient.category}
            </div>
        </div>
        <div class="p-4">
            <h3 class="font-bold text-lg mb-1">${ingredient.name}</h3>
            <p class="text-gray-600 text-sm mb-2">${ingredient.description}</p>
            <div class="text-xs text-gray-500 mb-2">
                <i class="fas fa-utensils mr-1"></i>用于 ${relatedDishes} 道料理
            </div>
            <div class="text-xs text-gray-500">
                <i class="fas fa-leaf mr-1"></i>${ingredient.season}
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => showIngredientDetail(ingredient.id));
    return card;
}

function filterIngredients() {
    const searchTerm = document.getElementById('ingredientSearch')?.value.toLowerCase() || '';
    
    filteredData.ingredients = gameData.ingredients.filter(ingredient => {
        return ingredient.name.toLowerCase().includes(searchTerm) ||
               ingredient.description.toLowerCase().includes(searchTerm) ||
               ingredient.category.toLowerCase().includes(searchTerm);
    });
    
    renderIngredients();
}

function showIngredientDetail(ingredientId) {
    const ingredient = gameData.ingredients.find(i => i.id === ingredientId);
    if (!ingredient) return;
    
    const modal = document.getElementById('detailModal');
    const title = document.getElementById('modalTitle');
    const content = document.getElementById('modalContent');
    
    title.innerHTML = `<i class="fas fa-carrot mr-2"></i>${ingredient.name}`;
    
    const relatedDishesList = ingredient.dishes ? ingredient.dishes.map(dishId => {
        const dish = gameData.dishes.find(d => d.id === dishId);
        if (dish) {
            return `<li class="dish-link cursor-pointer hover:text-blue-600" onclick="showDishDetail(${JSON.stringify(dish).replace(/"/g, '&quot;')})">${dish.name}</li>`;
        }
        return '';
    }).filter(Boolean).join('') : '<li>无相关料理</li>';
    
    content.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <img src="${ingredient.image}" alt="${ingredient.name}" class="w-full rounded-lg shadow-lg">
                <div class="mt-4 space-y-2">
                    <div class="bg-green-100 rounded p-3">
                        <span class="font-semibold">分类：</span> ${ingredient.category}
                    </div>
                    <div class="bg-blue-100 rounded p-3">
                        <span class="font-semibold">季节：</span> ${ingredient.season}
                    </div>
                    <div class="bg-orange-100 rounded p-3">
                        <span class="font-semibold">来源：</span> ${ingredient.source}
                    </div>
                </div>
            </div>
            <div>
                <h4 class="font-bold text-lg mb-2">食材介绍</h4>
                <p class="text-gray-700 mb-4">${ingredient.description}</p>
                
                <h4 class="font-bold text-lg mb-2">营养成分</h4>
                <div class="bg-yellow-50 rounded p-3 mb-4">
                    <p class="text-gray-700">${ingredient.nutrition}</p>
                </div>
                
                <h4 class="font-bold text-lg mb-2">相关料理</h4>
                <ul class="list-disc pl-6">
                    ${relatedDishesList}
                </ul>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

// 模态框控制
function closeModal() {
    const modal = document.getElementById('detailModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 辅助函数：转义HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 添加CSS动画类
const style = document.createElement('style');
style.textContent = `
    .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    
    .creature-card, .dish-card {
        transform: translateY(0);
        transition: all 0.3s ease;
    }
    
    .creature-card:hover, .dish-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    }
`;
document.head.appendChild(style);