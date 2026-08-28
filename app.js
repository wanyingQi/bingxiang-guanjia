const ingredientAliases = {
  鸡蛋: ["鸡蛋", "蛋", "鸡子"],
  西红柿: ["西红柿", "番茄"],
  菠菜: ["菠菜"],
  牛奶: ["牛奶", "奶"],
  西瓜: ["西瓜"],
  香蕉: ["香蕉"],
  草莓: ["草莓"],
  蓝莓: ["蓝莓"],
  梨: ["梨", "雪梨"],
  桃子: ["桃子", "水蜜桃"],
  蜂蜜: ["蜂蜜"],
  燕麦: ["燕麦", "麦片"],
  鸡胸肉: ["鸡胸肉", "鸡肉"],
  西兰花: ["西兰花", "青花菜"],
  土豆: ["土豆", "马铃薯"],
  胡萝卜: ["胡萝卜", "红萝卜"],
  米饭: ["米饭", "剩饭", "隔夜饭"],
  火腿: ["火腿", "午餐肉"],
  青椒: ["青椒", "彩椒", "甜椒"],
  洋葱: ["洋葱"],
  豆腐: ["豆腐"],
  香菇: ["香菇", "蘑菇", "口蘑"],
  黄瓜: ["黄瓜"],
  面条: ["面条", "挂面", "拉面"],
  虾仁: ["虾仁", "虾"],
  生菜: ["生菜"],
  苹果: ["苹果"],
  酸奶: ["酸奶"],
  南瓜: ["南瓜"],
  玉米: ["玉米"],
  白菜: ["白菜", "娃娃菜"],
  猪肉: ["猪肉", "肉片", "五花肉", "瘦肉"],
  牛肉: ["牛肉", "肥牛"],
  鱼: ["鱼", "鱼片", "鳕鱼", "鲈鱼"]
};

