const recipes = [
  {
    id: "spinach-egg",
    name: "菠菜炒蛋",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    time: "15 min",
    difficulty: "简单",
    score: 98,
    match: ["鸡蛋", "菠菜"],
    missing: ["香葱（可选）"],
    tags: ["Quick Meal", "Healthy", "High Protein", "Low Budget"],
    reasons: ["所有核心食材均已具备", "制作时间短，适合工作日晚餐", "蛋白质充足且热量较低"],
    ingredients: ["鸡蛋 2 个", "菠菜 1 把", "盐 适量", "食用油 1 勺", "香葱 少量"],
    steps: ["菠菜洗净焯水 30 秒，捞出挤干水分。", "鸡蛋加少量盐打散。", "热锅倒油，先将鸡蛋炒至凝固。", "加入菠菜快速翻炒。", "按口味补盐，出锅前撒香葱。"],
    nutrition: { 热量: "260 kcal", 蛋白质: "18 g", 脂肪: "16 g", 碳水: "8 g" },
    tip: "菠菜焯水后再炒，口感更清爽，也能减少涩味。"
  },
  {
    id: "tomato-egg-soup",
    name: "番茄蛋汤",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    time: "18 min",
    difficulty: "简单",
    score: 94,
    match: ["鸡蛋", "西红柿"],
    missing: ["香油（可选）"],
    tags: ["Quick Meal", "Family", "Low Budget", "Vegetarian"],
    reasons: ["食材常见，失败率低", "汤菜组合适合一人食和家庭餐", "成本低，适合消耗番茄"],
    ingredients: ["西红柿 2 个", "鸡蛋 2 个", "清水 600 ml", "盐 适量", "香油 少量"],
    steps: ["西红柿切块，鸡蛋打散。", "锅中少油炒出番茄汁。", "加入清水煮开 5 分钟。", "转小火淋入蛋液。", "加盐调味，出锅滴香油。"],
    nutrition: { 热量: "210 kcal", 蛋白质: "14 g", 脂肪: "11 g", 碳水: "12 g" },
    tip: "先炒番茄再加水，汤底会更浓，不需要额外加糖。"
  },
  {
    id: "oat-banana-pancake",
    name: "香蕉燕麦松饼",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80",
    time: "20 min",
    difficulty: "中等",
    score: 91,
    match: ["香蕉", "燕麦", "牛奶", "鸡蛋"],
    missing: ["泡打粉（可选）"],
    tags: ["Healthy", "Vegetarian", "Low Budget"],
    reasons: ["适合周末消耗剩余食材", "燕麦增加饱腹感", "可以作为早餐或轻晚餐"],
    ingredients: ["香蕉 1 根", "燕麦 50 g", "牛奶 80 ml", "鸡蛋 1 个", "泡打粉 少量"],
    steps: ["香蕉压成泥。", "加入鸡蛋、牛奶和燕麦搅拌。", "静置 5 分钟让燕麦吸水。", "平底锅小火煎至两面金黄。", "搭配水果或酸奶食用。"],
    nutrition: { 热量: "330 kcal", 蛋白质: "13 g", 脂肪: "9 g", 碳水: "48 g" },
    tip: "全程小火，等表面出现小气泡再翻面，形状更稳定。"
  },
  {
    id: "chicken-broccoli",
    name: "香煎鸡胸肉配西兰花",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80",
    time: "25 min",
    difficulty: "中等",
    score: 96,
    match: ["鸡胸肉", "西兰花"],
    missing: ["黑胡椒"],
    tags: ["Healthy", "High Protein"],
    reasons: ["高蛋白，适合增肌和减脂", "主菜和蔬菜一次完成", "营养信息清晰可控"],
    ingredients: ["鸡胸肉 1 块", "西兰花 1 颗", "黑胡椒 适量", "盐 适量", "橄榄油 1 勺"],
    steps: ["鸡胸肉用盐和黑胡椒腌制 10 分钟。", "西兰花切小朵焯水。", "平底锅刷油，中小火煎鸡胸肉。", "两面上色后加盖焖 3 分钟。", "搭配西兰花装盘。"],
    nutrition: { 热量: "380 kcal", 蛋白质: "46 g", 脂肪: "14 g", 碳水: "16 g" },
    tip: "鸡胸肉煎好后静置 3 分钟再切，肉汁更稳定。"
  },
  {
    id: "milk-steamed-egg",
    name: "牛奶蒸蛋",
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=80",
    time: "16 min",
    difficulty: "简单",
    score: 89,
    match: ["牛奶", "鸡蛋"],
    missing: ["细砂糖（可选）"],
    tags: ["Vegetarian", "Family", "Low Budget"],
    reasons: ["食材简单，适合快速消耗牛奶", "口感温和，家庭接受度高", "可做甜口或淡口"],
    ingredients: ["鸡蛋 2 个", "牛奶 220 ml", "盐或糖 少量", "温水 40 ml"],
    steps: ["鸡蛋打散。", "加入牛奶和温水搅匀。", "过筛倒入碗中。", "盖保鲜膜扎孔。", "水开后中小火蒸 12 分钟。"],
    nutrition: { 热量: "240 kcal", 蛋白质: "17 g", 脂肪: "14 g", 碳水: "12 g" },
    tip: "蛋液过筛可以减少气泡，蒸出来更细腻。"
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
const detailSection = document.querySelector("#recipe-detail");
const favoriteList = document.querySelector("#favorite-list");
const favoriteSearch = document.querySelector("#favorite-search");
const photoInput = document.querySelector("#photo-input");
const photoPreview = document.querySelector("#photo-preview");
const photoPreviewImage = document.querySelector("#photo-preview-image");
const photoResult = document.querySelector("#photo-result");

function parseIngredients(value) {
  return [...new Set(value.split(/[\s,，、\n]+/).map((item) => item.trim()).filter(Boolean))];
}

function normalize(value) {
  return value.toLowerCase();
}

function scoreRecipe(recipe, ingredients) {
  const source = ingredients.map(normalize).join(" ");
  const matchCount = recipe.match.filter((item) => source.includes(normalize(item))).length;
  const prefBoost = recipe.tags.filter((tag) => state.selectedPrefs.has(tag)).length * 4;
  return recipe.score + matchCount * 12 + prefBoost;
}

function generateRecipes(ingredients) {
  return recipes
    .map((recipe) => ({ ...recipe, computedScore: scoreRecipe(recipe, ingredients) }))
    .sort((a, b) => b.computedScore - a.computedScore)
    .slice(0, 3);
}

function cleanShoppingKeyword(item) {
  return item.replace(/（.*?）|\(.*?\)/g, "").trim();
}

function shoppingUrl(item) {
  return `https://search.jd.com/Search?keyword=${encodeURIComponent(cleanShoppingKeyword(item))}`;
}

function missingShoppingLinks(items) {
  return items
    .map((item) => `<a class="shopping-link" href="${shoppingUrl(item)}" target="_blank" rel="noreferrer">${item} <strong>去购买</strong></a>`)
    .join("");
}

function recipeCard(recipe, options = {}) {
  const saved = state.favorites.some((item) => item.id === recipe.id);
  const reasons = recipe.reasons.map((reason) => `<li>${reason}</li>`).join("");
  return `
    <article class="recipe-card">
      <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
      <div class="recipe-card-body">
        <p class="stars" aria-label="推荐指数">${"★".repeat(Math.round(recipe.score / 20))}</p>
        <h3>${recipe.name}</h3>
        <div class="card-meta">
          <span>${recipe.time}</span>
          <span>${recipe.difficulty}</span>
          <span>匹配度 ${recipe.score}%</span>
        </div>
        <ul class="reason-list">${reasons}</ul>
        <div class="card-meta">
          <span>已有：${recipe.match.join("、")}</span>
          <span class="missing-group">缺少：${missingShoppingLinks(recipe.missing)}</span>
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
  resultsEl.innerHTML = state.currentResults.map((recipe) => recipeCard(recipe)).join("");
}

function persist() {
  localStorage.setItem("fridgemind:favorites", JSON.stringify(state.favorites));
  localStorage.setItem("fridgemind:history", JSON.stringify(state.history.slice(0, 20)));
}

function renderFavorites() {
  const query = normalize(favoriteSearch.value || "");
  const items = state.favorites
    .map((favorite) => recipes.find((recipe) => recipe.id === favorite.id))
    .filter(Boolean)
    .filter((recipe) => normalize(recipe.name).includes(query));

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
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) return;
  state.currentRecipe = recipe;
  document.querySelector("#detail-image").src = recipe.image;
  document.querySelector("#detail-image").alt = recipe.name;
  document.querySelector("#detail-title").textContent = recipe.name;
  document.querySelector("#detail-facts").innerHTML = `
    <span>${recipe.time}</span><span>${recipe.difficulty}</span><span>匹配度 ${recipe.score}%</span>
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

function handleGenerate() {
  const ingredients = parseIngredients(ingredientsInput.value);
  errorEl.textContent = "";

  if (!ingredients.length) {
    errorEl.textContent = "请至少输入一种食材。";
    return;
  }

  if (ingredients.length > 20) {
    errorEl.textContent = "最多输入 20 种食材。";
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "生成中...";

  window.setTimeout(() => {
    state.currentResults = generateRecipes(ingredients);
    state.history.unshift({
      ingredients,
      preferences: [...state.selectedPrefs],
      createdAt: new Date().toISOString(),
      resultIds: state.currentResults.map((recipe) => recipe.id)
    });
    persist();
    renderResults();
    resultsSection.hidden = false;
    detailSection.hidden = true;
    generateButton.disabled = false;
    generateButton.textContent = "生成菜谱推荐";
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 520);
}

ingredientsInput.addEventListener("input", () => {
  const items = parseIngredients(ingredientsInput.value);
  parsePreview.textContent = items.length
    ? `已识别 ${items.length} 种食材：${items.slice(0, 8).join("、")}${items.length > 8 ? "..." : ""}`
    : "支持中文、英文、逗号、空格和换行，最多 20 种食材。";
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

document.querySelector("#voice-fill").addEventListener("click", () => {
  ingredientsInput.value = "我还有四个鸡蛋、一盒牛奶、两颗西红柿，还有一点菠菜";
  ingredientsInput.dispatchEvent(new Event("input"));
  ingredientsInput.focus();
});

photoInput.addEventListener("change", () => {
  const file = photoInput.files?.[0];
  if (!file) return;

  const demoIngredients = "鸡蛋、西红柿、菠菜、牛奶";
  ingredientsInput.value = demoIngredients;
  ingredientsInput.dispatchEvent(new Event("input"));
  photoResult.textContent = `已从照片中识别出：${demoIngredients}。请在上方确认后再生成推荐。`;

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
