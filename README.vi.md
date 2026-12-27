# Open Backend Skills

[English](README.md) · **Tiếng Việt**

[![skills.sh](https://skills.sh/b/hoanganh8389/opensilk-skills)](https://skills.sh/hoanganh8389/opensilk-skills)

<!-- opensilk:campaign:start -->
<p align="center"><a href="https://github.com/hoanganh8389/awesome-kill-saas"><img src="https://raw.githubusercontent.com/hoanganh8389/opensilk-growth/main/brand/kill-saas-now.vi.svg" alt="Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn." width="720"></a></p>

**Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn.**

**Bỏ một SaaS. Làm chủ doanh nghiệp của bạn.**

- **Sở hữu khách hàng** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Sở hữu bán hàng** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Sở hữu số liệu** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Sở hữu công nghệ** — [Open Backend](https://github.com/hoanganh8389/open-backend).

**Repo này: Thôi viết lại.**

<sub>Bỏ nghĩa là tự chọn dừng thuê bao, sau khi đã chuyển dữ liệu, sao lưu và nghiệm thu. Thấy SaaS vẫn hợp thì cứ giữ.</sub>
<!-- opensilk:campaign:end -->

<!-- opensilk:value:start -->
> **AI có trí thông minh. Silks trao cho AI kinh nghiệm.**
>
> **Agent Less. Build More.** Tại sao phải trả tiền cho AI để giải quyết lại một vấn đề đã được giải quyết?
>
> - **Less Rebuilding:** dùng lại nền tảng Open Backend.
> - **Less Rewriting:** dùng lại năng lực đã có trong Open BA.
> - **Less Rediscovery:** dùng lại tri thức nghiệp vụ qua Silk Thread.
>
> **Repo này — Less Rewriting:** skill làm sẵn để agent khỏi nghĩ lại các bước.
>
> [Thử AgentLess Skill](https://github.com/hoanganh8389/agentless-skill#quick-start) · [Open Backend](https://github.com/hoanganh8389/open-backend) · [Open BA](https://bizcity.vn/open-library/) · [Xem benchmark](https://github.com/hoanganh8389/opensilk-benchmarks/blob/main/BENCHMARKS.md)
>
> **Open Backend — Nền tảng backend mã nguồn mở, tự host được, dẫn dắt bằng kinh nghiệm, cho lập trình viên và AI Agent.** Open Neuralese, chuẩn ngữ nghĩa mở giúp agent AI tìm và dùng lại tri thức, năng lực nghiệp vụ, hiện là bản nháp. Sổ đúng. Dữ liệu của mình.
<!-- opensilk:value:end -->

<!-- [2026-12-08 12:03 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 1: mở đầu nói với anh em dev, không chú thích cạnh khẩu hiệu -->
### Agent skill cho ứng dụng doanh nghiệp: dạy Claude Code, Cursor, Codex và Gemini CLI xây trên Open Backend thay vì dựng lại hạ tầng.

Anh em nhờ coding agent làm ERP, POS hay CRM thì phần lớn token thường bị đốt để sinh lại khách hàng, hàng hoá, chứng từ, phân quyền và tích hợp. Các skill này cho agent biết Open Backend đã có gì, cách lập kế hoạch dùng lại, và chỉ viết phần nghiệp vụ riêng của anh em. Anh em vẫn chủ động: skill nào cũng lập kế hoạch trước và hỏi trước khi cài hay sửa gì. Ít file phải sinh và phải đọc hơn: đó là cách các skill hướng tới giảm token Claude Code, tiết kiệm thời gian, để anh em đóng gói app nhanh trên mã của mình. Vibe coding ứng dụng doanh nghiệp đi xa hơn khi agent bắt đầu từ một nền móng thay vì một schema trống.

<!-- [2026-12-08 12:03 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 2: nỗi đau + Dual Trust, bảng hai trục, trạng thái thật -->
## Nỗi đau, và vì sao cần Dual Trust

AI hiện nay có thể tạo ra một ứng dụng bán hàng rất nhanh. Nhưng ứng dụng chạy được chưa chắc đã tính đúng tồn kho, công nợ, giá vốn và lợi nhuận. Một skill chỉ làm agent nhanh hơn sẽ làm chuyện đó tệ hơn; các skill này chỉ agent tới những nền móng xây quanh hai bộ chuẩn:

| Technical Trust — Open Backend Core | Business Trust — Business Specs + Open-Kế Toán |
| --- | --- |
| Bảo mật | Chuẩn nghiệp vụ |
| Toàn vẹn dữ liệu | Đúng số liệu tồn kho |
| Phân quyền | Đúng doanh thu, chi phí |
| An toàn giao dịch | Truy vết chứng từ |
| Khả năng nâng cấp | Đối soát sổ sách |
| Khôi phục hệ thống | Kiểm soát kế toán |
| SelfCheck & SelfFix | Căn cứ báo cáo thuế |

<!-- [2026-12-08 12:19 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — bỏ ghi chú nội bộ khỏi README (chủ 2026-12-08) -->
Mọi phép kiểm đều chạy công khai, anh em xem từng cái trên [Trust Scoreboard](https://github.com/hoanganh8389/open-silk/blob/main/docs/trust/TRUST-SCOREBOARD.md).

<!-- [2026-12-08 12:03 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 3: số đo có ngày + nguồn, bảng thời gian qua liên kết, nhãn mục tiêu một lần -->
## Con số

Đã đo:

- **6** skill trong danh mục; **10 / 10** bài test đạt (`npm test`: frontmatter của skill, manifest plugin, bộ cài, bộ prompt kích hoạt), 2026-12-08.
- **97 / 100** điểm kiểm tra tin cậy của lõi open-silk, đạt 26 / 27 phép kiểm. Nguồn: [Trust Scoreboard](https://github.com/hoanganh8389/open-silk/blob/main/docs/trust/TRUST-SCOREBOARD.md), ngày 2026-12-07.
- Kích hoạt skill: bộ 40 prompt đánh giá và bộ chấm điểm nằm ở [docs/ACTIVATION.md](docs/ACTIVATION.md).
- Tiết kiệm token: phương pháp và đề bài ở [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks)).

Thời gian ra bản chạy được đầu tiên của luồng chính (kế toán, kho, cầm đồ, thời trang, CRM, một file Excel, một tài liệu nghiệp vụ), làm từ đầu so với làm trên Open Backend có và không có skill: xem [bảng đầy đủ](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#con-số-được-nói-và-cách-nói). Các mốc thời gian đó, và "90% đã hoàn tất", là mục tiêu thiết kế.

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

<sub>Mục tiêu D90 và D365. Trạng thái sống, bằng chứng và cả 59 chỉ số: [Bảng chỉ số áp dụng Open Backend](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/scoreboard.vi.md) · chiến lược: [Bizcity Agent-Centric](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).</sub>
<!-- opensilk:scoreboard:end -->

<!-- [2026-12-08 12:03 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 4: cài bằng hai lệnh hoặc một lệnh, đã đối chiếu tools/install.mjs và skills.sh -->
## Cài nhanh

**Claude Code (plugin marketplace)**

```text
/plugin marketplace add hoanganh8389/opensilk-skills
/plugin install opensilk-skills@opensilk-skills
```

**Agent bất kỳ, bằng skills CLI** ([skills.sh](https://skills.sh/hoanganh8389/opensilk-skills), cần Node):

```bash
npx skills add hoanganh8389/opensilk-skills --skill opensilk-start   # cửa vào
```

Rồi thử prompt này:

```text
Tôi cần app bán hàng cho cửa hàng: sản phẩm có biến thể, tồn kho theo kho, bán tại quầy, mỗi đơn đều ghi sổ kế toán.
Dùng các skill OpenSilk. Lập kế hoạch phần dùng lại và phần phải viết, hỏi trước mọi thay đổi, không bịa gói hay API.
```

<!-- [2026-12-08 12:03 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 5: những gì đã có, trạng thái thật -->
## Những gì đã có

| Phần | Trạng thái | Ở đâu |
| --- | --- | --- |
| Sáu skill (bảng dưới), mỗi skill có mô tả "Use when" | đã có | [`skills/`](skills) |
| Mục plugin marketplace cho Claude Code | đã có (v0.2.0) | [`.claude-plugin/`](.claude-plugin) |
| Bộ cài cho Claude Code, Cursor, Codex và Gemini CLI | đã có | [`tools/install.mjs`](tools/install.mjs), [docs/INSTALL.md](docs/INSTALL.md) |
| Skill của kit giống hệt bản ở kit gốc; CI báo lỗi khi lệch | đã có | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) |
| Đánh giá kích hoạt (40 prompt, bộ chấm) | một phần: bộ prompt và bộ chấm đã sẵn | [docs/ACTIVATION.md](docs/ACTIVATION.md), [`tools/score-activation.mjs`](tools/score-activation.mjs) |
| Số đo tiết kiệm token | dự kiến | [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) |

Skill của kit cần chính kit đó (registry ghim + `tools/opensilk.mjs`); `opensilk-start` sẽ lấy kit về khi anh em đồng ý.

<!-- [2026-12-08 12:03 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 6: skill kèm "dùng khi" + ví dụ -->
## Skill, và khi nào dùng

| Skill | Dùng khi anh em cần | Nguồn gốc |
| --- | --- | --- |
| [`opensilk-start`](skills/opensilk-start/SKILL.md) | bất kỳ ứng dụng doanh nghiệp nào; chọn đúng kit và lấy kit về | repo này |
| [`opensilk-init`](skills/opensilk-init/SKILL.md) | ứng dụng hay module trên lõi: POS, kho, công cụ nội bộ | [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) |
| [`opensilk-crm`](skills/opensilk-crm/SKILL.md) | CRM, dữ liệu khách hàng, hộp thư chung | [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) |
| [`opensilk-accounting`](skills/opensilk-accounting/SKILL.md) | kế toán, hoặc ghi sổ POS / shop / CRM vào sổ cái | [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) |
| [`opensilk-erp`](skills/opensilk-erp/SKILL.md) | bán hàng, mua hàng, kho, kế toán và khách hàng cùng lúc | [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) |
| [`opensilk-geo`](skills/opensilk-geo/SKILL.md) | công bố, fork hay đổi tên một repo / skill xây trên OpenSilk để công cụ tìm kiếm và AI tìm thấy, ghi nhận đúng ([chuẩn GEO](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/GEO.vi.md)) <!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 --> | [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) |

Chưa chắc có cần làm hẳn một ứng dụng? Bắt đầu với [AgentLess](https://github.com/hoanganh8389/agentless-skill), một skill nhỏ ở repo riêng, chọn đường đơn giản nhất mà an toàn: không viết mã, công cụ hay ứng dụng sẵn có, dùng lại một hàm, hoặc framework như OpenSilk khi thật sự cần. <!-- [2026-12-12 10:19 PM Johnny Chu - Chu Hoàng Anh] AGENTLESS -->

Ví dụ prompt:

- `opensilk-crm`: *"Dùng skill opensilk-crm làm CRM cho chúng tôi. Khách nhắn qua Zalo và gọi điện. Lập kế hoạch trước và hỏi trước khi sửa gì."*
- `opensilk-accounting`: *"Dùng skill opensilk-accounting ghi sổ đơn bán online và hàng trả lại. Chỉ báo xong khi bộ kiểm của lõi kế toán ra PASS."*

Skill bắt đầu từ thứ anh em đang có, mỗi skill một repo riêng:

| Skill | Dùng khi… | Cài |
| --- | --- | --- |
| [Clone Everything](https://github.com/hoanganh8389/clone-everything) | anh em có một trang tài liệu nghiệp vụ và muốn ra một app đơn giản | `npx skills add hoanganh8389/clone-everything` |
| [Excel to Anything](https://github.com/hoanganh8389/excel-to-anything) | quy trình đang nằm trong một file Excel | `npx skills add hoanganh8389/excel-to-anything` |
| [Screenshot to Anything](https://github.com/hoanganh8389/screenshot-to-anything) | anh em chỉ có ảnh chụp phần mềm đang dùng | `npx skills add hoanganh8389/screenshot-to-anything` |

<!-- opensilk:ecosystem:start -->
## Hệ sinh thái Open Backend

| Repo | Vai trò | Giảm việc gì |
| --- | --- | --- |
| **opensilk-skills** (repo này) | Danh mục Agent Skills và plugin marketplace cho Claude Code | Less Rewriting |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Bằng chứng: benchmark token và chi phí tái lập được | Less Rediscovery |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Phân phối: tuyên bố giá trị, từ khoá, audit SEO | Less Rewriting |
| [open-agent](https://github.com/hoanganh8389/open-agent) | Cầu nối mỏng cho agent AI: danh tính trên máy và biên nhận có chữ ký, không tài khoản, không gửi dữ liệu (thử nghiệm) | Less Rewriting |
| [awesome-ke-toan](https://github.com/hoanganh8389/awesome-ke-toan) | AI skill cho kế toán Việt Nam (trọng tâm bán lẻ), có kiểm thử và bằng chứng | — |
| [awesome-kill-saas](https://github.com/hoanganh8389/awesome-kill-saas) | Danh sách chạy được: phần mềm mã nguồn mở thay thế và công thức để tự làm chủ một quy trình SaaS | Less Rediscovery |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Bắt đầu ở đây: skill + lõi ghim + công cụ `plan/fetch/verify` | Less Rebuilding |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: bán hàng, mua hàng, kho, kế toán, khách hàng | Less Rebuilding |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Phần mềm kế toán, hoặc ghi sổ mọi ứng dụng vào sổ cái thật | Less Rediscovery |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: một contact_id xuyên kênh, hộp thư | Less Rebuilding |
| [clone-everything](https://github.com/hoanganh8389/clone-everything) | Một tài liệu nghiệp vụ → một ứng dụng trong 10 phút | Less Rebuilding |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | Một file Excel → một ứng dụng chạy được | Less Rediscovery |
| [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything) | Ảnh chụp phần mềm đang thuê → ứng dụng của bạn | Less Rebuilding |
| [html-to-anything](https://github.com/hoanganh8389/html-to-anything) | Link artifact Claude → trang web nhớ dữ liệu, gửi được bạn bè | Less Rewriting |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | Ứng dụng bạn đã làm cùng AI → bằng chứng sẵn sàng đưa vào sử dụng | Less Rebuilding |
| [agentless-skill](https://github.com/hoanganh8389/agentless-skill) | Skill ra quyết định: chọn đường đơn giản mà an toàn trước, cần mới dùng Open Backend (thử nghiệm) | — |
| [open-backend](https://github.com/hoanganh8389/open-backend) | Open Backend: backend tự host được cho lập trình viên và AI Agent, kèm business framework cho phần mềm liên thông kế toán (`@bizcity/*`) | Less Rebuilding |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Lõi kế toán (Việt Nam, sổ kép) | Less Rediscovery |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Khung khách hàng (CRM web) | Less Rediscovery |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | POS bán lẻ cho chuỗi cửa hàng (đã có khung API, máy tính giá; màn bán hàng dự kiến) | Less Rediscovery |
| [open-ba](https://github.com/hoanganh8389/open-ba) | Open BA: thư viện BA mã nguồn mở (bản đồ nghiệp vụ, playbook, tra Silk, scoreboard hằng ngày) | Less Rediscovery |
| [tracking-open-library](https://github.com/hoanganh8389/tracking-open-library) | Website Open BA: plugin WordPress cho bizcity.vn (nhận chỉ đọc, đồng bộ có kiểm, API cho agent) | Less Rewriting |
| [opensilk-pilot](https://github.com/hoanganh8389/opensilk-pilot) | Pilot: điều chuyển hàng giữa hai cửa hàng, dựng bằng Business App Starter | Less Rebuilding |

_Càng nhiều dự án. Càng nhiều Silk. Càng nhiều kinh nghiệm để kế thừa._
<!-- opensilk:ecosystem:end -->

## Tham khảo

### Các cách cài khác

```bash
npx skills add hoanganh8389/opensilk-skills                          # cả bộ skill
npx skills add hoanganh8389/opensilk-skills --list                   # chỉ liệt kê
```

Từ bản clone (Node ≥ 22.12):

```bash
git clone https://github.com/hoanganh8389/opensilk-skills.git
node opensilk-skills/tools/install.mjs --agent claude --project ./my-app    # .claude/skills
node opensilk-skills/tools/install.mjs --agent cursor --project ./my-app    # .cursor/rules/*.mdc
node opensilk-skills/tools/install.mjs --agent codex  --project ./my-app    # mục trong AGENTS.md + .agents/skills
node opensilk-skills/tools/install.mjs --agent gemini --project ./my-app    # mục trong GEMINI.md + .agents/skills
```

Trong Claude Code, skill có tên `/opensilk-skills:opensilk-start` và tự nạp khi yêu cầu khớp. Thêm `--kits <thư mục>` nếu các repo opensilk-*-kit đã clone ở đó, để skill trỏ đúng đường dẫn kit. `--dry-run` xem trước. Chi tiết: [docs/INSTALL.md](docs/INSTALL.md).

Skill của kit là bản sao y hệt bản trong kit gốc; CI báo lỗi khi lệch.

### Có thật sự tiết kiệm token không?

Đó là mục tiêu; phương pháp và các lượt chạy công khai tại [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

## Giấy phép

[MIT](LICENSE). Các nguồn mà kit ghim có giấy phép riêng (open-silk, open-ketoan, open-cake: GPL-2.0-or-later).

<!-- opensilk:footer:start -->
---

## [Bỏ SaaS chỉ trong 10 phút](https://github.com/hoanganh8389/awesome-kill-saas)

**90% đã xong, nếu bạn muốn.**

Bỏ một SaaS. Làm chủ doanh nghiệp của bạn.

- **Sở hữu khách hàng** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Sở hữu bán hàng** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Sở hữu số liệu** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Sở hữu công nghệ** — [Open Backend](https://github.com/hoanganh8389/open-backend).

Bắt đầu với 90% đã làm sẵn. Hướng tới giảm đến 90% token AI.

Công cụ của chiến dịch: [Clone Everything](https://github.com/hoanganh8389/clone-everything) · [Excel to Anything](https://github.com/hoanganh8389/excel-to-anything) · [Screenshot to Anything](https://github.com/hoanganh8389/screenshot-to-anything) · [HTML to Anything](https://github.com/hoanganh8389/html-to-anything) · [AgentLess](https://github.com/hoanganh8389/agentless-skill).

**[Powered by Open Backend](https://github.com/hoanganh8389/open-backend).**

⭐ [Star Open Backend trên GitHub](https://github.com/hoanganh8389/open-backend) · [Báo lỗi](https://github.com/hoanganh8389/opensilk-skills/issues) — Được xây dựng công khai bởi nhóm Open Backend.
<!-- opensilk:footer:end -->

<!-- opensilk:contact:start -->
**Liên hệ:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
