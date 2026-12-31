// =============================================================
//  ban-do-data.js — Dữ liệu Bản Đồ Khái Niệm
//  Cách cập nhật:
//    • Thêm triều đại mới: thêm key vào DATABASE
//    • Thêm bài học: thêm vào mảng lessons[]
//    • Thêm nhân vật: thêm vào mảng figures[]
//    • Thêm node trên map: thêm vào NODES_CONFIG và DATABASE
// =============================================================

// ─── NODE CONFIG: thứ tự và nội dung các node trên Flow Map ───
const NODES_CONFIG = [
  {
    id: "vl",
    tagLabel: "Dựng Nước", tagColor: "#b45309",
    period: "Thế kỷ 7-6 TCN",
    title: "Nhà nước Văn Lang",
    subtitle: "Hùng Vương, Lạc hầu, Lạc tướng (theo sử truyền thống)"
  },
  {
    id: "al",
    tagLabel: "Thục Phán lập thành", tagColor: "#b45309",
    period: "257–179 TCN",
    title: "Nhà nước Âu Lạc",
    subtitle: "Thành Cổ Loa & bài học mất nước"
  },
  {
    id: "bt",
    tagLabel: "Thời kỳ Đề kháng", tagColor: "#9b1c1c",
    period: "179 TCN – 938 SCN",
    title: "1.000 Năm Bắc Thuộc",
    subtitle: "Mất rồi giành lại, nhiều lần"
  },
  {
    id: "nq",
    tagLabel: "Bạch Đằng vĩ đại", tagColor: "#b45309",
    period: "Năm 938 SCN",
    title: "Ngô Quyền — Bạch Đằng và sau đó",
    subtitle: "Khai quốc vương triều, đóng đô Cổ Loa"
  },
  {
    id: "l12",
    tagLabel: "Nội chiến cát cứ", tagColor: "#9b1c1c",
    period: "944–968 SCN",
    title: "Loạn 12 Sứ Quân",
    subtitle: "Nguy cơ mất nước & Bài học khoảng trống quyền lực"
  },
  {
    id: "dl",
    tagLabel: "Hoa Lư lập hoàng đế", tagColor: "#b45309",
    period: "968–979 SCN",
    title: "Nhà Đinh — Đinh Bộ Lĩnh",
    subtitle: "Sự thống nhất Hoa Lư & Sáng lập Đại Cồ Việt"
  },
  {
    id: "ntl",
    tagLabel: "Lê Hoàn phá Tống", tagColor: "#b45309",
    period: "980–1009 SCN",
    title: "Nhà Tiền Lê — Lê Đại Hành",
    subtitle: "Chuyển giao quyền lực Dương Vân Nga & Ngoại giao khôn ngoan"
  },
  {
    id: "ly",
    tagLabel: "Thể chế hóa tối cao", tagColor: "#9b1c1c",
    period: "1009–1225 SCN",
    title: "Nhà Lý — Thăng Long thịnh trị",
    subtitle: "Dời đô Thăng Long, ban Hình Thư & dựng Văn Miếu"
  },
  {
    id: "nha_tran",
    tagLabel: "Hào Khí Đông A", tagColor: "#9b1c1c",
    period: "1225–1400 SCN",
    title: "Nhà Trần — 3 Lần Phá Mông Cổ",
    subtitle: "Vườn không nhà trống & Trần Hưng Đạo bất khuất"
  },
  {
    id: "nha_ho",
    tagLabel: "Cải cách vượt thời đại", tagColor: "#9b1c1c",
    period: "1400–1407 SCN",
    title: "Nhà Hồ — Sụp Đổ Vì Mất Lòng Dân",
    subtitle: "Tiền giấy, hạn điền, sổ hộ — thua quân Minh năm 1407"
  },
  {
    id: "nha_hau_tran",
    tagLabel: "Kháng chiến bi tráng", tagColor: "#7a1f1f",
    period: "1407–1414 SCN",
    title: "Nhà Hậu Trần — Hai Đời Vua Đánh Quân Minh",
    subtitle: "Thắng Bô Cô · Giết công thần · Đánh đến năm 1414"
  },
  {
    id: "nha_hau_le",
    tagLabel: "Khai quốc", tagColor: "#166534",
    period: "1428 SCN – ...",
    title: "Nhà Hậu Lê — Triều Đại Dài Nhất",
    subtitle: "Lam Sơn khởi nghĩa & Bình Ngô Đại Cáo"
  },
  {
    id: "nha_mac",
    tagLabel: "Nam-Bắc triều", tagColor: "#92400e",
    period: "1527–1592 SCN",
    title: "Nhà Mạc — Bị Lịch Sử Đánh Giá Thiếu Công Bằng",
    subtitle: "Ngư dân lên ngôi · Thịnh trị thực sự · Nhượng danh giữ thực"
  },
  {
    id: "trinh_nguyen",
    tagLabel: "Đất nước chia đôi", tagColor: "#44403c",
    period: "1533–1786 SCN",
    title: "Trịnh–Nguyễn Phân Tranh",
    subtitle: "Đàng Ngoài · Đàng Trong · Sông Gianh ranh giới"
  },
  {
    id: "nha_tay_son",
    tagLabel: "Bão lốc Tây Sơn", tagColor: "#9b1c1c",
    period: "1771–1802 SCN",
    title: "Nhà Tây Sơn — Xóa Bỏ Ranh Giới Trịnh - Nguyễn",
    subtitle: "Đại phá 5 vạn quân Xiêm & 29 vạn quân Thanh · Canh tân Nôm học"
  },
  {
    id: "nha_nguyen",
    tagLabel: "Triều Đại Cuối — Pháp Xâm Lược & Kháng Chiến", tagColor: "#7f1d1d",
    period: "1802–1945 SCN",
    title: "Nhà Nguyễn — Triều Đại Cuối Cùng",
    subtitle: "Thống nhất lãnh thổ · Kháng Pháp · Cần Vương · Đông Du · Tháng Tám 1945"
  },
  {
    id: "khang_chien",
    tagLabel: "Chương 1 — Bảo vệ Chính quyền non trẻ", tagColor: "#0f766e",
    period: "09/1945 – 02/1947",
    title: "Kháng Chiến Chống Pháp — Chương 1",
    subtitle: "Tuần lễ Vàng · Nam Bộ KC · Hòa Tưởng · Tổng tuyển cử · Hiệp định · 60 ngày đêm"
  },
  {
    id: "khang_chien_c2",
    tagLabel: "Chương 2 — Chủ lực Trưởng thành", tagColor: "#0f766e",
    period: "10/1947 – 10/1950",
    title: "Kháng Chiến Chống Pháp — Chương 2",
    subtitle: "Việt Bắc 1947 → Đại đoàn 308 → Biên giới 1950 — Giành thế chủ động"
  },
  {
    id: "khang_chien_c3",
    tagLabel: "Chương 3 — Quyết chiến chiến lược", tagColor: "#9b1c1c",
    period: "11/1950 — 07/1954",
    title: "Kháng Chiến Chống Pháp — Chương 3",
    subtitle: "Kế hoạch Navarre → Đông Xuân 1953–54 → Điện Biên Phủ → Hiệp định Genève"
  },
  {
    id: "khang_my_c1",
    tagLabel: "Đại Thắng 30/04/1975", tagColor: "#7f1d1d",
    period: "1954 — 30/04/1975",
    title: "Kháng Chiến Chống Mỹ (1954–1975)",
    subtitle: "21 năm — 5 giai đoạn — Đường TS 559 → Ấp Bắc → Mậu Thân → ĐBP trên không → 30/04/1975"
  }
];

// ─── SVG LINES: kết nối các node theo thứ tự ───
const LINES_CONFIG = [
  { id: "line-vl-al",  x1: "50%", y1: "60",   x2: "50%", y2: "120"  },
  { id: "line-al-bt",  x1: "50%", y1: "170",  x2: "50%", y2: "230"  },
  { id: "line-bt-nq",  x1: "50%", y1: "280",  x2: "50%", y2: "340"  },
  { id: "line-nq-l12", x1: "50%", y1: "390",  x2: "50%", y2: "450"  },
  { id: "line-l12-dl", x1: "50%", y1: "500",  x2: "50%", y2: "560"  },
  { id: "line-dl-ntl", x1: "50%", y1: "610",  x2: "50%", y2: "670"  },
  { id: "line-ntl-ly", x1: "50%", y1: "720",  x2: "50%", y2: "780"  },
  { id: "line-ly-tran",   x1: "50%", y1: "830",  x2: "50%", y2: "890"  },
  { id: "line-tran-ho",   x1: "50%", y1: "940",  x2: "50%", y2: "1000" },
  { id: "line-ho-haule",  x1: "50%", y1: "1050", x2: "50%", y2: "1110" },
  { id: "line-haule-mac", x1: "50%", y1: "1160", x2: "50%", y2: "1220" },
  { id: "line-mac-trinh", x1: "50%", y1: "1270", x2: "50%", y2: "1330" },
  { id: "line-trinh-tayson", x1: "50%", y1: "1380", x2: "50%", y2: "1440" },
  { id: "line-tayson-nguyen", x1: "50%", y1: "1490", x2: "50%", y2: "1550" },
  { id: "line-nguyen-khangchien", x1: "50%", y1: "1600", x2: "50%", y2: "1660" },
  { id: "line-khangchien-c2",     x1: "50%", y1: "1710", x2: "50%", y2: "1770" },
  { id: "line-c2-c3",             x1: "50%", y1: "1820", x2: "50%", y2: "1880" },
  { id: "line-c3-khangmy",        x1: "50%", y1: "1930", x2: "50%", y2: "1990" },
  { id: "line-khangmy-c2",        x1: "50%", y1: "2040", x2: "50%", y2: "2100" },
  { id: "line-c2-c3my",           x1: "50%", y1: "2150", x2: "50%", y2: "2210" },
  { id: "line-c3my-c4",           x1: "50%", y1: "2260", x2: "50%", y2: "2320" },
  { id: "line-c4-c5",             x1: "50%", y1: "2370", x2: "50%", y2: "2430" }
];

// ─── PATTERNS: các quy luật lịch sử ───
const PATTERNS_CONFIG = [
  {
    id: "pt1",
    label: "Pattern 1",
    title: "Thiên thời + Nhân hòa",
    desc: "Một nghìn năm Bắc thuộc không phải một đêm dài cả xứ nằm im chờ sáng. Từ Hai Bà Trưng, Bà Triệu, Lý Bí, Mai Thúc Loan, Phùng Hưng đến họ Khúc và Dương Đình Nghệ, người ta đứng dậy, bị xô ngã, rồi lại đứng dậy. Không lần nào mất trắng, vì mỗi lần đều gửi lại cho người sau một thứ gì đó: một tấm gương, một cái tên nước, một nếp làm việc. Đến Ngô Quyền năm 938 thì cái vòng ấy mới đứt.",
    span: 1  // CSS grid span (1 = normal, 2 = full width)
  },
  {
    id: "pt2",
    label: "Pattern 2",
    title: "Khoảng trống quyền lực",
    desc: "Khi lãnh đạo tối cao qua đời đột ngột mà chưa thiết lập thể chế vững chắc sẽ dẫn đến thảm họa cát cứ chia cắt (Ngô Quyền, Đinh Bộ Lĩnh).",
    span: 1
  },
  {
    id: "pt3",
    label: "Pattern 3",
    title: "Trả rẻ giữ đắt",
    desc: "Phương châm ngoại giao sinh tồn của nước nhỏ: Chấp nhận triều cống giữ hòa khí và hạ mình danh nghĩa, nhưng kiên định giữ tự trị nội bộ thực chất.",
    span: 1
  },
  {
    id: "pt4",
    label: "Pattern 4",
    title: "Trận Bạch Đằng lặp lại",
    desc: "Đóng cọc ở sông Bạch Đằng là cách đánh được dùng lại nhiều lần: Ngô Quyền 938, Lê Hoàn 981 và Trần Hưng Đạo 1288.",
    span: 1
  },
  {
    id: "pt5",
    label: "Pattern 5",
    title: "Uy vũ cá nhân chuyển sang Thể chế hóa",
    desc: "Sự phát triển từ cai trị phụ thuộc vào sức mạnh của một anh hùng cụ thể sang việc vận hành bằng luật pháp, giáo dục và di sản ổn định bền vững lâu dài (Hình thư và Văn miếu nhà Lý).",
    span: 2
  },
  {
    id: "pt6",
    label: "Pattern 6",
    title: "Chiến tranh nhân dân vs Quân chính quy",
    desc: "Nhà Trần 3 lần đánh bại Mông Cổ bằng 'vườn không nhà trống' — bỏ kinh đô tiêu hao địch, rồi phản công khi chúng kiệt sức. Chiến thuật lặp lại trong kháng Pháp và kháng Mỹ — gene chiến lược được di truyền qua các thế hệ.",
    span: 2
  },
  {
    id: "pt7",
    label: "Pattern 7",
    title: "Bẫy cầu viện ngoại lực",
    desc: "Lê Chiêu Thống rước 20 vạn quân Thanh → mất nhà Lê vĩnh viễn. Phan Bội Châu dựa Nhật → Đông Du tan rã khi Nhật thỏa thuận với Pháp (1908–1909). Ngoại lực chỉ hành động khi họ có lợi ích, không phải vì nghĩa với người cầu viện.",
    span: 2
  },
  {
    id: "pt8",
    label: "Pattern 8",
    title: "Canh tân hay Bảo thủ — Ngưỡng cửa sinh tử",
    desc: "Năm 1868 Nhật bắt đầu Minh Trị Duy Tân → cường quốc. Ở Việt Nam, 1861–1871, Nguyễn Trường Tộ gửi nhiều bản điều trần canh tân, phần lớn không được thực hiện; đến 1883–1884 phải nhận bảo hộ. Đặt cạnh nhau là một cách đọc, không phải một nguyên nhân duy nhất.",
    span: 2
  },
  {
    id: "pt9",
    label: "Pattern 9",
    title: "Thức tỉnh dân tộc — Từ dưới lên",
    desc: "Khi triều đình mất dần quyền, nhiều lớp người tự tìm đường: Yên Thế, Đông du, Duy Tân, Quốc dân Đảng, rồi Đảng Cộng sản và Việt Minh. Phần lớn thất bại trước khi Việt Minh giành chính quyền tháng Tám 1945.",
    span: 2
  },
  {
    id: "pt10",
    label: "Pattern 10",
    title: "Crowdfunding by Trust — Huy động nguồn lực bằng tín nhiệm",
    desc: "Tuần lễ Vàng 09/1945: Ngân khố rỗng tuếch, Ngân hàng Đông Dương phong tỏa tài chính. Chỉ bằng tín nhiệm 30 năm của Hồ Chí Minh và tính minh bạch về vấn đề, nhân dân tự nguyện quyên 370 kg vàng trong 7 ngày. Gia đình Trịnh Văn Bô đơn lẻ đóng 5.147 lượng. Pattern: Tín nhiệm phải được xây dựng trước khi cần dùng — không thể tạo ra trong lúc khủng hoảng.",
    span: 2
  }
];

