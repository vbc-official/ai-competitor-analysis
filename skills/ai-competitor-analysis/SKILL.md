---
name: ai-competitor-analysis
description: "So sánh sản phẩm, giá và kênh của đối thủ: lập bản đồ đối thủ 3 tầng (Trực tiếp, Gián tiếp, Thay thế), ma trận so sánh Tính năng/Giá/Kênh, phân tích SWOT & bản đồ định vị, battlecard cho đội ngũ bán hàng và đề xuất chiến lược khác biệt hóa."
metadata:
  code: "AI-52"
  title: "AI Competitor Analysis"
  group: "Có thể thu phí"
  priority: null
  score: null
  target_users: "Doanh nghiệp, agency"
  menu_categories: ["New Skills", "Marketing", "Data & Analytics"]
  version: "1.0.0"
---

# AI Competitor Analysis - So sánh sản phẩm, giá & kênh đối thủ

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill giúp doanh nghiệp và agency thực hiện phân tích cạnh tranh toàn diện, có tính thực chiến cao: từ phân loại đối thủ 3 tầng, lập ma trận đối chiếu sản phẩm - giá - kênh phân phối, đến xây dựng Sales Battlecard và chiến lược phản công/khác biệt hóa.

## Khi nào kích hoạt (When to Use)

- Khi cần khảo sát và phân loại toàn cảnh đối thủ cạnh tranh trước khi tung sản phẩm mới, tái định vị thương hiệu hoặc lập kế hoạch marketing.
- Khi cần bảng so sánh chi tiết về tính năng, cấu trúc giá (pricing tiers), chính sách khuyến mãi và kênh bán hàng/truyền thông của 3-5 đối thủ chính.
- Khi đội ngũ kinh doanh (Sales) gặp khó khăn khi đối đầu trực tiếp với đối thủ và cần bộ **Battlecard** để xử lý từ chối.
- Khi cần tìm khoảng trống thị trường (white space) trên bản đồ định vị để đề xuất chiến lược khác biệt hóa.
- Khi agency cần tài liệu nền tảng để thuyết trình (pitching) chiến lược định vị và phân bổ ngân sách truyền thông cho khách hàng.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa cung cấp đầy đủ thông tin, áp dụng mặc định thông minh và nêu rõ các giả định cần kiểm chứng thực địa:

| Nhóm thông tin | Đầu vào kỳ vọng | Mặc định thông minh (Smart Defaults) |
|---|---|---|
| **Sản phẩm của mình** | Tên, USP, phân khúc giá, đối tượng khách hàng mục tiêu | Lấy bối cảnh sản phẩm hiện tại làm điểm neo (benchmark) cho mọi bảng so sánh |
| **Danh sách đối thủ** | Tên 3-7 đối thủ hoặc URL/mô tả ngắn | Phân nhóm đủ 3 tầng: 2-3 Trực tiếp, 1-2 Gián tiếp, 1 Thay thế |
| **Trọng tâm so sánh** | Tính năng, Giá, Kênh phân phối, Thông điệp truyền thông | Cân bằng cả 4 trụ cột: Product, Price, Place (Channel), Promotion (Messaging) |
| **Mục đích sử dụng** | Chiến lược thương hiệu, tối ưu giá, hoặc hỗ trợ đội Sales | Kết hợp báo cáo chiến lược + tối thiểu 1 Battlecard thực chiến cho Sales |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Lập bản đồ đối thủ 3 tầng (3-Tier Competitor Mapping)
1. **Tầng 1 - Đối thủ trực tiếp (Direct)**: Cùng sản phẩm/giải pháp, cùng phân khúc khách hàng và khoảng giá.
2. **Tầng 2 - Đối thủ gián tiếp (Indirect)**: Giải quyết cùng một nhu cầu cốt lõi (Job-to-be-Done) nhưng bằng mô hình hoặc phân khúc giá khác.
3. **Tầng 3 - Sản phẩm thay thế (Substitute)**: Cách khách hàng tự xử lý hoặc dùng giải pháp thuộc ngành khác (ví dụ: dùng Excel/Zalo thay vì phần mềm CRM chuyên dụng, hoặc tự nấu ăn thay vì đặt đồ ăn).

### Bước 2: Xây dựng Ma trận So sánh Tính năng - Giá - Kênh
Đối chiếu doanh nghiệp của mình với từng đối thủ qua bảng chuẩn:
- **Sản phẩm & Tính năng**: Tính năng lõi, tính năng nổi bật (killer feature), trải nghiệm người dùng, điểm yếu kỹ thuật/vận hành.
- **Chiến lược Giá (Pricing)**: Mức giá niêm yết, mô hình thu phí (một lần, thuê bao, freemium), gói dịch vụ ẩn/phụ phí (setup, bảo trì, vượt quota), chính sách chiết khấu.
- **Kênh phân phối & Truyền thông (Channel)**: Kênh bán (Direct Sales, Đại lý, TMĐT, TikTok Shop, Website) và kênh kéo traffic chính (SEO, Paid Ads, KOL/KOC, Cộng đồng).

### Bước 3: Phân tích SWOT & Bản đồ định vị (Positioning Map)
1. Lập SWOT cho 2-3 đối thủ trực tiếp lớn nhất (tập trung vào điểm yếu cấu trúc có thể khai thác, không liệt kê chung chung).
2. Chọn 2 trục định vị có ý nghĩa nhất với quyết định mua của khách hàng (ví dụ: `Giá cả` vs `Mức độ tùy biến`, hoặc `Tốc độ triển khai` vs `Độ sâu tính năng`) để xác định vị trí hiện tại của từng bên và vùng khoảng trống (White Space).

