# Chroma Design System — DESIGN.md

> The single source of truth for how Chroma looks, feels, and behaves, recorded under the no-slop-design workflow. Raw values live in frontend/src/index.css (:root variables mapped through Tailwind v4 @theme); this document explains why. An existing token system was adopted instead of adding a DTCG pipeline: Tailwind v4 + shadcn/ui already consume CSS variables directly, and a second token source would drift.

## 0. Status

| Field | Value |
|---|---|
| Version | 0.1.0 |
| Owner | Developer |
| Last reviewed | 2026-12-08 |
| Applies to | Web app |
| Market & audience | Global web makers · English primary, Vietnamese secondary · Latin script |
| Primary language | en (spec decision; audience is international, vi is a switcher target) |
| Surface mode | Operate |
| **Expression register** | R1 Utility — repeated professional use, near-zero asset budget |
| **Interaction depth** | I3 Demonstrative — the answer (theme on a real page) depends on the visitor's inputs |
| **Design language** | light;low;mono;dense;small;none;split;functional;hairline |
| Mode | Standard |
| Token source | frontend/src/index.css (:root variables + @theme mapping), consumed by Tailwind v4 |
| Build | Vite (npm run build in frontend/) |

## 1. Foundations of intent

**The memorable thing:** A color bench: the spectrum bar on the left, the page it will live on filling the right.

**Attributes / anti-attributes:**

| We are | We are not | Visual consequence |
|---|---|---|
| Precise | Decorative | Hairline separators, contrast readouts, no glow or gradient surfaces |
| Calm | Loud | Zinc neutrals, sky only for focus/selection, no entrance animation |
| Direct | Ceremonial | Icon-only where unambiguous, concise tooltips, one-step live preview |

**Direction: "Lab bench"** — typography discipline of JetBrains Mono × colour world of zinc neutrals with one sky accent × density of an instrument panel.

**Design language**: light;low;mono;dense;small;none;split;functional;hairline
Market: not yet measured with shoot.py --profile (open item below); by eye from the category: professional color tools are dense, hairline-divided, mono-labelled instrument panels.
Departs on: imagery (none) — photography would bias theme judgment; motion (functional only) — the tool is operated, not performed.

**References** (by eye from working with these products):
| # | Source | Taken | Serves |
|---|---|---|---|
| R1 | linear.app | Hairline density, quiet chrome | App panels |
| R2 | figma.com (color styles) | HEX-first editing inside the canvas | Swatch editing |
| R3 | coolors.co | One-gesture palette generation | Harmony and random actions |
| R4 | color.adobe.com | Hue-harmony relationships | Harmony modes |
| R5 | web.dev (learn design) | Contrast as a first-class readout | Contrast display |

**Alternative considered — "Studio dark" (one register away)**: R2 dark panel with the preview as a lit stage. Cost: dark chrome fights judging light themes, the common case for web pages. Not chosen.

**Imagery art direction**: subject none · people none · light n/a · treatment n/a · crop n/a · ratios n/a · banned stock or generated hero imagery.
Anchor type: colour field.
Photographs needed: no — the anchor is the color spectrum bar and the theme applied to typographic sample pages; images would bias the judgment the tool exists for.

**Signature interaction**: change any color or font -> the sample page in the preview frame updates instantly -> carries into the next decision (device frame, section isolation, another sample page). Without JavaScript there is no equivalent; the tool is a client app by design.
Result form: page preview — because the question is always "how does this look on a page".

**Proposals to confirm**: none. Sample pages are fictional demo content, labelled demo in their footers.

**Design principles (max 5, each with a tie-breaker rule):**
1. *Instrument over decoration* — when beauty and editability conflict, editability wins because the tool is operated daily.
2. *The page is the answer* — when speed and completeness conflict, the live preview wins because swatches alone cannot be judged.
3. *Quiet chrome, loud content* — when the app chrome and the sample page compete, chrome yields because the sample carries the theme.
4. *Icons speak, words whenever they might not* — icon-only controls need a concise tooltip; text buttons for actions icons cannot say (Random).
5. *Defaults are decisions* — every surviving default (mono UI font, sky focus ring) is named in spec/project.md.

## 2. Color

