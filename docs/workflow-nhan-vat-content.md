# Workflow: viết và kiểm trang nhân vật

> **Khuôn chính thức (chốt 2026-12-17)** cho mọi trang nhân vật viết mới hoặc viết lại, kể cả các nhóm sau của ERA 2 và các ERA sau.
> Khuôn cũ (chấm sao, tách "01 — 3 Gốc" và "02 — 3 Độc", "3 Góc nhìn sâu") **không dùng nữa**. Nhiều trang trong `src/nhan-vat/` chưa viết lại và vẫn còn khuôn cũ: không lấy chúng làm mẫu.
> Trang bài học (`src/bai-hoc/`) có khuôn riêng, file này không áp dụng.

Lý do: người đọc cần hiểu nhân vật, hiểu bối cảnh và rút được bài học cho mình. Khuôn cũ bắt đầu từ chấm điểm và bắt điền đủ định mức, nên với nhân vật ít sử liệu dễ phải độn chữ hoặc đoán.

---

## Bản mẫu

| File | Dùng làm mẫu khi |
|---|---|
| `src/nhan-vat/hai-ba-trung.html` | **Mẫu chính.** Copy cấu trúc HTML từ file này |
| `src/nhan-vat/ba-trieu.html` | Nhân vật rất ít sử liệu, nhiều truyền thuyết |
| `src/nhan-vat/trieu-da.html` | Nhân vật gây tranh luận, có hai phía |
| `src/nhan-vat/ngo-quyen.html` | Nhân vật có trận đánh lớn |
| `src/nhan-vat/an-duong-vuong.html` | Nhân vật mà sử và truyền thuyết quyện vào nhau |

## Cấu trúc

```
HERO
├── Tên + một dòng phụ đề nêu đúng cái lõi của đời nhân vật
├── Tagline 1–2 câu
└── Chân dung lịch sử: 2 đoạn

01 — CÂU CHUYỆN            dòng thời gian 5–8 mốc, kể thành chuyện
02 — BỐI CẢNH              3 khối: trước nhân vật · quanh nhân vật · cách đọc của trang
03 — 3 GỐC & 3 ĐỘC         gộp một mục, không chấm sao; mỗi mục ghi "Mức bằng chứng"
04 — BÀI HỌC CHO MÌNH      "Ba điều có thể mang về", mỗi bài có ô "Hỏi mình"
05 — GHI CHÚ SỬ LIỆU       "Điều sử chép, điều sử không chép": sự kiện · truyền thuyết · lời bàn
06 — XEM THÊM              >= 3 liên kết
```

## Cách viết

1. **Kể trước, nguồn sau.** Mục 01 đọc như một câu chuyện. Chi tiết về nguồn dồn xuống mục 05.
2. **Để sử liệu nói bằng câu đắt nhất của nó.** Trích nguyên văn những câu có sức nặng (ví dụ "Quân chúng cũng cho vua là đàn bà..."), kèm nguồn và số trang.
3. **Truyền thuyết thì nói là truyền thuyết** ("tương truyền", "người đời sau kể"), không viết như sự kiện.
4. **Lời bàn thì nêu tên người bàn.** Phụ chú của nhà biên tập hiện đại không phải lời sử.
5. **Được phép ghi "chưa đủ sử liệu"** thay vì điền cho đủ định mức.
6. **Bài học rút từ chính nhân vật** và gắn với đời sống người đọc, đánh dấu rõ là cách đọc của người viết.
7. **Không làm khối "Nguồn lệch" / "Nguồn mâu thuẫn"** (lệch năm, lỗi in, ngờ vị trí địa danh). Các chỗ lệch ghi ở bảng sử liệu trong `docs/`. Nếu chỗ lệch ảnh hưởng tới cốt truyện thì nói bằng một câu ngay trong mạch kể.
8. **"Hỏi mình" ẩn mặc định**, chỉ chứa câu hỏi:

```html
<details class="bg-white p-4 rounded-lg border border-[#e7e5e4] text-sm text-[#57534e] leading-relaxed">
  <summary class="cursor-pointer font-bold text-[#9b1c1c] select-none">Hỏi mình</summary>
  <p class="mt-2">Câu hỏi để người đọc đối chiếu với đời mình?</p>
</details>
```

## Quy trình cho mỗi nhóm nhân vật

1. **Lập bảng sử liệu chuẩn** cho nhóm (`docs/su-lieu-chuan-*.md`): đọc nguồn, ghi dữ kiện, lớp nguồn, số trang. Đọc cả các kỷ khác có chép cùng sự kiện, không chỉ kỷ của nhân vật.
2. **Trình bảng cho người dùng duyệt** trước khi viết.
3. **Viết lại cả trang theo khuôn trên**, không chỉ vá câu sai trên trang cũ. Câu trích từ lớp chữ OCR phải đối chiếu ảnh trang in.
4. **Kiểm:** `npm run build`, `node scripts/check-content-quality.js <file>`, và so các mục 01–06 với bản mẫu. Script cho 8/8 với cả khuôn cũ, nên **8/8 không chứng minh trang đã đúng khuôn**.
5. **Cho reviewer rà** sử liệu và mâu thuẫn với các trang liên quan, sửa theo kết quả.
6. **Người dùng đọc duyệt.** Commit và push chỉ sau khi người dùng đồng ý.