// ─── DATABASE: chi tiết mỗi node khi click ───
const DATABASE = {
  vl: {
    category: "Thời kỳ Dựng Nước",
    title: "Nhà nước Văn Lang",
    period: "Thế kỷ 7–6 TCN",
    desc: "Văn Lang là nhà nước sơ khai đầu tiên của người Việt cổ. Theo ĐVSKTT, năm Nhâm Tuất (2879 TCN) là năm Kinh Dương Vương lên ngôi, quốc hiệu Xích Quỷ; phần Hồng Bàng trong sách có gốc từ dã sử và truyền thuyết. Theo sử truyền thống, quốc hiệu Văn Lang gắn với Hùng Vương. Giới sử học hiện đại thường đặt sự hình thành nhà nước vào khoảng thế kỷ 7–6 TCN, dựa trên tư liệu khảo cổ học văn hóa Đông Sơn. ĐVSKTT chép nước chia làm 15 bộ; tướng văn gọi là Lạc hầu, tướng võ gọi là Lạc tướng.",
    lessons: [
      { name: "Bài 1: Nhà nước Văn Lang", url: "bai-hoc/nha-nuoc-van-lang.html" }
    ],
    figures: [
      { name: "Vua Hùng (Huyền thoại)", url: "#" }
    ],
    lineConnections: ["line-vl-al"]
  },

  al: {
    category: "Kế thừa & Chuyển tiếp",
    title: "Nhà nước Âu Lạc",
    period: "257–179 TCN",
    desc: "Sử truyền thống (ĐVSKTT và Giao Châu ngoại vực ký, qua trích dẫn) chép việc Thục Phán đánh Hùng Vương và lập Âu Lạc; theo ĐVSKTT, năm Giáp Thìn (257 TCN) ông xưng An Dương Vương. Theo một giả thuyết hiện đại, ông là thủ lĩnh người Âu Việt và tên Âu Lạc ghép từ Âu Việt và Lạc Việt. ĐVSKTT mô tả thành Cổ Loa xoáy tròn như hình ốc. Âu Lạc bị Nam Việt của Triệu Đà thôn tính (site dùng mốc 179 TCN; ĐVSKTT tính Thục kỷ 257–208 TCN). Giao Châu ngoại vực ký chép con trai Triệu Đà sang Âu Lạc, lấy Mỵ Châu rồi làm hỏng hoặc lấy mất nỏ; Rùa Vàng và nỏ thần là truyền thuyết.",
    lessons: [
      { name: "Bài 2: Nhà nước Âu Lạc", url: "bai-hoc/nha-nuoc-au-lac.html" }
    ],
    figures: [
      { name: "An Dương Vương", url: "nhan-vat/an-duong-vuong.html", role: "king" },
      { name: "Triệu Đà",       url: "nhan-vat/trieu-da.html",       role: "enemy" }
    ],
    lineConnections: ["line-vl-al", "line-al-bt"]
  },

  bt: {
    category: "Hơn 10 thế kỷ đề kháng",
    title: "1.000 Năm Bắc Thuộc",
    period: "179 TCN – 938 SCN",
    desc: "Giai đoạn bị các triều đại phong kiến Trung Hoa chiếm đóng và thực thi chính sách đồng hóa khốc liệt bằng chữ Hán, nho giáo và luật pháp quan liêu. Mặc dù tầng lớp quý tộc trên bị Hán hóa, nền văn hóa Việt cốt lõi vẫn được bảo tồn vững chắc nhờ pháo đài tự trị Làng xã (Phép vua thua lệ làng) kết hợp các cuộc khởi nghĩa liên tục tích lũy ký ức kháng cự.",
    lessons: [
      { name: "Bài 3: 1000 Năm Bắc Thuộc", url: "bai-hoc/1000-nam-bac-thuoc.html" }
    ],
    figures: [
      { name: "Lữ Gia",           url: "nhan-vat/lu-gia.html",           role: "official" },
      { name: "Hai Bà Trưng",    url: "nhan-vat/hai-ba-trung.html",    role: "king" },
      { name: "Sĩ Nhiếp",        url: "nhan-vat/si-nhiep.html",        role: "official" },
      { name: "Bà Triệu",         url: "nhan-vat/ba-trieu.html",         role: "king" },
      { name: "Lý Nam Đế",        url: "nhan-vat/ly-bi.html",            role: "king" },
      { name: "Triệu Quang Phục", url: "nhan-vat/trieu-quang-phuc.html", role: "king" },
      { name: "Lý Phật Tử",       url: "nhan-vat/ly-phat-tu.html",       role: "king" },
      { name: "Mai Thúc Loan",   url: "nhan-vat/mai-thuc-loan.html",   role: "king" },
      { name: "Phùng Hưng",      url: "nhan-vat/phung-hung.html",      role: "king" },
      { name: "Khúc Thừa Dụ",   url: "nhan-vat/khuc-thua-du.html",    role: "king" },
      { name: "Dương Đình Nghệ", url: "nhan-vat/duong-dinh-nghe.html", role: "king" }
    ],
    lineConnections: ["line-al-bt", "line-bt-nq"]
  },

  nq: {
    category: "Mốc giành lại",
    title: "Ngô Quyền — 938 SCN",
    period: "Năm 938 SCN",
    desc: "Ngô Quyền hạ sát phản tặc Kiều Công Tiễn và lập trận địa cọc gỗ bịt sắt trên sông Bạch Đằng dẹp tan quân Nam Hán xâm lược năm 938 SCN. Chiến thắng này khép lại thời Bắc thuộc. Ông dời đô về lại Cổ Loa xưng vương vĩ đại, tuy nhiên do băng hà sớm năm 944 nên chưa kịp thiết lập hệ thống thể chế vững chắc lâu dài.",
    lessons: [
      { name: "Bài 4: Ngô Quyền 938", url: "bai-hoc/ngo-quyen.html" }
    ],
    figures: [
      { name: "Ngô Quyền", url: "nhan-vat/ngo-quyen.html" },
      { name: "Dương Tam Kha", url: "nhan-vat/duong-tam-kha.html" },
      { name: "Ngô Xương Văn", url: "nhan-vat/ngo-xuong-van.html" }
    ],
    lineConnections: ["line-bt-nq", "line-nq-l12"]
  },

  l12: {
    category: "Hậu Ngô Quyền",
    title: "Loạn 12 Sứ Quân",
    period: "944–968 SCN",
    desc: "Sau cái chết của Ngô Quyền, đất nước xuất hiện khoảng trống quyền lực tối cao, dẫn đến các hào trưởng tự lập địa bàn chia cát cứ nội chiến đẫm máu suốt hơn 20 năm. Loạn sứ quân phản ánh điểm yếu chí mạng khi vương triều cai trị chỉ dựa trên uy vũ cá nhân của một người lãnh đạo mà thiếu đi cơ chế pháp trị hay thể chế hóa bộ máy kế vị.",
    lessons: [
      { name: "Bài 5: Loạn 12 Sứ Quân", url: "bai-hoc/loan-12-su-quan.html" }
    ],
    figures: [
      { name: "Đinh Bộ Lĩnh", url: "nhan-vat/dinh-bo-linh.html" }
    ],
    lineConnections: ["line-nq-l12", "line-l12-dl"]
  },

  dl: {
    category: "Thiết lập Hoàng quyền",
    title: "Nhà Đinh — Đinh Bộ Lĩnh",
    period: "968–979 SCN",
    desc: "Đinh Bộ Lĩnh bằng chiến lược liên minh hôn nhân và thu phục khéo léo đã dẹp tan 12 sứ quân, lập ra nhà Đinh năm 968 SCN tại vùng thung lũng hiểm trở Hoa Lư. Ông xưng Hoàng đế (ngang hàng Trung Hoa), đặt quốc hiệu Đại Cồ Việt, xác lập 3 nền móng độc lập vững chắc: danh hiệu tự lập, bộ máy quan lại phân cấp và ngoại giao triều cống khôn ngoan.",
    lessons: [
      { name: "Bài 6: Nhà Đinh", url: "bai-hoc/dinh-le.html" }
    ],
    figures: [
      { name: "Đinh Bộ Lĩnh", url: "nhan-vat/dinh-bo-linh.html" },
      { name: "Đinh Liễn", url: "nhan-vat/dinh-lien.html" },
      { name: "Nguyễn Bặc", url: "nhan-vat/nguyen-bac.html" }
    ],
    lineConnections: ["line-l12-dl", "line-dl-ntl"]
  },

  ntl: {
    category: "Ngoại giao Cương & Nhu",
    title: "Nhà Tiền Lê — Lê Đại Hành",
    period: "980–1009 SCN",
    desc: "Đinh Tiên Hoàng và Đinh Liễn bị giết năm 979, vua nối còn thơ, quân Tống sắp sang. Các tướng đề xướng tôn Thập đạo tướng quân Lê Hoàn, Thái hậu Dương thị sai lấy áo long cổn mặc cho ông. Ông đánh lui quân Tống năm 981 rồi giữ giao hảo, nhận tước phong. Sau khi ông mất, anh em tranh ngôi, và năm 1009 ngôi vua sang họ Lý.",
    lessons: [
      { name: "Bài 7: Nhà Tiền Lê", url: "bai-hoc/nha-tien-le.html" }
    ],
    figures: [
      { name: "Lê Hoàn",       url: "nhan-vat/le-hoan.html",       role: "king"  },
      { name: "Dương Vân Nga", url: "nhan-vat/duong-van-nga.html",  role: "queen" },
      { name: "Lê Long Đĩnh", url: "nhan-vat/le-long-dinh.html",   role: "king"  }
    ],
    lineConnections: ["line-dl-ntl", "line-ntl-ly"]
  },

  ly: {
    category: "Kỷ nguyên văn hiến",
    title: "Nhà Lý — Thời kỳ Thịnh Trị",
    period: "1009–1225 SCN",
    desc: "Nhà Lý dời đô về Thăng Long phát triển giao thương cởi mở, kết hợp văn hóa Phật giáo khoan hòa, tạo nên kỷ nguyên văn hiến hoàng kim. Triều đại này giải quyết triệt để tính bấp bênh của Đinh-Tiền Lê bằng cách 'thể chế hóa' đất nước: dời đô phát triển kinh tế (Lý Thái Tổ), ban Hình thư lập pháp (Lý Thái Tông, 1042), và xây dựng Văn Miếu (1070) đào tạo hiền tài bằng thực học, giúp vương triều tự vận hành ổn định lâu dài.",
    lessons: [
      { name: "Bài 8: Nhà Lý — Tổng quan", url: "bai-hoc/nha-ly-total.html" },
      { name: "Bài 9: Nhà Lý — Khai Quốc & Dời Đô", url: "bai-hoc/nha-ly-chap1.html" },
      { name: "Bài 10: Nhà Lý — Củng Cố & Mở Rộng", url: "bai-hoc/nha-ly-chap2.html" },
      { name: "Bài 11: Nhà Lý — Kháng Chiến Chống Tống", url: "bai-hoc/nha-ly-chap3.html" },
      { name: "Bài 12: Nhà Lý — Xây Dựng Văn Hóa & Thể Chế", url: "bai-hoc/nha-ly-chap4.html" },
      { name: "Bài 13: Nhà Lý — Suy Tàn & Chuyển Giao", url: "bai-hoc/nha-ly-chap5.html" },
      { name: "Sự kiện 1010: Dời Đô Về Thăng Long", url: "bai-hoc/doi-do-thang-long-1010.html" },
      { name: "Sự kiện 1028: Loạn Ba Vương", url: "bai-hoc/loan-ba-vuong-1028.html" },
      { name: "Sự kiện 1070: Lập Văn Miếu", url: "bai-hoc/lap-van-mieu-1070.html" },
      { name: "Sự kiện 1075: Đánh Thành Ung", url: "bai-hoc/danh-thanh-ung-1075.html" },
      { name: "Sự kiện 1077: Phòng Tuyến Như Nguyệt", url: "bai-hoc/phong-tuyen-nhu-nguyet-1077.html" },
      { name: "Sự kiện 1096: Vụ Án Hồ Dâm Đàm", url: "bai-hoc/vu-an-ho-dam-dam-1096.html" },
      { name: "Sự kiện 1209: Loạn Quách Bốc", url: "bai-hoc/loan-quach-boc-1209.html" },
      { name: "Sự kiện 1225: Chiêu Hoàng Nhường Ngôi", url: "bai-hoc/ly-chieu-hoang-nhuong-ngoi.html" }
    ],
    figures: [
      { name: "Lý Công Uẩn",         url: "nhan-vat/ly-cong-uan.html",        role: "king"     },
      { name: "Đào Cam Mộc",         url: "nhan-vat/dao-cam-moc.html",        role: "official" },
      { name: "Lưu Cơ",              url: "nhan-vat/luu-co.html",             role: "official" },
      { name: "Nguyễn Đạo Thanh",    url: "nhan-vat/nguyen-dao-thanh.html",   role: "official" },
      { name: "Lý Thái Tông",         url: "nhan-vat/ly-thai-tong.html",       role: "king"     },
      { name: "Lê Phụng Hiểu",        url: "nhan-vat/le-phung-hieu.html",      role: "official" },
      { name: "Lý Nhật Quang", url: "nhan-vat/ly-nhat-quang.html", role: "official" },
      { name: "Nùng Trí Cao",          url: "nhan-vat/nung-tri-cao.html",       role: "enemy"    },
      { name: "Thiền Sư Vạn Hạnh",   url: "nhan-vat/thien-su-van-hanh.html",  role: "advisor"  },
      { name: "Lý Thánh Tông",        url: "nhan-vat/ly-thanh-tong.html",      role: "king"     },
      { name: "Ỷ Lan",     url: "nhan-vat/hoang-hau-y-lan.html",    role: "queen"    },
      { name: "Lý Đạo Thành", url: "nhan-vat/ly-dao-thanh.html", role: "official" },
      { name: "Lý Nhân Tông",         url: "nhan-vat/ly-nhan-tong.html",       role: "king"     },
      { name: "Lê Văn Thịnh",         url: "nhan-vat/le-van-thinh.html",       role: "official" },
      { name: "Quách Quỳ (Nhà Tống)", url: "nhan-vat/quach-quy.html",          role: "enemy"    },
      { name: "Lý Thường Kiệt",       url: "nhan-vat/ly-thuong-kiet.html",     role: "official" },
      { name: "Tô Hiến Thành",        url: "nhan-vat/to-hien-thanh.html",      role: "official" },
      { name: "Lý Thần Tông",         url: "nhan-vat/ly-than-tong.html",       role: "king"     },
      { name: "Nguyễn Minh Không",    url: "nhan-vat/nguyen-minh-khong.html",  role: "advisor"  },
      { name: "Lý Anh Tông",          url: "nhan-vat/ly-anh-tong.html",        role: "king"     },
      { name: "Đỗ Anh Vũ", url: "nhan-vat/do-anh-vu.html", role: "official" },
      { name: "Dương Tự Minh", url: "nhan-vat/duong-tu-minh.html", role: "official" },
      { name: "Lý Cao Tông",          url: "nhan-vat/ly-cao-tong.html",        role: "king"     },
      { name: "Đàm Dĩ Mông", url: "nhan-vat/dam-di-mong.html", role: "official" },
      { name: "Lý Huệ Tông",          url: "nhan-vat/ly-hue-tong.html",        role: "king"     },
      { name: "Tô Trung Từ", url: "nhan-vat/to-trung-tu.html", role: "official" },
      { name: "Trần Tự Khánh", url: "nhan-vat/tran-tu-khanh.html", role: "official" },
      { name: "Đoàn Thượng", url: "nhan-vat/doan-thuong.html", role: "enemy" },
      { name: "Nguyễn Nộn", url: "nhan-vat/nguyen-non.html", role: "enemy" },
      { name: "Trần Thị Dung",      url: "nhan-vat/tran-thi-dung.html",       role: "queen"    },
      { name: "Lý Chiêu Hoàng",      url: "nhan-vat/ly-chieu-hoang.html",      role: "king"     }
    ],
    lineConnections: ["line-ntl-ly", "line-ly-tran"]
  },

  nha_tran: {
    category: "Triều Đại",
    title: "Nhà Trần",
    period: "1225 – 1400 SCN",
    desc: "Vương triều thành lập bởi bàn tay sắt của Thái sư Trần Thủ Độ — người thu xếp cuộc đổi ngôi năm 1225 bằng lễ nhường ngôi, không qua một trận đánh. Nhà Trần đối mặt ngay với bóng ma Mông Cổ và 3 lần đánh bại đế chế hùng mạnh nhất thế giới. Chiến thắng Đông Bộ Đầu (1258), Hàm Tử Quan và Bạch Đằng Giang (1288) là kỳ tích quân sự vĩ đại nhất Đại Việt.",
    lessons: [
      { name: "Nhà Trần - Khai Triều: Giữ Một Ngôi Vua Mới", url: "bai-hoc/nha-tran-chap1.html" },
      { name: "Nhà Trần - 3 Lần Kháng Chiến Chống Mông-Nguyên", url: "bai-hoc/nha-tran-chap2.html" },
      { name: "Nhà Trần - Thịnh Trị & Văn Hoá (1288–1341)", url: "bai-hoc/nha-tran-chap3.html" },
      { name: "Sự kiện 1225: Chiêu Hoàng Nhường Ngôi", url: "bai-hoc/ly-chieu-hoang-nhuong-ngoi.html" },
      { name: "Sự kiện 1237: Trần Liễu Nổi Quân", url: "bai-hoc/vu-doi-vo-tran-lieu.html" },
      { name: "Sự kiện 1258: Kháng Chiến Chống Mông Cổ Lần Đầu", url: "bai-hoc/khang-chien-chong-mong-co-1258.html" },
      { name: "Sự kiện 1285: Kháng Chiến Chống Nguyên Lần Hai", url: "bai-hoc/khang-chien-chong-nguyen-1285.html" },
      { name: "Sự kiện 1288: Trận Bạch Đằng", url: "bai-hoc/tran-bach-dang-1288.html" },
      { name: "Sự kiện 1299: Trần Nhân Tông lên Yên Tử", url: "bai-hoc/tran-nhan-tong-yen-tu.html" },
      { name: "Sự kiện 1301: Du Ngoạn Phương Nam", url: "bai-hoc/du-ngoan-phuong-nam.html" },
      { name: "Sự kiện 1307: Vụ Cướp Dâu Huyền Trân", url: "bai-hoc/cuop-dau-huyen-tran.html" },
      { name: "Sự kiện 1312: Đoàn Nhữ Hài Dụ Hàng Chiêm", url: "bai-hoc/doan-nhu-hai-du-hang.html" },
      { name: "Sự kiện 1328: Vụ Án Trần Quốc Chẩn", url: "bai-hoc/vu-an-tran-quoc-chan.html" },
      { name: "1341 · Kỷ Nguyên Sa Đọa & Thất Trảm Sớ", url: "bai-hoc/ky-nguyen-sa-doa-tran-du-tong.html" },
      { name: "1369 · Biến Cố Dương Nhật Lễ", url: "bai-hoc/bien-co-duong-nhat-le.html" },
      { name: "1370 · Sự Nhu Nhược Của Trần Nghệ Tông", url: "bai-hoc/su-nhu-nuoc-tran-nghe-tong.html" },
      { name: "1400 · Cú Chốt Hạ Của Hồ Quý Ly", url: "bai-hoc/cu-chot-ha-cua-ho-quy-ly.html" }
    ],
    figures: [
      { name: "Trần Thủ Độ",           url: "nhan-vat/tran-thu-do.html",          role: "official" },
      { name: "Trần Thừa", url: "nhan-vat/tran-thua.html", role: "official" },
      { name: "Trần Thái Tông",         url: "nhan-vat/tran-thai-tong.html",        role: "king"     },
      { name: "Lý Chiêu Hoàng",         url: "nhan-vat/ly-chieu-hoang.html",        role: "queen"    },
      { name: "Trần Thị Dung",          url: "nhan-vat/tran-thi-dung.html",         role: "official" },
      { name: "Trần Liễu",              url: "nhan-vat/tran-lieu.html",             role: "official" },
      { name: "Lê Phụ Trần",            url: "nhan-vat/le-phu-tran.html",           role: "official" },
      { name: "Trần Thánh Tông",        url: "nhan-vat/tran-thanh-tong.html",       role: "king"     },
      { name: "Lê Văn Hưu", url: "nhan-vat/le-van-huu.html", role: "official" },
      { name: "Trần Nhân Tông",         url: "nhan-vat/tran-nhan-tong.html",        role: "king"     },
      { name: "Trần Hưng Đạo",          url: "nhan-vat/tran-hung-dao.html",         role: "official" },
      { name: "Trần Quang Khải",        url: "nhan-vat/tran-quang-khai.html",       role: "official" },
      { name: "Trần Khánh Dư",          url: "nhan-vat/tran-khanh-du.html",         role: "official" },
      { name: "An Tư Công Chúa",        url: "nhan-vat/an-tu-cong-chua.html",       role: "queen"    },
      { name: "Trần Ích Tắc",           url: "nhan-vat/tran-ich-tac.html",          role: "enemy"    },
      { name: "Trần Quốc Toản",         url: "nhan-vat/tran-quoc-toan.html",        role: "official" },
      { name: "Trần Anh Tông",          url: "nhan-vat/tran-anh-tong.html",         role: "king"     },
      { name: "Trần Nhật Duật",         url: "nhan-vat/tran-nhat-duat.html",        role: "official" },
      { name: "Phạm Ngũ Lão",           url: "nhan-vat/pham-ngu-lao.html",          role: "official" },
      { name: "Trần Bình Trọng",        url: "nhan-vat/tran-binh-trong.html",       role: "official" },
      { name: "Yết Kiêu & Dã Tượng",   url: "nhan-vat/yet-kieu-da-tuong.html",     role: "official" },
      { name: "Huyền Trân Công Chúa",  url: "nhan-vat/huyen-tran-cong-chua.html",  role: "queen"    },
      { name: "Pháp Loa & Huyền Quang", url: "nhan-vat/phap-loa-huyen-quang.html", role: "advisor" },
      { name: "Trần Minh Tông",         url: "nhan-vat/tran-minh-tong.html",        role: "king"     },
      { name: "Đoàn Nhữ Hài",           url: "nhan-vat/doan-nhu-hai.html",          role: "official" },
      { name: "Mạc Đĩnh Chi",           url: "nhan-vat/mac-dinh-chi.html",          role: "official" },
      { name: "Chu Văn An",             url: "nhan-vat/chu-van-an.html",            role: "advisor"  },
      { name: "Trương Hán Siêu", url: "nhan-vat/truong-han-sieu.html", role: "official" },
      { name: "Trần Dụ Tông",           url: "nhan-vat/tran-du-tong.html",          role: "king"     },
      { name: "Dương Nhật Lễ",          url: "nhan-vat/duong-nhat-le.html",         role: "king"     },
      { name: "Trần Nghệ Tông",         url: "nhan-vat/tran-nghe-tong.html",        role: "king"     },
      { name: "Trần Duệ Tông", url: "nhan-vat/tran-due-tong.html", role: "king" },
      { name: "Chế Bồng Nga",           url: "nhan-vat/che-bong-nga.html",          role: "enemy"    },
      { name: "Trần Khát Chân",         url: "nhan-vat/tran-khat-chan.html",        role: "official" },
      { name: "Trần Hiến Tông",         url: "nhan-vat/tran-hien-tong.html",        role: "king"     },
      { name: "Bộ Ba Vua Bù Nhìn",     url: "nhan-vat/bo-ba-vua-bu-nhin.html",     role: "king"     }
    ],
    lineConnections: ["line-ly-tran"]
  },

  nha_ho: {
    category: "Triều đại",
    title: "Nhà Hồ (Đại Ngu)",
    period: "1400 – 1407 SCN",
    desc: "Bảy năm, hai đời vua. Hồ Quý Ly và con đổi nhiều phép nước: tiền giấy, hạn ruộng, sổ hộ, thuế mới. Năm 1407 nhà Hồ thua quân Minh, trong lúc lòng nhiều người đã xa triều đình.",
    lessons: [
      { name: "Nhà Hồ — Tổng Quan", url: "bai-hoc/nha-ho-tong-quan.html" },
      { name: "Chương 1: Lấy Ngôi Và Dựng Lại Phép Nước", url: "bai-hoc/nha-ho-chap1.html" },
      { name: "Chương 2: Chống Quân Minh (1405–1407)", url: "bai-hoc/nha-ho-sup-do-1407.html" },
      { name: "Sự kiện 1396: Phát Hành Tiền Giấy", url: "bai-hoc/tien-giay-1396.html" },
      { name: "Sự kiện 1397: Xây Thành Tây Đô", url: "bai-hoc/xay-thanh-tay-do-1397.html" },
      { name: "Sự kiện 1397: Hạn Điền Và Hạn Nô", url: "bai-hoc/han-dien-han-no-1397.html" },
      { name: "Sự kiện 1402: Đánh Chiêm Thành", url: "bai-hoc/danh-chiem-thanh-1402.html" },
      { name: "Sự kiện 1407: Thất Thủ Đa Bang", url: "bai-hoc/that-thu-da-bang-1407.html" }
    ],
    figures: [
      { name: "Hồ Quý Ly",       url: "nhan-vat/ho-quy-ly.html",       role: "king"     },
      { name: "Hồ Hán Thương",   url: "nhan-vat/ho-han-thuong.html",   role: "king"     },
      { name: "Hồ Nguyên Trừng", url: "nhan-vat/ho-nguyen-trung.html", role: "official" }
    ],
    lineConnections: []
  },

  nha_hau_tran: {
    category: "Triều đại",
    title: "Nhà Hậu Trần",
    period: "1407 – 1414 SCN",
    desc: "Vương triều kháng chiến do Giản Định Đế Trần Ngỗi và Trùng Quang Đế Trần Quý Khoáng lãnh đạo chống quân Minh xâm lược. Thắng lớn ở trận Bô Cô (1408), rồi chia rẽ khi Giản Định Đế giết Đặng Tất và Nguyễn Cảnh Chân (1409). Trùng Quang Đế đánh tiếp đến khi bị bắt.",
    lessons: [
      { name: "Chương 1: Giản Định Đế và trận Bô Cô", url: "bai-hoc/nha-hau-tran.html" },
      { name: "Chương 2: Trùng Quang Đế", url: "bai-hoc/nha-hau-tran-trung-quang.html" },
      { name: "Sự kiện 1408: Trận Bô Cô", url: "bai-hoc/tran-bo-co-1408.html" },
      { name: "Sự kiện 1409: Giết hai công thần", url: "bai-hoc/vu-giet-dang-tat-1409.html" },
      { name: "Sự kiện 1413: Trận Thái Đà", url: "bai-hoc/tran-thai-da-1413.html" }
    ],
    figures: [
      { name: "Giản Định Đế",     url: "nhan-vat/tran-ngoi.html",        role: "king"     },
      { name: "Trùng Quang Đế",   url: "nhan-vat/tran-quy-khoang.html", role: "king"     },
      { name: "Đặng Tất",          url: "nhan-vat/dang-tat.html",         role: "official" },
      { name: "Nguyễn Cảnh Chân", url: "nhan-vat/nguyen-canh-chan.html", role: "official" },
      { name: "Nguyễn Cảnh Dị",   url: "nhan-vat/nguyen-canh-di.html",   role: "official" },
      { name: "Đặng Dung",          url: "nhan-vat/dang-dung.html",        role: "official" },
      { name: "Nguyễn Súy",        url: "nhan-vat/nguyen-suy.html",       role: "official" },
      { name: "Nguyễn Biểu",       url: "nhan-vat/nguyen-bieu.html",      role: "official" }
    ],
    lineConnections: []
  },

  nha_hau_le: {
    category: "Triều đại",
    title: "Nhà Hậu Lê",
    period: "1428 – 1788 SCN",
    desc: "Chia hai thời: Lê sơ (1428–1527), từ sau khởi nghĩa Lam Sơn đến khi Mạc Đăng Dung lấy ngôi, đỉnh cao thời Lê Thánh Tông. Lê trung hưng (1533–1789), vua Lê giữ ngôi còn quyền lớn ở chúa Trịnh, đất nước có thời chia hai miền.",
    lessons: [
      { name: "Nhà Hậu Lê — Tổng Quan", url: "bai-hoc/nha-hau-le-tong-quan.html" },
      { name: "Chap 1 · Khởi Nghĩa Lam Sơn (1418–1427)", url: "bai-hoc/hau-le-khang-chien-chong-minh.html" },
      { name: "Chap 2 · Nhà Lê Buổi Đầu (1428–1459)", url: "bai-hoc/nha-le-so-1428-1459.html" },
      { name: "Lê Thánh Tông · Đỉnh Cao Hoàng Kim (1460–1497)", url: "bai-hoc/nha-hau-le-chap2-dinh-cao-hoang-kim.html" },
      { name: "Chương 4 · Nhà Lê Suy Vong (1497–1527)", url: "bai-hoc/nha-hau-le-chap3-suy-tan-mac-thay-the.html" },
      { name: "Sự kiện 1504–1505: Hai lần đổi ngôi", url: "bai-hoc/nha-hau-le-chap4-cum1-le-hien-tong.html" },
      { name: "Sự kiện 1509: Lật đổ Uy Mục", url: "bai-hoc/nha-hau-le-chap4-cum2-le-uy-muc.html" },
      { name: "Sự kiện 1516: Loạn Trần Cảo", url: "bai-hoc/nha-hau-le-chap4-cum3-le-tuong-duc.html" },
      { name: "Sự kiện 1527: Mạc Đăng Dung lấy ngôi", url: "bai-hoc/nha-hau-le-chap4-cum4-trieu-dinh-tan-ra.html" },
      { name: "Sự kiện 1426: Trận Tốt Động – Chúc Động", url: "bai-hoc/tran-tot-dong-chuc-dong-1426.html" },
      { name: "Sự kiện 1427: Chi Lăng – Xương Giang", url: "bai-hoc/tran-chi-lang-xuong-giang-1427.html" },
      { name: "Sự kiện 1427: Hội thề Đông Quan", url: "bai-hoc/hoi-the-dong-quan-1427.html" },
      { name: "Sự kiện 1442: Vụ án Lệ Chi Viên", url: "bai-hoc/vu-an-le-chi-vien-1442.html" },
      { name: "Sự kiện 1459: Biến loạn Nghi Dân", url: "bai-hoc/bien-loan-cung-dinh-1459.html" },
      { name: "Sự kiện 1471: Đánh Chiêm Thành", url: "bai-hoc/danh-chiem-thanh-1471.html" },
      { name: "Sự kiện: Luật Hồng Đức", url: "bai-hoc/luat-hong-duc.html" }
    ],
    figures: [
      { name: "Lê Lợi",          url: "nhan-vat/le-loi.html",          role: "king"     },
      { name: "Lê Thái Tông",    url: "nhan-vat/le-thai-tong.html",    role: "king"     },
      { name: "Lê Nhân Tông",    url: "nhan-vat/le-nhan-tong.html",    role: "king"     },
      { name: "Lê Nghi Dân",     url: "nhan-vat/le-nghi-dan.html",     role: "king"     },
      { name: "Lê Thánh Tông",   url: "nhan-vat/le-thanh-tong.html",   role: "king"     },
      { name: "Nguyễn Trãi",     url: "nhan-vat/nguyen-trai.html",     role: "advisor"  },
      { name: "Lê Lai",          url: "nhan-vat/le-lai.html",          role: "official" },
      { name: "Nguyễn Chích",    url: "nhan-vat/nguyen-chich.html",    role: "official" },
      { name: "Trần Nguyên Hãn", url: "nhan-vat/tran-nguyen-han.html", role: "official" },
      { name: "Phạm Văn Xảo", url: "nhan-vat/pham-van-xao.html", role: "official" },
      { name: "Nguyễn Xí", url: "nhan-vat/nguyen-xi.html", role: "official" },
      { name: "Đinh Liệt", url: "nhan-vat/dinh-liet.html", role: "official" },
      { name: "Lê Sát",          url: "nhan-vat/le-sat.html",          role: "official" },
      { name: "Ngô Sĩ Liên",     url: "nhan-vat/ngo-si-lien.html",     role: "advisor"  },
      { name: "Thân Nhân Trung", url: "nhan-vat/than-nhan-trung.html", role: "advisor"  },
      { name: "Lương Thế Vinh",  url: "nhan-vat/luong-the-vinh.html",  role: "advisor"  },
      { name: "Nguyễn Thị Anh",  url: "nhan-vat/nguyen-thi-anh.html",  role: "queen"    },
      { name: "Nguyễn Thị Lộ",   url: "nhan-vat/nguyen-thi-lo.html",   role: "official" },
      { name: "Trà Toàn",        url: "nhan-vat/tra-toan.html",        role: "enemy"    },
      { name: "Lê Hiến Tông",    url: "nhan-vat/le-hien-tong.html",    role: "king"     },
      { name: "Lê Uy Mục",       url: "nhan-vat/le-uy-muc.html",       role: "king"     },
      { name: "Lê Tương Dực",    url: "nhan-vat/le-tuong-duc.html",    role: "king"     },
      { name: "Vũ Như Tô",       url: "nhan-vat/vu-nhu-to.html",       role: "advisor"  },
      { name: "Trịnh Duy Sản",   url: "nhan-vat/trinh-duy-san.html",   role: "official" },
      { name: "Lê Chiêu Tông",   url: "nhan-vat/le-chieu-tong.html",   role: "king"     },
      { name: "Lê Cung Hoàng",   url: "nhan-vat/le-cung-hoang.html",   role: "king"     },
      { name: "Mạc Đăng Dung",   url: "nhan-vat/mac-dang-dung.html",   role: "king"     },
      { name: "Nguyễn Kim",      url: "nhan-vat/nguyen-kim.html",      role: "official" },
      { name: "Trần Cảo",        url: "nhan-vat/tran-cao.html",        role: "enemy"    },
      { name: "Trần Chân",       url: "nhan-vat/tran-chan.html",       role: "official" },
      { name: "Lương Đắc Bằng",  url: "nhan-vat/luong-dac-bang.html",  role: "advisor"  },
      { name: "Nguyễn Phục", url: "nhan-vat/nguyen-phuc.html", role: "official" }
    ],
    lineConnections: []
  },


  nha_mac: {
    category: "Triều đại",
    title: "Nhà Mạc",
    period: "1527 – 1592 SCN",
    desc: "65 năm tồn tại bị lịch sử đánh giá thiếu công bằng — phe thắng cuộc Lê-Trịnh cần Nhà Mạc là phản diện. Thực tế: Mạc Đăng Doanh (1530–1540) giữ được những năm yên ổn, khoa thi ba năm một lần. Sụp đổ 1592 khi Trịnh Tùng chiếm Thăng Long.",
    lessons: [
      { name: "Chap 1 · Lập Triều & Thịnh Trị (1527–1541)", url: "bai-hoc/nha-mac-chap1-lap-trieu-thinh-tri.html" },
      { name: "Chap 2 · Nam-Bắc Triều & Sụp Đổ (1541–1592)", url: "bai-hoc/nha-mac-chap2-nam-bac-trieu-sup-do.html" },
      { name: "SK1 · Mạc Đăng Dung lên ngôi (1527)", url: "su-kien/mac-dang-dung-len-ngoi.html" },
      { name: "SK2 · Lê Cung Hoàng thoái vị (1527)", url: "su-kien/le-cung-hoang-thoai-vi.html" },
      { name: "SK3 · Thăng Long Thịnh Trị (1530–1540)", url: "su-kien/thang-long-thinh-tri-mac-dang-doanh.html" },
      { name: "SK4 · Nguyễn Kim lập Lê Trung Hưng (1533)", url: "su-kien/nguyen-kim-lap-le-trung-hung.html" },
      { name: "SK5 · Lạy hàng ở Nam Quan (1540)", url: "su-kien/cu-quy-lay-nam-quan.html" },
      { name: "SK6 · Thăng Long thất thủ (1592)", url: "su-kien/thang-long-that-thu-1592.html" }
    ],
    figures: [
      { name: "Mạc Đăng Dung",    url: "nhan-vat/mac-dang-dung.html",    role: "king"     },
      { name: "Mạc Đăng Doanh",   url: "nhan-vat/mac-dang-doanh.html",   role: "king"     },
      { name: "Mạc Phúc Nguyên",  url: "nhan-vat/mac-phuc-nguyen.html",  role: "king"     },
      { name: "Mạc Mậu Hợp",      url: "nhan-vat/mac-mau-hop.html",      role: "king"     },
      { name: "Mạc Kính Điển",    url: "nhan-vat/mac-kinh-dien.html",    role: "official" },
      { name: "Lê Trang Tông",     url: "nhan-vat/le-trang-tong.html",     role: "king"     },
      { name: "Nguyễn Kim",        url: "nhan-vat/nguyen-kim.html",        role: "official" },
      { name: "Trịnh Kiểm",        url: "nhan-vat/trinh-kiem.html",        role: "official" },
      { name: "Trịnh Tùng",        url: "nhan-vat/trinh-tung.html",        role: "official" },
      { name: "Nguyễn Hoàng",      url: "nhan-vat/nguyen-hoang.html",      role: "official" },
      { name: "Nguyễn Bỉnh Khiêm", url: "nhan-vat/nguyen-binh-khiem.html", role: "advisor"  },
      { name: "Phùng Khắc Khoan",  url: "nhan-vat/phung-khac-khoan.html",  role: "advisor"  },
      { name: "Dương Chấp Nhất",   url: "nhan-vat/duong-chap-nhat.html",   role: "official" },
      { name: "Trịnh Xuân",        url: "nhan-vat/trinh-xuan.html",        role: "official" },
      { name: "Lê Kính Tông",      url: "nhan-vat/le-kinh-tong.html",      role: "king"     }
    ],
    lineConnections: ["line-mac-trinh"]
  },

  trinh_nguyen: {
    category: "Giai đoạn Phân Tranh",
    title: "Trịnh–Nguyễn Phân Tranh",
    period: "1533 – 1786 SCN",
    desc: "Giai đoạn đất nước chia đôi dài nhất lịch sử (45 năm chiến tranh, rồi hơn 100 năm ngừng đánh). Từ 1533 Nguyễn Kim lập Lê Trung Hưng — thực quyền lần lượt vào tay Chúa Trịnh (Đàng Ngoài) và Chúa Nguyễn (Đàng Trong). 1627–1672: 7 lần đại chiến, Trịnh không phá được Lũy Thầy, Nguyễn không đủ quân tiến ra Bắc. Hòa hoãn ngầm 1672: Sông Gianh thành ranh giới mặc định. Đàng Trong Nam tiến tạo bản đồ hiện đại, Đàng Ngoài dần trì trệ — tiền đề cho Tây Sơn 1771.",
    lessons: [
      { name: "C1 · Hai Họ Dưới Một Ngôi Vua (1545–1627)", url: "bai-hoc/trinh-nguyen-phan-tranh-c1.html" },
      { name: "C2 · Chiến Tranh 7 Lần (1627–1672)",     url: "bai-hoc/trinh-nguyen-phan-tranh-c2.html" },
      { name: "C3 · Đàng Trong Mở Về Phương Nam (1672–1750)", url: "bai-hoc/trinh-nguyen-phan-tranh-c3.html" },
      { name: "C4 · Đàng Ngoài (1709–1770)", url: "bai-hoc/trinh-nguyen-phan-tranh-c4.html" },
      { name: "SK1 · Nguyễn Hoàng vào Thuận Hóa (1558)", url: "su-kien/nguyen-hoang-vao-thuan-hoa-1558.html" },
      { name: "SK2 · Trịnh Tùng lập phủ chúa (1599)", url: "su-kien/trinh-tung-lap-phu-chua-1599.html" },
      { name: "SK3 · Trận Nhật Lệ (1627)", url: "su-kien/tran-nhat-le-1627.html" },
      { name: "SK4 · Trận Trấn Ninh (1672)", url: "su-kien/tran-tran-ninh-1672.html" },
      { name: "SK5 · Lập phủ Gia Định (1698)", url: "su-kien/lap-phu-gia-dinh-1698.html" },
      { name: "SK6 · Đàng Ngoài nổi dậy (1739–1741)", url: "su-kien/dang-ngoai-noi-day-1739.html" }
    ],
    figures: [
      { name: "Lê Trang Tông",     url: "nhan-vat/le-trang-tong.html",     role: "king"     },
      { name: "Trịnh Kiểm",        url: "nhan-vat/trinh-kiem.html",        role: "king"     },
      { name: "Trịnh Tùng",        url: "nhan-vat/trinh-tung.html",        role: "king"     },
      { name: "Trịnh Tráng",       url: "nhan-vat/trinh-trang.html",       role: "king"     },
      { name: "Nguyễn Hoàng",      url: "nhan-vat/nguyen-hoang.html",      role: "king"     },
      { name: "Nguyễn Phúc Nguyên", url: "nhan-vat/nguyen-phuc-nguyen.html", role: "king"  },
      { name: "Nguyễn Phúc Lan",   url: "nhan-vat/nguyen-phuc-lan.html",   role: "king"     },
      { name: "Nguyễn Phúc Tần",   url: "nhan-vat/nguyen-phuc-tan.html",   role: "king"     },
      { name: "Nguyễn Bỉnh Khiêm", url: "nhan-vat/nguyen-binh-khiem.html", role: "advisor"  },
      { name: "Đào Duy Từ",        url: "nhan-vat/dao-duy-tu.html",        role: "advisor"  },
      { name: "Lê Kính Tông",      url: "nhan-vat/le-kinh-tong.html",      role: "puppet"   },
      { name: "Trịnh Xuân",        url: "nhan-vat/trinh-xuan.html",        role: "official" },
      { name: "Nguyễn Phúc Chu",   url: "nhan-vat/nguyen-phuc-chu.html",   role: "king"     },
      { name: "Nguyễn Phúc Khoát", url: "nhan-vat/nguyen-phuc-khoat.html", role: "king"     },
      { name: "Nguyễn Hữu Cảnh",   url: "nhan-vat/nguyen-huu-canh.html",   role: "official" },
      { name: "Nguyễn Cư Trinh",   url: "nhan-vat/nguyen-cu-trinh.html",   role: "official" },
      { name: "Mạc Cửu",           url: "nhan-vat/mac-cuu.html",           role: "official" },
      { name: "Mạc Thiên Tứ",      url: "nhan-vat/mac-thien-tu.html",      role: "official" },
      { name: "Trần Thượng Xuyên", url: "nhan-vat/tran-thuong-xuyen.html", role: "official" },
      { name: "Dương Ngạn Địch",   url: "nhan-vat/duong-ngan-dich.html",   role: "official" },
      { name: "Trịnh Cương",       url: "nhan-vat/trinh-cuong.html",       role: "king"     },
      { name: "Trịnh Giang",       url: "nhan-vat/trinh-giang.html", role: "king" },
      { name: "Nguyễn Hữu Cầu",    url: "nhan-vat/nguyen-huu-cau.html", role: "enemy" },
      { name: "Hoàng Công Chất",   url: "nhan-vat/hoang-cong-chat.html", role: "enemy" },
      { name: "Lê Duy Mật",        url: "nhan-vat/le-duy-mat.html", role: "enemy" },
      { name: "Trịnh Doanh", url: "nhan-vat/trinh-doanh.html", role: "king" },
      { name: "Nguyễn Danh Phương", url: "nhan-vat/nguyen-danh-phuong.html", role: "enemy" },
      { name: "Hoàng Ngũ Phúc", url: "nhan-vat/hoang-ngu-phuc.html", role: "official" },
      { name: "Phạm Đình Trọng", url: "nhan-vat/pham-dinh-trong.html", role: "official" }
    ],
    lineConnections: ["line-mac-trinh", "line-trinh-tayson"]
  },

  nha_tay_son: {
    category: "Triều đại",
    title: "Nhà Tây Sơn",
    period: "1771 – 1802 SCN",
    desc: "Bão lốc Tây Sơn xóa bỏ cả hai tập đoàn phong kiến Trịnh - Nguyễn, đại phá 5 vạn quân Xiêm tại Rạch Gầm - Xoài Mút (1785) và 29 vạn quân Thanh tại Ngọc Hồi - Đống Đa (1789). Thể chế gắn liền với thiên tài quân sự - chính trị Quang Trung Nguyễn Huệ.",
    lessons: [
      { name: "Tây Sơn — Chương 1: Dấy binh đến Rạch Gầm (1771–1785)", url: "bai-hoc/nha-tay-son-c1.html" },
      { name: "Tây Sơn — Chương 2: Ra Bắc và đại phá quân Thanh (1786–1789)", url: "bai-hoc/nha-tay-son-c2.html" },
      { name: "Tây Sơn — Chương 3: Quang Trung dựng nước (1789–1792)", url: "bai-hoc/nha-tay-son-c3.html" },
      { name: "Tây Sơn — Chương 4: Sụp đổ (1792–1802)", url: "bai-hoc/nha-tay-son-c4.html" },
      { name: "Nhà Tây Sơn — Mục lục", url: "bai-hoc/nha-tay-son.html" },
      { name: "SK1 · Tây Sơn dấy binh (1771)", url: "su-kien/tay-son-day-binh-1771.html" },
      { name: "SK2 · Rạch Gầm – Xoài Mút (1785)", url: "su-kien/rach-gam-xoai-mut-1785.html" },
      { name: "SK3 · Tây Sơn ra Bắc (1786)", url: "su-kien/tay-son-ra-bac-1786.html" },
      { name: "SK4 · Ngọc Hồi – Đống Đa (1789)", url: "su-kien/dong-da-1789.html" },
      { name: "SK5 · Nhà Tây Sơn sụp đổ (1802)", url: "su-kien/nha-tay-son-sup-do-1802.html" }
    ],
    figures: [
      { name: "Quang Trung (Nguyễn Huệ)", url: "nhan-vat/nguyen-hue.html",        role: "king"     },
      { name: "Thái Đức Đế (Nguyễn Nhạc)", url: "nhan-vat/nguyen-nhac.html",       role: "king"     },
      { name: "Đông Định Vương (Nguyễn Lữ)", url: "nhan-vat/nguyen-lu.html",       role: "king"     },
      { name: "Cảnh Thịnh Đế (Nguyễn Quang Toản)", url: "nhan-vat/nguyen-quang-toan.html", role: "king" },
      { name: "Gia Long (Nguyễn Ánh)",     url: "nhan-vat/nguyen-anh.html",        role: "enemy"    },
      { name: "Lê Ngọc Hân",               url: "nhan-vat/le-ngoc-han.html",     role: "official" },
      { name: "Lê Chiêu Thống",           url: "nhan-vat/le-chieu-thong.html",    role: "enemy"    },
      { name: "Ngô Thì Nhậm",              url: "nhan-vat/ngo-thi-nham.html",     role: "advisor"  },
      { name: "La Sơn Phu Tử (Nguyễn Thiếp)", url: "nhan-vat/nguyen-thiep.html",   role: "advisor"  },
      { name: "Bá Đa Lộc",                 url: "nhan-vat/ba-da-loc.html",        role: "advisor"  },
      { name: "Bùi Thị Xuân",              url: "nhan-vat/bui-thi-xuan.html",     role: "official" },
      { name: "Trần Quang Diệu",           url: "nhan-vat/tran-quang-dieu.html",  role: "official" },
      { name: "Vũ Văn Dũng",               url: "nhan-vat/vu-van-dung.html",      role: "official" },
      { name: "Võ Tánh",                   url: "nhan-vat/vo-tanh.html",          role: "official" },
      { name: "Nguyễn Hữu Chỉnh",          url: "nhan-vat/nguyen-huu-chinh.html", role: "official" },
      { name: "Trương Phúc Loan",          url: "nhan-vat/truong-phuc-loan.html", role: "official" },
      { name: "Vũ Văn Nhậm", url: "nhan-vat/vu-van-nham.html", role: "official" },
      { name: "Ngô Văn Sở", url: "nhan-vat/ngo-van-so.html", role: "official" },
      { name: "Tôn Sĩ Nghị",               url: "nhan-vat/ton-si-nghi.html",      role: "enemy"    }
    ],
    lineConnections: ["line-trinh-tayson"]
  },

  // ─── PATTERNS ───
  pt1: {
    category: "Quy Luật Lịch Sử 01",
    title: "Thiên thời + Nhân hòa",
    period: "Pattern Quy luật",
    desc: "Sự khác biệt chí mạng giữa các cuộc khởi nghĩa thời Bắc thuộc và đại thắng Ngô Quyền 938 là sự kết hợp thời cơ vàng. Trước 938, khởi nghĩa thắng trận rồi mất vì Trung Hoa còn mạnh và ta chưa xây nhà nước vững chãi. Năm 938, Trung Hoa rơi vào đại loạn Ngũ Đại Thập Quốc (Thiên thời), và Ngô Quyền lập tức xưng vương dựng triều đình đóng đô Cổ Loa (Nhân hòa) thiết lập rào cản ngăn chặn sự tái chiếm.",
    lessons: [
      { name: "Bài 3: 1000 Năm Bắc Thuộc", url: "bai-hoc/1000-nam-bac-thuoc.html" },
      { name: "Bài 4: Ngô Quyền 938", url: "bai-hoc/ngo-quyen.html" }
    ],
    figures: [
      { name: "Ngô Quyền", url: "nhan-vat/ngo-quyen.html" }
    ],
    lineConnections: []
  },

  pt2: {
    category: "Quy Luật Lịch Sử 02",
    title: "Tránh khoảng trống quyền lực",
    period: "Pattern Quy luật",
    desc: "Lịch sử chỉ ra rằng khi vị anh hùng tối cao dựng nước mất sớm hoặc qua đời đột ngột mà chưa hoàn thành xây dựng thể chế và cơ chế thừa kế rõ ràng, đất nước sẽ lập tức rơi vào khủng hoảng hoặc bị ngoại bang dòm ngó. Điển hình là sau cái chết của Ngô Quyền 944 dẫn đến Loạn 12 sứ quân, và cái chết của Đinh Tiên Hoàng 979 dẫn đến đại quân Tống nam tiến. Sự có mặt dũng cảm, thực dụng của Đinh Bộ Lĩnh, Dương Vân Nga, Lê Hoàn và sau này là việc nhiếp chính vững vàng của Hoàng hậu Ỷ Lan đã cứu quốc gia kịp thời thoát khỏi hiểm cảnh.",
    lessons: [
      { name: "Bài 5: Loạn 12 Sứ Quân", url: "bai-hoc/loan-12-su-quan.html" },
      { name: "Bài 6: Nhà Đinh", url: "bai-hoc/dinh-le.html" },
      { name: "Bài 7: Nhà Tiền Lê", url: "bai-hoc/nha-tien-le.html" }
    ],
    figures: [
      { name: "Đinh Bộ Lĩnh",    url: "nhan-vat/dinh-bo-linh.html" },
      { name: "Dương Vân Nga",    url: "nhan-vat/duong-van-nga.html" },
      { name: "Ỷ Lan", url: "nhan-vat/hoang-hau-y-lan.html" }
    ],
    lineConnections: []
  },

  pt3: {
    category: "Quy Luật Lịch Sử 03",
    title: "Trả rẻ giữ đắt (Ngoại giao)",
    period: "Pattern Quy luật",
    desc: "Sách lược ngoại giao xuyên suốt 1.000 năm của các vương triều độc lập tự chủ nước Việt: Chấp nhận nhún nhường, chịu triều cống triều đình phong kiến phương Bắc (trả cái rẻ - danh vị hào nhoáng bên ngoài) để giữ lấy nền độc lập, chủ quyền nội trị thực chất bên trong (giữ cái đắt). Vua Lê Hoàn sau khi đánh bại quân Tống năm 981 đã thả tù binh và lập tức cử sứ thần sang triều cống cầu hòa để đổi lấy hòa bình bền vững.",
    lessons: [
      { name: "Bài 6: Nhà Đinh", url: "bai-hoc/dinh-le.html" },
      { name: "Bài 7: Nhà Tiền Lê", url: "bai-hoc/nha-tien-le.html" }
    ],
    figures: [
      { name: "Lê Hoàn", url: "nhan-vat/le-hoan.html" }
    ],
    lineConnections: []
  },

  pt4: {
    category: "Quy Luật Lịch Sử 04",
    title: "Biểu tượng Bạch Đằng Giang",
    period: "Pattern Quy luật",
    desc: "Sự lặp lại kỳ diệu của tri thức và chiến thuật quân sự. Sông Bạch Đằng ghi nhận 2 lần chiến thắng trong thời kỳ này: năm 938 Ngô Quyền đóng cọc đầu bịt sắt, lợi dụng thủy triều đánh tan quân Nam Hán; năm 981 Lê Hoàn cho đóng cọc ngăn sông, quân Tống phải rút lui. Nó chứng tỏ tri thức quân sự được lưu truyền, kế thừa xuất sắc qua các thế hệ anh hùng cứu quốc.",
    lessons: [
      { name: "Bài 4: Ngô Quyền 938", url: "bai-hoc/ngo-quyen.html" },
      { name: "Bài 7: Nhà Tiền Lê", url: "bai-hoc/nha-tien-le.html" }
    ],
    figures: [
      { name: "Ngô Quyền", url: "nhan-vat/ngo-quyen.html" },
      { name: "Lê Hoàn",   url: "nhan-vat/le-hoan.html" }
    ],
    lineConnections: []
  },

  pt5: {
    category: "Quy Luật Lịch Sử 05",
    title: "Chuyển từ Uy Vũ sang Thể Chế",
    period: "Pattern Quy luật",
    desc: "Đỉnh cao của sự trưởng thành quốc gia. Các triều đại Ngô, Đinh, Tiền Lê cai trị đất nước chủ yếu bằng 'uy vũ cá nhân' của vị dũng tướng lập quốc, khiến vương triều bấp bênh dễ sụp khi vua chết. Nhà Lý lập quốc 1009 đã giải quyết triệt để bằng 'thể chế hóa': Dời đô Thăng Long mở mang giao thương phát triển, ban Hình Thư xác lập luật pháp tối cao và dựng Văn Miếu đào tạo quan lại bằng quy trình chọn lọc thực tài.",
    lessons: [
      { name: "Bài 6: Nhà Đinh", url: "bai-hoc/dinh-le.html" },
      { name: "Bài 8: Nhà Lý — Tổng quan", url: "bai-hoc/nha-ly-total.html" },
      { name: "Bài 9: Nhà Lý — Khai Quốc & Dời Đô", url: "bai-hoc/nha-ly-chap1.html" },
      { name: "Bài 10: Nhà Lý — Củng Cố & Mở Rộng", url: "bai-hoc/nha-ly-chap2.html" },
      { name: "Bài 12: Nhà Lý — Chap 4", url: "bai-hoc/nha-ly-chap4.html" }
    ],
    figures: [
      { name: "Lý Công Uẩn",        url: "nhan-vat/ly-cong-uan.html" },
      { name: "Lý Thái Tông",        url: "nhan-vat/ly-thai-tong.html" },
      { name: "Thiền Sư Vạn Hạnh",  url: "nhan-vat/thien-su-van-hanh.html" },
      { name: "Lý Thánh Tông",       url: "nhan-vat/ly-thanh-tong.html" },
      { name: "Ỷ Lan",    url: "nhan-vat/hoang-hau-y-lan.html" },
      { name: "Lý Nhân Tông",        url: "nhan-vat/ly-nhan-tong.html" },
      { name: "Lê Văn Thịnh",        url: "nhan-vat/le-van-thinh.html" }
    ],
    lineConnections: []
  },

  nha_nguyen: {
    category: "Triều Đại",
    title: "Nhà Nguyễn — Triều Đại Cuối Cùng",
    period: "1802–1945 SCN",
    desc: "Gia Long lập triều Nguyễn năm 1802, cai trị một dải đất từ Bắc vào Nam, đóng đô ở Huế; quốc hiệu Việt Nam đặt năm 1804. Pháp đánh Đà Nẵng năm 1858; qua các hòa ước 1862, 1874, 1883, 1884, triều đình mất dần đất và quyền tự chủ. Người Việt tiếp tục chống lại và tìm đường: Yên Thế (1884–1913) của Đề Nắm rồi Hoàng Hoa Thám, Cần Vương sau dụ của vua Hàm Nghi (1885), Đông du và phong trào Duy Tân đòi cải cách đầu thế kỷ XX, khởi nghĩa Yên Bái, rồi Đảng Cộng sản và Việt Minh. Tổng khởi nghĩa tháng Tám 1945 giành chính quyền; ngày 30-8 Bảo Đại thoái vị, ngày 2-9 nước Việt Nam Dân chủ Cộng hòa được tuyên bố, khép lại 143 năm nhà Nguyễn và chế độ quân chủ.",
    lessons: [
      { name: "1802–1858 · Độc Lập, Thống Nhất & Đỉnh Cao", url: "bai-hoc/nha-nguyen-doc-lap-thong-nhat-dinh-cao.html" },
      { name: "1858–1885 · Pháp Xâm Lược & Mất Nước", url: "bai-hoc/nha-nguyen-phap-xam-luoc.html" },
      { name: "1885–1896 · Cần Vương, Ký Rồi Vẫn Đánh", url: "bai-hoc/nha-nguyen-chapter3-tong-quan.html" },
      { name: "1897–1918 · Khai Thác Thuộc Địa & Đường Cứu Nước Mới", url: "bai-hoc/nha-nguyen-chapter4-tong-quan.html" },
      { name: "1919–1945 · Đến Ngày Trao Ấn", url: "bai-hoc/nha-nguyen-chapter5-tong-quan.html" },
      { name: "1815–1847 · Thực Thi Chủ Quyền Hoàng Sa–Trường Sa", url: "bai-hoc/nha-nguyen-chu-quyen-hoang-sa-truong-sa.html" },
      { name: "1831–32 · Cải Cách Hành Chính Minh Mạng", url: "bai-hoc/nha-nguyen-cai-cach-hanh-chinh-minh-mang.html" },
      { name: "1833–35 · Khởi Nghĩa Lê Văn Khôi & Chống Xiêm", url: "bai-hoc/nha-nguyen-khoi-nghia-le-van-khoi-xiem.html" },
      { name: "1862–1884 · Chuỗi Hòa Ước Nhượng Bộ", url: "bai-hoc/nha-nguyen-hoa-uoc-bat-binh-dang.html" },
      { name: "1873 & 1883 · Hai Chiến Thắng Cầu Giấy", url: "bai-hoc/nha-nguyen-tran-ha-noi-cau-giay.html" },
      { name: "1884–1913 · Khởi Nghĩa Yên Thế — Hoàng Hoa Thám", url: "bai-hoc/nha-nguyen-khoi-nghia-yen-the.html" },
      { name: "1885 · Biến Cố Kinh Thành & Dụ Cần Vương", url: "bai-hoc/nha-nguyen-bien-co-kinh-thanh-hue-can-vuong.html" },
      { name: "1885–1896 · Các Cuộc Khởi Nghĩa Cần Vương", url: "bai-hoc/nha-nguyen-cac-cuoc-khoi-nghia-can-vuong.html" },
      { name: "1903–1908 · Duy Tân, Chống Thuế & Đông Kinh Nghĩa Thục", url: "bai-hoc/nha-nguyen-duy-tan-dong-kinh-nghia-thuc.html" },
      { name: "1904–1909 · Đông Du & Duy Tân Hội — Phan Bội Châu", url: "bai-hoc/nha-nguyen-dong-du-duy-tan-hoi.html" },
      { name: "1911–1930 · Nguyễn Ái Quốc Tìm Đường & Thành Lập Đảng", url: "bai-hoc/nha-nguyen-nguyen-ai-quoc-thanh-lap-dang.html" },
      { name: "1927–1930 · Khởi Nghĩa Yên Bái & VNQDĐ", url: "bai-hoc/nha-nguyen-khoi-nghia-yen-bai.html" },
      { name: "09/03/1945 · Nhật Đảo Chính Pháp", url: "bai-hoc/nha-nguyen-nhat-dao-chinh-phap.html" },
      { name: "08/1945 · Tổng Khởi Nghĩa Tháng Tám", url: "bai-hoc/nha-nguyen-tong-khoi-nghia-thang-tam.html" },
      { name: "30/08–02/09/1945 · Bảo Đại Thoái Vị & Tuyên Ngôn Độc Lập", url: "bai-hoc/nha-nguyen-bao-dai-thoai-vi-doc-lap.html" }
    ],
    figures: [
      { name: "Gia Long",             url: "nhan-vat/gia-long.html",           role: "king" },
      { name: "Vua Minh Mạng",        url: "nhan-vat/vua-minh-mang.html",      role: "king" },
      { name: "Vua Thiệu Trị",        url: "nhan-vat/vua-thieu-tri.html",      role: "king" },
      { name: "Nguyễn Văn Thành",    url: "nhan-vat/nguyen-van-thanh.html",   role: "official" },
      { name: "Lê Văn Duyệt",         url: "nhan-vat/le-van-duyet.html",       role: "official" },
      { name: "Vua Tự Đức",          url: "nhan-vat/vua-tu-duc.html",         role: "king" },
      { name: "Nguyễn Tri Phương",   url: "nhan-vat/nguyen-tri-phuong.html",  role: "official" },
      { name: "Hoàng Diệu",          url: "nhan-vat/hoang-dieu.html",          role: "official" },
      { name: "Phan Thanh Giản",     url: "nhan-vat/phan-thanh-gian.html",    role: "advisor" },
      { name: "Trương Định",         url: "nhan-vat/truong-dinh.html",         role: "official" },
      { name: "Nguyễn Trung Trực",   url: "nhan-vat/nguyen-trung-truc.html",  role: "official" },
      { name: "Nguyễn Trường Tộ",    url: "nhan-vat/nguyen-truong-to.html",   role: "advisor" },
      { name: "Cao Bá Quát",         url: "nhan-vat/cao-ba-quat.html",        role: "advisor" },
      { name: "Tôn Thất Thuyết",     url: "nhan-vat/ton-that-thuyet.html",    role: "official" },
      { name: "Nguyễn Văn Tường",    url: "nhan-vat/nguyen-van-tuong.html",   role: "official" },
      { name: "Vua Hàm Nghi",        url: "nhan-vat/vua-ham-nghi.html",       role: "king" },
      { name: "Vua Đồng Khánh",      url: "nhan-vat/vua-dong-khanh.html",     role: "king" },
      { name: "Vua Thành Thái",      url: "nhan-vat/vua-thanh-thai.html",     role: "king" },
      { name: "Vua Duy Tân",         url: "nhan-vat/vua-duy-tan.html",        role: "king" },
      { name: "Nguyễn Thiện Thuật",  url: "nhan-vat/nguyen-thien-thuat.html", role: "official" },
      { name: "Phan Đình Phùng",     url: "nhan-vat/phan-dinh-phung.html",    role: "official" },
      { name: "Hoàng Hoa Thám",      url: "nhan-vat/hoang-hoa-tham.html",     role: "official" },
      { name: "Phan Bội Châu",       url: "nhan-vat/phan-boi-chau.html",      role: "advisor" },
      { name: "Phan Châu Trinh",     url: "nhan-vat/phan-chau-trinh.html",    role: "advisor" },
      { name: "Cường Để", url: "nhan-vat/cuong-de.html", role: "advisor" },
      { name: "Lương Văn Can", url: "nhan-vat/luong-van-can.html", role: "advisor" },
      { name: "Huỳnh Thúc Kháng", url: "nhan-vat/huynh-thuc-khang.html", role: "advisor" },
      { name: "Trần Quý Cáp", url: "nhan-vat/tran-quy-cap.html", role: "advisor" },
      { name: "Nguyễn Thái Học",     url: "nhan-vat/nguyen-thai-hoc.html",    role: "official" },
      { name: "Hồ Chí Minh",         url: "nhan-vat/ho-chi-minh.html",        role: "official" },
      { name: "Vua Khải Định",       url: "nhan-vat/vua-khai-dinh.html",      role: "king" },
      { name: "Vua Bảo Đại",         url: "nhan-vat/vua-bao-dai.html",        role: "king" },
      { name: "Võ Nguyên Giáp",      url: "nhan-vat/vo-nguyen-giap.html",     role: "official" },
      { name: "Trường Chinh",        url: "nhan-vat/truong-chinh.html",       role: "official" }
    ],
    lineConnections: ["line-nguyen-khangchien"]
  },

  khang_chien: {
    category: "Chương Mới — 1945–1947",
    title: "Kháng Chiến Chống Pháp — Bảo Vệ Chính Quyền Non Trẻ",
    period: "09/1945 – 02/1947",
    desc: "Sau Tuyên ngôn Độc lập 02/09/1945, chính quyền VNDCCH đối mặt đồng thời 3 kẻ thù: giặc đói (ngân khố rỗng, mùa màng thất bát), giặc ngoại xâm (Pháp ở Nam + 20 vạn Tưởng ở Bắc), và giặc dốt. Sách lược ứng phó: Tuần lễ Vàng giải quyết tài chính, Hòa Tưởng đánh Pháp tránh lưỡng đầu thọ địch, Tổng tuyển cử xây dựng tính chính danh, Hiệp định Sơ bộ mua thời gian — trước khi 60 ngày đêm Hà Nội khởi đầu cuộc kháng chiến trường kỳ.",
    lessons: [
      { name: "Chapter 1 — Tổng quan 3 giặc", url: "bai-hoc/khang-chien-chapter1-tong-quan.html" },
      { name: "09/1945 — Tuần Lễ Vàng & Quỹ Độc Lập", url: "bai-hoc/khang-chien-tuan-le-vang-quy-doc-lap.html" },
      { name: "23/09/1945 — Nam Bộ Kháng Chiến", url: "bai-hoc/khang-chien-nam-bo-khang-chien.html" },
      { name: "09/1945–03/1946 — Hòa Tưởng Đánh Pháp", url: "bai-hoc/khang-chien-hoa-tuong-danh-phap.html" },
      { name: "06/01/1946 — Tổng Tuyển Cử Đầu Tiên", url: "bai-hoc/khang-chien-tong-tuyen-cu-1946.html" },
      { name: "03–09/1946 — Hiệp Định Sơ Bộ & Tạm Ước", url: "bai-hoc/khang-chien-hiep-dinh-so-bo-tam-uoc.html" },
      { name: "19/12/1946 — Lời Kêu Gọi Toàn Quốc Kháng Chiến", url: "bai-hoc/khang-chien-loi-keu-goi-tqkc.html" },
      { name: "12/1946–02/1947 — 60 Ngày Đêm Hà Nội", url: "bai-hoc/khang-chien-60-ngay-dem-ha-noi.html" }
    ],
    figures: [
      { name: "Hồ Chí Minh",       url: "nhan-vat/ho-chi-minh.html",        role: "king"     },
      { name: "Võ Nguyên Giáp",    url: "nhan-vat/vo-nguyen-giap.html",     role: "official" },
      { name: "Trường Chinh",      url: "nhan-vat/truong-chinh.html",       role: "official" },
      { name: "Trịnh Văn Bô",     url: "nhan-vat/trinh-van-bo.html",       role: "official" },
      { name: "Quyết Tử Quân",    url: "nhan-vat/quyet-tu-quan-ha-noi.html", role: "official" },
      { name: "Pháp & Tưởng Giới Thạch", url: "nhan-vat/phap-va-tuong-gioi-thach.html", role: "enemy" }
    ],
    lineConnections: ["line-nguyen-khangchien"]
  },

  pt6: {
    category: "Quy Luật Lịch Sử 06",
    title: "Chiến tranh nhân dân vs Quân chính quy",
    period: "Pattern Quy luật",
    desc: "Nhà Trần 3 lần đánh bại đế quốc Mông Cổ không phải bằng chiến trường cố thủ, mà bằng 'vườn không nhà trống' — bỏ kinh đô rút lui để tiêu hao sinh lực địch, rồi phản công khi chúng kiệt sức. Điều đáng kinh ngạc: chiến thuật này lặp lại gần như nguyên xi trong kháng Pháp và kháng Mỹ. Không phải trùng hợp — đó là gene chiến lược được di truyền qua các thế hệ.",
    lessons: [
      { name: "Nhà Trần — Tổng quan", url: "bai-hoc/nha-tran-tong-quan.html" },
      { name: "3 Lần Kháng Mông", url: "bai-hoc/nha-tran-3-lan-khang-mong.html" }
    ],
    figures: [
      { name: "Trần Thái Tông", url: "nhan-vat/tran-thai-tong.html", role: "king" },
      { name: "Trần Hưng Đạo", url: "nhan-vat/tran-hung-dao.html", role: "official" },
      { name: "Trần Nhân Tông", url: "nhan-vat/tran-nhan-tong.html", role: "king" }
    ],
    lineConnections: []
  },

  pt7: {
    category: "Quy Luật Lịch Sử 07",
    title: "Bẫy cầu viện ngoại lực",
    period: "Pattern Quy luật",
    desc: "Lịch sử ghi nhiều lần cầu viện và theo cách đọc của trang, kết quả thường rất xấu: Lê Chiêu Thống rước 20 vạn quân Thanh để giành lại ngai vàng → mất nhà Lê vĩnh viễn. Phan Bội Châu sang Nhật xin viện trợ quân sự không được, chuyển sang đưa thanh niên đi học; rồi Nhật thỏa thuận với Pháp, giải tán và trục xuất du học sinh. Bài học cốt lõi: Ngoại lực chỉ hành động khi họ có lợi ích chiến lược, không phải vì nghĩa với người cầu viện.",
    lessons: [
      { name: "Đông Du & Duy Tân Hội", url: "bai-hoc/nha-nguyen-dong-du-duy-tan-hoi.html" }
    ],
    figures: [
      { name: "Lê Chiêu Thống", url: "nhan-vat/le-chieu-thong.html", role: "king" },
      { name: "Phan Bội Châu", url: "nhan-vat/phan-boi-chau.html", role: "advisor" }
    ],
    lineConnections: []
  },

  pt8: {
    category: "Quy Luật Lịch Sử 08",
    title: "Canh tân hay Bảo thủ — Ngưỡng cửa sinh tử",
    period: "Pattern Quy luật",
    desc: "Năm 1868: Nhật chọn Minh Trị Duy Tân — học hỏi phương Tây toàn diện về quân sự, giáo dục, công nghiệp → hóa cường quốc 30 năm sau. Việt Nam: Nguyễn Trường Tộ gửi 58 bản điều trần (1861–1871), triều đình Tự Đức có nghe một phần nhưng phần lớn không làm; đến 1883–1884 phải nhận bảo hộ. Hai nước khác nhau về nhiều mặt, nên đây là một câu hỏi để suy nghĩ hơn là một kết luận.",
    lessons: [
      { name: "1858–1885 · Pháp Xâm Lược & Mất Nước", url: "bai-hoc/nha-nguyen-phap-xam-luoc.html" }
    ],
    figures: [
      { name: "Vua Tự Đức", url: "nhan-vat/vua-tu-duc.html", role: "king" },
      { name: "Nguyễn Trường Tộ", url: "nhan-vat/nguyen-truong-to.html", role: "advisor" },
      { name: "Nguyễn Tri Phương", url: "nhan-vat/nguyen-tri-phuong.html", role: "official" }
    ],
    lineConnections: []
  },

  pt9: {
    category: "Quy Luật Lịch Sử 09",
    title: "Thức tỉnh dân tộc — Từ dưới lên",
    period: "Pattern Quy luật",
    desc: "Khi triều đình lần lượt mất quyền, nhiều lớp người tự tìm đường, người đánh, người đòi cải cách: nghĩa quân Cần Vương và Yên Thế, các nhà nho Đông du và Duy Tân, Việt Nam Quốc dân Đảng, rồi Đảng Cộng sản và Việt Minh. Cần Vương còn dựa vào lời gọi của một ông vua; các phong trào sau dần rời ngọn cờ ấy. Phần lớn các cuộc trước 1945 bị đàn áp hoặc tan rã. Tháng Tám 1945, Việt Minh giành được chính quyền khi Nhật vừa đầu hàng, và Bảo Đại thoái vị. Theo cách đọc của trang, đổi thay năm 1945 đến từ tổ chức trong dân cộng với thời cơ, không đến từ ngai vàng.",
    lessons: [
      { name: "Các Cuộc Khởi Nghĩa Cần Vương", url: "bai-hoc/nha-nguyen-cac-cuoc-khoi-nghia-can-vuong.html" },
      { name: "Khởi Nghĩa Yên Thế", url: "bai-hoc/nha-nguyen-khoi-nghia-yen-the.html" },
      { name: "1885–1896 · Cần Vương, Ký Rồi Vẫn Đánh", url: "bai-hoc/nha-nguyen-chapter3-tong-quan.html" },
      { name: "1897–1918 · Khai Thác Thuộc Địa & Đường Cứu Nước Mới", url: "bai-hoc/nha-nguyen-chapter4-tong-quan.html" },
      { name: "1919–1945 · Đến Ngày Trao Ấn", url: "bai-hoc/nha-nguyen-chapter5-tong-quan.html" }
    ],
    figures: [
      { name: "Hoàng Hoa Thám", url: "nhan-vat/hoang-hoa-tham.html", role: "official" },
      { name: "Phan Bội Châu", url: "nhan-vat/phan-boi-chau.html", role: "advisor" },
      { name: "Phan Châu Trinh", url: "nhan-vat/phan-chau-trinh.html", role: "advisor" },
      { name: "Cường Để", url: "nhan-vat/cuong-de.html", role: "advisor" },
      { name: "Lương Văn Can", url: "nhan-vat/luong-van-can.html", role: "advisor" },
      { name: "Huỳnh Thúc Kháng", url: "nhan-vat/huynh-thuc-khang.html", role: "advisor" },
      { name: "Trần Quý Cáp", url: "nhan-vat/tran-quy-cap.html", role: "advisor" },
      { name: "Nguyễn Thái Học", url: "nhan-vat/nguyen-thai-hoc.html", role: "official" },
      { name: "Hồ Chí Minh", url: "nhan-vat/ho-chi-minh.html", role: "official" }
    ],
    lineConnections: []
  },

  pt10: {
    category: "Quy Luật Lịch Sử 10",
    title: "Dĩ bất biến ứng vạn biến — Nhượng bộ có tính toán",
    period: "Pattern Quy luật",
    desc: "1945–1946: Đồng thời 3 kẻ thù, ngân khố rỗng, chính quyền chưa có kinh nghiệm. Sách lược sống còn: xác định 'bất biến' (quân đội, an ninh, tuyên truyền — không nhường bao giờ) và 'vạn biến' (lương thực, tiền Quan kim, 70 ghế QH hình thức — có thể nhường). Hòa Tưởng đuổi Tưởng mà không tốn một viên đạn. Hiệp định Sơ bộ mua 9 tháng hòa bình bằng nhân nhượng kỹ thuật. Tạm ước Fontainebleau mua thêm 3 tháng để chuẩn bị Việt Bắc. Mỗi ngày hòa bình có giá cụ thể — và đáng bỏ ra.",
    lessons: [
      { name: "Hòa Tưởng Đánh Pháp", url: "bai-hoc/khang-chien-hoa-tuong-danh-phap.html" },
      { name: "Hiệp Định Sơ Bộ & Tạm Ước", url: "bai-hoc/khang-chien-hiep-dinh-so-bo-tam-uoc.html" },
      { name: "Lời Kêu Gọi TQKC — Red Line", url: "bai-hoc/khang-chien-loi-keu-goi-tqkc.html" }
    ],
    figures: [
      { name: "Hồ Chí Minh", url: "nhan-vat/ho-chi-minh.html", role: "king" },
      { name: "Trường Chinh", url: "nhan-vat/truong-chinh.html", role: "official" },
      { name: "Pháp & Tưởng", url: "nhan-vat/phap-va-tuong-gioi-thach.html", role: "enemy" }
    ],
    lineConnections: []
  },

  khang_chien: {
    category: "Kháng chiến chống Pháp · Chương 1",
    title: "Bảo Vệ Chính Quyền Non Trẻ (1945–1947)",
    period: "09/1945 – 02/1947",
    desc: "Giai đoạn sinh tồn: vừa đối phó 3 kẻ thù đồng thời (Tưởng, Pháp, nội phản), vừa xây dựng chính quyền, vừa mua thời gian bằng ngoại giao thực dụng. Đỉnh điểm: Lời kêu gọi Toàn quốc Kháng chiến 19/12/1946 và 60 ngày đêm bảo vệ Hà Nội 1946–1947.",
    lessons: [
      { name: "1945–1947 · Tổng quan Chương 1", url: "bai-hoc/khang-chien-chapter1-tong-quan.html" },
      { name: "09/1945 · Tuần lễ Vàng & Quỹ Độc lập", url: "bai-hoc/khang-chien-tuan-le-vang-quy-doc-lap.html" },
      { name: "23/09/1945 · Nam Bộ Kháng chiến", url: "bai-hoc/khang-chien-nam-bo-khang-chien.html" },
      { name: "Hòa Tưởng Đánh Pháp", url: "bai-hoc/khang-chien-hoa-tuong-danh-phap.html" },
      { name: "Hiệp Định Sơ Bộ & Tạm Ước", url: "bai-hoc/khang-chien-hiep-dinh-so-bo-tam-uoc.html" },
      { name: "19/12/1946 · Lời Kêu Gọi TQKC", url: "bai-hoc/khang-chien-loi-keu-goi-tqkc.html" },
      { name: "60 Ngày Đêm Bảo Vệ Hà Nội", url: "bai-hoc/khang-chien-60-ngay-dem-ha-noi.html" }
    ],
    figures: [
      { name: "Hồ Chí Minh",             url: "nhan-vat/ho-chi-minh.html",             role: "king"    },
      { name: "Võ Nguyên Giáp",          url: "nhan-vat/vo-nguyen-giap.html",          role: "official" },
      { name: "Trường Chinh",            url: "nhan-vat/truong-chinh.html",            role: "advisor" },
      { name: "Trịnh Văn Bô",           url: "nhan-vat/trinh-van-bo.html",           role: "official" },
      { name: "Quyết Tử Quân Hà Nội",   url: "nhan-vat/quyet-tu-quan-ha-noi.html",   role: "official" },
      { name: "Pháp & Tưởng Giới Thạch", url: "nhan-vat/phap-va-tuong-gioi-thach.html", role: "enemy" }
    ],
    lineConnections: ["line-nguyen-khangchien", "line-khangchien-c2"]
  },

  khang_chien_c2: {
    category: "Kháng chiến chống Pháp · Chương 2",
    title: "Chủ Lực Trưởng Thành & Giành Thế Chủ Động (1947–1950)",
    period: "10/1947 – 10/1950",
    desc: "Pháp tấn công Việt Bắc 1947 với Kế hoạch Lea — ta phá tan bằng phục kích Sông Lô và Đèo Bông Lau. 1948–1949 xây dựng hậu phương tự lực, thành lập Đại đoàn 308. Chiến dịch Biên giới 1950: lần đầu tiên ta chủ động tiến công, tiêu diệt 8.000 quân Pháp, giải phóng 750km biên giới, khai thông viện trợ quốc tế và giành thế chủ động chiến lược.",
    lessons: [
      { name: "1947–1950 · Tổng quan Chương 2", url: "bai-hoc/khang-chien-chapter2-tong-quan.html" },
      { name: "10–12/1947 · Chiến dịch Việt Bắc — Phá tan Kế hoạch Lea", url: "bai-hoc/khang-chien-viet-bac-1947.html" },
      { name: "10–11/1947 · Thủy chiến Sông Lô & Đèo Bông Lau", url: "bai-hoc/khang-chien-song-lo-bong-lau.html" },
      { name: "1948–1949 · Thi đua Yêu nước & Hậu phương kháng chiến", url: "bai-hoc/khang-chien-thi-dua-yeu-nuoc.html" },
      { name: "1948 · Pháp đánh lâu dài & Chính quyền Bảo Đại", url: "bai-hoc/khang-chien-phap-bao-dai.html" },
      { name: "28/08/1949 · Thành lập Đại đoàn 308 — Quân Tiên Phong", url: "bai-hoc/khang-chien-dai-doan-308.html" },
      { name: "09–10/1950 · Chiến dịch Biên giới — Giành thế chủ động", url: "bai-hoc/khang-chien-bien-gioi-1950.html" }
    ],
    figures: [
      { name: "Hồ Chí Minh",                   url: "nhan-vat/ho-chi-minh.html",                        role: "king"     },
      { name: "Võ Nguyên Giáp",                url: "nhan-vat/vo-nguyen-giap.html",                    role: "official" },
      { name: "Trần Đại Nghĩa",               url: "nhan-vat/tran-dai-nghia.html",                    role: "advisor" },
      { name: "Văn Cao",                       url: "nhan-vat/van-cao.html",                           role: "advisor" },
      { name: "La Văn Cầu",                   url: "nhan-vat/la-van-cau.html",                        role: "official" },
      { name: "Bộ Chỉ Đạo Biên Giới 1950",   url: "nhan-vat/bo-chi-dao-chien-dich-bien-gioi-1950.html", role: "official" },
      { name: "Tướng Pháp Valluy & Revers",   url: "nhan-vat/tuong-phap-valluy-revers.html",           role: "enemy" }
    ],
    lineConnections: ["line-khangchien-c2"]
  },

  khang_chien_c3: {
    category: "Kháng chiến chống Pháp — Chương 3",
    title: "Quyết Chiến Chiến Lược — Điện Biên Phủ & Genève (1950–1954)",
    period: "11/1950 — 07/1954",
    desc: "Pháp cầu viện Mỹ, 73% chi phí chiến tranh do Mỹ tài trợ. Kế hoạch Navarre lập Tập đoàn cứ điểm Điện Biên Phủ. Đại tướng Võ Nguyên Giáp đổi 'đánh nhanh thắng nhanh' sang 'đánh chắc tiến chắc' — 260.000 dân công kéo pháo qua đèo Pha Đin. 56 ngày đêm (13/03–07/05/1954) tiêu diệt 16.200 quân Pháp. Hiệp định Genève 21/07/1954 công nhận độc lập Việt Nam.",
    lessons: [
      { name: "1950–1954 — Tổng quan Chương 3", url: "bai-hoc/khang-chien-chapter3-tong-quan.html" },
      { name: "Kế hoạch Navarre & Can thiệp Mỹ", url: "bai-hoc/khang-chien-ke-hoach-navarre.html" },
      { name: "01/1954 — Hoãn nổ súng, kéo pháo ra", url: "bai-hoc/khang-chien-hoan-no-sung-keo-phao-ra.html" },
      { name: "Đông Xuân 1953–1954 — Năm đòn thần tốc", url: "bai-hoc/khang-chien-dong-xuan-1953-1954.html" },
      { name: "13/03–07/05/1954 — Điện Biên Phủ", url: "bai-hoc/khang-chien-dien-bien-phu-1954.html" },
      { name: "21/07/1954 — Hiệp định Genève", url: "bai-hoc/khang-chien-hiep-dinh-geneve-1954.html" }
    ],
    figures: [
      { name: "Đại tướng Võ Nguyên Giáp",        url: "nhan-vat/vo-nguyen-giap.html",         role: "king"     },
      { name: "Phạm Văn Đồng",                    url: "nhan-vat/pham-van-dong.html",          role: "official" },
      { name: "Tướng De Castries",                url: "nhan-vat/tuong-de-castries.html",      role: "enemy"    },
      { name: "Anh hùng ĐBP — Phan Đình Giót…",  url: "nhan-vat/anh-hung-dien-bien-phu.html", role: "official" },
      { name: "Dân công hỏa tuyến & Xe đạp thồ", url: "nhan-vat/dan-cong-xe-dap-tho.html",    role: "official" },
      { name: "Hồ Chí Minh",                      url: "nhan-vat/ho-chi-minh.html",            role: "king"     }
    ],
    lineConnections: ["line-c2-c3"]
  },

  khang_my_c1: {
    category: "Kh\u00e1ng chi\u1ebfn ch\u1ed1ng M\u1ef9 (1954\u20131975)",
    title: "21 N\u0103m Kh\u00e1ng Chi\u1ebfn \u2014 T\u1eeb \u0110\u1ed3ng Kh\u1edfi \u0110\u1ebfn \u0110\u1ea1i Th\u1eafng 30/04/1975",
    period: "1954 \u2014 30/04/1975",
    desc: "21 n\u0103m kh\u00e1ng chi\u1ebfn v\u1edbi 5 giai \u0111o\u1ea1n chi\u1ebfn l\u01b0\u1ee3c: (1) \u0110\u1ed3ng kh\u1edfi & M\u1eb7t tr\u1eadn DTGP 1954\u20131960; (2) \u0110\u00e1nh b\u1ea1i Chi\u1ebfn tranh \u0110\u1eb7c bi\u1ec7t 1961\u20131965 \u2014 \u1ea4p B\u1eafc, ph\u00e1 \u1ea4p chi\u1ebfn l\u01b0\u1ee3c; (3) \u0110\u00e1nh b\u1ea1i Chi\u1ebfn tranh C\u1ee5c b\u1ed9 1965\u20131968 \u2014 V\u1ea1n T\u01b0\u1eddng, M\u1eadu Th\u00e2n, Johnson xu\u1ed1ng thang; (4) \u0110\u00e1nh b\u1ea1i Vi\u1ec7t Nam h\u00f3a 1969\u20131973 \u2014 \u0110\u01b0\u1eddng 9 Nam L\u00e0o, Th\u00e0nh c\u1ed5 Qu\u1ea3ng Tr\u1ecb, \u0110i\u1ec7n Bi\u00ean Ph\u1ee7 tr\u00ean kh\u00f4ng, Hi\u1ec7p \u0111\u1ecbnh Paris; (5) T\u1ed5ng ti\u1ebfn c\u00f4ng 1975 \u2014 T\u00e2y Nguy\u00ean, Hu\u1ebf-\u0110\u00e0 N\u1eb5ng, Chi\u1ebfn d\u1ecbch H\u1ed3 Ch\u00ed Minh, 30/04/1975.",
    lessons: [
      { name: "\u2014 Ch.1 \u2014 1954\u20131960 \u2014 T\u1ed5ng quan Ch\u01b0\u01a1ng 1", url: "bai-hoc/khang-my-chapter1-tong-quan.html" },
      { name: "M\u1ef9-Di\u1ec7m vi ph\u1ea1m Gen\u00e8ve & Lu\u1eadt 10/59", url: "bai-hoc/khang-my-my-diem-luat-10-59.html" },
      { name: "01/1959 \u2014 Ngh\u1ecb quy\u1ebft 15 TW \u0110\u1ea3ng", url: "bai-hoc/khang-my-nghi-quyet-15.html" },
      { name: "17/01/1960 \u2014 \u0110\u1ed3ng kh\u1edfi B\u1ebfn Tre & \u0110\u1ed9i qu\u00e2n T\u00f3c d\u00e0i", url: "bai-hoc/khang-my-dong-khoi-ben-tre.html" },
      { name: "20/12/1960 \u2014 M\u1eb7t tr\u1eadn DTGP mi\u1ec1n Nam", url: "bai-hoc/khang-my-mat-tran-dan-toc-giai-phong.html" },
      { name: "\u2014 Ch.2 \u2014 1961\u20131965 \u2014 T\u1ed5ng quan Ch\u01b0\u01a1ng 2", url: "bai-hoc/khang-my-chapter2-tong-quan.html" },
      { name: "1959\u20131961 \u2014 \u0110\u01b0\u1eddng Tr\u01b0\u1eddng S\u01a1n & T\u00e0u kh\u00f4ng s\u1ed1", url: "bai-hoc/khang-my-truong-son-tau-khong-so.html" },
      { name: "02/01/1963 \u2014 Chi\u1ebfn th\u1eafng \u1ea4p B\u1eafc", url: "bai-hoc/khang-my-ap-bac-1963.html" },
      { name: "1963 \u2014 Ph\u00e1 \u1ea4p chi\u1ebfn l\u01b0\u1ee3c & \u0110\u1ea3o ch\u00ednh Di\u1ec7m", url: "bai-hoc/khang-my-pha-ap-chien-luoc-1963.html" },
      { name: "1964\u20131965 \u2014 B\u00ecnh Gi\u1ea3, Ba Gia, \u0110\u1ed3ng Xo\u00e0i", url: "bai-hoc/khang-my-binh-gia-ba-gia-dong-xoai.html" },
      { name: "\u2014 Ch.3 \u2014 1965\u20131968 \u2014 T\u1ed5ng quan Ch\u01b0\u01a1ng 3", url: "bai-hoc/khang-my-chapter3-tong-quan.html" },
      { name: "08/1965 \u2014 Tr\u1eadn V\u1ea1n T\u01b0\u1eddng & 'T\u00ecm M\u1ef9 m\u00e0 \u0111\u00e1nh'", url: "bai-hoc/khang-my-van-tuong-tim-my-ma-danh.html" },
      { name: "1965\u20131967 \u2014 \u0110\u00e1nh b\u1ea1i 2 cu\u1ed9c ph\u1ea3n c\u00f4ng m\u00f9a kh\u00f4", url: "bai-hoc/khang-my-hai-cuoc-phan-cong-mua-kho.html" },
      { name: "T\u1ebft 1968 \u2014 T\u1ed5ng ti\u1ebfn c\u00f4ng M\u1eadu Th\u00e2n", url: "bai-hoc/khang-my-mau-than-1968.html" },
      { name: "31/03/1968 \u2014 M\u1ef9 xu\u1ed1ng thang & \u0110\u00e0m ph\u00e1n Paris", url: "bai-hoc/khang-my-my-xuong-thang-dam-phan-paris.html" },
      { name: "\u2014 Ch.4 \u2014 1969\u20131973 \u2014 T\u1ed5ng quan Ch\u01b0\u01a1ng 4", url: "bai-hoc/khang-my-chapter4-tong-quan.html" },
      { name: "06/06/1969 \u2014 Ch\u00ednh ph\u1ee7 CMLT CHMNVN", url: "bai-hoc/khang-my-chinh-phu-cmlt.html" },
      { name: "02/1971 \u2014 \u0110\u01b0\u1eddng 9 Nam L\u00e0o & Lam S\u01a1n 719 \u0111\u1ea1i b\u1ea1i", url: "bai-hoc/khang-my-duong-9-nam-lao-1971.html" },
      { name: "1972 \u2014 Ti\u1ebfn c\u00f4ng chi\u1ebfn l\u01b0\u1ee3c & Th\u00e0nh c\u1ed5 Qu\u1ea3ng Tr\u1ecb 81 ng\u00e0y", url: "bai-hoc/khang-my-tien-cong-1972-thanh-co-quang-tri.html" },
      { name: "18\u201330/12/1972 \u2014 \u0110i\u1ec7n Bi\u00ean Ph\u1ee7 tr\u00ean kh\u00f4ng", url: "bai-hoc/khang-my-dien-bien-phu-tren-khong-1972.html" },
      { name: "\u2014 Ch.5 \u2014 1973\u20131975 \u2014 T\u1ed5ng quan Ch\u01b0\u01a1ng 5", url: "bai-hoc/khang-my-chapter5-tong-quan.html" },
      { name: "01/1975 \u2014 Hi\u1ec7p \u0111\u1ecbnh Paris & \u0110\u00f2n trinh s\u00e1t Ph\u01b0\u1edbc Long", url: "bai-hoc/khang-my-hiep-dinh-paris-phuoc-long.html" },
      { name: "10\u201324/03/1975 \u2014 Chi\u1ebfn d\u1ecbch T\u00e2y Nguy\u00ean & Bu\u00f4n Ma Thu\u1ed9t", url: "bai-hoc/khang-my-tay-nguyen-buon-ma-thuot.html" },
      { name: "21\u201329/03/1975 \u2014 Chi\u1ebfn d\u1ecbch Hu\u1ebf - \u0110\u00e0 N\u1eb5ng & Th\u1ea7n t\u1ed1c", url: "bai-hoc/khang-my-hue-da-nang-than-toc.html" },
      { name: "26\u201330/04/1975 \u2014 Chi\u1ebfn d\u1ecbch HCM & \u0110\u1ea1i th\u1eafng 30/04", url: "bai-hoc/khang-my-chien-dich-ho-chi-minh-30-04.html" }
    ],
    figures: [
      { name: "Hồ Chí Minh",                      url: "nhan-vat/ho-chi-minh.html",                          role: "king"     },
      { name: "Đại tướng Võ Nguyên Giáp",          url: "nhan-vat/vo-nguyen-giap.html",                       role: "official" },
      { name: "Nữ tướng Nguyễn Thị Định",          url: "nhan-vat/nguyen-thi-dinh.html",                      role: "official" },
      { name: "Luật sư Nguyễn Hữu Thọ",            url: "nhan-vat/nguyen-huu-tho.html",                       role: "official" },
      { name: "Nguyễn Văn Trỗi",                   url: "nhan-vat/nguyen-van-troi.html",                      role: "official" },
      { name: "HT. Thích Quảng Đức",               url: "nhan-vat/hoa-thuong-thich-quang-duc.html",            role: "official" },
      { name: "Nguyễn Văn Lém (Bảy Lốp)",          url: "nhan-vat/nguyen-van-lem.html",                       role: "official" },
      { name: "KTS. Huỳnh Tấn Phát",               url: "nhan-vat/huynh-tan-phat.html",                       role: "official" },
      { name: "Kíp xe tăng 390 & Bùi Quang Thận", url: "nhan-vat/kip-xe-tang-390-va-bui-quang-than.html",    role: "official" },
      { name: "Đại tướng Nguyễn Chí Thanh",       url: "nhan-vat/nguyen-chi-thanh.html",                     role: "official" },
      { name: "Bà Nguyễn Thị Bình",                url: "nhan-vat/nguyen-thi-binh.html",                      role: "official" },
      { name: "Anh hùng Phạm Tuân",                url: "nhan-vat/pham-tuan.html",                            role: "official" },
      { name: "Thuyền trưởng Bông Văn Đĩa",       url: "nhan-vat/bong-van-dia.html",                         role: "official" },
      { name: "GS.BS Đặng Văn Ngữ",               url: "nhan-vat/dang-van-ngu.html",                         role: "official" },
      { name: "GS Hồ Đắc Di",                     url: "nhan-vat/ho-dac-di.html",                            role: "official" },
      { name: "GS.BS Tôn Thất Tùng",              url: "nhan-vat/ton-that-tung.html",                        role: "official" }
    ],
    lineConnections: ["line-c3-khangmy"]
  }
};