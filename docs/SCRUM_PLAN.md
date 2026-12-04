# Kế hoạch Scrum

## Dự án

- **Tên:** An Tín — Quản lý tài chính SME.
- **Mục tiêu:** tạo MVP theo dõi thu chi, công nợ, ngân sách và duyệt ứng tiền.
- **Người dùng:** nhân viên, quản lý, CEO, quản trị viên, kế toán/chủ doanh nghiệp.
- **Thời lượng đề xuất:** 8 tuần, 4 Sprint, mỗi Sprint 2 tuần.
- **Lý do chọn Scrum:** cho phép kiểm tra sớm luồng giao dịch và duyệt ứng tiền với người dùng, đồng thời ưu tiên lại công việc sau mỗi Increment.

## Scrum Team

Điền tên thật và thống nhất trách nhiệm trước khi nộp.

| Trách nhiệm | Thành viên |
|---|---|
| Product Owner | `[Tên thành viên 1]` |
| Scrum Master | `[Tên thành viên 2]` |
| Developers — phân tích/yêu cầu | `[Tên thành viên 3]` |
| Developers — giao diện | `[Tên thành viên 4]` |
| Developers — nghiệp vụ/kiểm thử | `[Tên thành viên 5]` |
| Developers — tích hợp/tài liệu (nếu nhóm 6) | `[Tên thành viên 6 hoặc phân công lại]` |

Trong nhóm 5 người, Developers cùng chia sẻ công việc phân tích, giao diện, nghiệp vụ và kiểm thử. Không dùng bảng này như bằng chứng đóng góp; cập nhật theo phân công thực tế.

## Product Backlog

| ID | User Story | Tiêu chí chấp nhận chính | Ưu tiên |
|---|---|---|---|
| US-01 | Là người dùng, tôi muốn đăng nhập theo vai trò để xem chức năng phù hợp | Đúng tài khoản/role vào được; sai thông tin bị từ chối | Cao |
| US-02 | Là chủ doanh nghiệp, tôi muốn xem thu, chi, lợi nhuận và dòng tiền | Tổng tháng khớp các giao dịch tháng | Cao |
| US-03 | Là quản lý, tôi muốn ghi nhận khoản thu/chi | Chỉ lưu dữ liệu hợp lệ; chi không làm âm số dư | Cao |
| US-04 | Là nhân viên, tôi muốn gửi yêu cầu ứng tiền | Lý do đủ độ dài, số tiền dương, trạng thái ban đầu là chờ duyệt | Cao |
| US-05 | Là quản lý, tôi muốn duyệt hoặc chuyển yêu cầu ứng tiền | Hạn mức 50 triệu; yêu cầu vượt ngưỡng phải được chuyển CEO | Cao |
| US-06 | Là CEO, tôi muốn duyệt yêu cầu đã chuyển lên | Chỉ xử lý yêu cầu `forwarded`; thao tác tạo log | Cao |
| US-07 | Là kế toán, tôi muốn xem công nợ và nhắc khoản quá hạn | Hiển thị số dư; nhắc khi có ngày đến hạn quá ngày hiện tại | Trung bình |
| US-08 | Là quản lý, tôi muốn xem cảnh báo ngân sách | Mức sử dụng và trạng thái cảnh báo phản ánh giao dịch | Trung bình |
| US-09 | Là kế toán, tôi muốn xuất doanh thu ra CSV | CSV UTF-8 có tiêu đề và dữ liệu đúng kỳ | Trung bình |
| US-10 | Là quản trị viên, tôi muốn quản lý người dùng và cài đặt | Email không trùng; cấu hình lưu sau khi tải lại | Trung bình |
| US-11 | Là người dùng, tôi muốn tìm giao dịch và yêu cầu | Kết quả khớp từ khóa, lọc giao dịch theo loại | Thấp |
| US-12 | Là nhóm phát triển, tôi muốn kiểm thử và ghi tài liệu | Unit tests chạy; SRS/UML/Test Plan/Scrum Plan cập nhật | Cao |

## Kế hoạch Sprint

| Sprint | Sprint Goal | User Stories | Increment |
|---|---|---|---|
| 1 (Tuần 1–2) | Hiểu nghiệp vụ và dựng nền tảng | US-01, US-12 (phân tích) | SRS bản đầu, sơ đồ UML, đăng nhập demo và bố cục ứng dụng |
| 2 (Tuần 3–4) | Theo dõi giao dịch và tình hình tài chính | US-02, US-03, US-08 | Dashboard, thu/chi, số dư và cảnh báo ngân sách |
| 3 (Tuần 5–6) | Hoàn thiện quy trình ứng tiền và công nợ | US-04, US-05, US-06, US-07 | Yêu cầu ứng tiền, duyệt/chuyển cấp, thông báo công nợ |
| 4 (Tuần 7–8) | Hoàn thiện báo cáo, kiểm thử và bàn giao | US-09, US-10, US-11, US-12 | CSV, cài đặt, unit/UI test, tài liệu và bản demo |

## Sự kiện Scrum

- **Sprint Planning:** tối đa 2 giờ cho Sprint 2 tuần; PO nêu thứ tự backlog, Developers chọn phạm vi và Sprint Goal.
- **Daily Scrum:** 15 phút mỗi ngày làm việc; Developers kiểm tra tiến độ và điều chỉnh kế hoạch.
- **Sprint Review:** cuối Sprint; demo Increment chạy được cho PO/người dùng mời tham gia, ghi phản hồi vào backlog.
- **Sprint Retrospective:** sau Review; chọn một cải tiến cụ thể cho Sprint tiếp theo.
- **Product Backlog Refinement:** giữa Sprint; làm rõ story, điều kiện chấp nhận và ước lượng.

## Definition of Done

Một story hoàn thành khi:

1. Tiêu chí chấp nhận đã được kiểm tra.
2. Mã được tích hợp vào nhánh chung, không có lỗi console nghiêm trọng.
3. Unit test liên quan đạt; test giao diện được ghi kết quả.
4. Giao diện và dữ liệu mẫu thống nhất với yêu cầu.
5. Tài liệu liên quan được cập nhật.
6. Increment chạy được và được demo cho PO.

Nhóm cần dùng Git với commit có ý nghĩa và ghi nhận đóng góp thật của các thành viên. Tài liệu kế hoạch này không tự tạo ra lịch sử commit hay xác nhận đã tổ chức sự kiện.