One neutral family (zinc), one accent (sky #0284c7, focus/selection only), primary actions in near-black. Semantic tokens live as CSS variables in frontend/src/index.css and map through @theme; components use roles (background, foreground, accent, ring), never raw hex values. The sample pages deliberately consume the user theme by index (primary, background, ink, accent, pale) — that mapping is the tool's subject matter, not an app token violation.

## 3. Review of record (2026-12-08, continuous no-slop pass)

Baseline with scripts/slop_lint.py on frontend/src: Grade B. HIGH findings fixed this pass: sparkles icon replaced by a text Random button (§5 iconography), three inputs moved from focus: to focus-visible: rings (§9 accessibility). LOW findings fixed: dashed add-button border became solid, shade-chip hover scale became a ring. Remaining MED findings are confirmed false positives: the eight entries in the generated font catalog (Acme is a real Google Font name; DM Sans, Manrope, Outfit, Plus Jakarta Sans, Sora, Space Grotesk and Noto Sans Sora Sompeng are items in the catalog the app exists to offer, not the app's own typeface choices).

After fixes: slop_lint Grade A (weighted 0.6 per 1k lines; the eight catalog entries above remain, confirmed in writing here). Contrast measured with scripts/contrast.py: muted text #475569 on white 7.58:1 AAA; primary near-black #18181b on white 17.72:1 AAA; sky #0284c7 on white 4.10:1 — fails AA for normal text, acceptable here because sky is used only for non-text focus/selection indicators (>=3:1) in the app chrome, while sample-page CTAs render the user theme whose contrast the app itself reports.

Visual evidence: in-app browser screenshots at stacked (<1024px) and desktop split (>=1024px) widths plus a headless 1440x900 capture during the layout work. shoot.py and design_log.py recording were not run for this SPA (dev-server app, not a static file); listed as open items for the next design run rather than claimed.
Studio test: six screens in, could a stranger say which product this is? Yes — a color-and-font bench with a spectrum bar and a live page. Nothing blinks, glows, or animates on load. The one remaining generic spot is the sample landing hero composition (centered headline, three equal cards in an earlier iteration), already replaced by a left-aligned shop catalogue layout in sample_1; sample_2 keeps an article composition instead of another card grid.

## Bộ sáu mẫu tương tác (2026-12-08)

Nội dung minh họa tiếng Anh cho người thử palette và font. Giữ hệ token của preview và mapping năm vai trò màu. Mức biểu đạt vừa phải cho Dashboard và Docs, rõ cá tính hơn ở Landing, Blog, Store và Portfolio. Mỗi mẫu có một thao tác chính và phản hồi ngay trong preview.

| Mẫu | Điểm nhấn | Tương tác chính |
|---|---|---|
| Ritual | Bảng focus và đồng hồ chữ lớn | Đổi độ dài phiên |
| Fieldnotes | Tiêu đề editorial và minh họa hình học | Mở bài, nhảy mục, đọc tiếp |
| Ledger | Bảng chỉ số và biểu đồ hóa đơn | Đổi kỳ và mở chi tiết |
| Clay & Current | Lưới sản phẩm với hình khối gốm | Chọn biến thể và điều chỉnh giỏ |
| Form Office | Poster chữ trong lưới bất đối xứng | Đọc case study |
| Beacon Docs | Điều hướng chương và khối lệnh | Sao chép lệnh và hoàn thành hướng dẫn |

Kiểm tra theo kích thước thực của khung preview, vai trò trợ năng và luồng Playwright. Người dùng chọn kiểm không chụp ảnh. Màu bài mẫu lấy từ palette đang thử nên độ tương phản thay đổi theo palette.

## Preview mở rộng và Mẫu UI

Toolbar ưu tiên mẫu và đích gán trên một hàng. Khi khung hẹp, chế độ trang/phần, thiết bị và hoàn tác chuyển vào popover mở được bằng bàn phím. Các preview giữ bố cục theo chiều rộng canvas.

- Booking lấy khối lịch và form đặt chỗ làm thao tác chính, có xác nhận và hủy nội bộ.
- Inbox dùng danh sách thư và luồng hội thoại, có lọc và gửi phản hồi demo.
- Mẫu UI có bảy nhóm, 35 ví dụ và bộ so sánh trạng thái. Tiêu đề và viền ví dụ là các đích gán riêng. Tên trạng thái hiển thị cạnh ví dụ, đặc biệt đánh dấu khi chỉ áp dụng cho vùng chứa.
- Kiểm bố cục bằng computed style và cây trợ năng. Kiểm thao tác bằng Chromium trong CI với ảnh, video và trace tắt.
