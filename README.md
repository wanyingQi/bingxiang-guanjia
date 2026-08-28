# 冰箱管家

冰箱管家是一个基于 PRD 制作的 AI 饮食决策网页原型。它从“已有食材”出发，帮助用户在 2 分钟内完成“今天吃什么”的决策。

## 功能

- 输入食材，支持中文、英文、逗号、空格和换行
- 拍照输入入口，支持上传冰箱照片并生成待确认的识别食材
- 多选饮食偏好：快手菜、健康轻食、高蛋白、家庭餐、素食、低预算
- 生成前三道菜谱推荐，并展示推荐理由、已有食材、缺少食材、时间和难度
- 查看菜谱详情、制作步骤、营养信息和烹饪提示
- 收藏菜谱，使用浏览器 本地存储 本地保存
- 收藏、关于和产品策略展示
- 可接入 CloudBase 云函数调用大模型生成菜谱，本地规则作为兜底

## 运行方式

这是一个无构建依赖的静态网页项目，可以直接打开：

```text
index.html
```

也可以部署到 GitHub Pages、Vercel、Netlify 或任何静态网站服务。

## 大模型配置

项目已内置 CloudBase HTTP 云函数：

```text
cloudfunctions/generateRecipes
```

前端会请求：

```text
/api/generate-recipes
```

需要在 CloudBase 云函数环境变量中配置：

```text
AI_API_KEY=你的模型 API Key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

`AI_BASE_URL` 和 `AI_MODEL` 可以换成任何兼容 OpenAI Chat Completions 格式的模型服务。不要把 API Key 写进 `index.html` 或 `app.js`，否则开源到 GitHub 会泄露密钥。

## 项目结构

```text
.
├── index.html
├── styles.css
├── app.js
├── README.md
└── *.pdf
```

## 后续开发建议

- 接入 OpenAI API，将当前本地模拟推荐替换为真实 AI 推荐
- 增加库存记忆、保质期提醒和历史记录页面
- 为收藏数据增加云端同步
- 增加一周菜单规划和购物清单生成

## PRD 来源

本网页根据以下文档整理实现：

- 产品概述.pdf
- 用户研究.pdf
- 产品架构设计.pdf
- 竞品分析.pdf
- 功能需求文档.pdf
