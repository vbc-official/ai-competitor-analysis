import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