const recipes = [
  {
    id: "tomato-egg-soup",
    name: "番茄蛋汤",
    time: "18 min",
    difficulty: "简单",
    score: 94,
    required: ["西红柿", "鸡蛋"],
    optional: ["香油", "葱花"],
    tags: ["Quick Meal", "Family", "Low Budget", "Vegetarian"],
    color: "#d9533f",
    accent: "#ffe1d8",
    reasons: ["西红柿和鸡蛋都已具备", "汤菜清爽，适合晚餐", "番茄先炒再煮，味道更稳定"],
    ingredients: ["西红柿 2 个", "鸡蛋 2 个", "清水 600 ml", "盐 适量", "香油或葱花 少量"],
    steps: ["西红柿切块，鸡蛋打散。", "锅中少油炒出番茄汁。", "加入清水煮开 5 分钟。", "转小火淋入蛋液。", "加盐调味，出锅可滴香油。"],
    nutrition: { 热量: "210 kcal", 蛋白质: "14 g", 脂肪: "11 g", 碳水: "12 g" },
    tip: "先炒番茄再加水，汤底会更浓，不需要额外加糖。"
  },
  {
    id: "pan-fried-egg",
    name: "家常煎蛋",
    time: "8 min",
    difficulty: "简单",
    score: 84,
    required: ["鸡蛋"],
    optional: ["黑胡椒", "葱花"],
    tags: ["Quick Meal", "High Protein", "Low Budget", "Vegetarian"],
    color: "#d9a526",
    accent: "#fff1bd",
    reasons: ["只需要鸡蛋就能完成", "适合作为早餐或加菜", "调味简单，不会误用其他食材"],
    ingredients: ["鸡蛋 1-2 个", "盐 少量", "食用油 1 勺", "黑胡椒或葱花 少量"],
    steps: ["平底锅烧热后倒少量油。", "打入鸡蛋。", "小火煎至边缘凝固。", "按喜好翻面或保持溏心。", "撒盐调味即可。"],
    nutrition: { 热量: "180 kcal", 蛋白质: "13 g", 脂肪: "14 g", 碳水: "1 g" },
    tip: "想要边缘焦香就中火，想要嫩一点就全程小火。"
  },
  {
    id: "potato-stir-fry",
    name: "清炒土豆丝",
    time: "15 min",
    difficulty: "简单",
    score: 85,
    required: ["土豆"],
    optional: ["青椒", "蒜"],
    tags: ["Quick Meal", "Low Budget", "Vegetarian"],
    color: "#c97938",
    accent: "#ffe8d6",
    reasons: ["土豆单独就能成菜", "适合低预算快手晚餐", "有青椒时可以一起炒，但不是必须"],
    ingredients: ["土豆 1 个", "盐 适量", "食用油 1 勺", "青椒或蒜 少量"],
    steps: ["土豆切丝后用清水冲洗淀粉。", "沥干水分。", "热锅倒油，下土豆丝翻炒。", "炒至断生后加盐。", "有青椒或蒜时一起翻炒出香味。"],
    nutrition: { 热量: "230 kcal", 蛋白质: "5 g", 脂肪: "8 g", 碳水: "36 g" },
    tip: "土豆丝冲洗后再炒，口感更脆，也不容易粘锅。"
  },
  {
    id: "cucumber-salad",
    name: "凉拌黄瓜",
    time: "8 min",
    difficulty: "简单",
    score: 82,
    required: ["黄瓜"],
    optional: ["蒜", "香油"],
    tags: ["Quick Meal", "Healthy", "Low Budget", "Vegetarian"],
    color: "#4b9b63",
    accent: "#e4f5df",
    reasons: ["黄瓜可以直接做凉菜", "适合搭配主食或热菜", "不需要额外烹饪设备"],
    ingredients: ["黄瓜 1 根", "盐 少量", "醋 1 勺", "蒜或香油 少量"],
    steps: ["黄瓜洗净拍裂后切段。", "撒少量盐静置 3 分钟。", "倒掉多余水分。", "加入醋拌匀。", "可加蒜末或香油提味。"],
    nutrition: { 热量: "60 kcal", 蛋白质: "2 g", 脂肪: "2 g", 碳水: "9 g" },
    tip: "先拍后切更容易入味。"
  },
  {
    id: "pan-fried-tofu",
    name: "香煎豆腐",
    time: "16 min",
    difficulty: "简单",
    score: 84,
    required: ["豆腐"],
    optional: ["葱花", "蒜"],
    tags: ["Healthy", "Low Budget", "Vegetarian"],
    color: "#8a6b45",
    accent: "#efe4d2",
    reasons: ["豆腐单独也能做成一道菜", "蛋白质来源稳定", "适合清淡饮食和低预算晚餐"],
    ingredients: ["豆腐 1 块", "盐 少量", "食用油 1 勺", "葱花或蒜 少量"],
    steps: ["豆腐切厚片并擦干表面。", "平底锅倒少量油。", "放入豆腐小火煎。", "两面微黄后撒盐。", "可加葱花或蒜末提香。"],
    nutrition: { 热量: "240 kcal", 蛋白质: "18 g", 脂肪: "16 g", 碳水: "8 g" },
    tip: "豆腐表面水分擦干，更容易煎出完整表皮。"
  },
  {
    id: "steamed-pumpkin",
    name: "清蒸南瓜",
    time: "18 min",
    difficulty: "简单",
    score: 80,
    required: ["南瓜"],
    optional: ["牛奶"],
    tags: ["Healthy", "Family", "Vegetarian", "Low Budget"],
    color: "#d7842f",
    accent: "#ffead1",
    reasons: ["南瓜单独清蒸就能食用", "口味自然偏甜，适合家庭餐", "有牛奶时可以升级成南瓜泥"],
    ingredients: ["南瓜 300 g", "清水 适量", "牛奶 少量"],
    steps: ["南瓜去皮切块。", "放入蒸锅。", "水开后蒸 15 分钟。", "筷子能轻松戳透即可。", "可压成泥并加入少量牛奶。"],
    nutrition: { 热量: "150 kcal", 蛋白质: "4 g", 脂肪: "1 g", 碳水: "34 g" },
    tip: "南瓜切小块会熟得更快。"
  },
  {
    id: "spinach-egg",
    name: "菠菜炒蛋",
    time: "15 min",
    difficulty: "简单",
    score: 96,
    required: ["菠菜", "鸡蛋"],
    optional: ["葱花"],
    tags: ["Quick Meal", "Healthy", "High Protein", "Low Budget", "Vegetarian"],
    color: "#1f7a4c",
    accent: "#dcf4e6",
    reasons: ["菠菜和鸡蛋是完整组合", "制作时间短，适合工作日晚餐", "蛋白质和蔬菜摄入都比较均衡"],
    ingredients: ["鸡蛋 2 个", "菠菜 1 把", "盐 适量", "食用油 1 勺", "葱花 少量"],
    steps: ["菠菜洗净焯水 30 秒，捞出挤干。", "鸡蛋加少量盐打散。", "热锅倒油，先炒鸡蛋至凝固。", "加入菠菜快速翻炒。", "按口味补盐后出锅。"],
    nutrition: { 热量: "260 kcal", 蛋白质: "18 g", 脂肪: "16 g", 碳水: "8 g" },
    tip: "菠菜焯水后再炒，口感更清爽，也能减少涩味。"
  },
  {
    id: "milk-steamed-egg",
    name: "牛奶蒸蛋",
    time: "16 min",
    difficulty: "简单",
    score: 89,
    required: ["牛奶", "鸡蛋"],
    optional: ["细砂糖"],
    tags: ["Vegetarian", "Family", "Low Budget"],
    color: "#e0a527",
    accent: "#fff2d2",
    reasons: ["牛奶和鸡蛋都能直接用上", "口感温和，家里老人小孩也容易接受", "适合快速消耗临期牛奶"],
    ingredients: ["鸡蛋 2 个", "牛奶 220 ml", "盐或糖 少量", "温水 40 ml"],
    steps: ["鸡蛋打散。", "加入牛奶和温水搅匀。", "过筛倒入碗中。", "盖保鲜膜并扎孔。", "水开后中小火蒸 12 分钟。"],
    nutrition: { 热量: "240 kcal", 蛋白质: "17 g", 脂肪: "14 g", 碳水: "12 g" },
    tip: "蛋液过筛可以减少气泡，蒸出来更细腻。"
  },
  {
    id: "watermelon-milk-smoothie",
    name: "西瓜牛奶冰沙",
    time: "6 min",
    difficulty: "简单",
    score: 90,
    required: ["西瓜", "牛奶"],
    optional: ["蜂蜜"],
    tags: ["Quick Meal", "Vegetarian", "Low Budget"],
    color: "#e45464",
    accent: "#ffe1e6",
    reasons: ["西瓜和牛奶可以做成清爽饮品", "适合夏天早餐、下午茶或饭后甜品", "制作快，不需要开火"],
    ingredients: ["西瓜 300 g", "牛奶 150 ml", "冰块 少量", "蜂蜜 少量"],
    steps: ["西瓜去籽切块。", "把西瓜和牛奶放入料理机。", "加入少量冰块。", "搅打至顺滑。", "按口味加蜂蜜即可。"],
    nutrition: { 热量: "180 kcal", 蛋白质: "6 g", 脂肪: "5 g", 碳水: "30 g" },
    tip: "西瓜本身水分多，牛奶不要一次放太多，口感会更像冰沙。"
  },
  {
    id: "chilled-watermelon-cup",
    name: "冰镇西瓜杯",
    time: "4 min",
    difficulty: "简单",
    score: 82,
    required: ["西瓜"],
    optional: ["蜂蜜", "酸奶"],
    tags: ["Quick Meal", "Low Budget", "Vegetarian"],
    color: "#e45464",
    accent: "#ffe1e6",
    reasons: ["只有西瓜也能直接做成清爽甜品", "适合饭后或下午加餐", "可按口味加入酸奶或蜂蜜"],
    ingredients: ["西瓜 300 g", "冰块 少量", "蜂蜜或酸奶 少量"],
    steps: ["西瓜去皮切块。", "放入杯中或碗中。", "加入少量冰块。", "喜欢甜口可淋一点蜂蜜。", "也可以加酸奶做成轻食杯。"],
    nutrition: { 热量: "110 kcal", 蛋白质: "2 g", 脂肪: "1 g", 碳水: "26 g" },
    tip: "西瓜提前冷藏，口感会更好。"
  },
  {
    id: "watermelon-yogurt-bowl",
    name: "西瓜酸奶碗",
    time: "5 min",
    difficulty: "简单",
    score: 87,
    required: ["西瓜", "酸奶"],
    optional: ["燕麦", "蓝莓"],
    tags: ["Quick Meal", "Healthy", "Vegetarian"],
    color: "#d94f6a",
    accent: "#ffe3ea",
    reasons: ["西瓜和酸奶可以直接搭配", "适合早餐或轻食加餐", "有燕麦时饱腹感更好"],
    ingredients: ["西瓜 250 g", "酸奶 1 杯", "燕麦 少量", "蓝莓 少量"],
    steps: ["西瓜切成小块。", "酸奶倒入碗中。", "放上西瓜块。", "可撒燕麦或蓝莓。", "拌匀后即可食用。"],
    nutrition: { 热量: "220 kcal", 蛋白质: "9 g", 脂肪: "5 g", 碳水: "38 g" },
    tip: "西瓜先冷藏，酸奶碗会更清爽。"
  },
  {
    id: "tomato-sugar-salad",
    name: "凉拌番茄",
    time: "5 min",
    difficulty: "简单",
    score: 80,
    required: ["西红柿"],
    optional: ["蜂蜜"],
    tags: ["Quick Meal", "Low Budget", "Vegetarian"],
    color: "#d9533f",
    accent: "#ffe1d8",
    reasons: ["只有番茄也能快速成菜", "适合配主食或当清爽小菜", "不需要开火，失败率低"],
    ingredients: ["西红柿 2 个", "盐或蜂蜜 少量"],
    steps: ["西红柿洗净切块。", "放入碗中。", "按口味加少量盐或蜂蜜。", "轻轻拌匀。", "冷藏 5 分钟更清爽。"],
    nutrition: { 热量: "80 kcal", 蛋白质: "3 g", 脂肪: "1 g", 碳水: "16 g" },
    tip: "番茄如果很甜，可以不额外加糖。"
  },
  {
    id: "warm-milk",
    name: "温牛奶",
    time: "4 min",
    difficulty: "简单",
    score: 78,
    required: ["牛奶"],
    optional: ["蜂蜜", "燕麦"],
    tags: ["Quick Meal", "Family", "Vegetarian"],
    color: "#e0a527",
    accent: "#fff2d2",
    reasons: ["只有牛奶时也能快速处理", "适合早餐或睡前饮品", "可以按家里库存加入燕麦或蜂蜜"],
    ingredients: ["牛奶 250 ml", "蜂蜜 少量", "燕麦 少量"],
    steps: ["牛奶倒入小锅或杯中。", "小火加热或微波加热。", "温热后关火。", "可加入蜂蜜。", "想更顶饱可加燕麦。"],
    nutrition: { 热量: "160 kcal", 蛋白质: "8 g", 脂肪: "8 g", 碳水: "12 g" },
    tip: "牛奶加热到温热即可，不要长时间沸腾。"
  },
  {
    id: "oat-banana-pancake",
    name: "香蕉燕麦松饼",
    time: "20 min",
    difficulty: "中等",
    score: 91,
    required: ["香蕉", "燕麦", "牛奶", "鸡蛋"],
    optional: ["泡打粉"],
    tags: ["Healthy", "Vegetarian", "Low Budget"],
    color: "#b78225",
    accent: "#fff3c7",
    reasons: ["香蕉、燕麦、牛奶和鸡蛋可以组成面糊", "适合早餐或轻晚餐", "燕麦增加饱腹感"],
    ingredients: ["香蕉 1 根", "燕麦 50 g", "牛奶 80 ml", "鸡蛋 1 个", "泡打粉 少量"],
    steps: ["香蕉压成泥。", "加入鸡蛋、牛奶和燕麦搅拌。", "静置 5 分钟让燕麦吸水。", "平底锅小火煎至两面金黄。", "搭配水果或酸奶食用。"],
    nutrition: { 热量: "330 kcal", 蛋白质: "13 g", 脂肪: "9 g", 碳水: "48 g" },
    tip: "全程小火，等表面出现小气泡再翻面，形状更稳定。"
  },
  {
    id: "chicken-broccoli",
    name: "香煎鸡胸肉配西兰花",
    time: "25 min",
    difficulty: "中等",
    score: 95,
    required: ["鸡胸肉", "西兰花"],
    optional: ["黑胡椒", "橄榄油"],
    tags: ["Healthy", "High Protein"],
    color: "#406a96",
    accent: "#dcecff",
    reasons: ["鸡胸肉和西兰花是完整主菜组合", "高蛋白，适合健身和控脂", "主菜和蔬菜可以一锅完成"],
    ingredients: ["鸡胸肉 1 块", "西兰花 1 颗", "黑胡椒 适量", "盐 适量", "橄榄油 1 勺"],
    steps: ["鸡胸肉用盐和黑胡椒腌制 10 分钟。", "西兰花切小朵焯水。", "平底锅刷油，中小火煎鸡胸肉。", "两面上色后加盖焖 3 分钟。", "搭配西兰花装盘。"],
    nutrition: { 热量: "380 kcal", 蛋白质: "46 g", 脂肪: "14 g", 碳水: "16 g" },
    tip: "鸡胸肉煎好后静置 3 分钟再切，肉汁更稳定。"
  },
  {
    id: "potato-carrot-stew",
    name: "土豆胡萝卜炖菜",
    time: "28 min",
    difficulty: "简单",
    score: 88,
    required: ["土豆", "胡萝卜"],
    optional: ["洋葱"],
    tags: ["Family", "Low Budget", "Vegetarian"],
    color: "#c97938",
    accent: "#ffe8d6",
    reasons: ["土豆和胡萝卜耐煮，适合炖菜", "成本低，也适合做便当", "口味温和，不依赖复杂调料"],
    ingredients: ["土豆 1 个", "胡萝卜 1 根", "清水 300 ml", "盐 适量", "洋葱 少量"],
    steps: ["土豆和胡萝卜切滚刀块。", "锅中少油煸香洋葱。", "加入土豆和胡萝卜翻炒。", "加水焖煮 18 分钟。", "收汁后加盐调味。"],
    nutrition: { 热量: "280 kcal", 蛋白质: "6 g", 脂肪: "8 g", 碳水: "46 g" },
    tip: "土豆切块后冲洗一下，炖出来汤汁更清爽。"
  },
  {
    id: "egg-fried-rice",
    name: "鸡蛋炒饭",
    time: "12 min",
    difficulty: "简单",
    score: 93,
    required: ["米饭", "鸡蛋"],
    optional: ["火腿", "葱花"],
    tags: ["Quick Meal", "Low Budget", "Family"],
    color: "#d7a12b",
    accent: "#fff0c9",
    reasons: ["米饭和鸡蛋能直接成菜", "适合处理剩饭", "加火腿或葱花会更香，但不是必须"],
    ingredients: ["米饭 1 碗", "鸡蛋 1-2 个", "盐 适量", "食用油 1 勺", "火腿或葱花 少量"],
    steps: ["鸡蛋打散，米饭提前拨松。", "热锅倒油炒鸡蛋。", "加入米饭翻炒至颗粒分明。", "按口味加盐。", "可加入火腿或葱花再炒 30 秒。"],
    nutrition: { 热量: "430 kcal", 蛋白质: "15 g", 脂肪: "14 g", 碳水: "60 g" },
    tip: "剩饭水分少，更容易炒出粒粒分明的口感。"
  },
  {
    id: "pepper-pork",
    name: "青椒肉片",
    time: "22 min",
    difficulty: "中等",
    score: 90,
    required: ["青椒", "猪肉"],
    optional: ["蒜"],
    tags: ["Family", "High Protein"],
    color: "#2f8b57",
    accent: "#e2f2df",
    reasons: ["青椒和猪肉是经典下饭组合", "蛋白质充足，适合家庭餐", "调味简单，失败率低"],
    ingredients: ["青椒 2 个", "猪肉 150 g", "盐 适量", "生抽 1 勺", "蒜 少量"],
    steps: ["猪肉切片，用少量生抽抓匀。", "青椒切块。", "热锅先炒肉片至变色。", "加入青椒大火翻炒。", "补盐调味后出锅。"],
    nutrition: { 热量: "360 kcal", 蛋白质: "28 g", 脂肪: "22 g", 碳水: "10 g" },
    tip: "青椒下锅后用大火快炒，颜色更好看，口感也更脆。"
  },
  {
    id: "tofu-mushroom",
    name: "香菇豆腐煲",
    time: "24 min",
    difficulty: "简单",
    score: 87,
    required: ["豆腐", "香菇"],
    optional: ["葱花"],
    tags: ["Healthy", "Vegetarian", "Family", "Low Budget"],
    color: "#8a6b45",
    accent: "#efe4d2",
    reasons: ["豆腐和香菇能形成鲜味组合", "适合素食和清淡晚餐", "热量不高，饱腹感不错"],
    ingredients: ["豆腐 1 块", "香菇 5 朵", "清水 250 ml", "盐 适量", "葱花 少量"],
    steps: ["豆腐切块，香菇切片。", "锅中少油煎豆腐至表面微黄。", "加入香菇翻炒。", "加水焖煮 8 分钟。", "加盐调味，撒葱花。"],
    nutrition: { 热量: "260 kcal", 蛋白质: "18 g", 脂肪: "14 g", 碳水: "16 g" },
    tip: "豆腐先煎一下再煮，不容易碎，也更香。"
  },
  {
    id: "cucumber-egg",
    name: "黄瓜炒蛋",
    time: "12 min",
    difficulty: "简单",
    score: 90,
    required: ["黄瓜", "鸡蛋"],
    optional: ["蒜"],
    tags: ["Quick Meal", "Low Budget", "Vegetarian"],
    color: "#4b9b63",
    accent: "#e4f5df",
    reasons: ["黄瓜和鸡蛋都适合快炒", "清爽不油腻", "十几分钟就能上桌"],
    ingredients: ["黄瓜 1 根", "鸡蛋 2 个", "盐 适量", "食用油 1 勺", "蒜 少量"],
    steps: ["黄瓜切片，鸡蛋打散。", "先将鸡蛋炒至凝固盛出。", "锅中少油炒黄瓜。", "倒回鸡蛋翻炒。", "加盐调味后出锅。"],
    nutrition: { 热量: "230 kcal", 蛋白质: "15 g", 脂肪: "16 g", 碳水: "7 g" },
    tip: "黄瓜不要炒太久，保持脆感会更好吃。"
  },
  {
    id: "noodle-egg-greens",
    name: "青菜鸡蛋面",
    time: "14 min",
    difficulty: "简单",
    score: 92,
    required: ["面条", "鸡蛋", "生菜"],
    optional: ["葱花"],
    tags: ["Quick Meal", "Family", "Low Budget"],
    color: "#31706b",
    accent: "#dff2ef",
    reasons: ["面条、鸡蛋和绿叶菜可以组成完整一餐", "制作快，适合一个人吃", "比只吃面更均衡"],
    ingredients: ["面条 1 把", "鸡蛋 1 个", "生菜 2 片", "盐 适量", "葱花 少量"],
    steps: ["水开后下面条。", "另起锅煎一个鸡蛋。", "面条快熟时加入生菜。", "加盐调味。", "盛出后放上煎蛋。"],
    nutrition: { 热量: "420 kcal", 蛋白质: "17 g", 脂肪: "12 g", 碳水: "62 g" },
    tip: "生菜最后 30 秒再放，颜色和口感更好。"
  },
  {
    id: "shrimp-broccoli",
    name: "西兰花炒虾仁",
    time: "20 min",
    difficulty: "中等",
    score: 94,
    required: ["虾仁", "西兰花"],
    optional: ["蒜", "黑胡椒"],
    tags: ["Healthy", "High Protein", "Quick Meal"],
    color: "#2f7f8f",
    accent: "#dff3f7",
    reasons: ["虾仁和西兰花是高蛋白低负担组合", "适合清淡晚餐", "颜色清爽，摆盘效果好"],
    ingredients: ["虾仁 150 g", "西兰花 1 颗", "盐 适量", "蒜 少量", "黑胡椒 少量"],
    steps: ["虾仁去腥后沥干。", "西兰花切小朵焯水。", "锅中少油炒香蒜。", "加入虾仁炒至变色。", "加入西兰花翻炒并调味。"],
    nutrition: { 热量: "300 kcal", 蛋白质: "34 g", 脂肪: "10 g", 碳水: "16 g" },
    tip: "虾仁变色后就不要久炒，口感会更嫩。"
  },
  {
    id: "shrimp-egg",
    name: "虾仁炒蛋",
    time: "12 min",
    difficulty: "简单",
    score: 98,
    required: ["虾仁", "鸡蛋"],
    optional: ["葱花", "黑胡椒"],
    tags: ["Quick Meal", "High Protein", "Family"],
    color: "#e08a42",
    accent: "#ffe8d6",
    reasons: ["虾仁和鸡蛋都已具备，可以直接成菜", "高蛋白、制作快，适合工作日晚餐", "比单独煎蛋更符合当前输入"],
    ingredients: ["虾仁 120 g", "鸡蛋 2 个", "盐 适量", "食用油 1 勺", "葱花或黑胡椒 少量"],
    steps: ["虾仁洗净擦干，用少量盐抓匀。", "鸡蛋打散备用。", "热锅少油，先把虾仁炒至变色。", "倒入蛋液，凝固前轻轻推炒。", "按口味补盐，撒葱花后出锅。"],
    nutrition: { 热量: "310 kcal", 蛋白质: "32 g", 脂肪: "18 g", 碳水: "3 g" },
    tip: "虾仁先炒到刚变色即可，倒蛋液后不要炒太久，口感更嫩。"
  },
  {
    id: "yogurt-apple-bowl",
    name: "苹果酸奶碗",
    time: "6 min",
    difficulty: "简单",
    score: 86,
    required: ["苹果", "酸奶"],
    optional: ["燕麦", "香蕉"],
    tags: ["Quick Meal", "Healthy", "Vegetarian"],
    color: "#c65050",
    accent: "#ffe1e1",
    reasons: ["苹果和酸奶可以直接搭配", "适合早餐或加餐", "如果有燕麦，饱腹感会更好"],
    ingredients: ["苹果 1 个", "酸奶 1 杯", "燕麦 少量", "香蕉 半根"],
    steps: ["苹果洗净切块。", "酸奶倒入碗中。", "放入苹果块。", "可加入燕麦或香蕉。", "拌匀后即可食用。"],
    nutrition: { 热量: "260 kcal", 蛋白质: "9 g", 脂肪: "6 g", 碳水: "44 g" },
    tip: "如果酸奶偏酸，可以加少量香蕉增加甜味。"
  },
  {
    id: "pumpkin-milk-soup",
    name: "南瓜牛奶浓汤",
    time: "25 min",
    difficulty: "简单",
    score: 88,
    required: ["南瓜", "牛奶"],
    optional: ["黑胡椒"],
    tags: ["Healthy", "Family", "Vegetarian"],
    color: "#d7842f",
    accent: "#ffead1",
    reasons: ["南瓜和牛奶适合做顺滑浓汤", "口味温和，适合早餐或晚餐", "能快速消耗切开的南瓜"],
    ingredients: ["南瓜 300 g", "牛奶 200 ml", "清水 100 ml", "盐 少量", "黑胡椒 少量"],
    steps: ["南瓜去皮切块。", "加水煮至软烂。", "压成泥或搅打顺滑。", "倒入牛奶小火加热。", "加盐调味即可。"],
    nutrition: { 热量: "300 kcal", 蛋白质: "10 g", 脂肪: "9 g", 碳水: "48 g" },
    tip: "牛奶下锅后用小火，不要大滚，口感会更顺。"
  },
  {
    id: "corn-egg",
    name: "玉米鸡蛋羹",
    time: "18 min",
    difficulty: "简单",
    score: 87,
    required: ["玉米", "鸡蛋"],
    optional: ["牛奶"],
    tags: ["Family", "Vegetarian", "Low Budget"],
    color: "#d9a526",
    accent: "#fff1bd",
    reasons: ["玉米和鸡蛋口味协调", "适合家庭餐和儿童餐", "可以做成软嫩口感"],
    ingredients: ["玉米粒 80 g", "鸡蛋 2 个", "温水 180 ml", "盐 少量", "牛奶 少量"],
    steps: ["鸡蛋打散。", "加入温水和少量盐。", "放入玉米粒。", "盖膜扎孔。", "水开后蒸 12 分钟。"],
    nutrition: { 热量: "270 kcal", 蛋白质: "16 g", 脂肪: "13 g", 碳水: "24 g" },
    tip: "蛋液和温水比例约 1:1.5，蒸出来更嫩。"
  },
  {
    id: "cabbage-pork",
    name: "白菜猪肉家常炖菜",
    time: "30 min",
    difficulty: "中等",
    score: 89,
    required: ["白菜", "猪肉"],
    optional: ["豆腐"],
    tags: ["Family", "Low Budget", "High Protein"],
    color: "#6f8f47",
    accent: "#edf4dc",
    reasons: ["白菜和猪肉适合炖煮", "适合多人家庭餐", "有豆腐时可以一起消耗"],
    ingredients: ["白菜 半颗", "猪肉 150 g", "清水 400 ml", "盐 适量", "豆腐 少量"],
    steps: ["白菜切段，猪肉切片。", "锅中少油炒肉片。", "加入白菜炒软。", "加水炖煮 15 分钟。", "加盐调味后出锅。"],
    nutrition: { 热量: "410 kcal", 蛋白质: "28 g", 脂肪: "24 g", 碳水: "18 g" },
    tip: "白菜先炒软再加水，汤味会更甜。"
  },
  {
    id: "beef-onion",
    name: "洋葱炒牛肉",
    time: "20 min",
    difficulty: "中等",
    score: 92,
    required: ["牛肉", "洋葱"],
    optional: ["黑胡椒"],
    tags: ["High Protein", "Family", "Quick Meal"],
    color: "#8b4a34",
    accent: "#f3dfd6",
    reasons: ["牛肉和洋葱是稳定搭配", "高蛋白且很下饭", "二十分钟内可以完成"],
    ingredients: ["牛肉 180 g", "洋葱 半个", "生抽 1 勺", "盐 少量", "黑胡椒 少量"],
    steps: ["牛肉切片，用生抽抓匀。", "洋葱切丝。", "热锅快炒牛肉至变色。", "加入洋葱翻炒至微软。", "补盐和黑胡椒调味。"],
    nutrition: { 热量: "390 kcal", 蛋白质: "36 g", 脂肪: "20 g", 碳水: "14 g" },
    tip: "牛肉变色后尽快出锅，避免炒老。"
  },
  {
    id: "fish-tomato",
    name: "番茄鱼片汤",
    time: "26 min",
    difficulty: "中等",
    score: 90,
    required: ["鱼", "西红柿"],
    optional: ["香菇"],
    tags: ["Healthy", "High Protein", "Family"],
    color: "#cc5149",
    accent: "#ffe4df",
    reasons: ["鱼和番茄适合做酸鲜汤底", "蛋白质充足，口味清爽", "如果有香菇，鲜味会更好"],
    ingredients: ["鱼片 200 g", "西红柿 2 个", "清水 600 ml", "盐 适量", "香菇 少量"],
    steps: ["西红柿切块，鱼片擦干。", "锅中少油炒出番茄汁。", "加水煮开 5 分钟。", "放入鱼片小火煮熟。", "加盐调味后出锅。"],
    nutrition: { 热量: "330 kcal", 蛋白质: "34 g", 脂肪: "12 g", 碳水: "18 g" },
    tip: "鱼片下锅后保持小火，汤更清，鱼肉也不易碎。"
  }
];

