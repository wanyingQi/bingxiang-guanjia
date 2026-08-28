const DEFAULT_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_MODEL = "gpt-4o-mini";

const DEFAULT_ALLOWED_ORIGINS = [
  "https://wanying-qi-d8gw0sn2i7dbb159b-1451325054.tcloudbaseapp.com",
  "https://bingxiang-guanjia-clbg.vercel.app"
];

function allowedOrigins() {
  return (process.env.AI_ALLOWED_ORIGINS || DEFAULT_ALLOWED_ORIGINS.join(","))
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function response(statusCode, data, origin = "") {
  const allowOrigin = allowedOrigins().includes(origin) ? origin : DEFAULT_ALLOWED_ORIGINS[0];
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": allowOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    },
    body: JSON.stringify(data)
  };
}

function parseBody(event) {
  if (!event.body) return {};
  if (typeof event.body === "object") return event.body;
  try {
    return JSON.parse(event.body);
  } catch {
    return {};
  }
}

function normalizeList(value) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item || "").trim()).filter(Boolean).slice(0, 20);
}

function normalizeRecipes(value, fallbackIngredients) {
  if (!Array.isArray(value)) return [];

  return value.slice(0, 6).map((recipe, index) => {
    const matched = normalizeList(recipe.matchedIngredients);
    const missing = normalizeList(recipe.missingIngredients);
    const ingredients = normalizeList(recipe.ingredients);
    const steps = normalizeList(recipe.steps);
    const reasons = normalizeList(recipe.reasons);

    return {
      id: `ai-${Date.now()}-${index}`,
      name: String(recipe.name || "灵感菜谱").trim().slice(0, 24),
      time: String(recipe.time || "20 min").trim().slice(0, 12),
      difficulty: String(recipe.difficulty || "简单").trim().slice(0, 8),
      score: Math.max(60, Math.min(99, Number(recipe.score) || 88)),
      required: matched.length ? matched : fallbackIngredients,
      optional: missing,
      match: matched.length ? matched : fallbackIngredients,
      missing,
      missingRequired: missing,
      computedScore: Math.max(60, Math.min(99, Number(recipe.score) || 88)),
      matchPercent: Math.max(60, Math.min(100, Number(recipe.matchPercent) || 90)),
      isComplete: missing.length === 0,
      source: "ai",
      tags: normalizeList(recipe.tags),
      color: String(recipe.color || "#1f7a4c").slice(0, 24),
      accent: String(recipe.accent || "#dff3e7").slice(0, 24),
      reasons: reasons.length ? reasons : ["根据你输入的食材生成", "已区分已有食材和需补买食材", "适合今天快速决策"],
      ingredients: ingredients.length ? ingredients : fallbackIngredients,
      steps: steps.length ? steps : ["处理已有食材。", "按菜谱建议搭配调味。", "加热或拌匀后装盘。"],
      nutrition: recipe.nutrition && typeof recipe.nutrition === "object"
        ? recipe.nutrition
        : { 说明: "营养信息为估算值" },
      tip: String(recipe.tip || "生成内容仅供参考，可按口味调整。").trim().slice(0, 80)
    };
  });
}

function buildPrompt({ input, ingredients, preferences }) {
  return [
    {
      role: "system",
      content: [
        "你是冰箱管家的菜谱推荐引擎。",
        "必须用中文输出 JSON，不要输出 Markdown。",
        "优先推荐能直接使用用户已有食材的家常菜。",
        "如果需要额外食材，必须放入 missingIngredients，不能假装用户已经拥有。",
        "不要推荐明显不适合搭配的菜。每道菜步骤要可执行，避免空泛。"
      ].join("")
    },
    {
      role: "user",
      content: JSON.stringify({
        task: "根据已有食材生成 3 到 5 个菜谱推荐",
        input,
        identifiedIngredients: ingredients,
        preferences,
        outputSchema: {
          recipes: [
            {
              name: "菜名",
              matchedIngredients: ["用户已有且用到的食材"],
              missingIngredients: ["需要额外购买的核心或可选食材"],
              time: "例如 15 min",
              difficulty: "简单/中等",
              score: 60,
              matchPercent: 90,
              tags: ["Quick Meal"],
              reasons: ["为什么适合"],
              ingredients: ["带用量的食材"],
              steps: ["步骤"],
              nutrition: { 热量: "估算", 蛋白质: "估算", 脂肪: "估算", 碳水: "估算" },
              tip: "烹饪提示",
              color: "#1f7a4c",
              accent: "#dff3e7"
            }
          ]
        }
      })
    }
  ];
}

exports.main = async (event) => {
  const headers = event.headers || {};
  const origin = headers.origin || headers.Origin || "";

  if (origin && !allowedOrigins().includes(origin)) {
    return response(403, { error: "Origin is not allowed", recipes: [] }, origin);
  }

  if (event.httpMethod === "OPTIONS") {
    return response(204, {}, origin);
  }

  if (event.httpMethod && event.httpMethod !== "POST") {
    return response(405, { error: "Method not allowed", recipes: [] }, origin);
  }

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return response(503, {
      error: "AI_API_KEY is not configured",
      recipes: []
    }, origin);
  }

  const body = parseBody(event);
  const input = String(body.input || "").trim().slice(0, 500);
  const ingredients = normalizeList(body.ingredients);
  const preferences = normalizeList(body.preferences);

  if (!input && !ingredients.length) {
    return response(400, { error: "Missing ingredients", recipes: [] }, origin);
  }

  const baseUrl = (process.env.AI_BASE_URL || DEFAULT_BASE_URL).replace(/\/$/, "");
  const model = process.env.AI_MODEL || DEFAULT_MODEL;

  try {
    const aiResponse = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: buildPrompt({ input, ingredients, preferences })
      })
    });

    if (!aiResponse.ok) {
      const message = await aiResponse.text();
      return response(502, { error: message.slice(0, 300), recipes: [] }, origin);
    }

    const data = await aiResponse.json();
    const content = data.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(content);
    const recipes = normalizeRecipes(parsed.recipes, ingredients);

    return response(200, { recipes }, origin);
  } catch (error) {
    return response(500, {
      error: error.message || "Failed to generate recipes",
      recipes: []
    }, origin);
  }
};
