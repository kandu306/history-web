# Khuôn chính thức cho trang bài học

> Chốt ngày 2026-12-18. Trang mẫu: `src/bai-hoc/1000-nam-bac-thuoc.html`.
> Trang nhân vật dùng khuôn riêng: `docs/workflow-nhan-vat-content.md`.
> `nha-nuoc-au-lac.html` và các bài viết trước ngày này KHÔNG phải mẫu.

## 1. Bố cục (đúng 4 mục)

| Phần | Nội dung | Thành phần |
|---|---|---|
| Hero | Nhãn bài, mốc thời gian, số phút đọc, tiêu đề, phụ đề, một đoạn dẫn, khối **Tóm tắt** | Họa tiết lục giác, khối nền tối |
| 01 — Chuyện gì đã xảy ra | Kể theo thời gian, 5–6 chặng | Timeline trong khung: mốc ở cột trái |
| 02 — Vì sao lại như vậy | Đúng 3 câu hỏi, mỗi câu có ví dụ | 3 thẻ đánh số |
| 03 — Mang về cho mình | 1 bài học, 1 câu "Hỏi mình" | Khung bài học, "Hỏi mình" trong `<details>` đóng; khối tối để khép bài |
| 04 — Đọc tiếp | Link bài trước, bài sau, nhân vật | Nút link; dưới cùng một dòng nhỏ ghi nguồn |

Độ rộng `max-w-4xl` như trang nhân vật.

## 2. Giọng văn

- **Kể chuyện, không liệt kê.** Đoạn sau nối vào đoạn trước (bằng người, bằng nguyên nhân, bằng một điều còn dang dở).
- Câu dài ngắn xen nhau. Tránh chuỗi câu cụt kiểu "Ông đánh. Ông thua. Ông chết."
- Có người và cảnh cụ thể, lấy từ nguồn đã đối chiếu. Không tự đặt chi tiết để văn hay hơn.
- Dài khoảng 6 phút đọc.

## 3. Không đưa vào

- Nguồn mâu thuẫn, nguồn lệch, "sách khác chép khác".
- Mục "Dễ nhầm", "Sử kể và đất nói", nhãn màu phân loại bằng chứng.
- Kể lại cùng một chuyện ở hai mục.
- Câu trích không có trong nguồn, số liệu không có nguồn.

Truyền thuyết: thêm "tương truyền" ngay trong câu. Chi tiết đối chiếu để ở `docs/su-lieu-chuan-*.md`.

## 4. Quy trình

1. Đối chiếu sử liệu, lập bảng trong `docs/`, trình duyệt.
2. Viết theo khuôn trên.
3. `npm run build`, **mở trang lên xem** (chụp màn hình) trước khi đưa người dùng đọc.
4. Reviewer đối chiếu với nguồn, sửa.
5. Người dùng đọc; commit và push chỉ khi được đồng ý.