const state = {
  selectedPrefs: new Set(),
  currentResults: [],
  currentRecipe: null,
  favorites: JSON.parse(localStorage.getItem("fridgemind:favorites") || "[]"),
  history: JSON.parse(localStorage.getItem("fridgemind:history") || "[]")
};

const form = document.querySelector("#recipe-form");
const ingredientsInput = document.querySelector("#ingredients");
const parsePreview = document.querySelector("#parse-preview");
const errorEl = document.querySelector("#form-error");
const generateButton = document.querySelector("#generate-button");
const resultsSection = document.querySelector("#recommendation");
const resultsEl = document.querySelector("#recipe-results");
const resultsEyebrow = document.querySelector("#recommendation .eyebrow");
const detailSection = document.querySelector("#recipe-detail");
const favoriteList = document.querySelector("#favorite-list");
const favoriteSearch = document.querySelector("#favorite-search");
const photoInput = document.querySelector("#photo-input");
const photoPreview = document.querySelector("#photo-preview");
const photoPreviewImage = document.querySelector("#photo-preview-image");
const photoResult = document.querySelector("#photo-result");
const voiceButton = document.querySelector("#voice-fill");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const AI_RECIPE_ENDPOINT = "/api/generate-recipes";
let recognition = null;
let isListening = false;

