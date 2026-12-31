window.DAY9_DATA = {
  "t7": {
    "url": "https://dream.vita.day/brands/f2d6e16b-432a-465c-8e58-8791bc631483/workflows/adb31d9e-cbf6-4a05-b17a-e1961491f9fa",
    "snapshotUrl": "https://dream.vita.day/showcase/8163a3a0-7ae6-49e9-a454-93aa5deb70e1",
    "sampleCredits": 913,
    "totalCredits": 8221,
    "workflowBadgeTotal": 8611,
    "steps": [
      {
        "id": "1",
        "type": "Hỏi",
        "title": "Nhập số liệu & Brand",
        "desc": "6 trường tiếng Việt rõ ràng: logo PNG, tên brand, tiêu đề, 3–5 dòng số, màu hex (tùy chọn), nguồn."
      },
      {
        "id": "2A",
        "type": "Viết",
        "title": "Kịch bản ảnh nền 9:16",
        "desc": "Tự tạo 1 prompt tiếng Anh nền tối trung tâm theo ngành và màu brand. Cấm chữ, số, biểu đồ AI."
      },
      {
        "id": "2B",
        "type": "Viết",
        "title": "Kịch bản nhạc nền",
        "desc": "Tự tạo prompt nhạc không lời 110–116 BPM khớp thời lượng 10,5 giây cho Lyria 4."
      },
      {
        "id": "3",
        "type": "Hình ảnh",
        "title": "Seedream 5.5 · 1K",
        "desc": "Sinh 1 ảnh nền sạch không chữ, tỷ lệ 9:16 (300 credit)."
      },
      {
        "id": "4",
        "type": "Âm nhạc",
        "title": "Lyria 4 · Không lời",
        "desc": "Sinh bản nhạc nền hiện đại đồng nhịp tiết lộ số liệu (120 credit)."
      },
      {
        "id": "5",
        "type": "Agent",
        "title": "Dựng clip Python v2",
        "desc": "Pillow + FFmpeg vẽ số đếm tăng, ngắt tiêu đề sau dấu hai chấm, đảo thanh thời gian sạc, nhạc -14 LUFS."
      }
    ],
    "brands": [
      {
        "key": "vinfast",
        "name": "VinFast",
        "logo": "logo_vinfast.png",
        "industry": "Ô tô điện"
      },
      {
        "key": "vgreen",
        "name": "V-Green",
        "logo": "logo_vgreen.png",
        "industry": "Trạm sạc xe điện"
      },
      {
        "key": "fpt",
        "name": "FPT",
        "logo": "logo_fpt.png",
        "industry": "Tập đoàn công nghệ"
      }
    ],
    "briefs": [
      {
        "id": "vf_b1",
        "brand_key": "vinfast",
        "logo": "logo_vinfast.png",
        "brand_industry": "VinFast — Ô tô điện",
        "headline": "VF 5 & VF 6: Quãng Đường & Sạc Nhanh",
        "metrics": "326 km | Quãng đường VF 5 | Mỗi lần sạc đầy, chuẩn NEDC\n33 phút | Sạc nhanh VF 5 | Từ 10% lên 70% tại trạm DC\n399 km | Quãng đường VF 6 Eco | Theo công bố tiêu chuẩn hãng\n25 phút | Sạc nhanh VF 6 | Từ 10% lên 70% tại trạm DC",
        "colors": "#1464F4, #00D2FF",
        "source": "Thông số công bố VinFast (tham khảo, tùy phiên bản)",
        "output": {
          "video": "assets/t7/vf_b1.mp4",
          "poster": "assets/t7/vf_b1_poster.jpg",
          "credits": 908,
          "specs": [
            "908 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,61 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Màu thương hiệu cố định: #1464F4, #00D2FF."
        }
      },
      {
        "id": "vf_b2",
        "brand_key": "vinfast",
        "logo": "logo_vinfast.png",
        "brand_industry": "VinFast — Ô tô điện",
        "headline": "VF 8 & VF 9: Sức Mạnh & Tầm Di Chuyển",
        "metrics": "562 km | VF 8 Eco (NEDC) | Mỗi lần sạc đầy theo công bố\n626 km | VF 9 Eco (WLTP) | Dòng SUV 6–7 chỗ đầu bảng\n300 kW | Công suất VF 8 & VF 9 | Tương đương khoảng 402 mã lực",
        "colors": "#0D47A1, #26C6DA",
        "source": "Thông số công bố VinFast (tham khảo, tùy phiên bản)",
        "output": {
          "video": "assets/t7/vf_b2.mp4",
          "poster": "assets/t7/vf_b2_poster.jpg",
          "credits": 916,
          "specs": [
            "916 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,41 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Màu thương hiệu cố định: #0D47A1, #26C6DA."
        }
      },
      {
        "id": "vf_b3",
        "brand_key": "vinfast",
        "logo": "logo_vinfast.png",
        "brand_industry": "VinFast — Ô tô điện",
        "headline": "VF 3 & VF 7: Từ Đô Thị Đến Đường Dài",
        "metrics": "215 km | VF 3 (NEDC) | Nhỏ gọn, linh hoạt trong phố\n36 phút | Sạc nhanh VF 3 | DC từ 10% lên 70% pin\n260 kW | VF 7 Plus (AWD) | Hai động cơ, tăng tốc mạnh\n500 Nm | Mô-men xoắn VF 7 Plus | Lực kéo tức thì, bám đường\n< 28 phút | Sạc nhanh VF 7 | DC từ 10% lên 70% pin",
        "colors": "#1464F4, #38BDF8",
        "source": "Thông số công bố VinFast (tùy phiên bản & trụ sạc)",
        "output": {
          "video": "assets/t7/vf_b3.mp4",
          "poster": "assets/t7/vf_b3_poster.jpg",
          "credits": 984,
          "specs": [
            "984 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,67 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Màu thương hiệu cố định: #1464F4, #38BDF8."
        }
      },
      {
        "id": "vg_b1",
        "brand_key": "vgreen",
        "logo": "logo_vgreen.png",
        "brand_industry": "V-Green — Hạ tầng trạm sạc xe điện",
        "headline": "Mạng Lưới Trạm Sạc V-Green Việt Nam",
        "metrics": "63 | Tỉnh thành phủ sóng | Khắp cả nước cho ô tô & xe máy điện\n150.000 | Cổng sạc toàn quốc | Vận hành đồng bộ chuẩn VinFast\n83 | Siêu trạm đang hoàn thiện | Triển khai tại 34 tỉnh/thành\n100+ | Đầu sạc mỗi siêu trạm | Công suất nhanh từ 120 kW trở lên",
        "colors": "#09614F, #4C9E01",
        "source": "Theo thông tin công bố V-Green cuối 2026",
        "output": {
          "video": "assets/t7/vg_b1.mp4",
          "poster": "assets/t7/vg_b1_poster.jpg",
          "credits": 922,
          "specs": [
            "922 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,50 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Màu thương hiệu cố định: #09614F, #4C9E01."
        }
      },
      {
        "id": "vg_b2",
        "brand_key": "vgreen",
        "logo": "logo_vgreen.png",
        "brand_industry": "V-Green — Hạ tầng trạm sạc xe điện",
        "headline": "Mở Rộng Hạ Tầng Sạc Đông Nam Á",
        "metrics": "100.000 | Cổng sạc mục tiêu | Hợp tác Việt Nam – Indonesia – Philippines\n63.000 | Cổng sạc Indonesia | Mô hình BCC tại 8 khu vực trọng điểm\n3 | Thị trường cốt lõi | Việt Nam, Indonesia và Philippines",
        "colors": "",
        "source": "Thỏa thuận hợp tác chiến lược V-Green 2025–2026",
        "output": {
          "video": "assets/t7/vg_b2.mp4",
          "poster": "assets/t7/vg_b2_poster.jpg",
          "credits": 925,
          "specs": [
            "925 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,75 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Để trống mã màu — hệ thống tự rút màu thương hiệu từ logo."
        }
      },
      {
        "id": "vg_b3",
        "brand_key": "vgreen",
        "logo": "logo_vgreen.png",
        "brand_industry": "V-Green — Hạ tầng trạm sạc xe điện",
        "headline": "Siêu Trạm Sạc Thế Hệ Mới 2026",
        "metrics": "10 | Siêu trạm đợt đầu | Khai trương cuối tháng 12/2026\n7.000 m²+ | Diện tích mỗi trạm | Từ 7.000 m² đến vài hecta\n120 kW+ | Công suất sạc nhanh | Đáp ứng hàng trăm xe cùng lúc\n34 | Tỉnh/thành đón 83 trạm | Phủ trục cao tốc & quốc lộ chính",
        "colors": "#09614F, #76C900",
        "source": "Tổng hợp công bố khai trương siêu trạm V-Green",
        "output": {
          "video": "assets/t7/vg_b3.mp4",
          "poster": "assets/t7/vg_b3_poster.jpg",
          "credits": 872,
          "specs": [
            "872 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,65 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Màu thương hiệu cố định: #09614F, #76C900."
        }
      },
      {
        "id": "fpt_b1",
        "brand_key": "fpt",
        "logo": "logo_fpt.png",
        "brand_industry": "FPT — Tập đoàn công nghệ",
        "headline": "FPT 2025: Kết Quả Kinh Doanh Kỷ Lục",
        "metrics": "70.113 tỷ | Doanh thu thuần 2025 | Tăng 11,6% so với năm 2024\n13.039 tỷ | Lợi nhuận trước thuế | Tăng 17,8%, mức cao nhất lịch sử\n9.369 tỷ | LNST cổ đông công ty mẹ | Tăng 19,3% so với cùng kỳ\n5.211 đ | Thu nhập mỗi cổ phiếu | EPS tăng hơn 21% năm 2025",
        "colors": "#0066B3, #F26522",
        "source": "Báo cáo tài chính hợp nhất FPT 2025",
        "output": {
          "video": "assets/t7/fpt_b1.mp4",
          "poster": "assets/t7/fpt_b1_poster.jpg",
          "credits": 939,
          "specs": [
            "939 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,52 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Màu thương hiệu cố định: #0066B3, #F26522."
        }
      },
      {
        "id": "fpt_b2",
        "brand_key": "fpt",
        "logo": "logo_fpt.png",
        "brand_industry": "FPT — Tập đoàn công nghệ",
        "headline": "CNTT Nước Ngoài FPT 2025 Vượt Mốc",
        "metrics": "35.382 tỷ | Doanh thu CNTT quốc tế | Tăng 14,3% so với năm 2024\n1,5 tỷ USD+ | Giá trị hợp đồng ký mới | 40.636 tỷ đồng, tăng 23,2%\n26 dự án | Quy mô trên 10 triệu USD | Tăng gấp đôi so với năm trước\n25,4% | Tăng trưởng tại Nhật Bản | Thị trường chủ lực hàng đầu",
        "colors": "",
        "source": "Báo cáo thường niên & KQKD FPT 2025",
        "output": {
          "video": "assets/t7/fpt_b2.mp4",
          "poster": "assets/t7/fpt_b2_poster.jpg",
          "credits": 862,
          "specs": [
            "862 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,44 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Để trống mã màu — hệ thống tự rút màu thương hiệu từ logo."
        }
      },
      {
        "id": "fpt_b3",
        "brand_key": "fpt",
        "logo": "logo_fpt.png",
        "brand_industry": "FPT — Tập đoàn công nghệ",
        "headline": "FPT 2026: Quy Mô Toàn Cầu & AI",
        "metrics": "89.000+ | Nhân sự toàn hệ sinh thái | Khối công nghệ hơn 37.000 người\n30+ | Quốc gia & vùng lãnh thổ | Hiện diện Nhật, Mỹ, APAC, Châu Âu\n3.686 tỷ | Doanh thu AI & dữ liệu | 11 tháng 2026, tăng 61,7%\n35.659 tỷ | CNTT quốc tế 11T/2026 | Tăng 12,6% so với cùng kỳ",
        "colors": "#0066B3, #4DB848",
        "source": "Cập nhật KQKD 11T/2026 FPT (chungta.vn)",
        "output": {
          "video": "assets/t7/fpt_b3.mp4",
          "poster": "assets/t7/fpt_b3_poster.jpg",
          "credits": 893,
          "specs": [
            "893 credit",
            "1080×1920",
            "24 fps",
            "10,5 giây",
            "1,38 MB"
          ],
          "review": "Chạy trên bản khóa v2 (không sửa prompt/cấu hình bên trong). Màu thương hiệu cố định: #0066B3, #4DB848."
        }
      }
    ],
    "roiNotes": [
      "<strong>Thuê ngoài thường gặp:</strong> 80–200 USD/clip motion graphics số liệu ngắn, mất 2–5 ngày chờ kịch bản và sửa lỗi sai số.",
      "<strong>Nhu cầu lặp lại quanh năm:</strong> báo cáo quý/tháng, ra mắt mẫu xe mới, cập nhật số trạm sạc, họp cổ đông, truyền thông nội bộ.",
      "<strong>Lợi thế Template #7:</strong> mã Python vẽ trực tiếp số liệu và dấu tiếng Việt nên <strong>0% rủi ro AI viết sai số</strong>, trung bình thật <strong>913 credit/clip</strong> (đo trên 9 lượt)."
    ],
    "audit": [
      {
        "title": "Đủ 9/9 lượt trên bản khóa v2",
        "body": "3 brand khác ngành (VinFast, V-Green, FPT) × 3 brief, không sửa gì bên trong v2. Bao gồm 2 brief để trống mã màu (vg_b2, fpt_b2) để tự rút màu từ logo. Tổng tích lũy workflow: 8.611 credit (TB ~913 cr/clip)."
      },
      {
        "title": "Đã xử lý 3 góp ý v1 trong v2",
        "body": "Ngắt tiêu đề thông minh ngay sau dấu hai chấm (không gãy từ ghép), lấp đầy giây 0,8s và đáy khung bằng thẻ kính + lưới sáng, đảo thanh thời gian sạc kèm nhãn Càng nhanh càng tốt."
      },
      {
        "title": "Sẵn sàng chia sẻ & dùng lại",
        "body": "Đã bật Chia sẻ trong thương hiệu và tạo Liên kết bản chụp trên Vita Dream. Mọi clip 1080×1920 24fps dài 10,5s đã nén nhẹ dưới 4 MB để xem trực tiếp trên GitHub Pages."
      }
    ]
  },
  "t8": {
    "url": "https://dream.vita.day/brands/f2d6e16b-432a-465c-8e58-8791bc631483/workflows/cafe2c0c-acac-48fd-b922-49f799f0f2ec",
    "snapshotUrl": "https://dream.vita.day/showcase/7f2173d5-46d5-40e2-8e62-1d80a516fab6",
    "sampleCredits": 654,
    "totalCredits": 5887,
    "workflowBadgeTotal": 6251,
    "steps": [
      {
        "id": "1",
        "type": "Hỏi",
        "title": "Nhập ảnh phòng & yêu cầu",
        "desc": "6 trường tiếng Việt: ảnh phòng trống thật, logo PNG, tên dự án, phong cách, kết cấu cần giữ và màu/ghi chú."
      },
      {
        "id": "2",
        "type": "Viết",
        "title": "Kịch bản khóa kết cấu",
        "desc": "Tạo prompt chỉnh ảnh giữ nguyên góc máy, tường, cửa sổ, hướng sáng và vân sàn."
      },
      {
        "id": "3",
        "type": "Hình ảnh",
        "title": "Seedream 5.5 · Theo ảnh gốc",
        "desc": "Gắn trực tiếp ảnh trống vào mục Tham chiếu để giữ tỷ lệ và kết cấu gốc 1:1 (~420 credit)."
      },
      {
        "id": "4",
        "type": "Agent",
        "title": "Đóng gói 2 bản ảnh v2",
        "desc": "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống, 2 khung 4:3 trọn phòng, hộp kết cấu giữ nguyên + ảnh sạch gửi khách."
      }
    ],
    "brands": [
      {
        "key": "vinhomes",
        "name": "Vinhomes",
        "logo": "logo_vinhomes.png",
        "darkLogo": false
      },
      {
        "key": "vincom",
        "name": "Vincom Retail",
        "logo": "logo_vincom.png",
        "darkLogo": false
      },
      {
        "key": "vinpearl",
        "name": "Vinpearl",
        "logo": "logo_vinpearl.png",
        "darkLogo": true
      }
    ],
    "briefs": [
      {
        "id": "vh_b1",
        "brand_key": "vinhomes",
        "logo": "logo_vinhomes.png",
        "room_image": "vh_room_1.jpg",
        "brand_industry": "Vinhomes — Phòng khách căn hộ 2PN hiện đại",
        "staging_style": "Phòng khách phong cách Hiện đại tối giản (Modern Warm): sofa băng vải nỉ màu be kem đặt sát tường phải, bàn trà gỗ sồi tròn thấp trên thảm dệt trung tính, kệ tivi gỗ thấp gọn, đèn sàn đứng thanh mảnh góc cửa sổ, vài chậu cây xanh nhỏ và tranh trừu tượng màu trầm treo tường phải.",
        "structure_lock": "Giữ nguyên cửa kính bên trái, 2 cửa sổ lớn có rèm sáo ngang phía sau, tường màu kem, sàn gỗ nâu sáng và góc chụp hiện trạng.",
        "brand_color_note": "#1A3668, #C58A2B | Căn hộ mẫu tham khảo · Giữ nguyên kết cấu",
        "output": {
          "staged": "assets/t8/vh_b1_staged.jpg",
          "board": "assets/t8/vh_b1_board.jpg",
          "clean": "assets/t8/vh_b1_clean.jpg",
          "credits": 617,
          "specs": [
            "617 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1108×831",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vh_room_1.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên cửa kính bên trái, 2 cửa sổ lớn có rèm sáo ngang phía sau, tường màu kem, sàn gỗ nâu sáng và góc chụp hiện trạng.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vh_b2",
        "brand_key": "vinhomes",
        "logo": "logo_vinhomes.png",
        "room_image": "vh_room_2.jpg",
        "brand_industry": "Vinhomes — Phòng khách liền logia Bắc Âu",
        "staging_style": "Phòng khách phong cách Bắc Âu (Scandinavian): sofa góc chữ L màu xám sáng gọn gàng phía phải, bàn trà mặt đá tròn kết hợp gỗ ấm, thảm lông ngắn màu sáng, ghế bành đơn bọc vải xanh rêu cạnh cửa sổ, chậu cây bàng singapore nhỏ gần cửa kính ban công, rèm voan trắng mềm mại không che khuất tầm nhìn.",
        "structure_lock": "Giữ nguyên cửa kính ban công bên trái hướng ra hàng cây, 2 cửa sổ dọc phía sau, trần có đèn âm trần và sàn gỗ tối màu.",
        "brand_color_note": "#1A3668, #C58A2B | Gợi ý bố trí căn hộ view cây xanh",
        "output": {
          "staged": "assets/t8/vh_b2_staged.jpg",
          "board": "assets/t8/vh_b2_board.jpg",
          "clean": "assets/t8/vh_b2_clean.jpg",
          "credits": 608,
          "specs": [
            "608 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1108×831",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vh_room_2.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên cửa kính ban công bên trái hướng ra hàng cây, 2 cửa sổ dọc phía sau, trần có đèn âm trần và sàn gỗ tối màu.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vh_b3",
        "brand_key": "vinhomes",
        "logo": "logo_vinhomes.png",
        "room_image": "vh_room_3.jpg",
        "brand_industry": "Vinhomes — Phòng làm việc & đọc sách góc sáng",
        "staging_style": "Phòng làm việc kết hợp góc đọc sách tại nhà (Contemporary Japandi): bàn làm việc gỗ sồi dáng thanh đặt song song dãy 3 cửa sổ bên trái để đón sáng tự nhiên, ghế công thái học bọc nỉ kem, kệ sách thấp sát góc tường giữa, ghế thư giãn đơn kèm đèn cây góc phải và vài chậu cây xanh trang trí.",
        "structure_lock": "Giữ nguyên dãy 3 cửa sổ bên trái, 1 cửa sổ dọc bên phải, góc tường lõm, màu sơn xám sáng và sàn gỗ sồi xám hiện trạng.",
        "brand_color_note": "#1A3668, #C58A2B | Gợi ý phòng đa năng cho gia đình trẻ",
        "output": {
          "staged": "assets/t8/vh_b3_staged.jpg",
          "board": "assets/t8/vh_b3_board.jpg",
          "clean": "assets/t8/vh_b3_clean.jpg",
          "credits": 624,
          "specs": [
            "624 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1108×831",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vh_room_3.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên dãy 3 cửa sổ bên trái, 1 cửa sổ dọc bên phải, góc tường lõm, màu sơn xám sáng và sàn gỗ sồi xám hiện trạng.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vc_b1",
        "brand_key": "vincom",
        "logo": "logo_vincom.png",
        "room_image": "vc_space_1.jpg",
        "brand_industry": "Vincom Retail — Mặt bằng dịch vụ / quán cà phê",
        "staging_style": "Không gian quán cà phê & bakery hiện đại nhìn qua vách kính: quầy pha chế ốp gỗ nan ấm và mặt đá sáng đặt gọn bên trong sát tường sau, kệ bánh kính sạch, 3–4 bộ bàn tròn nhỏ 2 ghế gỗ tối giản sát mặt trong vách kính, đèn thả dây ánh vàng ấm dịu, cây xanh tán nhỏ trang trí góc cửa.",
        "structure_lock": "Giữ nguyên toàn bộ hệ vách kính uốn cong khung trắng và cửa kính mở phía trước, trần lưới màu cam có đèn âm, cửa trắng bên trái và nền sàn tối màu.",
        "brand_color_note": "#C81E24, #2B2B2B | Phối cảnh gợi ý ngành F&B cho khách thuê mặt bằng",
        "output": {
          "staged": "assets/t8/vc_b1_staged.jpg",
          "board": "assets/t8/vc_b1_board.jpg",
          "clean": "assets/t8/vc_b1_clean.jpg",
          "credits": 624,
          "specs": [
            "624 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1176×784",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vc_space_1.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên toàn bộ hệ vách kính uốn cong khung trắng và cửa kính mở phía trước, trần lưới màu cam có đèn âm, cửa trắng bên trái và nền sàn tối màu.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vc_b2",
        "brand_key": "vincom",
        "logo": "logo_vincom.png",
        "room_image": "vc_space_2.jpg",
        "brand_industry": "Vincom Retail — Gian hàng thời trang đương đại",
        "staging_style": "Showroom thời trang cao cấp phong cách tối giản sang trọng: giá treo quần áo kim loại đen mờ và đồng xước bố trí gọn dọc hai bên và xung quanh các cột vuông, bục trưng bày phụ kiện/túi xách thấp mặt đá kem ở giữa lối đi thoáng, gương đứng bo cong cạnh cột, đôn ngồi bọc nỉ màu be và vài chậu cây ô-liu trang trí.",
        "structure_lock": "Giữ nguyên vị trí các cột vuông trắng, sàn gạch bóng màu xám nhạt, trần thả đèn LED panel vuông, cửa tối màu tường trái và các ô cửa kính bên phải.",
        "brand_color_note": "#C81E24, #374151 | Gợi ý công năng gian hàng bán lẻ trong TTTM",
        "output": {
          "staged": "assets/t8/vc_b2_staged.jpg",
          "board": "assets/t8/vc_b2_board.jpg",
          "clean": "assets/t8/vc_b2_clean.jpg",
          "credits": 638,
          "specs": [
            "638 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1176×784",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vc_space_2.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên vị trí các cột vuông trắng, sàn gạch bóng màu xám nhạt, trần thả đèn LED panel vuông, cửa tối màu tường trái và các ô cửa kính bên phải.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vc_b3",
        "brand_key": "vincom",
        "logo": "logo_vincom.png",
        "room_image": "vc_space_3.jpg",
        "brand_industry": "Vincom Retail — Không gian trưng bày mỹ phẩm / lifestyle",
        "staging_style": "Cửa hàng mỹ phẩm & trải nghiệm sản phẩm (Gallery Retail) tinh gọn: các đảo trưng bày hình khối bo tròn màu trắng kem và gỗ sáng đặt cách đều giữa hai cột, kệ trưng bày sản phẩm âm tường sạch gọn không chữ, ghế cao tối giản khu trải nghiệm, ánh sáng rọi nhấn ấm và điểm nhấn bình gốm nghệ thuật cùng cành xanh.",
        "structure_lock": "Giữ nguyên các cột vuông lớn màu trắng, trần phẳng gắn đèn rọi hiện trạng, sàn đá mài terrazzo sáng và chiều sâu hành lang mở phía sau.",
        "brand_color_note": "#C81E24, #1F2937 | Gợi ý bố trí showroom tối giản cho thương hiệu thuê",
        "output": {
          "staged": "assets/t8/vc_b3_staged.jpg",
          "board": "assets/t8/vc_b3_board.jpg",
          "clean": "assets/t8/vc_b3_clean.jpg",
          "credits": 844,
          "specs": [
            "844 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 544×340",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vc_space_3.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên các cột vuông lớn màu trắng, trần phẳng gắn đèn rọi hiện trạng, sàn đá mài terrazzo sáng và chiều sâu hành lang mở phía sau.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vp_b1",
        "brand_key": "vinpearl",
        "logo": "logo_vinpearl.png",
        "room_image": "vp_villa_1.jpg",
        "brand_industry": "Vinpearl — Phòng khách villa ven hồ nghỉ dưỡng",
        "staging_style": "Phòng nghỉ tiếp khách villa ven hồ phong cách Nhiệt đới sang trọng (Modern Tropical Resort): sofa vải linen trắng kem dáng thấp đặt dọc tường trái, bàn trà gỗ tự nhiên nguyên khối mặt tròn, thảm đay dệt tay trung tính, ghế thư giãn mây đan tự nhiên phía phải hướng ra mặt hồ, bình gốm đặt cành lá xanh và bàn nhỏ trang trí.",
        "structure_lock": "Giữ nguyên cửa kính lớn khung đen chính diện mở ra hiên gỗ và mặt hồ trời xanh, máy lạnh treo tường trái, cửa trắng bên phải, tường trắng xám và sàn gỗ sẫm.",
        "brand_color_note": "#0D2240, #D99B38 | Gợi ý nội thất hạng phòng / villa nghỉ dưỡng",
        "output": {
          "staged": "assets/t8/vp_b1_staged.jpg",
          "board": "assets/t8/vp_b1_board.jpg",
          "clean": "assets/t8/vp_b1_clean.jpg",
          "credits": 621,
          "specs": [
            "621 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1176×785",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vp_villa_1.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên cửa kính lớn khung đen chính diện mở ra hiên gỗ và mặt hồ trời xanh, máy lạnh treo tường trái, cửa trắng bên phải, tường trắng xám và sàn gỗ sẫm.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vp_b2",
        "brand_key": "vinpearl",
        "logo": "logo_vinpearl.png",
        "room_image": "vp_villa_2.jpg",
        "brand_industry": "Vinpearl — Phòng ăn & tiếp khách biệt thự cổ điển ấm",
        "staging_style": "Phòng ăn & lounge biệt thự nghỉ dưỡng phong cách Indochine ấm áp: bộ bàn ăn gỗ óc chó 6 ghế bọc nệm linen kem đặt chính giữa theo hướng ánh nắng, tủ console gỗ mây sát tường phải kèm đèn bàn chao vải ấm, bình gốm hoa trắng trên bàn, thảm họa tiết dệt thủ công nhạt dưới bàn và tranh sơn dầu phong cảnh biển treo tường sau.",
        "structure_lock": "Giữ nguyên dãy 3 cửa sổ có rèm chớp trắng bên trái cùng vệt nắng tự nhiên trên sàn, tường màu vàng kem, phào chân tường trắng và sàn gỗ bóng hiện trạng.",
        "brand_color_note": "#0D2240, #D99B38 | Gợi ý bày trí không gian ẩm thực riêng trong villa",
        "output": {
          "staged": "assets/t8/vp_b2_staged.jpg",
          "board": "assets/t8/vp_b2_board.jpg",
          "clean": "assets/t8/vp_b2_clean.jpg",
          "credits": 662,
          "specs": [
            "662 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1176×784",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vp_villa_2.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên dãy 3 cửa sổ có rèm chớp trắng bên trái cùng vệt nắng tự nhiên trên sàn, tường màu vàng kem, phào chân tường trắng và sàn gỗ bóng hiện trạng.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      },
      {
        "id": "vp_b3",
        "brand_key": "vinpearl",
        "logo": "logo_vinpearl.png",
        "room_image": "vp_villa_3.jpg",
        "brand_industry": "Vinpearl — Phòng ngủ suite hướng sáng ven biển",
        "staging_style": "Phòng ngủ suite nghỉ dưỡng phong cách Coastal Resort thư thái: giường đôi cỡ lớn bọc ga linen trắng tinh phối gối tựa xanh biển nhạt đặt sát tường xanh pastel bên trái, hai tab đầu giường gỗ sáng kèm đèn ngủ chụp vải ấm, băng ghế cuối giường bọc nỉ kem, thảm dệt sợi tự nhiên dưới giường và chậu cây xanh mảnh góc cửa sổ.",
        "structure_lock": "Giữ nguyên tường màu xanh pastel nhạt, rèm voan trắng dài sát trần phủ vách kính bên phải, cửa trắng phía sau, trần đèn spotlight âm và sàn gỗ sồi sáng.",
        "brand_color_note": "#0D2240, #D99B38 | Gợi ý nâng cấp nội thất phòng suite nghỉ dưỡng",
        "output": {
          "staged": "assets/t8/vp_b3_staged.jpg",
          "board": "assets/t8/vp_b3_board.jpg",
          "clean": "assets/t8/vp_b3_clean.jpg",
          "credits": 649,
          "specs": [
            "649 credit",
            "Bảng 2048×1260",
            "Ảnh sạch 1176×785",
            "Bản khóa v2"
          ],
          "review": "Đã chạy hoàn tất trên bản khóa v2 (không sửa prompt/cấu hình bên trong), giữ nguyên đầu vào ảnh hiện trạng thật và xuất đủ 2 bản đóng gói + 1 ảnh sau bày trí gốc.",
          "checks": [
            "Ảnh hiện trạng đầu vào: vp_villa_3.jpg",
            "Điều kiện khóa kết cấu: Giữ nguyên tường màu xanh pastel nhạt, rèm voan trắng dài sát trần phủ vách kính bên phải, cửa trắng phía sau, trần đèn spotlight âm và sàn gỗ sồi sáng.",
            "Dải đỉnh #0F172A tránh chồng nhãn AI hệ thống lên tiêu đề bảng Trước/Sau.",
            "Hai khung so sánh tỷ lệ 4:3 + hộp kết cấu giữ nguyên + dòng minh bạch AI."
          ]
        }
      }
    ],
    "roiNotes": [
      "<strong>Dựng 3D / bày thật truyền thống:</strong> 120–350 USD/phòng, mất 3–7 ngày chờ bản vẽ; khách môi giới/cho thuê phải chờ rất lâu mới có ảnh gửi.",
      "<strong>Áp lực chốt nhanh:</strong> căn hộ trống, ki-ốt chưa có khách thuê hoặc villa chờ nâng cấp càng nằm trống lâu càng tốn chi phí cơ hội.",
      "<strong>Lợi thế Template #8:</strong> ảnh thật tải lên ra ngay 2 bản sạch (bảng Trước/Sau + ảnh gửi khách) trong vài phút, trung bình thật <strong>654 credit/phòng</strong> (đo trên 9 lượt)."
    ],
    "audit": [
      {
        "title": "Đủ 9/9 lượt trên bản khóa v2",
        "body": "3 brand khác ngành (Vinhomes, Vincom Retail, Vinpearl) × 3 brief trên 9 ảnh hiện trạng trống thật, không sửa gì bên trong v2. Tổng tích lũy workflow: 6.251 credit (TB ~654 cr/phòng)."
      },
      {
        "title": "Đã xử lý 2 lỗi v1 trong v2",
        "body": "Thêm dải đỉnh #0F172A tránh đè nhãn AI trắng của Dream lên tiêu đề; đổi 2 khung so sánh sang đúng 4:3 (956×717) giữ trọn sofa và tranh; thêm hộp Kết cấu giữ nguyên."
      },
      {
        "title": "Tự đổi nền thẻ logo thông minh",
        "body": "Tự nhận diện độ sáng logo để đặt thẻ trắng cho Vinhomes/Vincom Retail và thẻ xanh đậm #0D2240 cho logo chữ trắng Vinpearl. Đã bật Chia sẻ và tạo Liên kết bản chụp."
      }
    ]
  }
};