### Bước 4: Đóng gói Sales Battlecard cho đội ngũ kinh doanh
Xây dựng thẻ tác chiến nhanh (1 trang) cho từng đối thủ trực tiếp hàng đầu gồm:
- Tóm tắt nhanh đối thủ & chân dung khách hàng họ hay thắng.
- Điểm mạnh thực sự của họ (cần thừa nhận khéo léo để giữ uy tín với khách).
- Bẫy/điểm yếu của đối thủ & câu hỏi gợi mở (discovery questions) để khách hàng tự nhận ra.
- Kịch bản phản hồi các câu từ chối phổ biến ("Bên kia rẻ hơn", "Bên kia có tính năng X").

### Bước 5: Đề xuất chiến lược khác biệt hóa & Phản công
Đưa ra các hành động cụ thể trong 30-90 ngày tới về:
- Điều chỉnh định vị/thông điệp (Messaging Pivot) để nhấn mạnh giá trị mà đối thủ khó sao chép trong ngắn hạn.
- Đóng gói lại sản phẩm/giá (Packaging & Pricing Wedge) nhằm giảm rào cản dùng thử của khách hàng mới.
- Đánh chiếm kênh phân phối hoặc ngách nội dung mà đối thủ lớn đang bỏ ngỏ.

### Bước 6: Thiết lập nhịp cập nhật tình báo cạnh tranh (Competitive Tracking)
1. Đặt lịch rà soát định kỳ hàng tháng/quý cho 4 tín hiệu thay đổi của đối thủ:
   - Thay đổi bảng giá công khai, gói dịch vụ hoặc chính sách khuyến mãi lớn.
   - Thông báo tuyển dụng vị trí mới (cho thấy hướng mở rộng sản phẩm hoặc thị trường mới).
   - Chiến dịch truyền thông, hợp tác KOL/KOC hoặc ra mắt tính năng mới.
   - Đánh giá tiêu cực lặp lại của khách hàng trên mạng xã hội / sàn TMĐT / kho ứng dụng.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Tổng quan cục diện cạnh tranh & Bản đồ 3 tầng**: Danh sách và vai trò của từng nhóm đối thủ.
2. **Ma trận so sánh Sản phẩm - Giá - Kênh**: Bảng đối chiếu trực quan giữa ta và các đối thủ chính.
3. **Phân tích SWOT & Bản đồ định vị**: Xác định lợi thế cạnh tranh bền vững và khoảng trống thị trường.
4. **Bộ Sales Battlecard thực chiến**: Công cụ hỗ trợ chốt đơn khi đụng độ đối thủ trực tiếp.
5. **Kế hoạch khác biệt hóa & Phản công (30-90 ngày)**: Khuyến nghị ưu tiên theo tác động và nguồn lực.
6. **Lịch theo dõi biến động đối thủ (Tracking Cadence)**: Danh sách các chỉ báo giá, tính năng và truyền thông cần rà soát định kỳ hàng tháng.
7. **Ghi chú kiểm chứng thực địa (Field Verification)**: Các điểm cần đội Sales/CSKH hỏi lại khách hàng thực tế để xác nhận giả định về đối thủ.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Phân loại đủ cả 3 tầng đối thủ (Trực tiếp, Gián tiếp, Thay thế), không bỏ sót lựa chọn "không làm gì / tự làm" của khách hàng.
- [ ] Bảng so sánh giá và tính năng có đơn vị tính đồng nhất (cùng quy mô gói, cùng chu kỳ thanh toán tháng/năm).
- [ ] Đánh giá điểm mạnh/yếu của đối thủ khách quan, dựa trên bằng chứng sản phẩm/kênh thực tế, tránh chủ quan hạ thấp đối thủ.
- [ ] Sales Battlecard có câu hỏi gợi mở (discovery questions) và kịch bản xử lý từ chối cụ thể, không nói chung chung.
- [ ] Đề xuất khác biệt hóa gắn liền với năng lực thực thi thực tế của doanh nghiệp/agency trong 30-90 ngày.
- [ ] Đã chỉ rõ những thông tin chưa công khai (ví dụ: tỷ lệ chiết khấu đại lý thực tế, chi phí ẩn) để đội ngũ tự kiểm chứng thực địa.
- [ ] Đã kiểm tra và áp dụng đúng cấu trúc mẫu tại [references/templates.md](./references/templates.md).

### Nguyên tắc đạo đức & Thu thập thông tin cạnh tranh
- Chỉ sử dụng thông tin công khai hợp pháp (website, bảng giá niêm yết, tài liệu truyền thông, đánh giá người dùng công khai, trải nghiệm dùng thử minh bạch).
- Không khuyến khích các hành vi giả mạo danh tính hoặc khai thác thông tin nội bộ trái phép của đối thủ.
- Trong Battlecard, luôn giữ thái độ tôn trọng đối thủ khi giao tiếp với khách hàng, tập trung chứng minh sự phù hợp vượt trội của giải pháp bên mình.
- Cập nhật ngày thu thập dữ liệu trên từng bảng so sánh giá/tính năng để tránh dùng thông tin đã lỗi thời khi thương thảo với khách hàng.
- Luôn kiểm tra chéo thông tin từ ít nhất 2 nguồn độc lập (ví dụ: bảng giá công khai + phản hồi thực tế của người dùng) trước khi đưa vào tài liệu bán hàng.
