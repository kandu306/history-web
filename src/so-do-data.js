// =============================================================
//  so-do-data.js — Dữ liệu triều đình Việt Nam
//  Cách thêm nội dung mới:
//    • Thêm vua/quan: thêm object vào columns[] của ERA tương ứng
//    • Thêm triều đại: thêm ERA object mới vào cuối DYNASTY_DATA
//    • Đổi màu card: sửa thuộc tính cardStyle / titleStyle / ...
// =============================================================

const DYNASTY_DATA = [

  // ─────────────────────────────────────────────────
  // ERA 1: ĐẤU TRANH GIÀNH ĐỘC LẬP
  // ─────────────────────────────────────────────────
  {
    id: "era-dau-tranh",
    label: "Thời kỳ đấu tranh giành độc lập · 40 – 937 SCN",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/hai-ba-trung.html",
          crown: "👑", title: "Nữ Vương",
          name: "Trưng Nữ Vương", realName: "Trưng Trắc & Trưng Nhị",
          years: "📅 40 – 43 SCN",
          note: "Cuộc khởi nghĩa độc lập đầu tiên. Đánh đuổi Tô Định, lập vương quốc tự trị ngắn ngủi."
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/ly-bi.html",
          crown: "👑", title: "Nam Việt Đế",
          name: "Lý Nam Đế", realName: "Lý Bí (Lý Bôn)",
          years: "📅 544 – 548 SCN",
          note: "Đuổi Thứ sử Tiêu Tư, xưng Nam Việt Đế, lập nước Vạn Xuân năm 544. Thua Trần Bá Tiên, mất năm 548."
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/trieu-quang-phuc.html",
          crown: "👑", title: "Triệu Việt Vương",
          name: "Triệu Việt Vương", realName: "Triệu Quang Phục",
          years: "📅 548 – 571 SCN",
          note: "Kháng chiến du kích ở đầm Dạ Trạch, giữ Vạn Xuân. Hành trạng chủ yếu được biết qua sử Việt."
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/phung-hung.html",
          crown: "👑", title: "Bố Cái Đại Vương",
          name: "Phùng Hưng", realName: "Phùng Hưng",
          years: "📅 791 SCN",
          note: "Thủ lĩnh Đường Lâm. Chiếm phủ trị năm 791, mất sau đó không lâu."
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/khuc-thua-du.html",
          crown: "👑", title: "Khúc Tiên chúa",
          name: "Khúc Thừa Dụ", realName: "Khúc Thừa Dụ",
          years: "📅 Khi nhà Đường mất",
          note: "Đời đầu của họ Khúc. Được suy tôn làm chúa khi nhà Đường mất, không sống được bao lâu (theo Lê Tung)."
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/duong-dinh-nghe.html",
          crown: "👑", title: "Tiết Độ Sứ",
          name: "Dương Đình Nghệ", realName: "Dương Đình Nghệ",
          years: "📅 931 – 937 SCN",
          note: "Giải phóng Giao Châu khỏi Nam Hán. Cha vợ của Ngô Quyền, bị nha tướng Kiều Công Tiễn giết năm 937."
        },
        officials: []
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // ERA 2: NGÔ VƯƠNG
  // ─────────────────────────────────────────────────
  {
    id: "era-ngo-vuong",
    label: "Ngô Vương · 939 – 944 SCN",
    dividerBefore: "⚔️ 938 — Ngô Quyền đánh Bạch Đằng, kết thúc 1.000 năm Bắc thuộc",
    columns: [
      {
        king: {
          href: "nhan-vat/ngo-quyen.html",
          crown: "👑", title: "Ngô Vương",
          name: "Ngô Quyền", realName: "Ngô Quyền",
          years: "📅 939 – 944 SCN",
          note: "Chiến thắng Bạch Đằng 938. Khép lại thời Bắc thuộc. Mất khi 47 tuổi, chưa kịp xây dựng thể chế."
        },
        officials: []
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // ERA 3: NHÀ ĐINH
  // ─────────────────────────────────────────────────
  {
    id: "era-nha-dinh",
    label: "Nhà Đinh · 968 – 980 SCN",
    dividerBefore: "🌀 Loạn 12 Sứ Quân · 944 – 968",
    columns: [
      {
        king: {
          href: "nhan-vat/dinh-bo-linh.html",
          crown: "👑", title: "Đinh Tiên Hoàng",
          name: "Đinh Bộ Lĩnh", realName: "Đinh Hoàn",
          years: "📅 968 – 979 SCN",
          note: "Dẹp loạn 12 Sứ Quân. Lập Nhà Đinh, đặt tên nước Đại Cồ Việt. Bị ám sát năm 979."
        },
        officials: [
          { href: "nhan-vat/duong-van-nga.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Hoàng Hậu", name: "Dương Vân Nga", desc: "Hoàng hậu Nhà Đinh → Tiền Lê. Cầu nối quyền lực hai triều đại" }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // ERA 4: NHÀ TIỀN LÊ
  // ─────────────────────────────────────────────────
  {
    id: "era-tien-le",
    label: "Nhà Tiền Lê · 980 – 1009 SCN",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/le-hoan.html",
          crown: "👑", title: "Lê Đại Hành",
          name: "Lê Hoàn", realName: "Lê Hoàn",
          years: "📅 980 – 1005 SCN",
          note: "Đại thắng quân Tống 981 & quân Chiêm. Điều phối quyền lực bằng cả cương lẫn nhu."
        },
        officials: [
          { href: "nhan-vat/duong-van-nga.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Hoàng Hậu / Nhiếp Chính", name: "Dương Vân Nga", desc: "Cựu hoàng hậu Nhà Đinh, trao áo long bào cho Lê Hoàn" },
          { href: "nhan-vat/thien-su-van-hanh.html", iconClass: "icon-advisor", icon: "🧘", roleClass: "role-advisor", role: "Cố Vấn Tối Cao", name: "Thiền Sư Vạn Hạnh", desc: "Cố vấn tinh thần dưới thời Tiền Lê → đưa Lý Công Uẩn lên ngôi" }
        ]
      },
      {
        king: {
          href: "nhan-vat/le-long-dinh.html",
          crown: "👑", title: "Lê Ngọa Triều",
          name: "Lê Long Đĩnh", realName: "Lê Long Đĩnh",
          years: "📅 1005 – 1009 SCN",
          note: "Vị vua cuối Tiền Lê. Bạo ngược khiến triều đình mất lòng dân — mở đường cho sự ra đời Nhà Lý."
        },
        officials: [
          { href: "nhan-vat/thien-su-van-hanh.html", iconClass: "icon-advisor", icon: "🧘", roleClass: "role-advisor", role: "Cố Vấn Bí Mật", name: "Thiền Sư Vạn Hạnh", desc: "Bí mật vận động đưa Lý Công Uẩn thay thế Tiền Lê" }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // ERA 5: NHÀ LÝ
  // ─────────────────────────────────────────────────
  {
    id: "era-nha-ly",
    label: "Nhà Lý (Đại Việt) · 1009 – 1225 SCN",
    dividerBefore: "🌟 1009 — Lý Công Uẩn lên ngôi, khai sáng Nhà Lý · Đại Việt ra đời",
    columns: [
      {
        king: {
          href: "nhan-vat/ly-cong-uan.html",
          crown: "👑", title: "Lý Thái Tổ — Khai Quốc",
          name: "Lý Công Uẩn", realName: "Lý Công Uẩn",
          years: "📅 1009 – 1028 SCN",
          note: "Dời đô từ Hoa Lư về Thăng Long. Đặt nền móng quốc gia văn minh, mở kỷ nguyên 216 năm Nhà Lý."
        },
        officials: [
          { href: "nhan-vat/thien-su-van-hanh.html", iconClass: "icon-advisor", icon: "🧘", roleClass: "role-advisor", role: "Cha Đỡ Đầu Tinh Thần", name: "Thiền Sư Vạn Hạnh", desc: "Người đưa Lý Công Uẩn lên ngôi, nền tảng tư tưởng Phật giáo Nhà Lý" },
          { href: "nhan-vat/dao-cam-moc.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Đệ Nhất Công Thần Khai Quốc", name: "Đào Cam Mộc", desc: "Vận động bá quan, thuyết phục Lý Công Uẩn nhận ngai vàng. Không đổ một giọt máu" },
          { href: "nhan-vat/luu-co.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Kiến Trúc Sư Thầm Lặng", name: "Lưu Cơ", desc: "Lão thần ba triều — xây nền móng Đại La trước khi dời đô. Nhà kỹ trị sinh tồn qua biến động" },
          { href: "nhan-vat/nguyen-dao-thanh.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Chánh Sứ Ngoại Giao Văn Hóa", name: "Nguyễn Đạo Thanh", desc: "Dẫn đoàn sang nhà Tống năm 1018, thỉnh Kinh Tam Tạng — ngoại giao văn hóa xác lập vị thế Đại Việt" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-thai-tong.html",
          crown: "👑", title: "Lý Thái Tông — Củng Cố",
          name: "Lý Thái Tông", realName: "Lý Phật Mã",
          years: "📅 1028 – 1054 SCN",
          note: "Lập bộ luật Hình thư — bộ luật thành văn đầu tiên. Chinh phục Chiêm Thành, mở rộng lãnh thổ phía Nam."
        },
        officials: [
          { href: "nhan-vat/le-phung-hieu.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Đại Danh Tướng Cấm Vệ", name: "Lê Phụng Hiểu", desc: "Một mình xông vào cửa Quảng Phúc, chém chết Vũ Đức Vương, cứu ngai vàng Loạn Tam Vương 1028" },
          { href: "nhan-vat/ly-nhat-quang.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Tri Châu Nghệ An", name: "Lý Nhật Quang", desc: "Thu thuế, lập trại, chứa lương ở Nghệ An. Được gia phong tước vương năm 1044" },
          { href: "nhan-vat/nung-tri-cao.html", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy", role: "Thủ Lĩnh Đối Kháng", name: "Nùng Trí Cao", desc: "3 lần lập quốc, vây hãm Quảng Châu 50 ngày — đối thủ nội địa buộc nhà Lý dùng đến quân sự" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-thanh-tong.html",
          crown: "👑", title: "Lý Thánh Tông — Văn Trị",
          name: "Lý Thánh Tông", realName: "Lý Nhật Tôn",
          years: "📅 1054 – 1072 SCN",
          note: "Đặt tên nước Đại Việt. Lập Văn Miếu. Khai sáng nền học thuật chính thống."
        },
        officials: [
          { href: "nhan-vat/hoang-hau-y-lan.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Nguyên Phi / Nhiếp Chính", name: "Ỷ Lan", desc: "Nhiếp chính khi vua chinh phạt Chiêm 1069. Tài trí hiếm có" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-nhan-tong.html",
          crown: "👑", title: "Lý Nhân Tông — Đỉnh Cao",
          name: "Lý Nhân Tông", realName: "Lý Càn Đức",
          years: "📅 1072 – 1127 SCN",
          note: "Lên ngôi năm 7 tuổi. Trị vì 56 năm — dài nhất Nhà Lý. Chiến thắng Tống 1075–1077, lập khoa thi đầu tiên."
        },
        officials: [
          { href: "nhan-vat/hoang-hau-y-lan.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Linh Nhân Thái Hậu", name: "Ỷ Lan", desc: "Trông việc nước khi vua đi đánh Chiêm (1069). Làm thái hậu từ 1073, sau vụ bức chết Dương thái hậu" },
          { href: "nhan-vat/le-van-thinh.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Đỗ Đầu Khoa 1075 · Thái Sư", name: "Lê Văn Thịnh", desc: "Đỗ đầu khoa thi đầu tiên. Đàm phán biên giới với nhà Tống. Bị hạ bệ vì vụ án \"hóa hổ\"" },
          { href: "nhan-vat/ly-dao-thanh.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thái Sư · Thái Phó", name: "Lý Đạo Thành", desc: "Giúp vua nhỏ 1072, ra coi Nghệ An 1073, trở lại làm thái phó 1074" },
          { href: "nhan-vat/ly-thuong-kiet.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Đại Tướng · Chiến Lược Gia", name: "Lý Thường Kiệt", desc: "Tiên phát chế nhân — tấn công Tống 1075, trận sông Như Nguyệt 1077. Tác giả Nam quốc sơn hà" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-than-tong.html",
          crown: "👑", title: "Lý Thần Tông — Nhân Vật Bản Lề",
          name: "Lý Thần Tông", realName: "Lý Dương Hoán",
          years: "📅 1128 – 1138 SCN",
          note: "Hoàng đế thứ 5. Con nuôi Lý Nhân Tông. Bệnh nặng năm 1136, truyền thuyết kể là hóa hổ. Mất năm 23 tuổi, để lại vua mới 3 tuổi."
        },
        officials: [
          { href: "nhan-vat/nguyen-minh-khong.html", iconClass: "icon-advisor", icon: "🧘", roleClass: "role-advisor", role: "Quốc Sư · Thiền Sư", name: "Nguyễn Minh Không", desc: "Chữa bệnh \"hóa hổ\" cho vua, được phong Quốc Sư (1136). Mất năm 1141" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-anh-tong.html",
          crown: "👑", title: "Lý Anh Tông — Vua Ba Tuổi & Lời Di Chiếu",
          name: "Lý Anh Tông", realName: "Lý Thiên Tộ",
          years: "📅 1138 – 1175 SCN",
          note: "Lên ngôi năm 3 tuổi, trị vì 37 năm. Lập thương cảng Vân Đồn (1149), Tống phong An Nam quốc vương (1164). Phế con lớn, gửi con 3 tuổi cho Tô Hiến Thành."
        },
        officials: [
          { href: "nhan-vat/to-hien-thanh.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thái Phó · Trụ Cột Pháp Trị", name: "Tô Hiến Thành", desc: "Bắt Thân Lợi (1141), thái úy 1159, từ chối vàng của thái hậu 1175, tiến cử Trần Trung Tá 1179" },
          { href: "nhan-vat/do-anh-vu.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thái Úy Phụ Chính", name: "Đỗ Anh Vũ", desc: "Dẹp Thân Lợi 1141. Lộng quyền, trả thù những người đã bắt mình" },
          { href: "nhan-vat/duong-tu-minh.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thủ Lĩnh Phú Lương · Phò Mã", name: "Dương Tự Minh", desc: "Giữ các khe động biên giới, đánh Đàm Hữu Lượng 1145, bị đày sau vụ bắt Đỗ Anh Vũ" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-cao-tong.html",
          crown: "👑", title: "Lý Cao Tông — Cơ Nghiệp Suy Từ Đây",
          name: "Lý Cao Tông", realName: "Lý Long Trát",
          years: "📅 1175 – 1210 SCN",
          note: "Lên ngôi năm 3 tuổi. Xây cất, chơi bời, quan buôn kiện bán chức; đói kém, giặc cướp nổi khắp nơi. Chạy loạn lên Quy Hóa năm 1209."
        },
        officials: [
          { href: "nhan-vat/dam-di-mong.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thái Phó · Thái Bảo", name: "Đàm Dĩ Mông", desc: "Đứng đầu triều trong những năm loạn lạc. Đánh roi người tố cáo mình" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-hue-tong.html",
          cardStyle: "border-color: rgba(155,28,28,0.45); background: linear-gradient(135deg, #1c0a0a 0%, #2d1010 100%); color: white;",
          crown: "👑",
          title: "Lý Huệ Tông — Vua Bù Nhìn Cuối Cùng", titleStyle: "color:#fca5a5;",
          name: "Lý Huệ Tông", nameStyle: "color:white;",
          realName: "Lý Sảm · Nhà Trần gọi: Huệ Quang thái sư", realNameStyle: "color:#d6d3d1;",
          years: "📅 1210 – 1224 SCN", yearsStyle: "background:rgba(0,0,0,0.3); color:#fca5a5;",
          note: "Lấy con gái họ Trần khi chạy loạn 1209. Mắc bệnh, truyền ngôi cho con gái rồi xuất gia 1224, bị ép tự thắt cổ năm 1226.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/to-trung-tu.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thái Úy Phụ Chính", name: "Tô Trung Từ", desc: "Cậu của Trần thị. Nắm quyền đầu đời Huệ Tông, bị giết năm 1211" },
          { href: "nhan-vat/tran-tu-khanh.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thái Úy Phụ Chính", name: "Trần Tự Khánh", desc: "Anh hoàng hậu Trần thị. Nắm việc nước khi vua mắc bệnh" },
          { href: "nhan-vat/doan-thuong.html", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy", role: "Thủ Lĩnh Châu Hồng", name: "Đoàn Thượng", desc: "Xưng vương một cõi, không theo nhà Trần, bị giết năm 1228" },
          { href: "nhan-vat/nguyen-non.html", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy", role: "Thủ Lĩnh Bắc Giang", name: "Nguyễn Nộn", desc: "Từ cư sĩ chùa Phù Đổng thành Đại Thắng Vương, mất 1229" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ly-chieu-hoang.html",
          cardStyle: "border-color: rgba(124,58,237,0.5); background: linear-gradient(135deg, #2d1b5a 0%, #4c1d8a 100%); color: white;",
          crown: "👑",
          title: "Lý Chiêu Hoàng — Nữ Hoàng Cuối", titleStyle: "color:#c4b5fd;",
          name: "Lý Chiêu Hoàng", nameStyle: "color:white;",
          realName: "Lý Phật Kim · Chiêu Thánh Hoàng hậu", realNameStyle: "color:#ddd6fe;",
          years: "📅 1224 – 1225 SCN", yearsStyle: "background:rgba(0,0,0,0.3); color:#c4b5fd;",
          note: "Nữ hoàng đầu tiên và duy nhất lịch sử Việt Nam. Lên ngôi 7 tuổi. Nhường ngôi cho Trần Cảnh năm 1225 — chính thức kết thúc 216 năm nhà Lý.", noteStyle: "color:#ddd6fe;"
        },
        officials: [{ noOfficials: "Việc nhường ngôi do Trần Thủ Độ thu xếp khi bà còn là trẻ nhỏ. Sau khi nhường ngôi, trở thành Hoàng hậu nhà Trần." }]
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // ENEMY SECTION: ĐỐI LẬP / NGOẠI XÂM
  // ─────────────────────────────────────────────────
  {
    id: "enemy-section",
    isEnemySection: true,
    columns: [
      {
        king: {
          href: "nhan-vat/quach-quy.html",
          cardStyle: "background: linear-gradient(135deg, #1f2937 0%, #374151 100%); box-shadow: 0 4px 20px rgba(55,65,81,0.3);",
          crown: "⚔️",
          title: "Tướng Nhà Tống", titleStyle: "color: #9ca3af;",
          name: "Quách Quỳ", realName: "Quách Quỳ (Guo Kui)",
          years: "📅 Xâm lược 1075–1077", yearsStyle: "background: rgba(0,0,0,0.3); color: #9ca3af;",
          note: "Chỉ huy đại quân Tống xâm lược Đại Việt. Thất bại trước chiến lược của Lý Thường Kiệt tại phòng tuyến Như Nguyệt.", noteStyle: "color: #9ca3af;"
        },
        officials: [{ noOfficials: "Đối đầu với triều Lý Nhân Tông (1072–1127)" }]
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // ERA: NHÀ TRẦN
  // ─────────────────────────────────────────────────
  {
    id: "era-nha-tran",
    label: "Nhà Trần · 1225 – 1400 SCN",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/tran-thai-tong.html",
          crown: "👑", title: "Hoàng Đế Khai Triều — Vị Vua Giác Ngộ",
          name: "Trần Thái Tông", realName: "Trần Cảnh · 1218 – 1277 SCN",
          years: "📅 1225 – 1258 (trị vì)",
          note: "Lên ngôi 8 tuổi. Tự làm tướng ra trận và phản công thắng quân Mông Cổ 1258. Truyền ngôi cho con, làm thượng hoàng; tác giả Khóa hư lục."
        },
        officials: [
          { href: "nhan-vat/tran-thu-do.html", iconClass: "icon-official", icon: "🧠", roleClass: "role-official", role: "Thái Sư — Kiến Trúc Sư Trưởng", name: "Trần Thủ Độ", desc: "Sắp đặt cuộc nhường ngôi 1225, ép chết vua cũ Lý Huệ Tông, giữ phép nghiêm. \"Đầu tôi chưa rơi xuống đất...\"" },
          { href: "nhan-vat/tran-thua.html", iconClass: "icon-official", icon: "🏠", roleClass: "role-official", role: "Thượng Hoàng Đầu Nhà Trần", name: "Trần Thừa", desc: "Cha của Trần Thái Tông. Làm thượng hoàng từ 1226 đến khi mất năm 1234" },
          { href: "nhan-vat/tran-thi-dung.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Linh Từ Quốc Mẫu", name: "Trần Thị Dung", desc: "Vợ Trần Thủ Độ, anh hùng hậu phương kháng Mông Cổ 1258" },
          { href: "nhan-vat/ly-chieu-hoang.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Hoàng Hậu Đầu Tiên · Vợ Đầu", name: "Lý Chiêu Hoàng", desc: "Nữ hoàng cuối nhà Lý, nhường ngôi 1225. Bị phế 1237, tái giá với Lê Phụ Trần" },
          { href: "nhan-vat/le-phu-tran.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Dũng Tướng · Cứu Chúa", name: "Lê Phụ Trần", desc: "Can vua lui ở Bình Lệ Nguyên 1258, đi sau lấy ván thuyền che tên. Được vua gả công chúa Chiêu Thánh" },
          {
            href: "nhan-vat/tran-lieu.html",
            iconStyle: "background:rgba(180,83,9,0.1); color:#b45309; border:1px solid rgba(180,83,9,0.25);", icon: "⚠️",
            roleStyle: "color:#b45309;", role: "Yên Sinh Vương · Anh trai vua Thái Tông",
            name: "Trần Liễu", desc: "Mất vợ về tay em 1237, nổi quân rồi hàng. Dặn con là Trần Quốc Tuấn giành thiên hạ, con không nghe"
          }
        ]
      },
      {
        king: {
          href: "nhan-vat/tran-thanh-tong.html",
          crown: "👑", title: "Anh Hùng Thầm Lặng · Người Dọn Đường Vĩ Đại",
          name: "Trần Thánh Tông", realName: "Trần Hoảng · 1240 – 1290 SCN",
          years: "📅 1258 – 1278 (trị vì)",
          note: "Giữ hòa thuận trong tôn thất. Làm thượng hoàng qua hai lần chống Nguyên, mở hội nghị Diên Hồng, đốt hòm biểu xin hàng."
        },
        officials: [
          { href: "nhan-vat/tran-quang-khai.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Thượng Tướng Thái Sư", name: "Trần Quang Khải", desc: "Thắng trận Chương Dương 1285. Tác giả bài thơ ngày trở lại kinh" },
          { href: "nhan-vat/le-van-huu.html", iconClass: "icon-official", icon: "🖋️", roleClass: "role-official", role: "Sử Quan", name: "Lê Văn Hưu", desc: "Đỗ bảng nhãn 1247, dâng Đại Việt sử ký 30 quyển năm 1272" },
          { href: "nhan-vat/an-tu-cong-chua.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Công Chúa Nhà Trần", name: "An Tư Công Chúa", desc: "Em gái út Trần Thánh Tông. Bị đưa đến Thoát Hoan đầu năm 1285 để làm nhẹ nạn nước" }
        ]
      },
      {
        king: {
          href: "nhan-vat/tran-nhan-tong.html",
          crown: "👑", title: "Điều Ngự Giác Hoàng · Vua Của Các Vị Vua",
          name: "Trần Nhân Tông", realName: "Trần Khâm · 1258 – 1308 SCN",
          years: "📅 1278 – 1293 (trị vì)",
          note: "Làm vua qua hai lần chống Nguyên. Truyền ngôi năm 1293, tu ở Yên Tử, tổ thứ nhất phái Trúc Lâm. \"Cư trần lạc đạo.\""
        },
        officials: [
          { href: "nhan-vat/tran-hung-dao.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Quốc Công Tiết Chế · Tổng Chỉ Huy", name: "Trần Hưng Đạo", desc: "Quốc công tiết chế, thắng Bạch Đằng 1288. Tác giả Hịch tướng sĩ; không làm theo lời cha giành ngôi" },
          { href: "nhan-vat/tran-khanh-du.html", iconClass: "icon-official", icon: "⚓", roleClass: "role-official", role: "Nhân Huệ Vương · Đề Đốc Thủy Quân", name: "Trần Khánh Dư", desc: "Đánh tan thuyền lương quân Nguyên ở Vân Đồn; cũng bị sử chê tham" },
          { href: "nhan-vat/tran-quoc-toan.html", iconClass: "icon-official", icon: "🏴", roleClass: "role-official", role: "Hoài Văn Hầu · Anh Hùng Thiếu Niên", name: "Trần Quốc Toản", desc: "Bóp nát quả cam ở Bình Than · Lập quân hơn nghìn người với cờ sáu chữ" },
          {
            href: "nhan-vat/tran-ich-tac.html",
            cardClass: "official-card", cardStyle: "border-color:rgba(155,28,28,0.25); background:rgba(155,28,28,0.04);",
            iconStyle: "background:rgba(155,28,28,0.12); color:#9b1c1c; border:1px solid rgba(155,28,28,0.3);", icon: "⚠️",
            roleStyle: "color:#9b1c1c;", role: "Chiêu Quốc Vương → Phản Quốc",
            name: "Trần Ích Tắc", desc: "Hàng quân Nguyên 1285, được phong An Nam quốc vương · Đương thời gọi là \"Ả Trần\""
          },
          { href: "nhan-vat/tran-nhat-duat.html", iconClass: "icon-official", icon: "🏯", roleClass: "role-official", role: "Chiêu Văn Vương · Quái Kiệt Ngoại Giao", name: "Trần Nhật Duật", desc: "Thu phục Trịnh Giác Mật không tốn mũi tên. Ở Hàm Tử có người Tống cùng đánh" },
          { href: "nhan-vat/pham-ngu-lao.html", iconClass: "icon-official", icon: "🗡️", roleClass: "role-official", role: "Điện Súy Thượng Tướng Quân", name: "Phạm Ngũ Lão", desc: "Điện súy thượng tướng quân · Con rể nuôi Trần Hưng Đạo · Tác giả \"Thuật hoài\"" },
          { href: "nhan-vat/tran-binh-trong.html", iconClass: "icon-official", icon: "🔥", roleClass: "role-official", role: "Danh Tướng · Khí Tiết Bất Diệt", name: "Trần Bình Trọng", desc: "\"Thà làm ma nước Nam chứ không làm vương đất Bắc\" · Mất năm 1285" },
          { href: "nhan-vat/yet-kieu-da-tuong.html", iconClass: "icon-official", icon: "⚓", roleClass: "role-official", role: "Gia Nô Hưng Đạo Vương · Người Hùng Vô Danh", name: "Yết Kiêu & Dã Tượng", desc: "Giữ thuyền đợi chủ ở Bãi Tân; can Hưng Đạo Vương đừng làm theo kế giành ngôi" },
          { href: "nhan-vat/huyen-tran-cong-chua.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Công Chúa · Hoàng Hậu Chiêm Thành", name: "Huyền Trân Công Chúa", desc: "Gả cho vua Chiêm Chế Mân năm 1306, sính lễ là đất hai châu Ô, Lý; được đón về năm 1308" }
        ]
      },
      {
        king: {
          href: "nhan-vat/tran-anh-tong.html",
          crown: "👑", title: "Minh Quân Thức Tỉnh Từ Men Rượu",
          name: "Trần Anh Tông", realName: "Trần Thuyên · 1276 – 1320 SCN",
          years: "📅 1293 – 1314 (trị vì)",
          note: "Sửa mình sau lần say rượu suýt mất ngôi năm 1299. Dùng người theo tài, trong đó có Đoàn Nhữ Hài, Mạc Đĩnh Chi. Được sử khen là đời thái bình."
        },
        officials: [
          { href: "nhan-vat/doan-nhu-hai.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Đại Thần · Sứ Chiêu Dụ", name: "Đoàn Nhữ Hài", desc: "Thảo biểu cứu vua năm 1299, đi sứ Chiêm Thành, dụ hàng Chế Chí 1312, chết ở trận Ai Lao 1335" },
          { href: "nhan-vat/mac-dinh-chi.html", iconClass: "icon-official", icon: "🖋️", roleClass: "role-official", role: "Trạng Nguyên · Sứ Thần", name: "Mạc Đĩnh Chi", desc: "Đỗ trạng nguyên 1304, đi sứ nhà Nguyên nổi tiếng nhanh trí, làm quan rất liêm khiết" },
          { href: "nhan-vat/phap-loa-huyen-quang.html", iconClass: "icon-advisor", icon: "🪷", roleClass: "role-advisor", role: "Tổ Thứ Hai, Thứ Ba Phái Trúc Lâm", name: "Pháp Loa & Huyền Quang", desc: "Hai người nối dòng thiền của Trần Nhân Tông" },
        ]
      },
      {
        king: {
          href: "nhan-vat/tran-minh-tong.html",
          crown: "👑", title: "Minh Quân Tự Chặt Cột Thu Lôi",
          name: "Trần Minh Tông", realName: "Trần Mạnh · 1300 – 1357 SCN",
          years: "📅 1314 – 1329 (trị vì)",
          note: "Được khen trung hậu, giữ phép nước. Năm 1328 tin lời vu cáo, bắt cha vợ là Trần Quốc Chẩn phải chết; vài năm sau mới rõ là oan."
        },
        officials: [{ noOfficials: "Vụ án Trần Quốc Chẩn (1328): Văn Hiến hầu mua lời vu cáo, Trần Khắc Chung khuyên vua ra tay" }]
      },
      {
        king: {
          href: "nhan-vat/tran-hien-tong.html",
          crown: "👑", title: "Quân Cờ Trên Bàn Cờ",
          name: "Trần Hiến Tông", realName: "Trần Vượng · 1319 – 1341 SCN",
          years: "📅 1329 – 1341 (trị vì)",
          note: "Lên ngôi năm 1329 khi còn nhỏ, sau vụ án Trần Quốc Chẩn. Thượng hoàng Minh Tông quyết việc nước. Mất năm 1341, thọ 23 tuổi."
        },
        officials: [{ noOfficials: "Chưa bao giờ thực sự cầm quyền; Thượng hoàng Minh Tông quyết hết mọi việc" }]
      },
      {
        king: {
          href: "nhan-vat/tran-du-tong.html",
          cardStyle: "border-color: rgba(155,28,28,0.45); background: linear-gradient(135deg, #1c0a0a 0%, #2d1010 100%); color: white;",
          crown: "👑",
          title: "Phá Gia Chi Tử — Vua Ăn Chơi", titleStyle: "color:#fca5a5;",
          name: "Trần Dụ Tông", nameStyle: "color:white;",
          realName: "Trần Hạo · 1336 – 1369 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 1341 – 1369 (trị vì)", yearsStyle: "background:rgba(0,0,0,0.3); color:#fca5a5;",
          note: "Buổi đầu chính sự tốt, từ đời Đại Trị chơi bời quá độ. Mất mùa, giặc cướp nhiều. Mất không con, để chiếu đón Dương Nhật Lễ vào nối ngôi.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/truong-han-sieu.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Đại Thần · Văn Sĩ", name: "Trương Hán Siêu", desc: "Tác giả Bạch Đằng giang phú. Trấn giữ châu Hóa năm 1353, mất năm 1354" },
          { href: "nhan-vat/chu-van-an.html", iconClass: "icon-advisor", icon: "🎓", roleClass: "role-advisor", role: "Tư Nghiệp Quốc Tử Giám", name: "Chu Văn An", desc: "Tư nghiệp Quốc Tử Giám, dâng sớ xin chém bảy kẻ nịnh, không được đáp, treo mũ về Chí Linh" }
        ]
      },
      {
        king: {
          href: "nhan-vat/duong-nhat-le.html",
          cardStyle: "border-color: rgba(107,33,168,0.45); background: linear-gradient(135deg, #1a0a2e 0%, #2e1065 100%); color: white;",
          crown: "👑",
          title: "Cái Áo Không Làm Nên Thầy Tu", titleStyle: "color:#c4b5fd;",
          name: "Dương Nhật Lễ", nameStyle: "color:white;",
          realName: "Trần Nhật Lễ · ? – 1370 SCN", realNameStyle: "color:#ddd6fe;",
          years: "📅 1369 – 1370 (trị vì)", yearsStyle: "background:rgba(0,0,0,0.3); color:#c4b5fd;",
          note: "Con người phường hát, được Cung Túc Vương nhận làm con. Giết thái hậu Hiển Từ, muốn đổi về họ Dương. Năm 1370 bị các hoàng thân phế rồi giết.", noteStyle: "color:#ddd6fe;"
        },
        officials: [{ noOfficials: "Chính biến ngắn ngủi; không có hồ sơ quan thần được ghi nhận" }]
      },
      {
        king: {
          href: "nhan-vat/tran-nghe-tong.html",
          cardStyle: "border-color: rgba(155,28,28,0.45); background: linear-gradient(135deg, #1c0a0a 0%, #2d1010 100%); color: white;",
          crown: "👑",
          title: "Kẻ Đào Huyệt Cho Gia Tộc", titleStyle: "color:#fca5a5;",
          name: "Trần Nghệ Tông", nameStyle: "color:white;",
          realName: "Trần Phủ · 1321 – 1394 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 1370 – 1372 (trị vì); Thái thượng hoàng 1372–1394", yearsStyle: "background:rgba(0,0,0,0.3); color:#fca5a5;",
          note: "Lên ngôi sau khi phế Dương Nhật Lễ. Nhường ngôi năm 1372, vẫn quyết việc nước đến khi mất. Tin dùng Lê Quý Ly, người về sau lấy ngôi nhà Trần.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/tran-khat-chan.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Thượng Tướng · Ngôi Sao Băng Cuối Cùng", name: "Trần Khát Chân", desc: "Giết được Chế Bồng Nga ở Hải Triều (1390). Năm 1399 mưu trừ Hồ Quý Ly không thành, bị giết cùng hơn 370 người" },
          { href: "nhan-vat/che-bong-nga.html", cardClass: "official-card enemy-card", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy", role: "Vua Chiêm Thành · Ngoại Xâm", name: "Chế Bồng Nga", desc: "Nhiều lần đánh vào Đại Việt, có lúc vào tận Thăng Long, thắng Trần Duệ Tông năm 1377. Tử trận ở Hải Triều năm 1390" }
        ]
      },
      {
        king: {
          href: "nhan-vat/tran-due-tong.html",
          crown: "👑", title: "Ông Vua Chết Giữa Trận Chà Bàn",
          name: "Trần Duệ Tông", realName: "Trần Kính · 1337 – 1377 SCN",
          years: "📅 1372 – 1377 (trị vì)",
          note: "Em Nghệ Tông. Sửa quân, đóng thuyền rồi thân chinh Chiêm Thành; không nghe lời can, tử trận năm 1377."
        },
        officials: [{ noOfficials: "Thượng hoàng Nghệ Tông vẫn còn đó; Lê Quý Ly được giao việc quân" }]
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // KẾT THÚC NHÀ TRẦN: BỘ BA VUA BÙ NHÌN
  // ─────────────────────────────────────────────────
  {
    id: "era-tran-suy-vong",
    label: "Kết thúc Nhà Trần · 1377 – 1400 SCN",
    labelStyle: "background: #7f1d1d;",
    eraBlockStyle: "border-top: 2px dashed rgba(155,28,28,0.3); padding-top: 2rem;",
    dividerBefore: null,
    columns: [
      {
        columnStyle: "min-width:300px; max-width:480px;",
        king: {
          href: "nhan-vat/bo-ba-vua-bu-nhin.html",
          cardStyle: "border-color: rgba(155,28,28,0.6); background: linear-gradient(135deg, #0a0a0a 0%, #1a0505 100%); color: white;",
          crown: "👑👑👑",
          title: "Bia Đỡ Đạn Trên Ngai Vàng — Kết Thúc 175 Năm Nhà Trần", titleStyle: "color:#fca5a5;",
          name: "Bộ Ba Vua Bù Nhìn", nameStyle: "color:white;",
          realName: "Trần Phế Đế · Trần Thuận Tông · Trần Thiếu Đế", realNameStyle: "color:#d6d3d1;",
          years: "📅 1377 – 1400 SCN", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Phế Đế bị bác là thượng hoàng Nghệ Tông cho thắt cổ. Thuận Tông bị cha vợ sai người giết. Thiếu Đế lên ngôi lúc 3 tuổi, mất ngôi về tay ông ngoại năm 1400.", noteStyle: "color:#d6d3d1;"
        },
        officials: [{ noOfficials: "Nạn nhân cấu trúc. Không có thực quyền; Hồ Quý Ly kiểm soát toàn bộ triều đình" }]
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // NHÀ HỒ
  // ─────────────────────────────────────────────────
  {
    id: "era-nha-ho",
    label: "Nhà Hồ (Đại Ngu) · 1400 – 1407 SCN",
    labelStyle: "background: #7f1d1d;",
    eraBlockStyle: "border-top: 2px dashed rgba(155,28,28,0.3); padding-top: 2rem;",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/ho-quy-ly.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #0d0505 0%, #1a0505 100%); color: white;",
          crown: "👑",
          title: "Thiên Tài Đi Lạc Thời Đại", titleStyle: "color:#fca5a5;",
          name: "Hồ Quý Ly", nameStyle: "color:white;",
          realName: "Lê Quý Ly → Hồ Quý Ly · 1336 – 1407 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 1400 – 1401 (trị vì) · 30 năm nắm quyền thực sự", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Tầm nhìn cải cách vượt thế kỷ: tiền giấy, hạn điền, sổ hộ, phép thi mới. Nhưng lấy ngôi bằng máu và dùng hình phạt nặng. Năm 1407 nhà Hồ thua quân Minh, ông bị bắt.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/ho-nguyen-trung.html", iconClass: "icon-official", icon: "⚙️", roleClass: "role-official", role: "Tả tướng quốc", name: "Hồ Nguyên Trừng", desc: "Con trưởng Hồ Quý Ly, cầm quân chống Minh. Ông nói: \"Thần không ngại đánh, chỉ sợ lòng dân có theo hay không theo thôi.\"" }
        ]
      },
      {
        king: {
          href: "nhan-vat/ho-han-thuong.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #0d0505 0%, #1a0505 100%); color: white;",
          crown: "👑",
          title: "Vua Thứ Hai Nhà Hồ", titleStyle: "color:#fca5a5;",
          name: "Hồ Hán Thương", nameStyle: "color:white;",
          realName: "Con Hồ Quý Ly, cháu ngoại Trần Minh Tông", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1400 – 1407", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Lên ngôi cuối năm 1400, cùng thượng hoàng coi chính sự. Thời ông có sổ hộ, đường thiên lý và cuộc chiến chống Minh. Bị bắt năm 1407.", noteStyle: "color:#d6d3d1;"
        },
        officials: []
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // NHÀ HẬU TRẦN
  // ─────────────────────────────────────────────────
  {
    id: "era-hau-tran",
    label: "Nhà Hậu Trần · Kháng chiến chống Minh lần 1 (1407 – 1414 SCN)",
    labelStyle: "background: #7a1f1f;",
    eraBlockStyle: "border-top: 2px dashed rgba(122,31,31,0.3); padding-top: 2rem;",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/tran-ngoi.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #1c0a0a 0%, #2f0e0e 100%); color: white;",
          crown: "👑",
          title: "Giản Định Đế · Vua Khai Triều", titleStyle: "color:#fca5a5;",
          name: "Trần Ngỗi — Giản Định Đế", nameStyle: "color:white;",
          realName: "Trần Ngỗi · ? – 1410 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1407 – 1409", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Con trai thứ vua Trần Nghệ Tông. Lên ngôi ở Mô Độ, châu Trường Yên, thắng trận Bô Cô (1408). Sau nghe lời gièm, giết Đặng Tất và Nguyễn Cảnh Chân khiến nghĩa quân chia rẽ.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/dang-tat.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Quốc Công · Đại tướng", name: "Đặng Tất", desc: "Tướng tài Nhà Hậu Trần, thắng trận Bô Cô (tháng Chạp âm lịch năm 1408). Bị Giản Định Đế nghe lời gièm mà giết năm 1409." },
          { href: "nhan-vat/nguyen-canh-chan.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Tham Mưu Quân Sự", name: "Nguyễn Cảnh Chân", desc: "Giữ việc tham mưu quân sự cho Giản Định Đế. Bị giết cùng Đặng Tất năm 1409." }
        ]
      },
      {
        king: {
          href: "nhan-vat/tran-quy-khoang.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #1c0a0a 0%, #2f0e0e 100%); color: white;",
          crown: "👑",
          title: "Trùng Quang Đế · Vua Kháng Chiến Bi Tráng", titleStyle: "color:#fca5a5;",
          name: "Trần Quý Khoáng — Trùng Quang Đế", nameStyle: "color:white;",
          realName: "Trần Quý Khoáng · ? – 1414 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1409 – 1414", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Cháu nội vua Trần Nghệ Tông. Được Đặng Dung & Nguyễn Cảnh Dị rước lên ngôi năm 1409. Hàn gắn nghĩa quân, tôn Giản Định Đế làm Thái Thượng Hoàng, đánh quân Minh đến khi bị bắt, nhảy xuống nước trên đường giải đi.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/nguyen-canh-di.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Thái Bảo", name: "Nguyễn Cảnh Dị", desc: "Con trai Nguyễn Cảnh Chân. Phò Trùng Quang Đế tiếp tục đánh quân Minh. Bị bắt đầu năm 1414, mắng thẳng vào mặt Trương Phụ rồi bị giết." },
          { href: "nhan-vat/dang-dung.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Đồng Bình Chương Sự", name: "Đặng Dung", desc: "Con trai Đặng Tất. Phò Trùng Quang Đế, đêm đánh úp dinh Trương Phụ ở Thái Đà năm 1413." },
          { href: "nhan-vat/nguyen-suy.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Thái Phó", name: "Nguyễn Súy", desc: "Đánh úp bắt Giản Định Đế đưa về hợp nhất hai phe. Trên đường bị giải đi, đánh người giám thủ rồi nhảy xuống nước." },
          { href: "nhan-vat/nguyen-bieu.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Đài Quan · Sứ Giả", name: "Nguyễn Biểu", desc: "Đi sứ cầu phong năm 1413, bị giữ lại, mắng thẳng Trương Phụ và bị giết." }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────
  // NHÀ HẬU LÊ
  // ─────────────────────────────────────────────────
  {
    id: "era-hau-le",
    label: "Nhà Hậu Lê · 1428 SCN – ...",
    labelStyle: "background: #14532d;",
    eraBlockStyle: "border-top: 2px dashed rgba(22,101,52,0.3); padding-top: 2rem;",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/le-loi.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "👑",
          title: "Khai Quốc · Sử Chép Đa Nghi", titleStyle: "color:#86efac;",
          name: "Lê Lợi — Lê Thái Tổ", nameStyle: "color:white;",
          realName: "Bình Định Vương · 1385 – 1433 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Kháng chiến: 1418–1427 · Trị vì: 1428–1433", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Mười năm chiến tranh, buộc quân Minh rút về và cấp thuyền ngựa cho họ. Lên ngôi, vì nghi ngờ mà để Trần Nguyên Hãn và Phạm Văn Xảo, hai công thần lớn, phải chết.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/nguyen-trai.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Quân sư · Ức Trai", name: "Nguyễn Trãi", desc: "Viết thư dụ hàng tướng Minh và soạn Bình Ngô đại cáo. Bị tru di tam tộc 1442 vì vụ án Lệ Chi Viên — minh oan 22 năm sau khi chết." },
          { href: "nhan-vat/le-lai.html", iconClass: "icon-official", icon: "🛡️", roleClass: "role-official", role: "Tướng tâm phúc · Lũng Nhai", name: "Lê Lai", desc: "Khoác áo bào giả làm Lê Lợi, dẫn 500 quân cảm tử xông vào trại giặc Minh chịu chết để cứu nghĩa quân. Dân gian truyền câu cúng Lê Lai trước Lê Lợi." },
          { href: "nhan-vat/nguyen-chich.html", iconClass: "icon-official", icon: "🗺️", roleClass: "role-official", role: "Thiếu úy · Tướng Lam Sơn", name: "Nguyễn Chích", desc: "Tướng Lam Sơn. Năm 1424 bàn kế vào Nghệ An lấy làm gốc rồi mới lấy Đông Đô, mở ra bước ngoặt của cuộc chiến." },
          { href: "nhan-vat/tran-nguyen-han.html", iconClass: "icon-official", icon: "🛡️", roleClass: "role-official", role: "Tả tướng quốc", name: "Trần Nguyên Hãn", desc: "Lấy Tân Bình, Thuận Hóa, hạ thành Xương Giang. Bị nghi mưu phản, tự trầm năm 1429." },
          { href: "nhan-vat/pham-van-xao.html", iconClass: "icon-official", icon: "🛡️", roleClass: "role-official", role: "Thái bảo", name: "Phạm Văn Xảo", desc: "Chặn viện binh từ Vân Nam, đánh tan quân Mộc Thạnh. Bị giết năm 1431 vì vua nghi." },
          { href: "nhan-vat/nguyen-xi.html", iconClass: "icon-official", icon: "🛡️", roleClass: "role-official", role: "Công thần bốn triều", name: "Nguyễn Xí", desc: "Bị bắt ở Mi Động rồi trốn về. Năm 1460 cùng các đại thần phế Nghi Dân." },
          { href: "nhan-vat/dinh-liet.html", iconClass: "icon-official", icon: "🛡️", roleClass: "role-official", role: "Thái sư đời Thánh Tông", name: "Đinh Liệt", desc: "Cháu gọi Lê Lợi bằng cậu. Từng bị giam, được tha, đi tiên phong đánh Chiêm Thành." }
        ]
      },
      {
        king: {
          href: "nhan-vat/le-thai-tong.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "👑",
          title: "Quân Vương Tài Ba Nhưng Đoản Mệnh", titleStyle: "color:#86efac;",
          name: "Lê Thái Tông", nameStyle: "color:white;",
          realName: "Lê Nguyên Long · 1423 – 1442 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1433 – 1442", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Lên ngôi 11 tuổi, năm 15 tuổi buộc đại tư đồ Lê Sát tự tử. Năm 1442 lần đầu dựng bia tiến sĩ. Mất ở vườn Lệ Chi năm 20 tuổi, sau đó Nguyễn Trãi bị giết đến ba đời.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/le-sat.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Công thần · Đại tư đồ phụ chính", name: "Lê Sát", desc: "Tướng Lam Sơn, đứng đầu triều khi vua còn nhỏ, giết Lưu Nhân Chú. Năm 1437 bị bãi chức rồi cho tự tử." },
          { href: "nhan-vat/nguyen-thi-lo.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Lễ Nghi Học Sĩ · Vợ lẽ Nguyễn Trãi", name: "Nguyễn Thị Lộ", desc: "Vợ lẽ Nguyễn Trãi, được gọi vào cung làm lễ nghi học sĩ. Bị quy tội giết vua, bị giết cùng Nguyễn Trãi đến ba đời năm 1442." }
        ]
      },
      {
        king: {
          href: "nhan-vat/le-nhan-tong.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "👑",
          title: "Vua Lên Ngôi Lúc Hai Tuổi", titleStyle: "color:#86efac;",
          name: "Lê Nhân Tông", nameStyle: "color:white;",
          realName: "Lê Bang Cơ · 1441 – 1459 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1442 – 1459", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Mẹ buông rèm đến năm 1453. Thân chính sáu năm, được sử khen thương dân, bị người anh là Nghi Dân giết.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/nguyen-thi-anh.html", iconClass: "icon-queen", icon: "👸", roleClass: "role-queen", role: "Hoàng thái hậu · Buông rèm 1443–1453", name: "Nguyễn Thị Anh", desc: "Mẹ Lê Nhân Tông, quyết việc nước thay con mười năm. Bị giết năm 1459 trong cuộc cướp ngôi của Nghi Dân." },
          { href: "nhan-vat/le-nghi-dan.html", iconClass: "icon-official", icon: "🗡️", roleClass: "role-official", role: "Lạng Sơn vương · Tiếm ngôi 1459–1460", name: "Lê Nghi Dân", desc: "Thái tử bị truất, giết em để lên ngôi, tám tháng sau bị các đại thần phế." }
        ]
      },
      {
        king: {
          href: "nhan-vat/le-thanh-tong.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "👑",
          title: "Minh Quân Vĩ Đại Nhất Lịch Sử Phong Kiến Việt Nam", titleStyle: "color:#86efac;",
          name: "Lê Thánh Tông", nameStyle: "color:white;",
          realName: "Lê Tư Thành · 1442 – 1497 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1460 – 1497 · Niên hiệu Hồng Đức", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Bãi bỏ Tể tướng — trực tiếp điều hành 6 Bộ. Minh oan Nguyễn Trãi 1464. Đánh Chiêm Thành 1470–1471. Quan chế 1471. Hoàn thiện luật Hồng Đức, trong đó có một số quyền tài sản cho phụ nữ. Hội Tao Đàn — nhà thơ, nhà lập pháp, tướng quân cùng một người.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/ngo-si-lien.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Sử quan · Tiến sĩ 1442", name: "Ngô Sĩ Liên", desc: "Soạn Đại Việt sử ký toàn thư, dâng năm 1479." },
          { href: "nhan-vat/luong-the-vinh.html", iconClass: "icon-advisor", icon: "🧮", roleClass: "role-advisor", role: "Trạng nguyên 1463", name: "Lương Thế Vinh — Trạng Lường", desc: "Trạng nguyên 1463 khi 22 tuổi. Giỏi toán đo đạc, viết Đại thành toán pháp. Từng tâu hặc quan sai phạm và soạn biểu bang giao." },
          { href: "nhan-vat/than-nhan-trung.html", iconClass: "icon-advisor", icon: "📖", roleClass: "role-advisor", role: "Tiến sĩ 1469 · Phó Tao Đàn", name: "Thân Nhân Trung", desc: "Đỗ tiến sĩ 1469 khi đã hơn 50 tuổi. Phó nguyên súy Tao Đàn. Cùng soạn Thiên Nam dư hạ tập và bài ký bia tiến sĩ năm 1484." },
          { href: "nhan-vat/tra-toan.html", iconClass: "icon-enemy", icon: "⚔️", roleClass: "role-enemy", role: "Vua Chiêm Thành · Đối lập", name: "Trà Toàn", desc: "Vua Chiêm Thành, đánh châu Hóa năm 1470. Mất kinh đô Chà Bàn đầu năm 1471, bị bắt và chết trên đường bị giải ra Bắc." }
        ]
      },
      {
        king: {
          href: "nhan-vat/le-hien-tong.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "👑",
          title: "Lê Hiến Tông · Tia Sáng Cuối", titleStyle: "color:#86efac;",
          name: "Lê Hiến Tông", nameStyle: "color:white;",
          realName: "Lê Tăng · 1461 – 1504 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1497 – 1504 · 7 năm", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Con trưởng Lê Thánh Tông. Cần, kiệm, cẩn — giữ nguyên bộ máy cha để lại. Vua hiền nhưng không sửa \"lỗi kiến trúc\": quyền lực tập trung một người, không có bộ đệm dự phòng.", noteStyle: "color:#d6d3d1;"
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/le-uy-muc.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "💀",
          title: "Lệ Quỷ Vương · \"Vua Quỷ\"", titleStyle: "color:#86efac;",
          name: "Lê Uy Mục", nameStyle: "color:white;",
          realName: "Lê Tuấn · 1489 – 1509 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1505 – 1509 · 4 năm", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Lên ngôi do đại thần chọn — không có mandate tuyệt đối. Thanh trừng tôn thất, giết ngoại thích, hoang dâm bỏ bê triều chính. Biệt danh \"Quỷ Vương\" được chính sử quan ghi khi đang còn tại vị.", noteStyle: "color:#d6d3d1;"
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/le-tuong-duc.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "🐷",
          title: "Lệ Trư Vương · \"Vua Lợn\"", titleStyle: "color:#86efac;",
          name: "Lê Tương Dực", nameStyle: "color:white;",
          realName: "Lê Oanh · 1494 – 1516 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1510 – 1516 · 6 năm", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Lật đổ Lê Uy Mục — hành động đúng, nhưng sau đó sa vào hưởng lạc. Ra lệnh xây Cửu Trùng Đài cực kỳ xa hoa. Bị thần tử Trịnh Duy Sản sát hại.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/vu-nhu-to.html", iconClass: "icon-advisor", icon: "🏛️", roleClass: "role-advisor", role: "Thợ xây · Điện trăm nóc", name: "Vũ Như Tô", desc: "Người thợ ở Cẩm Giàng, dựng mẫu điện trăm nóc bằng mía, khuyên vua xây và được làm đô đốc. Vua bị giết năm 1516, ông cũng bị giết và bỏ xác ở chợ." },
          { href: "nhan-vat/trinh-duy-san.html", iconClass: "icon-enemy", icon: "⚔️", roleClass: "role-enemy", role: "Tướng cầm quân · Giết vua", name: "Trịnh Duy Sản", desc: "Tướng từng đâm chết Trần Tuân để cứu triều đình, năm 1516 sai người giết vua Tương Dực rồi lập Chiêu Tông. Cuối năm ấy bị quân Trần Cảo bắt giết." },
          { href: "nhan-vat/tran-cao.html", iconClass: "icon-enemy", icon: "🗡️", roleClass: "role-enemy", role: "Thủ lĩnh nổi dậy", name: "Trần Cảo", desc: "Nổi dậy ở Đông Triều năm 1516, tự xưng dòng dõi nhà Trần, chiếm kinh thành sau khi Tương Dực bị giết. Bị đánh bật, ông truyền ngôi cho con rồi đi tu." }
        ]
      },
      {
        king: {
          href: "nhan-vat/le-chieu-tong.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "👑",
          title: "Lê Chiêu Tông · Vua Bù Nhìn I", titleStyle: "color:#86efac;",
          name: "Lê Chiêu Tông", nameStyle: "color:white;",
          realName: "Lê Y · 1506 – 1526 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1516 – 1522 · 6 năm", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Được Trịnh Duy Sản đưa lên ngôi làm bình phong. Thực quyền nằm trong tay đại thần. Năm 1522 chạy khỏi kinh để thoát Mạc Đăng Dung; bị phế năm 1523, bị bắt về năm 1525 và bị giết năm 1526.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/mac-dang-dung.html", iconClass: "icon-enemy", icon: "⚔️", roleClass: "role-enemy", role: "Đại Thần → Soán ngôi", name: "Mạc Đăng Dung", desc: "Người đánh cá ở Cổ Trai, đỗ lực sĩ, gom dần binh quyền giữa lúc các tướng diệt nhau, lập vua rồi phế vua và lấy ngôi năm 1527." }
        ]
      },
      {
        king: {
          href: "nhan-vat/le-cung-hoang.html",
          cardStyle: "border-color: rgba(22,101,52,0.5); background: linear-gradient(135deg, #030a06 0%, #0a1f0e 100%); color: white;",
          crown: "👑",
          title: "Lê Cung Hoàng · Vua Bù Nhìn II", titleStyle: "color:#86efac;",
          name: "Lê Cung Hoàng", nameStyle: "color:white;",
          realName: "Lê Xuân · ? – 1527 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1522 – 1527 · 5 năm", yearsStyle: "background:rgba(0,0,0,0.4); color:#86efac;",
          note: "Em ruột Lê Chiêu Tông, được Mạc Đăng Dung đưa lên làm bù nhìn hoàn toàn. Năm 1527 bị ép \"tự nguyện nhường ngôi\" trong lễ dàn dựng — sau đó bị buộc tự vẫn. Kết thúc 99 năm Lê Sơ.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/nguyen-kim.html", iconClass: "icon-official", icon: "🏴", roleClass: "role-official", role: "Công Thần Trung Hưng · Người giữ ngọn lửa", name: "Nguyễn Kim", desc: "Võ quan nhà Lê chạy sang Ai Lao, lập Lê Trang Tông, mở đầu thời Lê trung hưng đối lại nhà Mạc. Cha vợ của Trịnh Kiểm." }
        ]
      }
    ]
  },

  // Kết thúc Lê Sơ
  {
    id: "divider-le-so-end",
    isDividerOnly: true,
    dividerText: "🔥 1527 — Mạc Đăng Dung soán ngôi · Kết thúc 99 năm Lê Sơ (1428–1527)"
  },

  // Nhà Mạc (1527-1592)
  {
    id: "nha-mac",
    label: "Nhà Mạc · 1527–1592 · Nam-Bắc triều",
    eraBlockStyle: "border-left: 3px solid #92400e;",
    labelStyle: "color: #92400e;",
    columns: [
      {
        king: {
          href: "nhan-vat/mac-dang-dung.html",
          cardStyle: "border-color: rgba(146,64,14,0.6); background: linear-gradient(135deg, #1c0a00 0%, #2d1500 100%); color: white;",
          crown: "👑",
          title: "Thái Tổ · Người sáng lập", titleStyle: "color:#fcd34d;",
          name: "Mạc Đăng Dung", nameStyle: "color:white;",
          realName: "1483 – 1541 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1527 – 1529 · Thái thượng hoàng 1529–1541", yearsStyle: "background:rgba(0,0,0,0.4); color:#fcd34d;",
          note: "Từ ngư dân Cổ Trai → hoàng đế Đại Việt trong 44 năm. Leo lên bằng công thức: luôn đứng về phía hợp pháp, dẹp loạn cho triều đình, kiên nhẫn tích lũy. Năm 1540 lạy hàng ở Trấn Nam Quan để quân Minh không vào.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/mac-dang-doanh.html", iconClass: "icon-king", icon: "👑", roleClass: "role-king", role: "Thái tử → Vua thịnh trị", name: "Mạc Đăng Doanh", desc: "Làm vua 1530–1540. Cấm dân mang binh khí, mở khoa thi đều; sử của phía nhà Lê cũng chép những năm được mùa, dân bốn trấn đồng bằng yên ổn." },
          { href: "nhan-vat/nguyen-binh-khiem.html", iconClass: "icon-advisor", icon: "🔮", roleClass: "role-advisor", role: "Trạng Trình · Tiên tri", name: "Nguyễn Bỉnh Khiêm", desc: "Đỗ khoa thi 1535, làm đến tả thị lang bộ Lại, xin về năm 1542. Được truyền là đã gợi cho Nguyễn Hoàng câu 'Hoành Sơn nhất đái, vạn đại dung thân'." }
        ]
      },
      {
        king: {
          href: "nhan-vat/mac-dang-doanh.html",
          cardStyle: "border-color: rgba(146,64,14,0.6); background: linear-gradient(135deg, #1c0a00 0%, #2d1500 100%); color: white;",
          crown: "⭐",
          title: "Thái Tông · Vua thịnh trị nhất", titleStyle: "color:#fcd34d;",
          name: "Mạc Đăng Doanh", nameStyle: "color:white;",
          realName: "? – 1540 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1530 – 1540", yearsStyle: "background:rgba(0,0,0,0.4); color:#fcd34d;",
          note: "Quãng sáng nhất của nhà Mạc: khoa thi ba năm một lần, đường sá yên, được mùa. Mất đầu năm 1540 giữa lúc nhà Minh chuẩn bị đánh.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/phung-khac-khoan.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Trạng Bùng · Sứ thần tài ba", name: "Phùng Khắc Khoan", desc: "Bề tôi nhà Lê trung hưng. Làm chánh sứ sang nhà Minh năm 1597, dâng thơ mừng được vua Minh khen, dâng biểu cãi việc chỉ được phong đô thống sứ, rồi mang sắc ấn về." },
          { href: "nhan-vat/duong-chap-nhat.html", iconClass: "icon-official", icon: "🏴", roleClass: "role-official", role: "Tướng Mạc · Trá hàng", name: "Dương Chấp Nhất", desc: "Hoạn quan, tước Trung Hậu hầu, từng trấn giữ Thanh Hóa cho nhà Mạc. Ra hàng nhà Lê năm 1543, rồi năm 1545 bỏ thuốc độc giết Nguyễn Kim và trốn về." }
        ]
      },
      {
        king: {
          href: "nhan-vat/mac-phuc-nguyen.html",
          cardStyle: "border-color: rgba(146,64,14,0.6); background: linear-gradient(135deg, #1c0a00 0%, #2d1500 100%); color: white;",
          crown: "👑",
          title: "Phúc Nguyên · Vua nhỏ giữa nội loạn", titleStyle: "color:#fcd34d;",
          name: "Mạc Phúc Nguyên", nameStyle: "color:white;",
          realName: "Con Mạc Phúc Hải", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1546 – đầu thập niên 1560", yearsStyle: "background:rgba(0,0,0,0.4); color:#fcd34d;",
          note: "Nối ngôi khi còn nhỏ, hai lần nội loạn lớn (Phạm Tử Nghi, Lê Bá Ly) buộc bỏ kinh. Trước ông là cha ông, Phúc Hải (1540 – 1546).", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/mac-kinh-dien.html", iconClass: "icon-official", icon: "🛡️", roleClass: "role-official", role: "Khiêm vương · Phụ chính", name: "Mạc Kính Điển", desc: "Chú của Phúc Nguyên, ông chú của Mậu Hợp. Cầm quân Bắc triều hơn hai mươi năm, mất 1580." }
        ]
      },
      {
        king: {
          href: "nhan-vat/mac-mau-hop.html",
          cardStyle: "border-color: rgba(146,64,14,0.6); background: linear-gradient(135deg, #1c0a00 0%, #2d1500 100%); color: white;",
          crown: "💀",
          title: "Mậu Hợp · Vua cuối Nhà Mạc tại Thăng Long", titleStyle: "color:#fcd34d;",
          name: "Mạc Mậu Hợp", nameStyle: "color:white;",
          realName: "? – 1592 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: đầu thập niên 1560 – 1592", yearsStyle: "background:rgba(0,0,0,0.4); color:#fcd34d;",
          note: "Thừa hưởng Nhà Mạc đã bị bào mòn 60 năm chiến tranh tiêu hao. Nội bộ tranh giành, nguồn lực phân tán. Bị Trịnh Tùng đánh chiếm Thăng Long 1592, bị bắt và xử tử — kết thúc Nhà Mạc tại Thăng Long.", noteStyle: "color:#d6d3d1;"
        },
        officials: [
          { href: "nhan-vat/trinh-tung.html", iconClass: "icon-enemy", icon: "⚔️", roleClass: "role-enemy", role: "Chúa Trịnh · Kẻ kết thúc Nhà Mạc", name: "Trịnh Tùng", desc: "Con Trịnh Kiểm. Lấy lại Thăng Long năm 1592, được tấn phong Bình An vương năm 1599. Năm 1619 ép vua Lê Kính Tông thắt cổ." }
        ]
      }
    ]
  },

  // Divider: Nhà Mạc sụp đổ
  {
    id: "divider-nha-mac-end",
    isDividerOnly: true,
    dividerText: "⚔️ 1592 — Trịnh Tùng chiếm Thăng Long · Kết thúc 65 năm Nhà Mạc · Lê Trung Hưng + Chúa Trịnh nắm quyền"
  },

  // Trịnh-Nguyễn Phân Tranh — SPLIT SECTION
  {
    id: "trinh-nguyen-phan-tranh",
    isSplitSection: true,
    splitLabel: "Trịnh–Nguyễn Phân Tranh · 1627–1775 · Đất nước chia đôi",

    // ══════════════════════════════════════════════
    //  ĐÀNG NGOÀI — 6 Chúa Trịnh (kế nhiệm nhau)
    // ══════════════════════════════════════════════
    left: {
      title: "Đàng Ngoài",
      subtitle: "Chúa Trịnh thực quyền · Vua Lê danh nghĩa — bình phong",
      columns: [

        // ── Chúa Trịnh 1: Trịnh Kiểm ──────────────
        {
          king: {
            href: "nhan-vat/trinh-kiem.html",
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "⚡",
            title: "Chúa Trịnh I · Người lập mô hình", titleStyle: "color:#fca5a5;",
            name: "Trịnh Kiểm", nameStyle: "color:white;",
            realName: "1503–1570 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1545–1570",
            note: "Con rể Nguyễn Kim, cầm binh quyền thay vua từ 1545. Lập vua Lê Anh Tông năm 1556, xin cho Nguyễn Hoàng vào trấn thủ Thuận Hóa năm 1558."
          },
          officials: []
        },

        // ── Chúa Trịnh 2: Trịnh Tùng ──────────────
        {
          king: {
            href: "nhan-vat/trinh-tung.html",
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "⚔️",
            title: "Chúa Trịnh II · Kết thúc Nhà Mạc", titleStyle: "color:#fca5a5;",
            name: "Trịnh Tùng", nameStyle: "color:white;",
            realName: "1550–1623 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1570–1623",
            note: "Lấy lại Thăng Long năm 1592. Một vua Lê bị ông cho người giết năm 1573, một vua khác bị ép thắt cổ năm 1619."
          },
          officials: [
            { href: "nhan-vat/le-kinh-tong.html", iconClass: "icon-king", icon: "👑", roleClass: "role-king",
              role: "Vua Lê · Bình phong danh nghĩa", name: "Lê Kính Tông",
              desc: "Được lập năm 1599. Năm 1619 bị buộc tội cùng Trịnh Xuân mưu giết chúa và bị ép thắt cổ." },
            { href: "nhan-vat/trinh-xuan.html", iconClass: "icon-enemy", icon: "🗡️", roleClass: "role-enemy",
              role: "Trịnh Xuân · Nội loạn kế vị", name: "Trịnh Xuân",
              desc: "Bị giam vì mưu cùng vua giết cha năm 1619. Năm 1623 lại nổi loạn và bị Trịnh Tùng sai giết." }
          ]
        },

        // ── Chúa Trịnh 3: Trịnh Tráng ─────────────
        {
          king: {
            href: "nhan-vat/trinh-trang.html",
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🔥",
            title: "Chúa Trịnh III · Khai hỏa phân tranh", titleStyle: "color:#fca5a5;",
            name: "Trịnh Tráng", nameStyle: "color:white;",
            realName: "1576–1657 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1623–1657",
            note: "Qua cuộc biến 1623 để giữ phủ chúa. Từ 1627 nhiều lần đánh họ Nguyễn mà không phá được lũy. Mất năm 1657, khi quân Nguyễn đang chiếm bảy huyện ở Nghệ An."
          },
          officials: [
            { href: null, iconClass: "icon-official", icon: "🏯", roleClass: "role-official",
              role: "Chiến tranh · 1627–1657", name: "Đánh vào phương Nam",
              desc: "Quân Trịnh đánh vào các năm 1627, 1633, 1643, 1648. Từ 1655 quân Nguyễn đánh ngược ra Nghệ An." }
          ]
        },

        // ── Chúa Trịnh: Trịnh Tạc ──
        {
          king: {
            href: null,
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🌊",
            title: "Chúa Trịnh IV · Ngừng đánh ở sông Gianh", titleStyle: "color:#fca5a5;",
            name: "Trịnh Tạc", nameStyle: "color:white;",
            realName: "1606–1682 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1657–1682",
            note: "Nối ngôi khi quân Nguyễn đang chiếm bảy huyện ở Nghệ An, đến cuối năm 1660 lấy lại. Đánh vào phương Nam các năm 1661 và 1672 đều phải rút. Ban 47 điều giáo hóa, đặt đủ thượng thư sáu bộ."
          },
          officials: []
        },

        // ── Chúa Trịnh: Trịnh Căn ──
        {
          king: {
            href: null,
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🏛️",
            title: "Chúa Trịnh V · Từ trận mạc đến phủ chúa", titleStyle: "color:#fca5a5;",
            name: "Trịnh Căn", nameStyle: "color:white;",
            realName: "1633–1709 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1682–1709",
            note: "Cầm quân phản công lấy lại bảy huyện năm 1660, chỉ huy thủy quân trong trận 1672. Nối cha làm chúa năm 1682. Người kế vị là chắt ông, Trịnh Cương."
          },
          officials: []
        },

        // ── Chúa Trịnh 4: Trịnh Cương ─────────────
        {
          king: {
            href: "nhan-vat/trinh-cuong.html",
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "⚖️",
            title: "Chúa Trịnh VI · Nhà cải cách Đàng Ngoài", titleStyle: "color:#fca5a5;",
            name: "Trịnh Cương", nameStyle: "color:white;",
            realName: "1686–1729 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1709–1729 · 20 năm",
            note: "Ban phép quân điền, cấm lập trang trại, đặt sáu phiên ở phủ chúa, đo ruộng và đánh thuế cả ruộng tư. Cũng dựng nhiều chùa, cung và hành cung bằng sức dân."
          },
          officials: [
            { href: null, iconClass: "icon-official", icon: "📜", roleClass: "role-official",
              role: "Cải cách thuế · 1719–1728", name: "Đo ruộng, định thuế",
              desc: "Từ năm 1721 ruộng tư phải nộp thuế. Phép thuế ruộng định năm 1722, định lại năm 1728; sử triều Nguyễn cho là nặng hơn phép cũ." }
          ]
        },

        // ── Chúa Trịnh: Trịnh Giang ───────────────
        {
          king: {
            href: "nhan-vat/trinh-giang.html",
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🕳️",
            title: "Chúa Trịnh VII · Chính sự rối", titleStyle: "color:#fca5a5;",
            name: "Trịnh Giang", nameStyle: "color:white;",
            realName: "1708–1759 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1729–1740",
            note: "Hại đại thần, tin hoạn quan, cho nộp tiền lấy chức tước, dựng nhiều chùa và phủ đệ. Khởi nghĩa nổ ra từ cuối đời cầm quyền; năm 1740 Trịnh Doanh lên thay."
          },
          officials: []
        },

        // ── Chúa Trịnh 5: Trịnh Doanh ─────────────
        {
          king: {
            href: "nhan-vat/trinh-doanh.html",
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🛡️",
            title: "Chúa Trịnh VIII · Dẹp khởi nghĩa nông dân", titleStyle: "color:#fca5a5;",
            name: "Trịnh Doanh", nameStyle: "color:white;",
            realName: "1720–1767 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1740–1767",
            note: "Lên ngôi giữa lúc khởi nghĩa lan rộng. Đến năm 1751 dẹp được Nguyễn Hữu Cầu và Nguyễn Danh Phương, sau đó cho gọi dân lưu tán về. Hoàng Công Chất và Lê Duy Mật còn giữ vùng núi đến khi ông mất."
          },
          officials: [
            { href: "nhan-vat/nguyen-huu-cau.html", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy",
              role: "Khởi nghĩa · 1741–1751", name: "Nguyễn Hữu Cầu",
              desc: "Giỏi đánh trên nước, chiếm trấn thành Kinh Bắc, đánh vào Thăng Long. Bị bắt và xử tử năm 1751." },
            { href: "nhan-vat/hoang-cong-chat.html", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy",
              role: "Khởi nghĩa · 1739–1769", name: "Hoàng Công Chất",
              desc: "Khởi binh ở Sơn Nam, rút lên Tây Bắc, dựng thành Chiềng Lê. Ông mất năm 1768, con thua năm 1769." },
            { href: "nhan-vat/le-duy-mat.html", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy",
              role: "Khởi nghĩa · 1739–1770", name: "Lê Duy Mật",
              desc: "Tôn thất nhà Lê, chống họ Trịnh từ Thanh Hóa đến Trấn Ninh. Thành vỡ, ông cùng vợ con tự sát." },
            { href: "nhan-vat/nguyen-danh-phuong.html", iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy",
              role: "Khởi nghĩa · 1740–1751", name: "Nguyễn Danh Phương",
              desc: "Giữ vùng Tam Đảo, Ngọc Bội hơn mười năm, đặt quan, làm ruộng. Bị bắt và xử tử năm 1751." },
            { href: "nhan-vat/hoang-ngu-phuc.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official",
              role: "Tướng cầm quân · Quận Việp", name: "Hoàng Ngũ Phúc",
              desc: "Hoạn quan cầm quân qua hai đời chúa. Đánh dẹp khởi nghĩa, năm 1774 lấy Phú Xuân." },
            { href: "nhan-vat/pham-dinh-trong.html", iconClass: "icon-official", icon: "🛡️", roleClass: "role-official",
              role: "Hiệp trấn Hải Dương", name: "Phạm Đình Trọng",
              desc: "Người cùng học với Nguyễn Hữu Cầu, được giao diệt Hữu Cầu và bắt được Hữu Cầu năm 1751." }
          ]
        },

        // ── Chúa Trịnh 5: Trịnh Sâm ────────────────
        {
          king: {
            href: null,
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "💀",
            title: "Chúa Trịnh IX · Suy đồi & Kiêu binh", titleStyle: "color:#fca5a5;",
            name: "Trịnh Sâm", nameStyle: "color:white;",
            realName: "1739–1782 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1767–1782",
            note: "Mê đắm Đặng Thị Huệ — muốn truyền ngôi cho con thứ thay con cả, gây hỗn loạn nội bộ. 'Loạn Kiêu binh' 1782: binh lính tự ý phế lập Chúa. Khởi đầu của sự sụp đổ họ Trịnh."
          },
          officials: [
            { href: null, iconClass: "icon-queen", icon: "💃", roleClass: "role-queen",
              role: "Đặng Thị Huệ · Nguyên nhân nội loạn", name: "Đặng Thị Huệ",
              desc: "Phi tần được Trịnh Sâm sủng ái, vận động để con trai được lên ngôi thay con cả. Gây chia rẽ nội bộ — dẫn đến Loạn Kiêu binh 1782 và sự sụp đổ của họ Trịnh." }
          ]
        },

        // ── Chúa Trịnh: Trịnh Cán ──
        {
          king: {
            href: null,
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🕯️",
            title: "Chúa Trịnh X · Chúa nhỏ", titleStyle: "color:#fca5a5;",
            name: "Trịnh Cán", nameStyle: "color:white;",
            realName: "1777–1782 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1782 · khoảng hai tháng",
            note: "Con út Trịnh Sâm với Đặng Thị Huệ, được lập khi còn bé. Quân Tam phủ kéo vào phủ chúa, phế ông và lập người anh là Trịnh Khải."
          },
          officials: []
        },

        // ── Chúa Trịnh 6: Trịnh Khải ───────────────
        {
          king: {
            href: null,
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🏚️",
            title: "Chúa Trịnh XI · Kiêu binh lập, Tây Sơn đánh", titleStyle: "color:#fca5a5;",
            name: "Trịnh Khải", nameStyle: "color:white;",
            realName: "1763–1786 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1782–1786",
            note: "1786: Nguyễn Huệ (Tây Sơn) tiến ra Bắc với danh nghĩa 'phù Lê diệt Trịnh'. Trịnh Khải bị bắt và tự sát."
          },
          officials: [
            { href: null, iconClass: "icon-enemy", icon: "⚡", roleClass: "role-enemy",
              role: "Nguyễn Huệ · Người kết thúc họ Trịnh", name: "Tây Sơn Bắc tiến 1786",
              desc: "Nguyễn Huệ tiến ra Bắc với danh nghĩa 'phù Lê diệt Trịnh'. Chính quyền Trịnh Khải sụp; họ Trịnh còn kéo thêm ít lâu với Trịnh Bồng." }
          ]
        },

        // ── Chúa Trịnh: Trịnh Bồng ──
        {
          king: {
            href: null,
            cardStyle: "background: linear-gradient(135deg, #1c1917 0%, #292524 100%); border-color: rgba(155,28,28,0.5); color: white;",
            crown: "🏚️",
            title: "Chúa Trịnh XII · Đời cuối", titleStyle: "color:#fca5a5;",
            name: "Trịnh Bồng", nameStyle: "color:white;",
            realName: "Năm sinh, mất: chưa rõ", realNameStyle: "color:#d6d3d1;",
            years: "📅 Nắm quyền: 1786–1787",
            note: "Sau khi Trịnh Khải chết, giành được ngôi, vua Lê Chiêu Thống buộc phải phong làm Yến Đô vương. Bị Nguyễn Hữu Chỉnh đánh bại, bỏ Thăng Long."
          },
          officials: []
        }

      ]  // end left.columns
    },  // end left

    // ══════════════════════════════════════════════
    //  ĐÀNG TRONG — 6 Chúa Nguyễn (kế nhiệm nhau)
    // ══════════════════════════════════════════════
    right: {
      title: "Đàng Trong",
      subtitle: "Chúa Nguyễn — thực thể độc lập, mở cõi về Nam",
      columns: [

        // ── Chúa Nguyễn 1: Nguyễn Hoàng ───────────
        {
          king: {
            href: "nhan-vat/nguyen-hoang.html",
            cardStyle: "background: linear-gradient(135deg, #030a06 0%, #052e16 100%); border-color: rgba(22,101,52,0.5); color: white;",
            crown: "🌿",
            title: "Chúa Nguyễn I · Người khai sáng", titleStyle: "color:#86efac;",
            name: "Nguyễn Hoàng", nameStyle: "color:white;",
            realName: "1525–1613 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Trấn thủ Thuận Hóa: 1558–1613 · 55 năm",
            note: "Vào trấn thủ Thuận Hóa năm 1558, coi thêm Quảng Nam từ 1570. Ra Bắc giúp đánh dẹp 1593 – 1600 rồi trở về gây nền cho các chúa Nguyễn."
          },
          officials: [
            { href: "nhan-vat/nguyen-binh-khiem.html", iconClass: "icon-advisor", icon: "🔮", roleClass: "role-advisor",
              role: "Cố vấn · Trạng Trình", name: "Nguyễn Bỉnh Khiêm",
              desc: "Theo sử triều Nguyễn, Nguyễn Hoàng cho người đến hỏi và được gợi câu 'Hoành Sơn nhất đái, vạn đại dung thân'." }
          ]
        },

        // ── Chúa Nguyễn 2: Nguyễn Phúc Nguyên ─────
        {
          king: {
            href: "nhan-vat/nguyen-phuc-nguyen.html",
            cardStyle: "background: linear-gradient(135deg, #030a06 0%, #052e16 100%); border-color: rgba(22,101,52,0.5); color: white;",
            crown: "🌿",
            title: "Chúa Nguyễn II · Người châm ngòi phân tranh", titleStyle: "color:#86efac;",
            name: "Nguyễn Phúc Nguyên", nameStyle: "color:white;",
            realName: "1563–1635 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Cai quản: 1613–1635",
            note: "Tự đặt quan lại, thôi nộp thuế từ 1620, dùng kế của Đào Duy Từ đắp lũy. Giữ được đất qua các đợt đánh 1627 và 1633."
          },
          officials: [
            { href: "nhan-vat/dao-duy-tu.html", iconClass: "icon-official", icon: "🏯", roleClass: "role-official",
              role: "Đào Duy Từ · Chiến lược phòng thủ", name: "Đào Duy Từ",
              desc: "Bày kế đắp lũy Trường Dục (1630) và lũy Nhật Lệ (1631), sau quen gọi là Lũy Thầy. Mất năm 1634." }
          ]
        },

        // ── Chúa Nguyễn 3: Nguyễn Phúc Lan ────────
        {
          king: {
            href: "nhan-vat/nguyen-phuc-lan.html",
            cardStyle: "background: linear-gradient(135deg, #030a06 0%, #052e16 100%); border-color: rgba(22,101,52,0.5); color: white;",
            crown: "🌿",
            title: "Chúa Nguyễn III · Người giữ lửa", titleStyle: "color:#86efac;",
            name: "Nguyễn Phúc Lan", nameStyle: "color:white;",
            realName: "1601–1648 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Cai quản: 1635–1648",
            note: "Nối ngôi năm 1635, dẹp người em nổi loạn, giữ lũy trước quân Trịnh, mở khoa thi đầu tiên năm 1646. Thắng lớn rồi mất năm 1648."
          },
          officials: [
            { href: null, iconClass: "icon-official", icon: "🕊️", roleClass: "role-official",
              role: "Khai hoang · 1648", name: "Ba vạn tù binh",
              desc: "Sau trận 1648, chúa tha hơn sáu mươi tướng tá, chia khoảng ba vạn tù binh vào lập ấp từ Thăng Hoa đến Phú Yên." }
          ]
        },

        // ── Chúa Nguyễn 4: Nguyễn Phúc Tần ────────
        {
          king: {
            href: "nhan-vat/nguyen-phuc-tan.html",
            cardStyle: "background: linear-gradient(135deg, #030a06 0%, #052e16 100%); border-color: rgba(22,101,52,0.5); color: white;",
            crown: "⚔️",
            title: "Chúa Nguyễn IV · Hiền Vương · Từ phòng thủ sang chủ động", titleStyle: "color:#86efac;",
            name: "Nguyễn Phúc Tần", nameStyle: "color:white;",
            realName: "1620–1687 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Cai quản: 1648–1687 · 39 năm",
            note: "Thắng trận 1648 khi còn là thế tử. Đánh ra Nghệ An 1655–1660, giữ lũy 1672, mở đất Khánh Hòa, nhận người Minh vào khai hoang 1679."
          },
          officials: [
            { href: null, iconClass: "icon-official", icon: "⚓", roleClass: "role-official",
              role: "Phương Nam · 1653–1679", name: "Mở đất",
              desc: "Lập hai phủ ở Khánh Hòa (1653), buộc Chân Lạp nộp cống (1658), cho Dương Ngạn Địch, Trần Thượng Xuyên vào khai hoang (1679)." }
          ]
        },

        // ── Chúa Nguyễn 4: Nguyễn Phúc Chu ────────
        {
          king: {
            href: "nhan-vat/nguyen-phuc-chu.html",
            cardStyle: "background: linear-gradient(135deg, #030a06 0%, #052e16 100%); border-color: rgba(22,101,52,0.5); color: white;",
            crown: "👑",
            title: "Chúa Nguyễn VI · Quốc Chúa · Mở Gia Định", titleStyle: "color:#86efac;",
            name: "Nguyễn Phúc Chu", nameStyle: "color:white;",
            realName: "1675–1725 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Cai quản: 1691–1725 · 34 năm",
            note: "Quốc chúa. Đặt phủ trên đất Chiêm Thành còn lại, sai Nguyễn Hữu Cảnh lập phủ Gia Định 1698, nhận Mạc Cửu quy phụ 1708. Gửi biểu xin nhà Thanh phong vương 1702, không được."
          },
          officials: [
            { href: "nhan-vat/nguyen-huu-canh.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official",
              role: "Nguyễn Hữu Cảnh · Lập Phủ Gia Định 1698", name: "Nguyễn Hữu Cảnh",
              desc: "Kinh lược phương Nam 1698, lập Phủ Gia Định (Biên Hòa - Sài Gòn), chính thức hóa bộ máy hành chính người Việt ở Nam Bộ." },
            { href: "nhan-vat/mac-cuu.html", iconClass: "icon-official", icon: "🏝️", roleClass: "role-official",
              role: "Mạc Cửu · Khai phá Hà Tiên", name: "Mạc Cửu",
              desc: "Người Lôi Châu mở đất Hà Tiên, năm 1708 xin theo chúa Nguyễn." },
            { href: "nhan-vat/mac-thien-tu.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official",
              role: "Mạc Thiên Tứ · Chiêu Anh Các", name: "Mạc Thiên Tứ",
              desc: "Con Mạc Cửu, phát triển Hà Tiên rực rỡ cả thương mại lẫn văn hóa tao đàn Chiêu Anh Các." },
            { href: "nhan-vat/tran-thuong-xuyen.html", iconClass: "icon-official", icon: "🏙️", roleClass: "role-official",
              role: "Trần Thượng Xuyên · Cù Lao Phố", name: "Trần Thượng Xuyên",
              desc: "Tướng nhà Minh sang năm 1679, gây dựng phố chợ Cù Lao Phố (Biên Hòa) và nhiều lần cầm quân ở Chân Lạp." },
            { href: "nhan-vat/duong-ngan-dich.html", iconClass: "icon-official", icon: "🌾", roleClass: "role-official",
              role: "Dương Ngạn Địch · Mỹ Tho đại phố", name: "Dương Ngạn Địch",
              desc: "Tướng nhà Minh tị nạn khai phá vùng đất Mỹ Tho đại phố sầm uất." }
          ]
        },

        // ── Chúa Nguyễn 5: Nguyễn Phúc Khoát ──────
        {
          king: {
            href: "nhan-vat/nguyen-phuc-khoat.html",
            cardStyle: "background: linear-gradient(135deg, #030a06 0%, #052e16 100%); border-color: rgba(22,101,52,0.5); color: white;",
            crown: "🌿",
            title: "Chúa Nguyễn VIII · Võ Vương · Xưng vương", titleStyle: "color:#86efac;",
            name: "Nguyễn Phúc Khoát", nameStyle: "color:white;",
            realName: "1714–1765 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Cai quản: 1738–1765",
            note: "Xưng vương năm 1744, đặt sáu bộ, nhưng văn thư vẫn dùng niên hiệu vua Lê. Định phẩm phục các quan và bắt dân đổi cách ăn mặc. Từ 1750 trục xuất giáo sĩ."
          },
          officials: [
            { href: "nhan-vat/nguyen-cu-trinh.html", iconClass: "icon-official", icon: "🖋️", roleClass: "role-official",
              role: "Tuần phủ, Ký lục", name: "Nguyễn Cư Trinh",
              desc: "Năm 1751 dâng sớ kể nỗi khổ của dân Quảng Ngãi. Tham mưu đánh Chân Lạp, xin chúa nhận hai phủ Tầm Bôn, Lôi Lạp." }
          ]
        },

        // ── Chúa Nguyễn 6: Nguyễn Phúc Thuần ──────
        {
          king: {
            href: null,
            cardStyle: "background: linear-gradient(135deg, #030a06 0%, #052e16 100%); border-color: rgba(22,101,52,0.5); color: white;",
            crown: "🍂",
            title: "Chúa Nguyễn IX · Đời cuối · Tây Sơn diệt", titleStyle: "color:#86efac;",
            name: "Nguyễn Phúc Thuần", nameStyle: "color:white;",
            realName: "1754–1777 SCN", realNameStyle: "color:#d6d3d1;",
            years: "📅 Cai quản: 1765–1777 · Kết thúc Đàng Trong",
            note: "Lên ngôi khi còn nhỏ tuổi — thực quyền trong tay quyền thần Trương Phúc Loan. 1771: Khởi nghĩa Tây Sơn bùng nổ. 1777: Bị Tây Sơn bắt và xử tử — kết thúc 219 năm các Chúa Nguyễn cai quản Đàng Trong."
          },
          officials: [
            { href: null, iconClass: "icon-enemy", icon: "🌊", roleClass: "role-enemy",
              role: "Tây Sơn nổi dậy · 1771", name: "Khởi nghĩa Tây Sơn",
              desc: "Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ khởi binh tại Quy Nhơn. Sinh ra từ mâu thuẫn xã hội tích tụ của Đàng Trong — đội quân nông dân lật đổ cả hai thế lực phân tranh." }
          ]
        }

      ]  // end right.columns
    }   // end right
  },

  {
    id: "era-tay-son",
    label: "Nhà Tây Sơn · Xóa Bỏ Trịnh-Nguyễn & Đại Phá Xiêm-Thanh (1771 – 1802 SCN)",
    labelStyle: "background: #9b1c1c;",
    eraBlockStyle: "border-top: 2px dashed rgba(155,28,28,0.3); padding-top: 2rem;",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/nguyen-hue.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #1c1917 0%, #450a0a 100%); color: white;",
          crown: "👑",
          title: "Thiên Tài Quân Sự — Vua Quang Trung", titleStyle: "color:#fca5a5;",
          name: "Quang Trung (Nguyễn Huệ)", nameStyle: "color:white;",
          realName: "Nguyễn Văn Huệ · 1753 – 1792 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Xưng đế: 1788 – 1792", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Đại phá 5 vạn quân Xiêm (1785) & 29 vạn quân Thanh Tết Kỷ Dậu (1789). Lật đổ Trịnh-Nguyễn. Chú trọng dùng chữ Nôm. Đột ngột qua đời năm 1792."
        },
        officials: [
          { href: "nhan-vat/nguyen-nhac.html", iconClass: "icon-king", icon: "👑", roleClass: "role-king", role: "Anh cả · Thái Đức Đế", name: "Nguyễn Nhạc", desc: "Thủ lĩnh dấy binh 1771, truyền hịch kể tội Trương Phúc Loan, xưng Thái Đức Đế tại Quy Nhơn." },
          { href: "nhan-vat/ngo-thi-nham.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Danh sĩ · Mưu sĩ", name: "Ngô Thì Nhậm", desc: "Người bàn kế rút về Tam Điệp, soạn thư từ giảng hòa với nhà Thanh." },
          { href: "nhan-vat/nguyen-thiep.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Cố vấn · La Sơn Phu Tử", name: "Nguyễn Thiếp", desc: "Ẩn sĩ đức độ, cố vấn chiến lược và làm Viện trưởng Viện Sùng chính dịch sách ra chữ Nôm." },
          { href: "nhan-vat/tran-quang-dieu.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Đại Đô đốc · Tượng binh", name: "Trần Quang Diệu", desc: "Đánh Vạn Tượng, vây thành Quy Nhơn hơn một năm, bị bắt năm 1802." },
          { href: "nhan-vat/bui-thi-xuan.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Nữ Đô đốc · Voi chiến", name: "Bùi Thị Xuân", desc: "Nữ tướng chỉ huy voi trận, còn cưỡi voi đánh ở Trấn Ninh khi vua muốn rút." },
          { href: "nhan-vat/vu-van-dung.html", iconClass: "icon-official", icon: "⚓", roleClass: "role-official", role: "Đại Đô đốc Hải quân", name: "Vũ Văn Dũng", desc: "Đại đô đốc, đi sứ cầu hôn năm 1792, giết quyền thần Bùi Đắc Tuyên năm 1795." },
          { href: "nhan-vat/nguyen-anh.html", iconClass: "icon-enemy", icon: "👑", roleClass: "role-enemy", role: "Gia Long · Phục thù", name: "Nguyễn Ánh", desc: "Nhiều lần thua phải chạy ra đảo, dựng lại từ Gia Định, đánh đổ Tây Sơn và lên ngôi năm 1802." },
          { href: "nhan-vat/le-chieu-thong.html", iconClass: "icon-enemy", icon: "⚠️", roleClass: "role-enemy", role: "Vua rước giặc Thanh", name: "Lê Chiêu Thống", desc: "Vua cuối nhà Lê. Mẹ sang cầu viện, ông sai người đón quân Thanh vào; thua trận thì chạy theo, mất ở đất Thanh năm 1793." }
        ]
      }
    ]
  },

  {
    id: "era-nha-nguyen",
    label: "Nhà Nguyễn · Triều Đại Cuối Cùng & Pháp Xâm Lược (1802 – 1945 SCN)",
    labelStyle: "background: #7f1d1d;",
    eraBlockStyle: "border-top: 2px dashed rgba(155,28,28,0.4); padding-top: 2rem;",
    dividerBefore: null,
    columns: [
      {
        king: {
          href: "nhan-vat/gia-long.html",
          cardStyle: "border-color: rgba(155,28,28,0.6); background: linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%); color: white;",
          crown: "👑",
          title: "Gia Long — Hoàng Đế Khai Quốc", titleStyle: "color:#fca5a5;",
          name: "Gia Long (Nguyễn Ánh)", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Ánh · 1762 – 1820 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1802 – 1820 · 18 năm", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Đặt hai Tổng trấn Bắc thành và Gia Định thành, ban Hoàng Việt luật lệ, lập địa bạ, đào kênh. Cũng là những năm đói và nổi dậy; trả thù nhà Tây Sơn rất nặng nề."
        },
        officials: [
          { href: "nhan-vat/nguyen-van-thanh.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Công Thần Khai Quốc · Tổng Trấn Bắc Thành", name: "Nguyễn Văn Thành", desc: "Tướng của Nguyễn Ánh, Tổng trấn Bắc thành đầu tiên, Tổng tài bộ Hoàng Việt luật lệ 398 điều. Con bị xử tội vì bài thơ và tờ hịch chiêu dụ hào kiệt, ông bị giam rồi uống thuốc độc vua ban (1817)." },
          { href: "nhan-vat/le-van-duyet.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Tả Quân · Tổng Trấn Gia Định Thành", name: "Lê Văn Duyệt", desc: "Tướng đánh trận Thị Nại, hai lần làm Tổng trấn Gia Định, có thời gian trông coi việc đào kênh Vĩnh Tế. Mất năm 1832 rồi bị Minh Mạng dựng án; con nuôi là Lê Văn Khôi nổi dậy năm 1833." }
        ]
      },
      {
        king: {
          href: "nhan-vat/vua-minh-mang.html",
          cardStyle: "border-color: rgba(155,28,28,0.6); background: linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%); color: white;",
          crown: "👑",
          title: "Vua Minh Mạng — Gom Quyền Về Một Mối", titleStyle: "color:#fca5a5;",
          name: "Vua Minh Mạng", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Đảm · 1791 – 1841 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1820 – 1840 — Cải cách hành chính · Hoàng Sa", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Bỏ hai Tổng trấn, chia 30 tỉnh và phủ Thừa Thiên, chỉnh đốn giám sát quan lại, đo đạc Hoàng Sa. Cũng là triều nhiều nổi dậy, cấm đạo gắt và giết rất nhiều người khi lấy lại thành Phiên An."
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/vua-thieu-tri.html",
          cardStyle: "border-color: rgba(155,28,28,0.6); background: linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%); color: white;",
          crown: "👑",
          title: "Vua Thiệu Trị — Người Gỡ Một Cuộc Sa Lầy", titleStyle: "color:#fca5a5;",
          name: "Vua Thiệu Trị", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Miên Tông", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1841 – 1847 — Biến cố Đà Nẵng 1847", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Con Minh Mạng. Rút quân khỏi Trấn Tây, sau đánh trở lại rồi giảng hòa với Xiêm. Nhẹ tay hơn cha với giáo sĩ cho tới năm 1847. Năm 1847 tàu Pháp bắn chìm 5 thuyền bọc đồng ở Đà Nẵng."
        },
        officials: []
      },
      {
        king: {
          href: "nhan-vat/vua-tu-duc.html",
          cardStyle: "border-color: rgba(155,28,28,0.6); background: linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%); color: white;",
          crown: "👑",
          title: "Vua Tự Đức — Ông Vua Hay Chữ Giữa Thời Súng Đạn", titleStyle: "color:#fca5a5;",
          name: "Vua Tự Đức", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Hồng Nhậm · 1829 – 1883 SCN", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1847 – 1883 · 36 năm — triều đại dài nhất nhà Nguyễn", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "Trị vì 36 năm nhưng phải đối diện với cuộc xâm lược của Pháp từ 1858. Nhiều đề nghị cải cách không được thực hiện; triều đình ký hai hòa ước nhượng bộ (1862, 1874). Mất hơn một tháng trước khi triều đình ký Hòa ước Harmand (1883)."
        },
        officials: [
          { href: "nhan-vat/cao-ba-quat.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Nhà thơ · Thủ lĩnh khởi nghĩa", name: "Cao Bá Quát", desc: "Từng làm giáo thụ phủ Quốc Oai, bỏ chức rồi khởi nghĩa cuối năm 1854 giữa đói kém và châu chấu, tử trận đầu năm 1855." },
          { href: "nhan-vat/nguyen-tri-phuong.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Danh tướng · Tuẫn tiết 1873", name: "Nguyễn Tri Phương", desc: "Chỉ huy ở Đà Nẵng, Chí Hòa và Hà Nội. Bị thương khi Pháp chiếm Hà Nội lần 1 (1873), từ chối băng bó và ăn uống, tuẫn tiết giữ khí tiết không hợp tác với kẻ thù." },
          { href: "nhan-vat/hoang-dieu.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Tổng đốc Hà Nội · Tuẫn tiết 1882", name: "Hoàng Diệu", desc: "Chỉ huy bảo vệ thành Hà Nội lần 2 (1882). Khi kho thuốc súng cháy và cổng thành thất thủ, thảo tờ biểu tạ tội với vua rồi tự vẫn ở Võ Miếu." },
          { href: "nhan-vat/phan-thanh-gian.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Đại thần · Ký Hòa ước 1862", name: "Phan Thanh Giản", desc: "Đại thần ký Hòa ước Nhâm Tuất 1862, nhường 3 tỉnh Đông Nam Kỳ cho Pháp. Năm 1867 để mất Vĩnh Long, viết thư bảo hai tỉnh An Giang, Hà Tiên nộp thành; sau đó uống thuốc độc tự sát — không ăn trong 17 ngày trước khi mất." },
          { href: "nhan-vat/truong-dinh.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Bình Tây Đại Nguyên Soái", name: "Trương Định", desc: "Chống lệnh bãi binh của triều đình, ở lại kháng Pháp tại Nam Kỳ. Được dân tôn 'Bình Tây Đại Nguyên Soái'. Hy sinh năm 1864 — biểu tượng ý chí dân tộc độc lập với triều đình." },
          { href: "nhan-vat/nguyen-trung-truc.html", iconClass: "icon-official", icon: "🔥", roleClass: "role-official", role: "Anh hùng · Đốt tàu Espérance", name: "Nguyễn Trung Trực", desc: "Đốt cháy tàu chiến Pháp Espérance (1861), chiếm đồn Rạch Giá (1868). Bị bắt và xử tử, sử còn dẫn lời ông: 'Bao giờ người Tây nhổ hết cỏ đất này thì người Nam mới hết chống Tây'." },
          { href: "nhan-vat/nguyen-truong-to.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Nhà canh tân · 58 điều trần", name: "Nguyễn Trường Tộ", desc: "Gửi 58 bản điều trần (1861–1871, theo số của Linh mục Trương Bá Cần) về kinh tế, quân sự, ngoại giao, giáo dục. Triều đình có lúc gọi đến hỏi và cho sang Pháp mua máy, nhưng phần lớn kế hoạch không thành." },
          { href: "nhan-vat/ton-that-thuyet.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Thượng thư Bộ Binh · Phe Chủ chiến", name: "Tôn Thất Thuyết", desc: "Phụ chính đứng đầu phe chủ chiến. Cùng Nguyễn Văn Tường phế lập vua; phe ông trừ bỏ người chủ hòa. Đánh úp quân Pháp ở Huế năm 1885, thua, đưa vua Hàm Nghi ra Tân Sở. Năm 1886 sang Trung Quốc cầu viện, mất ở đó năm 1913." }
        ]
      },

      // ── Vua Hàm Nghi ─────────────────────────────────────────────────────────
      {
        king: {
          href: "nhan-vat/vua-ham-nghi.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #450a0a 0%, #3b0764 100%); color: white;",
          crown: "👑", title: "Vua Kháng Chiến · Ngọn Cờ Cần Vương", titleStyle: "color:#e9d5ff;",
          name: "Vua Hàm Nghi", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Ưng Lịch · 1871 – 1944", realNameStyle: "color:#d6d3d1;",
          years: "📅 Ở ngôi: 1884 – 1885 · Kháng chiến đến 1888", yearsStyle: "background:rgba(0,0,0,0.4); color:#e9d5ff;",
          note: "Lên ngôi năm 12 tuổi. Rời kinh đô, ban dụ Cần Vương ngày 13/07/1885. Bị phản và bị bắt năm 1888, bị đày sang Algérie, mất năm 1944."
        },
        officials: [
          { href: "nhan-vat/nguyen-thien-thuat.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Thủ lĩnh Bãi Sậy", name: "Nguyễn Thiện Thuật", desc: "Tán lý quân vụ, đứng đầu nghĩa quân Bãi Sậy từ 1885, sang Trung Quốc năm 1889 và mất ở Nam Ninh." },
          { href: "nhan-vat/nguyen-van-tuong.html", iconClass: "icon-official", icon: "📜", roleClass: "role-official", role: "Phụ chính đại thần", name: "Nguyễn Văn Tường", desc: "Cùng Tôn Thất Thuyết phế lập vua; ký các hiệp ước 1874 và 1884. Ở lại Huế giảng hòa sau đêm 5-7-1885, bị đày và mất ở Tahiti." },
          { href: "nhan-vat/phan-dinh-phung.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Thủ lĩnh Hương Khê · Đỉnh cao Cần Vương", name: "Phan Đình Phùng & Cao Thắng", desc: "Bốn tỉnh, mười lăm quân thứ. Cao Thắng cho chế súng theo kiểu súng Pháp. Cao Thắng mất năm 1893; Phan Đình Phùng bị thương khi đang đánh và mất cuối năm 1895." },
          { href: "nhan-vat/hoang-hoa-tham.html", iconClass: "icon-official", icon: "⚔️", roleClass: "role-official", role: "Thủ lĩnh Yên Thế · 1892–1913", name: "Hoàng Hoa Thám (Đề Thám)", desc: "Thủ lĩnh nghĩa quân Yên Thế từ 1892. Hai lần đình chiến với Pháp (1894, 1897), lần sau được giữ 25 tay súng. Giữ đồn Phồn Xương, vừa làm ruộng vừa luyện quân. Mất năm 1913. Đi đường riêng, không thuộc phong trào Cần Vương." }
        ]
      },

      // ── Vua Đồng Khánh ──
      {
        king: {
          href: "nhan-vat/vua-dong-khanh.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #450a0a 0%, #3b0764 100%); color: white;",
          crown: "👑", title: "Vua Do Người Pháp Lập", titleStyle: "color:#e9d5ff;",
          name: "Vua Đồng Khánh", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Ưng Kỷ · 1864 – 1889", realNameStyle: "color:#d6d3d1;",
          years: "📅 Ở ngôi: 1885 – 1889", yearsStyle: "background:rgba(0,0,0,0.4); color:#e9d5ff;",
          note: "Anh của vua Hàm Nghi. Sang Khâm sứ Pháp thụ phong ngày 19-9-1885; triều đình ông cùng quân Pháp đánh dẹp Cần Vương."
        },
        officials: []
      },

      // ── Vua Thành Thái ──
      {
        king: {
          href: "nhan-vat/vua-thanh-thai.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #450a0a 0%, #3b0764 100%); color: white;",
          crown: "👑", title: "Ông Vua Bị Gọi Là Điên", titleStyle: "color:#e9d5ff;",
          name: "Vua Thành Thái", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Bửu Lân · 1879 – 1954", realNameStyle: "color:#d6d3d1;",
          years: "📅 Ở ngôi: 1889 – 1907", yearsStyle: "background:rgba(0,0,0,0.4); color:#e9d5ff;",
          note: "Đạo dụ 1897 đưa quyền quyết định về tay Khâm sứ. Bị ép thoái vị năm 1907 giữa lời cáo buộc và lời bênh vực trái nhau, rồi bị quản thúc ở Vũng Tàu và đày sang Réunion."
        },
        officials: []
      },

      // ── Vua Duy Tân ──
      {
        king: {
          href: "nhan-vat/vua-duy-tan.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #450a0a 0%, #3b0764 100%); color: white;",
          crown: "👑", title: "Ông Vua Rời Ngai Đi Khởi Nghĩa", titleStyle: "color:#e9d5ff;",
          name: "Vua Duy Tân", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Vĩnh San · 1900 – 1945", realNameStyle: "color:#d6d3d1;",
          years: "📅 Ở ngôi: 1907 – 1916", yearsStyle: "background:rgba(0,0,0,0.4); color:#e9d5ff;",
          note: "Đêm 2-5-1916 rời Hoàng thành theo cuộc khởi nghĩa của Thái Phiên, Trần Cao Vân. Việc bại lộ, ông bị đày sang Réunion, tử nạn máy bay cuối năm 1945."
        },
        officials: []
      },

      // ── Vua Khải Định ──
      {
        king: {
          href: "nhan-vat/vua-khai-dinh.html",
          cardStyle: "border-color: rgba(155,28,28,0.5); background: linear-gradient(135deg, #450a0a 0%, #3b0764 100%); color: white;",
          crown: "👑", title: "Ông Vua Của Thời Bảo Hộ", titleStyle: "color:#e9d5ff;",
          name: "Vua Khải Định", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Bửu Đảo · 1885 – 1925", realNameStyle: "color:#d6d3d1;",
          years: "📅 Ở ngôi: 1916 – 1925", yearsStyle: "background:rgba(0,0,0,0.4); color:#e9d5ff;",
          note: "Con vua Đồng Khánh. Bãi trường chữ Hán năm 1919, sang Pháp năm 1922, bị Phan Châu Trinh gửi thư kể bảy tội."
        },
        officials: []
      },

      // ── Tìm đường mới 1903 – 1925 ────────────────────────────────────────────
      {
        king: {
          cardStyle: "",
          crown: "🏮", title: "Ngoài Cung Đình · Những Con Đường Mới", titleStyle: "",
          name: "Duy Tân & Đông Du", nameStyle: "",
          realName: "Đầu thế kỷ XX", realNameStyle: "",
          years: "📅 1903 – 1925", yearsStyle: "",
          note: "Cần Vương đã chấm dứt. Người đi cầu viện và tính bạo động, người mở trường, lập hội buôn, đòi cải cách; nhiều người bị tù, bị đày, phải lưu vong, có người bị chém."
        },
        officials: [
          { href: "nhan-vat/phan-boi-chau.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Nhà cách mạng · Đông Du & Duy Tân Hội", name: "Phan Bội Châu", desc: "Lập Duy Tân hội (1904), đưa thanh niên sang Nhật, rồi lập Việt Nam Quang phục hội. Chủ trương bạo động đi cùng duy tân. Bị bắt cóc năm 1925, bị giám sát ở Huế đến cuối đời." },
          { href: "nhan-vat/phan-chau-trinh.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Con đường Duy Tân · Khai dân trí", name: "Phan Châu Trinh", desc: "'Chấn dân khí, Khai dân trí, Hậu dân sinh'. Đòi bỏ chế độ vua quan, không bạo động, muốn dựa Pháp để cải cách. Tù Côn Đảo, ở Pháp nhiều năm." },
          { href: "nhan-vat/cuong-de.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Kỳ ngoại hầu · Hội trưởng Duy Tân hội", name: "Cường Để", desc: "Dòng Hoàng tử Cảnh, được tôn làm hội trưởng để quy tụ lòng người. Lưu vong, án tử vắng mặt, trông vào Nhật." },
          { href: "nhan-vat/luong-van-can.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Thục trưởng Đông Kinh Nghĩa Thục", name: "Lương Văn Can", desc: "Đem nhà 10 Hàng Đào làm trường, giữ quỹ của trường. Học trò không phải đóng học phí. Trường bị đóng cuối 1907." },
          { href: "nhan-vat/huynh-thuc-khang.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Duy Tân · Báo Tiếng Dân", name: "Huỳnh Thúc Kháng", desc: "Tiến sĩ 1904, mười ba năm tù, lập báo Tiếng Dân, Bộ trưởng Nội vụ 1946." },
          { href: "nhan-vat/tran-quy-cap.html", iconClass: "icon-advisor", icon: "📜", roleClass: "role-advisor", role: "Giáo thụ duy tân ở Quảng Nam", name: "Trần Quý Cáp", desc: "Mở lớp học mới, diễn thuyết; bị chém ngày 5-5-1908." }
        ]
      },

      // ── Vua Bảo Đại ──────────────────────────────────────────────────────────
      {
        king: {
          href: "nhan-vat/vua-bao-dai.html",
          cardStyle: "border-color: rgba(155,28,28,0.6); background: linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%); color: white;",
          crown: "👑", title: "Vua Bảo Đại — Vị Vua Cuối Cùng · Nghịch Lý 1945 vs 1949", titleStyle: "color:#fca5a5;",
          name: "Vua Bảo Đại", nameStyle: "color:white;",
          realName: "Nguyễn Phúc Vĩnh Thụy · 1913 – 1997", realNameStyle: "color:#d6d3d1;",
          years: "📅 Trị vì: 1926 – 1945 · Thoái vị 30/08/1945 tại Ngọ Môn (Huế)", yearsStyle: "background:rgba(0,0,0,0.4); color:#fca5a5;",
          note: "30/08/1945: trao ấn, kiếm cho phái đoàn Chính phủ lâm thời, tuyên bố làm 'dân một nước độc lập hơn làm vua một nước nô lệ'. 1949 ký thỏa ước Élysée, về làm Quốc trưởng; 1955 bị Ngô Đình Diệm phế."
        },
        officials: [
          { href: "nhan-vat/nguyen-thai-hoc.html", iconClass: "icon-official", icon: "⚡", roleClass: "role-official", role: "Thủ lĩnh Việt Nam Quốc dân Đảng", name: "Nguyễn Thái Học & Cô Giang", desc: "Lập Việt Nam Quốc dân Đảng 1927, khởi nghĩa tháng 2-1930 thất bại, bị chém ở Yên Bái ngày 17-6-1930. Nguyễn Thị Giang cùng hoạt động, gây cơ sở trong lính." },
          { href: "nhan-vat/ho-chi-minh.html", iconClass: "icon-official", icon: "🌟", roleClass: "role-official", role: "Người nhận chính quyền · Chủ tịch VNDCCH", name: "Hồ Chí Minh (Nguyễn Ái Quốc)", desc: "Rời Sài Gòn năm 1911. 1920 đọc Luận cương Lênin. Đầu 1930 chủ trì hội nghị hợp nhất lập Đảng Cộng sản Việt Nam. 2-9-1945 đọc Tuyên ngôn Độc lập ở Ba Đình." }
        ]
      }
    ]
  }

];