function parseIngredients(value) {
  return [...new Set(value.split(/[\s,，、。；;！!\n]+/).map((item) => item.trim()).filter(Boolean))];
}

function normalize(value) {
  return value.toLowerCase();
}

function identifyIngredients(value) {
  const source = normalize(value);
  const found = Object.entries(ingredientAliases)
    .filter(([, aliases]) => aliases.some((alias) => source.includes(normalize(alias))))
    .map(([name]) => name);

  return [...new Set(found)];
}

async function generateAiRecipes(input, pantry) {
  const response = await fetch(AI_RECIPE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      input,
      ingredients: pantry,
      preferences: [...state.selectedPrefs]
    })
  });

  if (!response.ok) {
    throw new Error("AI recipe service is unavailable");
  }

  const data = await response.json();
  if (!Array.isArray(data.recipes) || !data.recipes.length) {
    throw new Error("AI recipe service returned no recipes");
  }

  return data.recipes.map((recipe, index) => ({
    id: recipe.id || `ai-${Date.now()}-${index}`,
    name: recipe.name || "AI 灵感菜谱",
    time: recipe.time || "20 min",
    difficulty: recipe.difficulty || "简单",
    score: Number(recipe.score) || 88,
    required: Array.isArray(recipe.required) ? recipe.required : pantry,
    optional: Array.isArray(recipe.optional) ? recipe.optional : [],
    tags: Array.isArray(recipe.tags) ? recipe.tags : [],
    color: recipe.color || "#1f7a4c",
    accent: recipe.accent || "#dff3e7",
    reasons: Array.isArray(recipe.reasons) ? recipe.reasons : ["根据你输入的食材生成", "已区分已有食材和需购买食材"],
    ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients : pantry,
    steps: Array.isArray(recipe.steps) ? recipe.steps : ["处理食材。", "按口味调味。", "烹饪完成后装盘。"],
    nutrition: recipe.nutrition && typeof recipe.nutrition === "object" ? recipe.nutrition : { 说明: "营养信息为估算值" },
    tip: recipe.tip || "AI 生成内容仅供参考，可按口味调整。",
    match: Array.isArray(recipe.match) ? recipe.match : pantry,
    missing: Array.isArray(recipe.missing) ? recipe.missing : [],
    missingRequired: Array.isArray(recipe.missingRequired) ? recipe.missingRequired : [],
    computedScore: Number(recipe.computedScore) || Number(recipe.score) || 88,
    matchPercent: Number(recipe.matchPercent) || 90,
    isComplete: recipe.isComplete !== false,
    source: "ai"
  }));
}

