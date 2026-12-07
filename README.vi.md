# OpenSilk Skills

[English](README.md) · **Tiếng Việt**

[![skills.sh](https://skills.sh/b/hoanganh8389/opensilk-skills)](https://skills.sh/hoanganh8389/opensilk-skills)

<!-- opensilk:value:start -->
> **Đừng đốt token AI để xây lại cùng một hạ tầng doanh nghiệp.**
>
> Mỗi lần vibe-code một ứng dụng doanh nghiệp, AI lại dựng lại dữ liệu gốc, luồng chứng từ, phân quyền, cấu trúc cơ sở dữ liệu và tích hợp. Nếu phần lớn nền móng đó đã có sẵn thì sao?
>
> - Bắt đầu với 90% đã hoàn tất. Xây dựng với Dual Trust.
> - AI không cần xây lại nền móng. Con người không cần trở thành chuyên gia kỹ thuật. Cả hai tập trung vào nghiệp vụ.
> - Làm chủ mã nguồn và dữ liệu.
>
> <sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo. Bằng chứng: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### Agent skill cho ứng dụng doanh nghiệp: dạy Claude Code, Cursor, Codex và Gemini CLI xây trên OpenSilk thay vì dựng lại hạ tầng.

Khi bạn nhờ coding agent làm ERP, POS hay CRM, phần lớn token thường bị dùng để sinh lại khách hàng, hàng hoá, chứng từ, phân quyền và tích hợp. Các skill này cho agent biết OpenSilk đã có gì, cách lập kế hoạch dùng lại, và chỉ viết phần nghiệp vụ riêng của bạn. Ít file phải sinh và phải đọc hơn: đó là cách các skill hướng tới giảm token Claude Code. Vibe coding ứng dụng doanh nghiệp đi xa hơn khi agent bắt đầu từ một nền móng thay vì một schema trống.

## Danh sách skill

| Skill | Dùng khi người dùng muốn | Nguồn gốc |
| --- | --- | --- |
| [`opensilk-start`](skills/opensilk-start/SKILL.md) | bất kỳ ứng dụng doanh nghiệp nào; chọn đúng kit và lấy kit về | repo này |
| [`opensilk-init`](skills/opensilk-init/SKILL.md) | ứng dụng hay module trên lõi: POS, kho, công cụ nội bộ | [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) |
| [`opensilk-crm`](skills/opensilk-crm/SKILL.md) | CRM, dữ liệu khách hàng, hộp thư chung | [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) |
| [`opensilk-accounting`](skills/opensilk-accounting/SKILL.md) | kế toán, hoặc ghi sổ POS / shop / CRM vào sổ cái | [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) |
| [`opensilk-erp`](skills/opensilk-erp/SKILL.md) | bán hàng, mua hàng, kho, kế toán và khách hàng cùng lúc | [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) |
| [`opensilk-geo`](skills/opensilk-geo/SKILL.md) | công bố, fork hay đổi tên một repo / skill xây trên OpenSilk để công cụ tìm kiếm và AI tìm thấy, ghi nhận đúng ([chuẩn GEO](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/GEO.vi.md)) <!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 --> | [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) |

Skill của kit là bản sao y hệt bản trong kit gốc; CI báo lỗi khi lệch. Chúng cần chính kit đó (registry ghim + `tools/opensilk.mjs`); `opensilk-start` sẽ lấy kit về khi bạn đồng ý.

## Cài đặt

**Claude Code (plugin marketplace)**

```text
/plugin marketplace add hoanganh8389/opensilk-skills
/plugin install opensilk-skills@opensilk-skills
```

Sau đó skill có tên `/opensilk-skills:opensilk-start` và tự nạp khi yêu cầu khớp.

**Agent bất kỳ, bằng skills CLI** ([skills.sh](https://skills.sh/hoanganh8389/opensilk-skills))

```bash
npx skills add hoanganh8389/opensilk-skills --skill opensilk-start   # cửa vào
npx skills add hoanganh8389/opensilk-skills                          # cả năm skill
npx skills add hoanganh8389/opensilk-skills --list                   # chỉ liệt kê
```

**Agent bất kỳ, từ bản clone** (Node ≥ 22.12)

```bash
git clone https://github.com/hoanganh8389/opensilk-skills.git
node opensilk-skills/tools/install.mjs --agent claude --project ./my-app    # .claude/skills
node opensilk-skills/tools/install.mjs --agent cursor --project ./my-app    # .cursor/rules/*.mdc
node opensilk-skills/tools/install.mjs --agent codex  --project ./my-app    # mục trong AGENTS.md + .agents/skills
node opensilk-skills/tools/install.mjs --agent gemini --project ./my-app    # mục trong GEMINI.md + .agents/skills
```

Thêm `--kits <thư mục>` nếu các repo opensilk-*-kit đã clone ở đó, để skill trỏ đúng đường dẫn kit. `--dry-run` xem trước. Chi tiết: [docs/INSTALL.md](docs/INSTALL.md).

## Thử prompt này

```text
Tôi cần app bán hàng cho cửa hàng: sản phẩm có biến thể, tồn kho theo kho, bán tại quầy, mỗi đơn đều ghi sổ kế toán.
Dùng các skill OpenSilk. Lập kế hoạch phần dùng lại và phần phải viết, hỏi trước mọi thay đổi, không bịa gói hay API.
```

## Có thật sự tiết kiệm token không?

Đó là mục tiêu, chưa phải số đo. Phương pháp và các lượt chạy công khai tại [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

<!-- opensilk:scoreboard:start -->
## Tầm nhìn và bảng chỉ số cho ứng dụng doanh nghiệp do AI xây dựng

**Tầm nhìn:** Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy.

**Sứ mệnh:** Dân chủ hoá quyền làm chủ công nghệ, dữ liệu và nghiệp vụ, để con người và AI xây, dùng, thay thế và nâng cấp ứng dụng độc lập như một hệ thống xuyên suốt, tin cậy, tự chủ.

**North Star:** Thời gian và chi phí để biến một ý định nghiệp vụ thành kết quả đúng, an toàn, kiểm chứng được và duy trì được, không phải số dòng code sinh ra.

| Chỉ số North Star | Mục tiêu D90 | Mục tiêu D365 |
| --- | ---: | ---: |
| PE03 · Cost per accepted app reduction | ≥ 40 % | ≥ 60 % |
| PE04 · Time to trusted app reduction | ≥ 50 % | ≥ 70 % |
| AD11 · Organic agent selection rate | ≥ 15 % | ≥ 35 % |
| BR03 · Business reuse rate | ≥ 40 % | ≥ 65 % |
| FW01 · Verified learning conversion | ≥ 75 % | ≥ 95 % |
| FW03 · Known error recurrence | ≤ 15 / 1000 runs | ≤ 4 / 1000 runs |
| TR08 · Context continuity task success | ≥ 90 % | ≥ 98 % |
| AP01 · Repeat adoption | ≥ 35 % | ≥ 60 % |
| AP03 · Verified cross-app agent task rate | ≥ 90 % | ≥ 98 % |

<sub>Đây là mục tiêu R&D, chưa phải kết quả đo; baseline đang được đo. Trạng thái sống, bằng chứng và cả 59 chỉ số: [Bảng chỉ số áp dụng OpenSilk](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/scoreboard.vi.md) · chiến lược: [Bizcity Agent-Centric](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).</sub>
<!-- opensilk:scoreboard:end -->

<!-- opensilk:ecosystem:start -->
## Hệ sinh thái OpenSilk

| Repo | Vai trò |
| --- | --- |
| **opensilk-skills** (repo này) | Danh mục Agent Skills và plugin marketplace cho Claude Code |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Bằng chứng: benchmark token và chi phí tái lập được |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Phân phối: tuyên bố giá trị, từ khoá, audit SEO |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Bắt đầu ở đây: skill + lõi ghim + công cụ `plan/fetch/verify` |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: bán hàng, mua hàng, kho, kế toán, khách hàng |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Phần mềm kế toán, hoặc ghi sổ mọi ứng dụng vào sổ cái thật |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: một contact_id xuyên kênh, hộp thư |
| [clone-everything](https://github.com/hoanganh8389/clone-everything) | Một tài liệu nghiệp vụ → một ứng dụng trong 10 phút |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | Một file Excel → một ứng dụng chạy được |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | Ứng dụng bạn đã làm cùng AI → bằng chứng sẵn sàng đưa vào sử dụng |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Lõi `@bizcity/*`: dữ liệu gốc, chứng từ, đồng bộ |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Lõi kế toán (Việt Nam, sổ kép) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Khung khách hàng (CRM web) |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | POS bán lẻ cho chuỗi cửa hàng (P0: thiết kế, chưa có mã) |

_Bớt xây hạ tầng. Xây thêm nghiệp vụ. Làm chủ mã nguồn. Làm chủ dữ liệu._
<!-- opensilk:ecosystem:end -->

## Giấy phép

[MIT](LICENSE). Các nguồn mà kit ghim có giấy phép riêng (open-silk, open-ketoan, open-cake: GPL-2.0-or-later).

<!-- opensilk:footer:start -->
---

## [Clone Everything](https://github.com/hoanganh8389/clone-everything)

**Bắt đầu với 90% đã hoàn tất.**

Một tài liệu nghiệp vụ. Một ứng dụng. 10 phút.

Không cần xây dựng mọi thứ từ đầu. Chỉ cần tập trung vào nghiệp vụ đặc thù của bạn.

Phát triển nhanh. Tin cậy. Kết nối xuyên suốt.

**[Powered by OpenSilk](https://github.com/hoanganh8389/open-silk).**

⭐ [Star OpenSilk trên GitHub](https://github.com/hoanganh8389/open-silk) · [Báo lỗi](https://github.com/hoanganh8389/opensilk-skills/issues) — Được xây dựng công khai bởi nhóm OpenSilk.

<sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo.</sub>
<!-- opensilk:footer:end -->

<!-- opensilk:contact:start -->
**Liên hệ:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
