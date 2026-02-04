// 潜水员戴夫游戏数据库
const gameData = {
    // 海洋生物数据
    creatures: [
        {
            id: 1,
            name: "小丑鱼",
            englishName: "Clownfish",
            rarity: "common",
            depth: "0-30",
            price: 35,
            description: "橙白相间的可爱小鱼，经常与海葵共生。深受寿司店顾客喜爱。",
            location: "浅海珊瑚礁，海葵附近",
            tips: "不要被海葵刺到，小丑鱼行动灵活需要预判。",
            image: "images/creatures/clownfish.jpg"
        },
        {
            id: 2,
            name: "蓝倒吊",
            englishName: "Blue Tang",
            rarity: "common",
            depth: "0-50",
            price: 40,
            description: "鲜艳的蓝色鱼类，身体侧面有明显的黑色花纹。",
            location: "浅海珊瑚礁区域",
            tips: "游动速度快，建议使用声音诱饵。",
            image: "images/creatures/blue-tang.jpg"
        },
        {
            id: 3,
            name: "星斑叉鼻鲀",
            englishName: "Starry Pufferfish",
            rarity: "uncommon",
            depth: "30-80",
            price: 150,
            description: "遇到危险时会膨胀成球形，身体布满星状斑点。部分品种有毒但经过专业处理后是美味食材。",
            location: "中等深度的岩石区域",
            tips: "膨胀时免疫子弹，建议使用网枪或睡眠枪。处理时需要特殊技能。",
            image: "images/creatures/pufferfish.jpg"
        },
        {
            id: 4,
            name: "红海龟",
            englishName: "Red Sea Turtle",
            rarity: "uncommon",
            depth: "20-100",
            price: 220,
            description: "温和的大型海龟，游泳速度很快。通过拍照事件解锁。",
            location: "浅海到中海水域",
            tips: "游泳速度快，需要追击技能。建议使用网状武器。",
            image: "images/creatures/sea-turtle.jpg"
        },
        {
            id: 5,
            name: "豹纹鳃棘鲈",
            englishName: "Leopard Coral Grouper",
            rarity: "uncommon",
            depth: "50-130",
            price: 200,
            description: "华丽的大型岩礁鱼类，豹纹花纹使其极具观赏性。肉质鲜美，是寿司的高级食材。",
            location: "海底岩石和珊瑚礁底部",
            tips: "喜欢躲藏在岩石缝隙中，需要耐心等待或使用声音诱饵。",
            image: "images/creatures/leopard-coral-trout.jpg"
        },
        {
            id: 6,
            name: "海鳝",
            englishName: "Moray Eel",
            rarity: "rare",
            depth: "60-150",
            price: 280,
            description: "细长蛇形的大型鳗鱼，白天躲在洞穴时无敌，只有夜晚会出没。海鳝寿司是招牌菜。",
            location: "海底洞穴和岩石缝隙",
            tips: "行动敏捷，喜欢突然出击。白天在洞穴中时无法攻击，需要夜晚等待。",
            image: "images/creatures/moray-eel.jpg"
        },
        {
            id: 7,
            name: "三齿鲨",
            englishName: "Tiger Shark",
            rarity: "rare",
            depth: "80-180",
            price: 500,
            description: "具有攻击性的中型鲨鱼，三排牙齿使其极具威胁性。用鱼叉和枪支只能击杀，3星需要用网或睡眠配合无人机捕获。",
            location: "中海到深海区域",
            tips: "具有攻击性，需要重型武器。注意其撕咬攻击。",
            image: "images/creatures/tiger-shark.jpg"
        },
        {
            id: 8,
            name: "蓝鳍金枪鱼",
            englishName: "Bluefin Tuna",
            rarity: "epic",
            depth: "130-200",
            price: 900,
            description: "顶级深海鱼类，游泳速度极快，只在触发金枪鱼节活动时出现。用鱼叉和枪支只能击杀，3星需要用网或睡眠配合无人机捕获。",
            location: "开阔的深海区域",
            tips: "游泳速度极快，需要预判射击。推荐使用追踪鱼雷。",
            image: "images/creatures/bluefin-tuna.jpg"
        },
        {
            id: 9,
            name: "洪堡鱿鱼",
            englishName: "Humboldt Squid",
            rarity: "epic",
            depth: "150-250",
            price: 1000,
            description: "大型头足类生物，具有强大的攻击能力。红色的身体和触手使其在深海中极具辨识度。",
            location: "深海区域",
            tips: "会群体攻击，需要快速反应。触手会主动攻击，建议使用远程武器。",
            image: "images/creatures/humboldt-squid.jpg"
        },
        {
            id: 10,
            name: "桶水母",
            englishName: "Barrel Jellyfish",
            rarity: "rare",
            depth: "180-300",
            price: 650,
            description: "大型水母，呈桶状。用鱼叉只能打出1星，必须用网枪或者睡眠枪捕获。有些带有毒性。",
            location: "深海区域",
            tips: "用鱼叉只能打出1星，必须用网枪或者睡眠枪。使用防水装备。",
            image: "images/creatures/barrel-jellyfish.jpg"
        },
    {
        id: 11,
        name: "鮨鱼",
        englishName: "Anthias",
        rarity: "common",
        depth: "0-40",
        price: 30,
        description: "色彩鲜艳的小型鱼类，成群游动。",
        location: "浅海珊瑚礁",
        tips: "用网枪轻松捕获。",
        image: "images/creatures/anthias.jpg"
    },
    {
        id: 12,
        name: "地中海天竺鲷",
        englishName: "Cardinalfish",
        rarity: "common",
        depth: "0-50",
        price: 35,
        description: "小型红色鱼类，喜欢躲藏。",
        location: "岩石缝隙",
        tips: "声音诱饵很有效。",
        image: "images/creatures/cardinalfish.jpg"
    },
    {
        id: 13,
        name: "霞蝶鱼",
        englishName: "Bannerfish",
        rarity: "common",
        depth: "0-60",
        price: 45,
        description: "扁平身体，黑白条纹。",
        location: "浅海区域",
        tips: "行动灵活需要预判。",
        image: "images/creatures/bannerfish.jpg"
    },
    {
        id: 14,
        name: "黄高鳍刺尾鱼",
        englishName: "Yellow Tang",
        rarity: "common",
        depth: "10-70",
        price: 50,
        description: "鲜艳的黄色鱼类。",
        location: "珊瑚礁",
        tips: "游动速度快。",
        image: "images/creatures/yellow-tang.jpg"
    },
    {
        id: 15,
        name: "致幻鱼",
        englishName: "Hypnotized",
        rarity: "uncommon",
        depth: "20-80",
        price: 80,
        description: "会催眠的小鱼，需要特殊处理。",
        location: "中层水域",
        tips: "用特殊道具捕捉。",
        image: "images/creatures/hypnotized.jpg"
    },
    {
        id: 16,
        name: "圆翅燕鱼",
        englishName: "Batfish",
        rarity: "uncommon",
        depth: "30-100",
        price: 120,
        description: "扁平如叶子般的鱼。",
        location: "海底",
        tips: "行动缓慢容易捕获。",
        image: "images/creatures/batfish.jpg"
    },
    {
        id: 17,
        name: "杂斑盔鱼",
        englishName: "Wrasse",
        rarity: "uncommon",
        depth: "40-120",
        price: 110,
        description: "色彩斑斓的清洁鱼。",
        location: "珊瑚礁",
        tips: "对潜水员友好。",
        image: "images/creatures/wrasse.jpg"
    },
    {
        id: 18,
        name: "鲳鲹",
        englishName: "Pompano",
        rarity: "uncommon",
        depth: "50-130",
        price: 140,
        description: "银白色扁平鱼。",
        location: "开阔水域",
        tips: "游泳速度很快。",
        image: "images/creatures/pompano.jpg"
    },
    {
        id: 19,
        name: "孔雀锦鱼",
        englishName: "Peacock Wrasse",
        rarity: "common",
        depth: "0-80",
        price: 60,
        description: "美丽彩虹色小鱼。",
        location: "浅海",
        tips: "用网枪即可。",
        image: "images/creatures/peacock-wrasse.jpg"
    },
    {
        id: 20,
        name: "地中海鹦嘴鱼",
        englishName: "Parrotfish",
        rarity: "uncommon",
        depth: "30-110",
        price: 130,
        description: "会咬碎珊瑚的鹦鹉嘴。",
        location: "珊瑚礁",
        tips: "注意其啃咬。",
        image: "images/creatures/parrotfish.jpg"
    },
    {
        id: 21,
        name: "红牙鳞鲀",
        englishName: "Triggerfish",
        rarity: "uncommon",
        depth: "40-100",
        price: 115,
        description: "强势的领地鱼类。",
        location: "岩石区",
        tips: "会主动攻击。",
        image: "images/creatures/triggerfish.jpg"
    },
    {
        id: 22,
        name: "黑鲷鱼",
        englishName: "Black Seabream",
        rarity: "common",
        depth: "20-90",
        price: 70,
        description: "银灰色食用鱼。",
        location: "浅海",
        tips: "用鱼叉轻松捕获。",
        image: "images/creatures/black-seabream.jpg"
    },
    {
        id: 23,
        name: "鹦嘴鱼",
        englishName: "Humphead Parrotfish",
        rarity: "rare",
        depth: "50-150",
        price: 200,
        description: "大型鹦嘴鱼，能咬碎珊瑚。",
        location: "珊瑚礁",
        tips: "珍贵保护物种。",
        image: "images/creatures/humphead-parrotfish.jpg"
    },
    {
        id: 24,
        name: "蛋黄水母",
        englishName: "Egg Yolk Jellyfish",
        rarity: "uncommon",
        depth: "40-120",
        price: 180,
        description: "黄色大型水母。",
        location: "中层水域",
        tips: "用网枪或睡眠枪。",
        image: "images/creatures/egg-yolk-jellyfish.jpg"
    },
    {
        id: 25,
        name: "狮子鱼",
        englishName: "Lionfish",
        rarity: "rare",
        depth: "60-160",
        price: 250,
        description: "美丽剧毒鱼类。",
        location: "海底岩石",
        tips: "注意毒性！",
        image: "images/creatures/lionfish.jpg"
    },
    {
        id: 26,
        name: "泰坦扳机鱼",
        englishName: "Titan Triggerfish",
        rarity: "rare",
        depth: "70-170",
        price: 280,
        description: "大型攻击性鱼类。",
        location: "珊瑚礁",
        tips: "非常凶猛！",
        image: "images/creatures/titan-triggerfish.jpg"
    },
    {
        id: 27,
        name: "黑鳍鲨",
        englishName: "Blacktip Reefshark",
        rarity: "rare",
        depth: "80-180",
        price: 320,
        description: "小型礁鲨，有攻击性。",
        location: "礁石区",
        tips: "需要重型武器。",
        image: "images/creatures/blacktip-reefshark.jpg"
    },
    {
        id: 28,
        name: "短尾真鲨",
        englishName: "Bull Shark",
        rarity: "rare",
        depth: "100-200",
        price: 400,
        description: "凶猛的大型鲨鱼。",
        location: "中海",
        tips: "极其危险！",
        image: "images/creatures/bull-shark.jpg"
    },
    {
        id: 29,
        name: "箱水母",
        englishName: "Box Jellyfish",
        rarity: "epic",
        depth: "120-220",
        price: 550,
        description: "剧毒水母，极其危险。",
        location: "深海",
        tips: "必须远程捕获！",
        image: "images/creatures/box-jellyfish.jpg"
    },
    {
        id: 30,
        name: "黄鳍金枪鱼",
        englishName: "Yellowfin Tuna",
        rarity: "epic",
        depth: "130-210",
        price: 850,
        description: "快速游泳的大型金枪鱼。",
        location: "开阔海域",
        tips: "需要预判射击。",
        image: "images/creatures/yellowfin-tuna.jpg"
    },
    {
        id: 31,
        name: "拉马神仙鱼",
        englishName: "Emperor Angelfish",
        rarity: "uncommon",
        depth: "50-140",
        price: 190,
        description: "华丽的蓝色神仙鱼。",
        location: "珊瑚礁",
        tips: "非常漂亮。",
        image: "images/creatures/emperor-angelfish.jpg"
    },
    {
        id: 32,
        name: "瘤鲷",
        englishName: "Frogfish",
        rarity: "uncommon",
        depth: "60-150",
        price: 210,
        description: "伪装大师，像块石头。",
        location: "海底",
        tips: "仔细观察才能发现。",
        image: "images/creatures/frogfish.jpg"
    },
    {
        id: 33,
        name: "皇帝神仙鱼",
        englishName: "Angelfish",
        rarity: "rare",
        depth: "70-170",
        price: 240,
        description: "最美丽的海水鱼之一。",
        location: "珊瑚礁",
        tips: "稀有观赏鱼。",
        image: "images/creatures/angelfish.jpg"
    },
    {
        id: 34,
        name: "黄鳐",
        englishName: "Stingray",
        rarity: "uncommon",
        depth: "80-180",
        price: 260,
        description: "扁平的鳐鱼，尾巴有毒。",
        location: "海底沙地",
        tips: "注意尾刺。",
        image: "images/creatures/stingray.jpg"
    },
    {
        id: 35,
        name: "石纹电鳐",
        englishName: "Electric Ray",
        rarity: "rare",
        depth: "100-200",
        price: 350,
        description: "会放电的鳐鱼。",
        location: "海底",
        tips: "绝缘装备！",
        image: "images/creatures/electric-ray.jpg"
    },
    {
        id: 36,
        name: "白对虾",
        englishName: "Shrimp",
        rarity: "common",
        depth: "30-100",
        price: 90,
        description: "透明的虾类。",
        location: "海底",
        tips: "用网枪捕获。",
        image: "images/creatures/shrimp.jpg"
    },
    {
        id: 37,
        name: "紫海胆",
        englishName: "Purple Urchin",
        rarity: "common",
        depth: "40-120",
        price: 85,
        description: "紫色海胆，刺很尖。",
        location: "海底岩石",
        tips: "小心刺伤。",
        image: "images/creatures/purple-urchin.jpg"
    },
    {
        id: 38,
        name: "灰鲭鲨",
        englishName: "Mako Shark",
        rarity: "epic",
        depth: "150-250",
        price: 700,
        description: "游泳最快的鲨鱼。",
        location: "深海",
        tips: "速度惊人！",
        image: "images/creatures/mako-shark.jpg"
    },
    {
        id: 39,
        name: "斑马鲨",
        englishName: "Zebra Shark",
        rarity: "rare",
        depth: "100-200",
        price: 450,
        description: "条纹斑点的大型鲨鱼。",
        location: "海底",
        tips: "行动缓慢但力量大。",
        image: "images/creatures/zebra-shark.jpg"
    },
    {
        id: 40,
        name: "条纹四鳍旗鱼",
        englishName: "Marlin",
        rarity: "epic",
        depth: "140-240",
        price: 800,
        description: "长嘴快速鱼类。",
        location: "开阔水域",
        tips: "需要追踪鱼雷。",
        image: "images/creatures/marlin.jpg"
    },
    {
        id: 41,
        name: "长尾鲨",
        englishName: "Thresher Shark",
        rarity: "epic",
        depth: "160-280",
        price: 900,
        description: "极长尾鳍的鲨鱼。",
        location: "深海",
        tips: "尾巴可击晕猎物。",
        image: "images/creatures/thresher-shark.jpg"
    },
    {
        id: 42,
        name: "幼崽座头鲸",
        englishName: "Humpback Whale",
        rarity: "legendary",
        depth: "180-300",
        price: 1500,
        description: "小型座头鲸幼崽。",
        location: "深海",
        tips: "拍照解锁，不可捕猎。",
        image: "images/creatures/humpback-whale.jpg"
    },
    {
        id: 43,
        name: "粉海豚",
        englishName: "Pink Dolphin",
        rarity: "legendary",
        depth: "200-350",
        price: 2000,
        description: "粉色的海豚，非常稀有。",
        location: "深海",
        tips: "友善互动，拍照解锁。",
        image: "images/creatures/pink-dolphin.jpg"
    },
    {
        id: 44,
        name: "鬼蝠鲼",
        englishName: "Manta Ray",
        rarity: "epic",
        depth: "120-250",
        price: 1200,
        description: "巨大的魔鬼鱼。",
        location: "深海",
        tips: "壮观但需要耐心。",
        image: "images/creatures/manta-ray.jpg"
    },
    {
        id: 45,
        name: "红唇蝙蝠鱼",
        englishName: "Red Lipped Batfish",
        rarity: "rare",
        depth: "150-280",
        price: 550,
        description: "红唇奇怪的鱼。",
        location: "深海",
        tips: "用四肢行走。",
        image: "images/creatures/red-lipped-batfish.jpg"
    },
    {
        id: 46,
        name: "卡车寄居蟹",
        englishName: "Hermit Crab",
        rarity: "rare",
        depth: "180-320",
        price: 680,
        description: "巨型寄居蟹。",
        location: "海底",
        tips: "需要重型武器。",
        image: "images/creatures/hermit-crab.jpg"
    },
    {
        id: 47,
        name: "雀尾螳螂虾",
        englishName: "Mantis Shrimp",
        rarity: "rare",
        depth: "160-300",
        price: 750,
        description: "色彩斑斓的强力虾。",
        location: "海底洞穴",
        tips: "拳击力量极大！",
        image: "images/creatures/mantis-shrimp.jpg"
    },
    {
        id: 48,
        name: "大白鲨克劳斯",
        englishName: "Klaus Shark",
        rarity: "legendary",
        depth: "200-400",
        price: 3000,
        description: "巨型大白鲨Boss。",
        location: "深渊",
        tips: "需要特殊装备击败。",
        image: "images/creatures/klaus-shark.jpg"
    },
    {
        id: 49,
        name: "蓝面鸳鸯鱼",
        englishName: "Blue Face Angel",
        rarity: "rare",
        depth: "90-190",
        price: 380,
        description: "蓝色脸部的美丽鱼类。",
        location: "珊瑚礁",
        tips: "稀有观赏种。",
        image: "images/creatures/blue-face-angel.jpg"
    },
    {
        id: 50,
        name: "大斑躄鱼",
        englishName: "Frogfish Giant",
        rarity: "uncommon",
        depth: "70-160",
        price: 230,
        description: "伪装专家青蛙鱼。",
        location: "海底",
        tips: "静止不动等猎物。",
        image: "images/creatures/frogfish-giant.jpg"
    },
    {
        id: 51,
        name: "纹首鮨",
        englishName: "Basslet",
        rarity: "uncommon",
        depth: "50-130",
        price: 150,
        description: "紫红色小鱼。",
        location: "岩石缝隙",
        tips: "成对出现。",
        image: "images/creatures/basslet.jpg"
    },
    {
        id: 52,
        name: "脂眼鲹",
        englishName: "Bigeye Scad",
        rarity: "common",
        depth: "30-90",
        price: 65,
        description: "银色反光的小鱼。",
        location: "浅海",
        tips: "成群游动。",
        image: "images/creatures/bigeye-scad.jpg"
    },
    {
        id: 53,
        name: "纵带羊鱼",
        englishName: "Goatfish",
        rarity: "common",
        depth: "20-80",
        price: 55,
        description: "有胡须的小鱼。",
        location: "沙地",
        tips: "用须觅食。",
        image: "images/creatures/goatfish.jpg"
    },
    {
        id: 54,
        name: "细鳞圆鲹",
        englishName: "Round Scad",
        rarity: "common",
        depth: "10-70",
        price: 45,
        description: "小型银鱼。",
        location: "浅海",
        tips: "用网枪捕获。",
        image: "images/creatures/round-scad.jpg"
    },
    {
        id: 55,
        name: "青条鳃棘鲈",
        englishName: "Grouper",
        rarity: "uncommon",
        depth: "60-150",
        price: 195,
        description: "大型石斑鱼。",
        location: "岩石区",
        tips: "藏在洞穴中。",
        image: "images/creatures/grouper.jpg"
    },
    {
        id: 56,
        name: "六带鲹",
        englishName: "Jack",
        rarity: "uncommon",
        depth: "40-120",
        price: 135,
        description: "六条条纹的鲹鱼。",
        location: "开阔水域",
        tips: "快速游动。",
        image: "images/creatures/jack.jpg"
    }

    ],

    // 料理数据
    dishes: [
        {
            id: 1,
            name: "基础刺身",
            category: "刺身",
            price: 80,
            rating: 3,
            description: "新鲜鱼片的简单呈现，考验食材的新鲜度。",
            ingredients: [
                { id: 1, name: "热带鱼", quantity: 2 },
                { id: 2, name: "酱油", quantity: 1 },
                { id: 3, name: "芥末", quantity: 1 }
            ],
            cookingTime: 5,
            customerPreference: "新手顾客",
            image: "images/dishes/tropical-fish-sashimi.png"
        },
        {
            id: 2,
            name: "金枪鱼大腹",
            category: "刺身",
            price: 280,
            rating: 5,
            description: "顶级金枪鱼腹部，油脂丰富，口感极佳。",
            ingredients: [
                { id: 8, name: "金枪鱼", quantity: 3 },
                { id: 2, name: "特制酱油", quantity: 1 },
                { id: 4, name: "山葵", quantity: 1 }
            ],
            cookingTime: 8,
            customerPreference: "高端顾客",
            image: "images/dishes/bluefin-tuna-otoro.png"
        },
        {
            id: 3,
            name: "鳗鱼寿司",
            category: "寿司",
            price: 180,
            rating: 4,
            description: "烤制的鳗鱼配上甜咸酱汁，经典日式料理。",
            ingredients: [
                { id: 6, name: "鳗鱼", quantity: 2 },
                { id: 5, name: "寿司米", quantity: 1 },
                { id: 6, name: "鳗鱼酱", quantity: 1 }
            ],
            cookingTime: 15,
            customerPreference: "老饕顾客",
            image: "images/dishes/moray-eel-curry.png"
        },
        {
            id: 4,
            name: "海胆军舰卷",
            category: "寿司",
            price: 220,
            rating: 5,
            description: "新鲜海胆的浓郁甘甜，是寿司中的珍品。",
            ingredients: [
                { id: 7, name: "海胆", quantity: 3 },
                { id: 5, name: "寿司米", quantity: 2 },
                { id: 8, name: "海苔", quantity: 1 }
            ],
            cookingTime: 10,
            customerPreference: "美食家",
            image: "images/dishes/sea-urchin-gunkan.png"
        },
        {
            id: 5,
            name: "河豚火锅",
            category: "热食",
            price: 350,
            rating: 4,
            description: "需要专业处理的河豚，鲜美但需要谨慎处理。",
            ingredients: [
                { id: 3, name: "河豚", quantity: 2 },
                { id: 9, name: "昆布", quantity: 1 },
                { id: 10, name: "蔬菜", quantity: 2 }
            ],
            cookingTime: 25,
            customerPreference: "冒险型顾客",
            image: "images/dishes/pufferfish-soup.png"
        },
        {
            id: 6,
            name: "章鱼烧",
            category: "小食",
            price: 120,
            rating: 3,
            description: "日式章鱼小丸子，外酥内嫩的街边美食。",
            ingredients: [
                { id: 9, name: "巨型章鱼", quantity: 1 },
                { id: 11, name: "面粉", quantity: 2 },
                { id: 12, name: "章鱼烧酱", quantity: 1 }
            ],
            cookingTime: 12,
            customerPreference: "年轻顾客",
            image: "images/dishes/takoyaki.png"
        },
        {
            id: 7,
            name: "海鲜丼",
            category: "丼物",
            price: 260,
            rating: 4,
            description: "丰盛的海鲜盖饭，多种海鲜的完美组合。",
            ingredients: [
                { id: 1, name: "热带鱼", quantity: 1 },
                { id: 5, name: "石斑鱼", quantity: 1 },
                { id: 6, name: "鳗鱼", quantity: 1 },
                { id: 5, name: "寿司米", quantity: 3 }
            ],
            cookingTime: 18,
            customerPreference: "食量大的顾客",
            image: "images/dishes/chirashi-sushi.png"
        },
        {
            id: 8,
            name: "水母沙拉",
            category: "沙拉",
            price: 160,
            rating: 3,
            description: "清爽的水母丝配以特制酱汁，独特的口感体验。",
            ingredients: [
                { id: 10, name: "发光水母", quantity: 2 },
                { id: 13, name: "黄瓜", quantity: 1 },
                { id: 14, name: "芝麻酱", quantity: 1 }
            ],
            cookingTime: 10,
            customerPreference: "注重健康的顾客",
            image: "images/dishes/jellyfish-salad.png"
        }    ,
    {
        id: 9,
        name: "小丑鱼寿司",
        category: "寿司",
        price: 160,
        rating: 4,
        description: "使用新鲜小丑鱼制作的寿司，色彩鲜艳。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 5, name: "寿司米", quantity: 2 },
            { id: 8, name: "海苔", quantity: 1 }
        ],
        cookingTime: 12,
        customerPreference: "年轻顾客",
        image: "images/dishes/clownfish-sushi.png"
    },
    {
        id: 10,
        name: "蓝倒吊寿司",
        category: "寿司",
        price: 170,
        rating: 4,
        description: "蓝色寿司，视觉吸引力强。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 5, name: "寿司米", quantity: 2 }
        ],
        cookingTime: 12,
        customerPreference: "年轻顾客",
        image: "images/dishes/blue-tang-sushi.png"
    },
    {
        id: 11,
        name: "大眼鲹寿司",
        category: "寿司",
        price: 140,
        rating: 3,
        description: "常见的银色鱼类寿司。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 3 },
            { id: 5, name: "寿司米", quantity: 2 }
        ],
        cookingTime: 10,
        customerPreference: "普通顾客",
        image: "images/dishes/atlantic-bonito-sushi.png"
    },
    {
        id: 12,
        name: "石斑鱼寿司",
        category: "寿司",
        price: 190,
        rating: 4,
        description: "肉质鲜美的石斑鱼寿司。",
        ingredients: [
            { id: 17, name: "石斑鱼", quantity: 2 },
            { id: 5, name: "寿司米", quantity: 2 }
        ],
        cookingTime: 15,
        customerPreference: "美食家",
        image: "images/dishes/coral-trout-sushi.png"
    },
    {
        id: 13,
        name: "紫海胆寿司",
        category: "寿司",
        price: 250,
        rating: 5,
        description: "紫色的高级海胆寿司。",
        ingredients: [
            { id: 7, name: "海胆", quantity: 4 },
            { id: 5, name: "寿司米", quantity: 2 },
            { id: 8, name: "海苔", quantity: 1 }
        ],
        cookingTime: 12,
        customerPreference: "高端顾客",
        image: "images/dishes/purple-sea-urchin-sushi.png"
    },
    {
        id: 14,
        name: "鹦嘴鱼寿司",
        category: "寿司",
        price: 200,
        rating: 4,
        description: "大型鹦嘴鱼制作的豪华寿司。",
        ingredients: [
            { id: 23, name: "鹦嘴鱼", quantity: 2 },
            { id: 5, name: "寿司米", quantity: 2 }
        ],
        cookingTime: 18,
        customerPreference: "老饕顾客",
        image: "images/dishes/green-humphead-parrotfish-sushi.png"
    },
    {
        id: 15,
        name: "海胆黄瓜沙拉",
        category: "沙拉",
        price: 210,
        rating: 4,
        description: "清爽的海胆配黄瓜沙拉。",
        ingredients: [
            { id: 7, name: "海胆", quantity: 2 },
            { id: 13, name: "黄瓜", quantity: 2 }
        ],
        cookingTime: 8,
        customerPreference: "注重健康的顾客",
        image: "images/dishes/green-sea-urchin-cucumber-salad.png"
    },
    {
        id: 16,
        name: "蓝鳍金枪鱼赤身",
        category: "刺身",
        price: 320,
        rating: 5,
        description: "金枪鱼红色瘦肉，口感紧实。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 3 },
            { id: 2, name: "特制酱油", quantity: 1 },
            { id: 4, name: "山葵", quantity: 1 }
        ],
        cookingTime: 6,
        customerPreference: "高端顾客",
        image: "images/dishes/bluefin-tuna-akami.png"
    },
    {
        id: 17,
        name: "蓝鳍金枪鱼中腹",
        category: "刺身",
        price: 360,
        rating: 5,
        description: "金枪鱼中腹部，油脂适中。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 3 },
            { id: 20, name: "特制酱油", quantity: 1 }
        ],
        cookingTime: 8,
        customerPreference: "美食家",
        image: "images/dishes/bluefin-tuna-chutoro.png"
    },
    {
        id: 18,
        name: "深海金枪鱼刺身",
        category: "刺身",
        price: 400,
        rating: 5,
        description: "深海捕获的顶级金枪鱼。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 4 },
            { id: 20, name: "特制酱油", quantity: 2 },
            { id: 4, name: "山葵", quantity: 1 }
        ],
        cookingTime: 10,
        customerPreference: "高端顾客",
        image: "images/dishes/hyalonema-tuna-sashimi.png"
    },
    {
        id: 19,
        name: "鹦嘴鱼咖喱",
        category: "热食",
        price: 280,
        rating: 4,
        description: "浓郁香辣的鹦嘴鱼咖喱。",
        ingredients: [
            { id: 23, name: "鹦嘴鱼", quantity: 2 },
            { id: 10, name: "蔬菜", quantity: 2 }
        ],
        cookingTime: 20,
        customerPreference: "喜欢辣味的顾客",
        image: "images/dishes/humphead-parrotfish-curry.png"
    },
    {
        id: 20,
        name: "冰鱼咖喱",
        category: "热食",
        price: 260,
        rating: 4,
        description: "深海冰鱼制作的特色咖喱。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 1 }
        ],
        cookingTime: 22,
        customerPreference: "冒险型顾客",
        image: "images/dishes/ice-fish-curry.png"
    },
    {
        id: 21,
        name: "辣椒金枪鱼",
        category: "热食",
        price: 340,
        rating: 4,
        description: "香辣的金枪鱼料理。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 3 },
            { id: 3, name: "芥末", quantity: 1 }
        ],
        cookingTime: 15,
        customerPreference: "喜欢辣味的顾客",
        image: "images/dishes/hot-pepper-tuna.png"
    },
    {
        id: 22,
        name: "洋葱炒鱿鱼",
        category: "热食",
        price: 200,
        rating: 3,
        description: "洋葱炒制的鱿鱼，香味浓郁。",
        ingredients: [
            { id: 18, name: "巨型章鱼", quantity: 2 },
            { id: 10, name: "蔬菜", quantity: 2 }
        ],
        cookingTime: 12,
        customerPreference: "普通顾客",
        image: "images/dishes/fried-onion-cuttlefish.png"
    },
    {
        id: 23,
        name: "香辣盲槽鱼",
        category: "热食",
        price: 380,
        rating: 4,
        description: "香辣油炸的深海鱼。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 11, name: "面粉", quantity: 2 }
        ],
        cookingTime: 15,
        customerPreference: "喜欢辣味的顾客",
        image: "images/dishes/fried-habanero-fangtooth.png"
    },
    {
        id: 24,
        name: "烤鳐鱼",
        category: "热食",
        price: 290,
        rating: 4,
        description: "烤制的鳐鱼鳍，口感独特。",
        ingredients: [
            { id: 6, name: "鳗鱼", quantity: 2 },
            { id: 14, name: "芝麻酱", quantity: 1 }
        ],
        cookingTime: 18,
        customerPreference: "老饕顾客",
        image: "images/dishes/dried-stingray.png"
    },
    {
        id: 25,
        name: "旗鱼海带煮",
        category: "热食",
        price: 310,
        rating: 4,
        description: "旗鱼与海带的健康煮物。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 2 }
        ],
        cookingTime: 20,
        customerPreference: "注重健康的顾客",
        image: "images/dishes/boiled-sailfish-seaweed.png"
    },
    {
        id: 26,
        name: "彩虹鳗鱼串",
        category: "热食",
        price: 420,
        rating: 5,
        description: "彩虹色鳗鱼烤串，非常稀有。",
        ingredients: [
            { id: 6, name: "鳗鱼", quantity: 3 },
            { id: 12, name: "章鱼烧酱", quantity: 1 }
        ],
        cookingTime: 15,
        customerPreference: "美食家",
        image: "images/dishes/rainbow-cap-eel-skewers.png"
    },
    {
        id: 27,
        name: "鲳鱼开胃菜",
        category: "小食",
        price: 180,
        rating: 3,
        description: "精致的小食开胃菜。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 3, name: "芥末", quantity: 1 }
        ],
        cookingTime: 10,
        customerPreference: "年轻顾客",
        image: "images/dishes/great-barracuda-canape.png"
    },
    {
        id: 28,
        name: "深红鱼卷",
        category: "寿司",
        price: 240,
        rating: 4,
        description: "红色的高级鱼卷寿司。",
        ingredients: [
            { id: 17, name: "石斑鱼", quantity: 2 },
            { id: 5, name: "寿司米", quantity: 2 },
            { id: 8, name: "海苔", quantity: 1 }
        ],
        cookingTime: 15,
        customerPreference: "美食家",
        image: "images/dishes/crimson-fish-roll.png"
    },
    {
        id: 29,
        name: "水晶龙虾卷",
        category: "寿司",
        price: 380,
        rating: 5,
        description: "使用水晶龙虾的高级寿司。",
        ingredients: [
            { id: 7, name: "海胆", quantity: 3 },
            { id: 5, name: "寿司米", quantity: 3 }
        ],
        cookingTime: 20,
        customerPreference: "高端顾客",
        image: "images/dishes/crystal-lobster-roll.png"
    },
    {
        id: 30,
        name: "月光海带卷",
        category: "寿司",
        price: 220,
        rating: 4,
        description: "深海海带的特色寿司。",
        ingredients: [
            { id: 9, name: "昆布", quantity: 2 },
            { id: 5, name: "寿司米", quantity: 2 }
        ],
        cookingTime: 12,
        customerPreference: "老饕顾客",
        image: "images/dishes/moonlight-bladderwrack-roll.png"
    },
    {
        id: 31,
        name: "孔雀鱿鱼填馅",
        category: "热食",
        price: 350,
        rating: 4,
        description: "鱿鱼填馅的特色料理。",
        ingredients: [
            { id: 18, name: "巨型章鱼", quantity: 2 },
            { id: 10, name: "蔬菜", quantity: 2 }
        ],
        cookingTime: 18,
        customerPreference: "美食家",
        image: "images/dishes/peacock-squid-ripieni.png"
    },
    {
        id: 32,
        name: "鳗鱼冻",
        category: "小食",
        price: 190,
        rating: 3,
        description: "鳗鱼制成的果冻状小食。",
        ingredients: [
            { id: 6, name: "鳗鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 1 }
        ],
        cookingTime: 15,
        customerPreference: "年轻顾客",
        image: "images/dishes/pelican-eel-jelly.png"
    },
    {
        id: 33,
        name: "油炸海胆",
        category: "小食",
        price: 280,
        rating: 4,
        description: "油炸的海胆，外酥内嫩。",
        ingredients: [
            { id: 7, name: "海胆", quantity: 3 },
            { id: 11, name: "面粉", quantity: 2 }
        ],
        cookingTime: 12,
        customerPreference: "年轻顾客",
        image: "images/dishes/deep-fried-sea-urchin.png"
    },
    {
        id: 34,
        name: "天妇罗蔬菜",
        category: "小食",
        price: 150,
        rating: 3,
        description: "油炸蔬菜的天妇罗。",
        ingredients: [
            { id: 10, name: "蔬菜", quantity: 3 },
            { id: 11, name: "面粉", quantity: 2 }
        ],
        cookingTime: 10,
        customerPreference: "素食顾客",
        image: "images/dishes/deep-fried-vegetables.png"
    },
    {
        id: 35,
        name: "法尔卡托斯味噌汤",
        category: "汤",
        price: 120,
        rating: 3,
        description: "使用远古鱼类制作的味噌汤。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 1 }
        ],
        cookingTime: 15,
        customerPreference: "普通顾客",
        image: "images/dishes/falcatus-soybean-soup.png"
    },
    {
        id: 36,
        name: "独角鲸味噌汤",
        category: "汤",
        price: 200,
        rating: 4,
        description: "稀有独角鲸制作的豪华汤。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 2 }
        ],
        cookingTime: 20,
        customerPreference: "老饕顾客",
        image: "images/dishes/narwhal-miso-soup.png"
    },
    {
        id: 37,
        name: "皮卡亚拉面",
        category: "汤",
        price: 240,
        rating: 4,
        description: "使用远古生物的特色拉面。",
        ingredients: [
            { id: 18, name: "巨型章鱼", quantity: 1 },
            { id: 5, name: "寿司米", quantity: 2 }
        ],
        cookingTime: 18,
        customerPreference: "年轻顾客",
        image: "images/dishes/pikaia-ramen.png"
    },
    {
        id: 38,
        name: "深海海怪拉面",
        category: "汤",
        price: 380,
        rating: 5,
        description: "传说中的海怪拉面。",
        ingredients: [
            { id: 18, name: "巨型章鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 2 }
        ],
        cookingTime: 25,
        customerPreference: "冒险型顾客",
        image: "images/dishes/deep-sea-kaiju-ramen.png"
    },
    {
        id: 39,
        name: "埃比拉追逐刺身",
        category: "刺身",
        price: 450,
        rating: 5,
        description: "传说中的怪兽刺身。",
        ingredients: [
            { id: 18, name: "巨型章鱼", quantity: 3 },
            { id: 4, name: "山葵", quantity: 1 }
        ],
        cookingTime: 10,
        customerPreference: "冒险型顾客",
        image: "images/dishes/ebirah-chasing-sashimi.png"
    },
    {
        id: 40,
        name: "哥斯拉对埃比拉咖喱",
        category: "热食",
        price: 500,
        rating: 5,
        description: "传说中的怪兽咖喱。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 3 },
            { id: 3, name: "芥末", quantity: 2 }
        ],
        cookingTime: 25,
        customerPreference: "冒险型顾客",
        image: "images/dishes/godzilla-vs-ebirah-curry.png"
    },
    {
        id: 41,
        name: "黑线鳕意大利式",
        category: "热食",
        price: 260,
        rating: 4,
        description: "意大利风味的鱼料理。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 10, name: "蔬菜", quantity: 2 }
        ],
        cookingTime: 20,
        customerPreference: "美食家",
        image: "images/dishes/haddock-acqua-pazza.png"
    },
    {
        id: 42,
        name: "石斑鱼排",
        category: "热食",
        price: 320,
        rating: 4,
        description: "厚切的石斑鱼排。",
        ingredients: [
            { id: 17, name: "石斑鱼", quantity: 3 },
            { id: 14, name: "芝麻酱", quantity: 1 }
        ],
        cookingTime: 22,
        customerPreference: "老饕顾客",
        image: "images/dishes/dusky-grouper-steak.png"
    },
    {
        id: 43,
        name: "琵琶鱼春卷",
        category: "小食",
        price: 230,
        rating: 3,
        description: "深海琵琶鱼制作的春卷。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 11, name: "面粉", quantity: 2 }
        ],
        cookingTime: 12,
        customerPreference: "年轻顾客",
        image: "images/dishes/blobfish-spring-roll.png"
    },
    {
        id: 44,
        name: "大眼鲹味噌烤",
        category: "热食",
        price: 180,
        rating: 3,
        description: "味噌调味的烤鱼。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 3 },
            { id: 2, name: "酱油", quantity: 1 }
        ],
        cookingTime: 15,
        customerPreference: "普通顾客",
        image: "images/dishes/big-eyed-scad-soybean-roast.png"
    },
    {
        id: 45,
        name: "灰鲭鲨煮",
        category: "热食",
        price: 350,
        rating: 4,
        description: "大型鲨鱼的煮物料理。",
        ingredients: [
            { id: 15, name: "金枪鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 2 }
        ],
        cookingTime: 25,
        customerPreference: "老饕顾客",
        image: "images/dishes/boiled-porbeagle-shark.png"
    },
    {
        id: 46,
        name: "黄背若梅鲷煮",
        category: "热食",
        price: 160,
        rating: 3,
        description: "清淡的煮鱼料理。",
        ingredients: [
            { id: 1, name: "热带鱼", quantity: 2 },
            { id: 9, name: "昆布", quantity: 1 }
        ],
        cookingTime: 15,
        customerPreference: "注重健康的顾客",
        image: "images/dishes/boiled-yellowback-fusilier.png"
    },
    {
        id: 47,
        name: "拉托克蛋包",
        category: "小食",
        price: 140,
        rating: 3,
        description: "简单的蛋包料理。",
        ingredients: [
            { id: 11, name: "面粉", quantity: 2 },
            { id: 10, name: "蔬菜", quantity: 2 }
        ],
        cookingTime: 8,
        customerPreference: "年轻顾客",
        image: "images/dishes/latok-omelet.png"
    }

    ],

    // 食材数据
    ingredients: [
        {
            id: 1,
            name: "热带鱼",
            category: "鱼类",
            description: "色彩鲜艳的浅海鱼类，肉质鲜嫩。",
            nutrition: "蛋白质 18g, 脂肪 2g, 热量 82kcal/100g",
            season: "全年",
            source: "浅海捕捞",
            dishes: [1, 7],
            image: "images/ingredients/tropical-fish.jpg"
        },
        {
            id: 2,
            name: "酱油",
            category: "调料",
            description: "发酵大豆制成的传统调料，增添鲜味。",
            nutrition: "钠 5.7g, 蛋白质 10g, 热量 60kcal/100ml",
            season: "全年",
            source: "商店购买",
            dishes: [1, 2],
            image: "images/ingredients/soy-sauce.png"
        },
        {
            id: 3,
            name: "芥末",
            category: "调料",
            description: "辛辣刺激的调料，提升海鲜鲜味。",
            nutrition: "纤维 5.8g, 维生素C 70mg, 热量 48kcal/100g",
            season: "全年",
            source: "商店购买",
            dishes: [1],
            image: "images/ingredients/turmeric.png"
        },
        {
            id: 4,
            name: "山葵",
            category: "调料",
            description: "高级芥末替代品，口感更细腻。",
            nutrition: "维生素K 29μg, 钙 128mg, 热量 109kcal/100g",
            season: "春季-夏季",
            source: "特殊供应商",
            dishes: [2],
            image: "images/ingredients/habanero.png"
        },
        {
            id: 5,
            name: "寿司米",
            category: "主食",
            description: "短粒粳米，粘性适中，适合制作寿司。",
            nutrition: "碳水化合物 28g, 蛋白质 2.4g, 热量 130kcal/100g",
            season: "全年",
            source: "商店购买",
            dishes: [3, 4, 7],
            image: "images/ingredients/rice.png"
        },
        {
            id: 6,
            name: "鳗鱼",
            category: "鱼类",
            description: "油脂丰富的淡水鱼类，口感独特。",
            nutrition: "蛋白质 18g, 脂肪 11g, 热量 184kcal/100g",
            season: "夏季-秋季",
            source: "河川捕捞",
            dishes: [3, 7],
            image: "images/ingredients/moray-eel.jpg"
        },
        {
            id: 7,
            name: "海胆",
            category: "海鲜",
            description: "海洋中的黄金，口感绵密甘甜。",
            nutrition: "蛋白质 13g, 脂肪 8g, 热量 134kcal/100g",
            season: "春季-夏季",
            source: "潜水捕捞",
            dishes: [4],
            image: "images/ingredients/sea-urchin.png"
        },
        {
            id: 8,
            name: "海苔",
            category: "海藻",
            description: "营养丰富的海藻薄片，包裹寿司使用。",
            nutrition: "蛋白质 47g, 纤维 33g, 热量 264kcal/100g",
            season: "冬季-春季",
            source: "海藻养殖",
            dishes: [4],
            image: "images/ingredients/seaweed.png"
        },
        {
            id: 9,
            name: "昆布",
            category: "海藻",
            description: "制作高汤的基础海藻，富含鲜味。",
            nutrition: "碘 24.3mg, 钙 150mg, 热量 23kcal/100g",
            season: "夏季",
            source: "海藻养殖",
            dishes: [5],
            image: "images/ingredients/kelp.png"
        },
        {
            id: 10,
            name: "蔬菜",
            category: "蔬菜",
            description: "新鲜时令蔬菜，提供维生素和纤维。",
            nutrition: "维生素丰富, 纤维含量高, 低热量",
            season: "全年",
            source: "当地农场",
            dishes: [5],
            image: "images/ingredients/eggplant.png"
        },
        {
            id: 11,
            name: "面粉",
            category: "主食",
            description: "小麦制成的基础食材。",
            nutrition: "碳水化合物 76g, 蛋白质 10g, 热量 364kcal/100g",
            season: "全年",
            source: "商店购买",
            dishes: [6],
            image: "images/ingredients/wheat.png"
        },
        {
            id: 12,
            name: "章鱼烧酱",
            category: "调料",
            description: "甜咸口味的日式酱汁。",
            nutrition: "糖分较高, 适量使用",
            season: "全年",
            source: "商店购买",
            dishes: [6],
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop"
        },
        {
            id: 13,
            name: "黄瓜",
            category: "蔬菜",
            description: "清爽脆嫩的蔬菜，适合制作沙拉。",
            nutrition: "水分 95%, 维生素K 16.4μg, 热量 16kcal/100g",
            season: "夏季",
            source: "当地农场",
            dishes: [8],
            image: "images/ingredients/cucumber.png"
        },
        {
            id: 14,
            name: "芝麻酱",
            category: "调料",
            description: "芝麻制成的浓郁酱汁。",
            nutrition: "脂肪 50g, 蛋白质 17g, 热量 595kcal/100g",
            season: "全年",
            source: "商店购买",
            dishes: [8],
            image: "images/ingredients/sesame.png"
        },
        {
            id: 15,
            name: "金枪鱼",
            category: "鱼类",
            description: "顶级深海鱼类，肉质紧实。",
            nutrition: "蛋白质 23g, 脂肪 1g, 热量 108kcal/100g",
            season: "秋季-冬季",
            source: "深海捕捞",
            dishes: [2],
            image: "images/ingredients/bluefin-tuna.jpg"
        },
        {
            id: 16,
            name: "河豚",
            category: "鱼类",
            description: "需要专业处理的特殊鱼类。",
            nutrition: "蛋白质 19g, 脂肪 0.5g, 热量 85kcal/100g",
            season: "冬季-春季",
            source: "专业捕捞",
            dishes: [5],
            image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=400&h=300&fit=crop"
        },
        {
            id: 17,
            name: "石斑鱼",
            category: "鱼类",
            description: "肉质鲜美的海鱼，适合多种烹饪方式。",
            nutrition: "蛋白质 20g, 脂肪 1.5g, 热量 92kcal/100g",
            season: "全年",
            source: "海中捕捞",
            dishes: [7],
            image: "images/ingredients/coral-trout.jpg"
        },
        {
            id: 18,
            name: "巨型章鱼",
            category: "海鲜",
            description: "大型章鱼，口感Q弹。",
            nutrition: "蛋白质 16g, 脂肪 1g, 热量 82kcal/100g",
            season: "秋季-冬季",
            source: "深海捕捞",
            dishes: [6],
            image: "images/ingredients/humboldt-squid.jpg"
        },
        {
            id: 19,
            name: "发光水母",
            category: "海鲜",
            description: "神秘的深海生物，口感独特。",
            nutrition: "蛋白质 4g, 胶原蛋白丰富, 热量 30kcal/100g",
            season: "全年",
            source: "深海捕捞",
            dishes: [8],
            image: "images/ingredients/barrel-jellyfish.jpg"
        },
        {
            id: 20,
            name: "特制酱油",
            category: "调料",
            description: "高品质的发酵酱油，风味更浓郁。",
            nutrition: "钠 6.2g, 蛋白质 12g, 热量 75kcal/100ml",
            season: "全年",
            source: "高级供应商",
            dishes: [2],
            image: "images/ingredients/soy-sauce-special.png"
        }    ,
    {
        id: 21,
        name: "蛋黄酱",
        category: "调料",
        description: "西式调料，适合搭配海鲜料理。",
        nutrition: "脂肪 78g, 蛋白质 1g, 热量 688kcal/100ml",
        season: "全年",
        source: "商店购买",
        dishes: [27],
        image: "images/ingredients/mayonnaise.png"
    },
    {
        id: 22,
        name: "味噌",
        category: "调料",
        description: "日式发酵豆酱，汤底的基础。",
        nutrition: "蛋白质 12g, 钠 5.2g, 热量 198kcal/100ml",
        season: "全年",
        source: "商店购买",
        dishes: [35],
        image: "images/ingredients/miso.png"
    },
    {
        id: 23,
        name: "橄榄油",
        category: "调料",
        description: "健康的植物油，适合煎炸。",
        nutrition: "脂肪 100g, 维生素E 14mg, 热量 884kcal/100ml",
        season: "全年",
        source: "商店购买",
        dishes: [41],
        image: "images/ingredients/olive-oil.png"
    },
    {
        id: 24,
        name: "盐",
        category: "调料",
        description: "最基本的调味料，提味必备。",
        nutrition: "钠 39g, 热量 0kcal/100g",
        season: "全年",
        source: "商店购买",
        dishes: [27],
        image: "images/ingredients/salt.png"
    },
    {
        id: 25,
        name: "大蒜",
        category: "蔬菜",
        description: "香料蔬菜，增添风味。",
        nutrition: "维生素 B6 1.2mg, 热量 149kcal/100g",
        season: "全年",
        source: "当地农场",
        dishes: [27],
        image: "images/ingredients/garlic.png"
    },
    {
        id: 26,
        name: "洋葱",
        category: "蔬菜",
        description: "炒菜的基础蔬菜，甜辣味。",
        nutrition: "维生素 C 8mg, 纤维 2g, 热量 42kcal/100g",
        season: "全年",
        source: "当地农场",
        dishes: [22],
        image: "images/ingredients/onion.png"
    },
    {
        id: 27,
        name: "黑胡椒",
        category: "调料",
        description: "辛辣调料，提味增香。",
        nutrition: "钾 71mg, 镁 11mg, 热量 255kcal/100g",
        season: "全年",
        source: "商店购买",
        dishes: [27],
        image: "ingredients/black-pepper.png"
    },
    {
        id: 28,
        name: "咖喱块",
        category: "调料",
        description: "日式咖喱基础调料。",
        nutrition: "蛋白质 8g, 脂肪 6g, 热量 120kcal/100g",
        season: "全年",
        source: "商店购买",
        dishes: [19, 20],
        image: "images/ingredients/curry-block.png"
    },
    {
        id: 29,
        name: "黑醋",
        category: "调料",
        description: "酸甜口味的调味醋。",
        nutrition: "糖 18g, 钠 42mg, 热量 94kcal/100ml",
        season: "全年",
        source: "商店购买",
        dishes: [27],
        image: "images/ingredients/black-vinegar.png"
    },
    {
        id: 30,
        name: "鸡蛋",
        category: "主食",
        description: "常用的蛋白质来源。",
        nutrition: "蛋白质 13g, 脂肪 9g, 热量 143kcal/100g",
        season: "全年",
        source: "农场购买",
        dishes: [47],
        image: "images/ingredients/egg.png"
    },
    {
        id: 31,
        name: "特级鸡蛋",
        category: "主食",
        description: "高品质鸡蛋，适合高级料理。",
        nutrition: "蛋白质 15g, 卵磷脂 3g, 热量 158kcal/100g",
        season: "全年",
        source: "特殊供应商",
        dishes: [29],
        image: "images/ingredients/grade-a-egg.png"
    },
    {
        id: 32,
        name: "松露",
        category: "调料",
        description: "顶级香辛料，浓郁香气。",
        nutrition: "蛋白质 8g, 脂肪 3g, 热量 31kcal/100g",
        season: "秋季-冬季",
        source: "特殊供应商",
        dishes: [33],
        image: "images/ingredients/truffle.png"
    },
    {
        id: 33,
        name: "哈瓦那辣椒",
        category: "调料",
        description: "超辣辣椒，谨慎使用。",
        nutrition: "维生素 C 241mg, 热量 40kcal/100g",
        season: "夏季-秋季",
        source: "特殊供应商",
        dishes: [21, 23],
        image: "images/ingredients/habanero.png"
    },
    {
        id: 34,
        name: "姜黄",
        category: "调料",
        description: "黄色香料，增进食欲。",
        nutrition: "锰 4.8mg, 钾 208mg, 热量 354kcal/100g",
        season: "全年",
        source: "商店购买",
        dishes: [3],
        image: "images/ingredients/turmeric.png"
    },
    {
        id: 35,
        name: "胡萝卜",
        category: "蔬菜",
        description: "橙色根茎蔬菜，营养丰富。",
        nutrition: "维生素A 835μg, 纤维 3g, 热量 41kcal/100g",
        season: "秋季-冬季",
        source: "当地农场",
        dishes: [27],
        image: "ingredients/carrot.png"
    },
    {
        id: 36,
        name: "圣女果",
        category: "蔬菜",
        description: "小型番茄，酸甜可口。",
        nutrition: "维生素C 14mg, 热量 18kcal/100g",
        season: "夏季-秋季",
        source: "当地农场",
        dishes: [27],
        image: "images/ingredients/cherry-tomato.png"
    },
    {
        id: 37,
        name: "豆类",
        category: "蔬菜",
        description: "植物蛋白的重要来源。",
        nutrition: "蛋白质 20g, 纤维 15g, 热量 347kcal/100g",
        season: "秋季",
        source: "当地农场",
        dishes: [27],
        image: "images/ingredients/bean.png"
    },
    {
        id: 38,
        name: "海葡萄",
        category: "海藻",
        description: "绿色海藻，口感清脆。",
        nutrition: "钙 150mg, 镁 29mg, 热量 30kcal/100g",
        season: "全年",
        source: "海藻养殖",
        dishes: [27],
        image: "images/ingredients/sea-grape.png"
    },
    {
        id: 39,
        name: "墨角藻",
        category: "海藻",
        description: "褐藻类，富含矿物质。",
        nutrition: "碘 3000μg, 钙 168mg, 热量 45kcal/100g",
        season: "冬季-春季",
        source: "海藻养殖",
        dishes: [27],
        image: "images/ingredients/bladderwrack.png"
    },
    {
        id: 40,
        name: "南方公牛藻",
        category: "海藻",
        description: "大型褐藻，营养丰富。",
        nutrition: "碘 2000μg, 钙 120mg, 热量 38kcal/100g",
        season: "全年",
        source: "海藻养殖",
        dishes: [27],
        image: "images/ingredients/southern-bull-kelp.png"
    },
    {
        id: 41,
        name: "琼脂",
        category: "海藻",
        description: "凝固剂，用于制作果冻。",
        nutrition: "纤维 80g, 钙 50mg, 热量 310kcal/100g",
        season: "全年",
        source: "海藻养殖",
        dishes: [27],
        image: "images/ingredients/agar.png"
    },
    {
        id: 42,
        name: "狮子鱼",
        category: "鱼类",
        description: "美丽剧毒鱼类，需特殊处理。",
        nutrition: "蛋白质 18g, 脂肪 3g, 热量 95kcal/100g",
        season: "全年",
        source: "岩石区",
        dishes: [21, 23],
        image: "images/creatures/lionfish.jpg"
    },
    {
        id: 43,
        name: "泰坦扳机鱼",
        category: "鱼类",
        description: "大型攻击性鱼类，肉质鲜美。",
        nutrition: "蛋白质 19g, 脂肪 4g, 热量 110kcal/100g",
        season: "全年",
        source: "珊瑚礁",
        dishes: [21, 23],
        image: "images/creatures/titan-triggerfish.jpg"
    },
    {
        id: 44,
        name: "黑鳍鲨",
        category: "鱼类",
        description: "小型鲨鱼，肉质紧实。",
        nutrition: "蛋白质 21g, 脂肪 2g, 热量 130kcal/100g",
        season: "全年",
        source: "礁石区",
        dishes: [21, 23, 45],
        image: "images/creatures/blacktip-reefshark.jpg"
    },
    {
        id: 45,
        name: "短尾真鲨",
        category: "鱼类",
        description: "凶猛鲨鱼，需专业处理。",
        nutrition: "蛋白质 20g, 脂肪 1.5g, 热量 115kcal/100g",
        season: "全年",
        source: "中海",
        dishes: [21, 23],
        image: "images/creatures/bull-shark.jpg"
    },
    {
        id: 46,
        name: "黄鳍金枪鱼",
        category: "鱼类",
        description: "大型金枪鱼，肉质红润。",
        nutrition: "蛋白质 24g, 脂肪 1g, 热量 110kcal/100g",
        season: "秋季-冬季",
        source: "开阔海域",
        dishes: [21, 23, 30],
        image: "images/creatures/yellowfin-tuna.jpg"
    },
    {
        id: 47,
        name: "拉马神仙鱼",
        category: "鱼类",
        description: "华丽的观赏鱼，肉质细嫩。",
        nutrition: "蛋白质 17g, 脂肪 3g, 热量 98kcal/100g",
        season: "全年",
        source: "珊瑚礁",
        dishes: [21, 23],
        image: "images/creatures/emperor-angelfish.jpg"
    },
    {
        id: 48,
        name: "黄鳐",
        category: "鱼类",
        description: "扁平鳐鱼，肉质特殊。",
        nutrition: "蛋白质 19g, 脂肪 2g, 热量 92kcal/100g",
        season: "全年",
        source: "海底沙地",
        dishes: [21, 24],
        image: "images/creatures/stingray.jpg"
    },
    {
        id: 49,
        name: "石纹电鳐",
        category: "鱼类",
        description: "会放电的特殊鱼类，需绝缘处理。",
        nutrition: "蛋白质 18g, 脂肪 4g, 热量 105kcal/100g",
        season: "全年",
        source: "海底",
        dishes: [21, 23],
        image: "images/creatures/electric-ray.jpg"
    },
    {
        id: 50,
        name: "灰鲭鲨",
        category: "鱼类",
        description: "游泳最快的鲨鱼，肉质紧实。",
        nutrition: "蛋白质 22g, 脂肪 1g, 热量 125kcal/100g",
        season: "全年",
        source: "深海",
        dishes: [21, 23, 45],
        image: "images/creatures/mako-shark.jpg"
    },
    {
        id: 51,
        name: "斑马鲨",
        category: "鱼类",
        description: "条纹斑点鲨鱼，行动缓慢。",
        nutrition: "蛋白质 19g, 脂肪 3g, 热量 110kcal/100g",
        season: "全年",
        source: "海底",
        dishes: [21, 23],
        image: "images/creatures/zebra-shark.jpg"
    },
    {
        id: 52,
        name: "条纹四鳍旗鱼",
        category: "鱼类",
        description: "长嘴快速鱼类，高级食材。",
        nutrition: "蛋白质 23g, 脂肪 1g, 热量 115kcal/100g",
        season: "全年",
        source: "开阔水域",
        dishes: [21, 23, 25],
        image: "images/creatures/marlin.jpg"
    },
    {
        id: 53,
        name: "长尾鲨",
        category: "鱼类",
        description: "极长尾鳍的特殊鲨鱼。",
        nutrition: "蛋白质 20g, 脂肪 2g, 热量 108kcal/100g",
        season: "全年",
        source: "深海",
        dishes: [21, 23],
        image: "images/creatures/thresher-shark.jpg"
    },
    {
        id: 54,
        name: "圆翅燕鱼",
        category: "鱼类",
        description: "扁平如叶的特殊鱼类。",
        nutrition: "蛋白质 17g, 脂肪 4g, 热量 95kcal/100g",
        season: "全年",
        source: "海底",
        dishes: [21, 23],
        image: "images/creatures/batfish.jpg"
    }

    ]
};

// 稀有度配置
const rarityConfig = {
    common: { name: '常见', color: 'green', class: 'rarity-common' },
    uncommon: { name: '少见', color: 'blue', class: 'rarity-uncommon' },
    rare: { name: '稀有', color: 'purple', class: 'rarity-rare' },
    epic: { name: '史诗', color: 'yellow', class: 'rarity-epic' },
    legendary: { name: '传说', color: 'red', class: 'rarity-legendary' }
};

// 深度配置
const depthConfig = {
    '0-50': '浅海',
    '50-130': '中海',
    '130-200': '深海',
    '200+': '深渊'
};

// 导出数据供其他文件使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gameData, rarityConfig, depthConfig };
}