function appendVoiceText(text) {
  const cleanText = text.trim();
  if (!cleanText) return;
  const separator = ingredientsInput.value.trim() ? "，" : "";
  ingredientsInput.value = `${ingredientsInput.value.trim()}${separator}${cleanText}`;
  ingredientsInput.dispatchEvent(new Event("input"));
}

function getRecipeMatch(recipe, pantry) {
  const pantrySet = new Set(pantry);
  const matched = recipe.required.filter((item) => pantrySet.has(item));
  const missingRequired = recipe.required.filter((item) => !pantrySet.has(item));
  const missingOptional = recipe.optional.filter((item) => !pantrySet.has(item));
  const prefBoost = recipe.tags.filter((tag) => state.selectedPrefs.has(tag)).length * 3;
  const isComplete = missingRequired.length === 0;
  const completenessBoost = isComplete ? 0 : -14 - missingRequired.length * 5;
  const computedScore = Math.max(58, Math.min(99, recipe.score + prefBoost + completenessBoost));

  return {
    ...recipe,
    match: matched,
    missing: isComplete ? missingOptional : [...missingRequired, ...missingOptional],
    missingRequired,
    computedScore,
    matchPercent: Math.round((matched.length / recipe.required.length) * 100),
    isComplete
  };
}

function generateRecipes(pantry) {
  const candidates = recipes
    .map((recipe) => getRecipeMatch(recipe, pantry))
    .filter((recipe) => recipe.match.length > 0);
  const complete = candidates.filter((recipe) => recipe.isComplete);
  const partial = candidates
    .filter((recipe) => !recipe.isComplete)
    .sort((a, b) => b.matchPercent - a.matchPercent || a.missingRequired.length - b.missingRequired.length || b.computedScore - a.computedScore)
    .slice(0, 6);

  return [...complete, ...partial]
    .sort((a, b) => Number(b.isComplete) - Number(a.isComplete) || b.computedScore - a.computedScore)
    .slice(0, 6);
}

