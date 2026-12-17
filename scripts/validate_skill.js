#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-competitor-analysis",
  "title": "AI Competitor Analysis - Compare competitor products, pricing, and channels | So sánh sản phẩm, giá và kênh của đối thủ",
  "description": "Compare competitor products, pricing, and channels. So sánh sản phẩm, giá và kênh của đối thủ. Target: Businesses, Agencies / Doanh nghiệp, agency.",
  "prompts": [
    "Khi cần khảo sát và phân loại toàn cảnh đối thủ cạnh tranh trước khi tung sản phẩm mới, tái định vị thương hiệu hoặc lập kế hoạch marketing",
    "Khi cần bảng so sánh chi tiết về tính năng, cấu trúc giá (pricing tiers), chính sách khuyến mãi và kênh bán hàng/truyền thông của 3-5 đối thủ chính",
    "Khi đội ngũ kinh doanh (Sales) gặp khó khăn khi đối đầu trực tiếp với đối thủ và cần bộ Battlecard để xử lý từ chối"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
