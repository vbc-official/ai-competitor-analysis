# AI Competitor Analysis

> **EN:** Compare competitor products, pricing, and channels | **VI:** So sánh sản phẩm, giá và kênh của đối thủ
> **Target Users / Đối tượng:** Businesses, Agencies / Doanh nghiệp, agency | **Group:** Có thể thu phí | **Categories:** `New Skills, Marketing, Data & Analytics`

Compare competitor products, pricing, and channels. So sánh sản phẩm, giá và kênh của đối thủ.

---

## When to Use / Khi nào sử dụng

- Khi cần khảo sát và phân loại toàn cảnh đối thủ cạnh tranh trước khi tung sản phẩm mới, tái định vị thương hiệu hoặc lập kế hoạch marketing.
- Khi cần bảng so sánh chi tiết về tính năng, cấu trúc giá (pricing tiers), chính sách khuyến mãi và kênh bán hàng/truyền thông của 3-5 đối thủ chính.
- Khi đội ngũ kinh doanh (Sales) gặp khó khăn khi đối đầu trực tiếp với đối thủ và cần bộ **Battlecard** để xử lý từ chối.
- Khi cần tìm khoảng trống thị trường (white space) trên bản đồ định vị để đề xuất chiến lược khác biệt hóa.
- Khi agency cần tài liệu nền tảng để thuyết trình (pitching) chiến lược định vị và phân bổ ngân sách truyền thông cho khách hàng.

## Workflow / Quy trình thực hiện

1. Lập bản đồ đối thủ 3 tầng (3-Tier Competitor Mapping)
2. Xây dựng Ma trận So sánh Tính năng - Giá - Kênh
3. Phân tích SWOT & Bản đồ định vị (Positioning Map)
4. Đóng gói Sales Battlecard cho đội ngũ kinh doanh
5. Đề xuất chiến lược khác biệt hóa & Phản công
6. Thiết lập nhịp cập nhật tình báo cạnh tranh (Competitive Tracking)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-competitor-analysis/SKILL.md](./skills/ai-competitor-analysis/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-competitor-analysis/references/templates.md](./skills/ai-competitor-analysis/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-competitor-analysis.git
```

### Antigravity (Plugin)
Copy `ai-competitor-analysis/` into your plugins directory / Chép thư mục `ai-competitor-analysis/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-competitor-analysis\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-competitor-analysis/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-competitor-analysis/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-competitor-analysis/SKILL.md` and bilingual templates in `skills/ai-competitor-analysis/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khi cần khảo sát và phân loại toàn cảnh đối thủ cạnh tranh trước khi tung sản phẩm mới, tái định vị thương hiệu hoặc lập kế hoạch marketing"*
- *"Khi cần bảng so sánh chi tiết về tính năng, cấu trúc giá (pricing tiers), chính sách khuyến mãi và kênh bán hàng/truyền thông của 3-5 đối thủ chính"*
- *"Khi đội ngũ kinh doanh (Sales) gặp khó khăn khi đối đầu trực tiếp với đối thủ và cần bộ Battlecard để xử lý từ chối"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