function cleanShoppingKeyword(item) {
  return item.replace(/（.*?）|\(.*?\)/g, "").trim();
}

function shoppingUrl(item) {
  return `https://search.jd.com/Search?keyword=${encodeURIComponent(cleanShoppingKeyword(item))}`;
}

function missingShoppingLinks(items) {
  if (!items.length) return "无需补买";

  return items
    .map((item) => `<a class="shopping-link" href="${shoppingUrl(item)}" target="_blank" rel="noreferrer">${item} <strong>去购买</strong></a>`)
    .join("");
}

function dishImage(recipe) {
  const labels = recipe.required.slice(0, 4);
  const chips = labels
    .map((item, index) => {
      const x = 78 + (index % 2) * 214;
      const y = 176 + Math.floor(index / 2) * 54;
      return `<rect x="${x}" y="${y}" width="168" height="34" rx="17" fill="rgba(255,255,255,.82)"/><text x="${x + 84}" y="${y + 23}" text-anchor="middle" font-size="18" font-family="Microsoft YaHei, Arial" fill="#17201b">${item}</text>`;
    })
    .join("");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="520" viewBox="0 0 900 520">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${recipe.accent}"/>
          <stop offset="1" stop-color="#ffffff"/>
        </linearGradient>
      </defs>
      <rect width="900" height="520" fill="url(#bg)"/>
      <circle cx="684" cy="116" r="136" fill="${recipe.color}" opacity=".14"/>
      <circle cx="186" cy="418" r="160" fill="${recipe.color}" opacity=".10"/>
      <ellipse cx="450" cy="314" rx="260" ry="112" fill="#ffffff" opacity=".86"/>
      <ellipse cx="450" cy="314" rx="202" ry="82" fill="${recipe.accent}" opacity=".9"/>
      <path d="M278 314c68-74 266-74 344 0-79 70-275 70-344 0Z" fill="${recipe.color}" opacity=".86"/>
      <text x="72" y="92" font-size="52" font-weight="800" font-family="Microsoft YaHei, Arial" fill="#17201b">${recipe.name}</text>
      <text x="74" y="136" font-size="24" font-family="Microsoft YaHei, Arial" fill="#5d6a62">核心食材已匹配</text>
      ${chips}
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function recipeCard(recipe, options = {}) {
  const saved = state.favorites.some((item) => item.id === recipe.id);
  const reasons = recipe.reasons.map((reason) => `<li>${reason}</li>`).join("");
  const availabilityLabel = recipe.isComplete === false ? "补齐可做" : "可直接做";
  const missingLabel = recipe.isComplete === false ? "还需" : "可补充";
  return `
    <article class="recipe-card">
      <img src="${dishImage(recipe)}" alt="${recipe.name}：${recipe.required.join("、")}" loading="lazy">
      <div class="recipe-card-body">
        <p class="stars" aria-label="推荐指数">${"★".repeat(Math.round(recipe.computedScore / 20))}</p>
        <h3>${recipe.name}</h3>
        <div class="card-meta">
          <span>${recipe.time}</span>
          <span>${recipe.difficulty}</span>
          <span>匹配度 ${recipe.matchPercent}%</span>
          <span>${availabilityLabel}</span>
        </div>
        <ul class="reason-list">${reasons}</ul>
        <div class="card-meta">
          <span>已有：${recipe.match.join("、")}</span>
          <span class="missing-group">${missingLabel}：${missingShoppingLinks(recipe.missing)}</span>
        </div>
        <div class="card-actions">
          <button type="button" data-view="${recipe.id}">查看详情</button>
          <button type="button" data-fav="${recipe.id}">${saved ? "已收藏" : "收藏"}</button>
          ${options.remove ? `<button type="button" data-remove="${recipe.id}">删除</button>` : ""}
        </div>
      </div>
    </article>
  `;
}

function renderResults() {
  resultsEl.innerHTML = state.currentResults.length
    ? state.currentResults.map((recipe) => recipeCard(recipe)).join("")
    : `<div class="empty-state"><strong>这组食材暂时没有合适灵感。</strong><p>你可以试试输入：西瓜 牛奶、鸡蛋 西红柿、土豆、米饭 鸡蛋、豆腐 香菇、牛肉 洋葱。后续接入真实 AI 菜谱库后，可以覆盖更多冷门食材。</p></div>`;
}

function persist() {
  localStorage.setItem("fridgemind:favorites", JSON.stringify(state.favorites));
  localStorage.setItem("fridgemind:history", JSON.stringify(state.history.slice(0, 20)));
}

function recipeById(id) {
  return state.currentResults.find((item) => item.id === id) || recipes.find((item) => item.id === id);
}

function renderFavorites() {
  const query = normalize(favoriteSearch.value || "");
  const items = state.favorites
    .map((favorite) => recipes.find((recipe) => recipe.id === favorite.id))
    .filter(Boolean)
    .filter((recipe) => normalize(recipe.name).includes(query))
    .map((recipe) => ({
      ...recipe,
      match: recipe.required,
      missing: recipe.optional,
      computedScore: recipe.score,
      matchPercent: 100
    }));

  favoriteList.innerHTML = items.length
    ? items.map((recipe) => recipeCard(recipe, { remove: true })).join("")
    : `<div class="empty-state">还没有收藏菜谱。生成推荐后，点击收藏即可保存到这里。</div>`;
}

function toggleFavorite(id) {
  const exists = state.favorites.some((item) => item.id === id);
  if (exists) {
    state.favorites = state.favorites.filter((item) => item.id !== id);
  } else {
    state.favorites.unshift({ id, savedAt: new Date().toISOString() });
  }
  persist();
  renderFavorites();
  renderResults();
  if (state.currentRecipe?.id === id) updateSaveButton();
}

function updateSaveButton() {
  const button = document.querySelector("#save-recipe");
  const saved = state.favorites.some((item) => item.id === state.currentRecipe?.id);
  button.textContent = saved ? "已收藏" : "收藏";
  button.classList.toggle("is-saved", saved);
}

function showDetail(id) {
  const recipe = recipeById(id);
  if (!recipe) return;
  state.currentRecipe = recipe;
  document.querySelector("#detail-image").src = dishImage(recipe);
  document.querySelector("#detail-image").alt = `${recipe.name}：${recipe.required.join("、")}`;
  document.querySelector("#detail-title").textContent = recipe.name;
  document.querySelector("#detail-facts").innerHTML = `
    <span>${recipe.time}</span><span>${recipe.difficulty}</span><span>匹配度 ${recipe.matchPercent || 100}%</span>
  `;
  document.querySelector("#detail-ingredients").innerHTML = recipe.ingredients.map((item) => `<li>${item}</li>`).join("");
  document.querySelector("#detail-steps").innerHTML = recipe.steps.map((step) => `<li>${step}</li>`).join("");
  document.querySelector("#detail-nutrition").innerHTML = Object.entries(recipe.nutrition)
    .map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`)
    .join("");
  document.querySelector("#detail-tip").textContent = recipe.tip;
  updateSaveButton();
  detailSection.hidden = false;
  detailSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function handleGenerate() {
  const typedItems = parseIngredients(ingredientsInput.value);
  const pantry = identifyIngredients(ingredientsInput.value);
  errorEl.textContent = "";

  if (!typedItems.length) {
    errorEl.textContent = "请至少输入一种食材。";
    return;
  }

  if (typedItems.length > 20) {
    errorEl.textContent = "最多输入 20 种食材。";
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "生成中...";

  window.setTimeout(async () => {
    let source = "本地推荐结果";
    const inputIngredients = pantry.length ? pantry : typedItems;
    try {
      state.currentResults = await generateAiRecipes(ingredientsInput.value, inputIngredients);
      source = "AI 生成结果";
    } catch {
      state.currentResults = generateRecipes(pantry);
      source = "本地推荐结果";
    }

    state.history.unshift({
      ingredients: inputIngredients,
      preferences: [...state.selectedPrefs],
      createdAt: new Date().toISOString(),
      resultIds: state.currentResults.map((recipe) => recipe.id)
    });
    persist();
    resultsEyebrow.textContent = source;
    renderResults();
    resultsSection.hidden = false;
    detailSection.hidden = true;
    generateButton.disabled = false;
    generateButton.textContent = "生成菜谱推荐";
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 360);
}

ingredientsInput.addEventListener("input", () => {
  const items = identifyIngredients(ingredientsInput.value);
  parsePreview.textContent = items.length
    ? `已识别 ${items.length} 种食材：${items.slice(0, 8).join("、")}${items.length > 8 ? "..." : ""}`
    : "支持输入常见食材名，例如：西瓜、牛奶、鸡蛋、西红柿、土豆、米饭、豆腐。";
});

document.querySelector("#preference-tags").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-pref]");
  if (!button) return;
  const pref = button.dataset.pref;
  if (state.selectedPrefs.has(pref)) {
    state.selectedPrefs.delete(pref);
  } else {
    state.selectedPrefs.add(pref);
  }
  button.classList.toggle("is-active");
});

voiceButton.addEventListener("click", () => {
  errorEl.textContent = "";

  if (!SpeechRecognition) {
    errorEl.textContent = "当前浏览器暂不支持语音输入，请使用 Chrome 或 Edge，或直接输入食材。";
    ingredientsInput.focus();
    return;
  }

  if (!recognition) {
    recognition = new SpeechRecognition();
    recognition.lang = "zh-CN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.addEventListener("result", (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript || "")
        .join("");
      appendVoiceText(transcript);
      parsePreview.textContent = `已听到：${transcript}。你可以继续修改后生成推荐。`;
    });

    recognition.addEventListener("error", () => {
      errorEl.textContent = "没有听清楚，请再试一次，或直接输入食材。";
    });

    recognition.addEventListener("end", () => {
      isListening = false;
      voiceButton.classList.remove("is-listening");
      voiceButton.textContent = "语音输入";
    });
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  voiceButton.classList.add("is-listening");
  voiceButton.textContent = "正在听...";
  isListening = true;
  try {
    recognition.start();
  } catch {
    isListening = false;
    voiceButton.classList.remove("is-listening");
    voiceButton.textContent = "语音输入";
    errorEl.textContent = "语音输入启动失败，请稍后再试，或直接输入食材。";
  }
  ingredientsInput.focus();
});

photoInput.addEventListener("change", () => {
  const file = photoInput.files?.[0];
  if (!file) return;

  const demoIngredients = "鸡蛋、西红柿、菠菜、牛奶";
  ingredientsInput.value = demoIngredients;
  ingredientsInput.dispatchEvent(new Event("input"));
  photoResult.textContent = `演示识别结果：${demoIngredients}。真实上线时可接入视觉识别接口，请在上方确认后再生成推荐。`;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    photoPreviewImage.src = reader.result;
    photoPreview.hidden = false;
  });
  reader.readAsDataURL(file);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleGenerate();
});

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  const favButton = event.target.closest("[data-fav]");
  const removeButton = event.target.closest("[data-remove]");

  if (viewButton) showDetail(viewButton.dataset.view);
  if (favButton) toggleFavorite(favButton.dataset.fav);
  if (removeButton) toggleFavorite(removeButton.dataset.remove);
});

document.querySelector("#regenerate").addEventListener("click", handleGenerate);
document.querySelector("#back-home").addEventListener("click", () => document.querySelector("#home").scrollIntoView({ behavior: "smooth" }));
document.querySelector("#close-detail").addEventListener("click", () => {
  detailSection.hidden = true;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
});
document.querySelector("#save-recipe").addEventListener("click", () => {
  if (state.currentRecipe) toggleFavorite(state.currentRecipe.id);
});
favoriteSearch.addEventListener("input", renderFavorites);

renderFavorites();
