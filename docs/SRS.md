# Đặc tả yêu cầu phần mềm (SRS)

## 1. Mục đích và bối cảnh

An Tín là MVP hỗ trợ doanh nghiệp vừa và nhỏ theo dõi giao dịch thu chi, công nợ, ngân sách và các khoản ứng tiền nội bộ. Nhóm hướng tới việc thay thế bảng tính rời rạc bằng một màn hình thống nhất để quản lý có thể xem tình hình tài chính và nhân viên gửi đề nghị chi.

### Vấn đề cần giải quyết

- Dữ liệu thu chi dễ bị phân tán giữa nhiều bảng tính.
- Quản lý khó phát hiện danh mục chi gần vượt ngân sách.
- Quy trình ứng tiền thiếu bước duyệt và dấu vết quyết định.
- Khó tổng hợp công nợ phải thu và doanh thu chờ thu.

Đây là các giả định ban đầu của đề tài; cần kiểm chứng bằng phỏng vấn/khảo sát người dùng thật theo [kế hoạch thu thập yêu cầu](RESEARCH_PLAN.md).

## 2. Mục tiêu và phạm vi

### Mục tiêu MVP

1. Theo dõi giao dịch và số dư tiền mặt.
2. Cung cấp dashboard theo tháng và báo cáo doanh thu CSV.
3. Hiển thị các khoản phải thu/phải trả và cảnh báo ngân sách.
4. Hỗ trợ luồng đề nghị ứng tiền theo vai trò.
5. Lưu cài đặt doanh nghiệp, thông báo và nhật ký trên trình duyệt.

### Trong phạm vi

Nhân viên, quản lý, CEO và quản trị viên dùng ứng dụng trên trình duyệt với dữ liệu mẫu. Dữ liệu được lưu bằng `localStorage`.

### Ngoài phạm vi

Máy chủ và cơ sở dữ liệu dùng chung; xác thực an toàn; phân quyền phía máy chủ; tích hợp ngân hàng, hóa đơn điện tử, thuế hoặc phần mềm kế toán; đồng bộ nhiều thiết bị; sao lưu; chạy lịch báo cáo nền.

## 3. Tác nhân và bên liên quan

| Tác nhân | Nhu cầu |
|---|---|
| Nhân viên | Gửi và theo dõi đề nghị ứng tiền của mình |
| Quản lý | Ghi nhận giao dịch; duyệt yêu cầu trong hạn mức; chuyển yêu cầu vượt hạn mức lên CEO |
| CEO | Xem xét yêu cầu đã được chuyển cấp |
| Quản trị viên | Quản lý tài khoản demo và cài đặt doanh nghiệp |
| Chủ doanh nghiệp/kế toán | Xem dòng tiền, doanh thu, chi phí, ngân sách và công nợ |

## 4. Yêu cầu chức năng

| Mã | Yêu cầu | Ưu tiên |
|---|---|---|
| FR-01 | Người dùng đăng nhập bằng tài khoản demo và vai trò tương ứng | Cao |
| FR-02 | Hệ thống hiển thị thao tác theo vai trò; chỉ nhân viên/quản lý tạo yêu cầu ứng tiền; chỉ quản lý/quản trị viên ghi nhận giao dịch; chỉ quản trị viên sửa cấu hình | Cao |
| FR-03 | Dashboard tổng hợp thu, chi, lợi nhuận, tỷ suất lợi nhuận và dòng tiền theo kỳ báo cáo; ROA là ước tính theo tiền mặt cộng khoản phải thu mẫu | Cao |
| FR-04 | Quản lý hoặc quản trị viên tạo giao dịch thu/chi với danh mục, mô tả, đối tác, ngày và số tiền nguyên dương | Cao |
| FR-05 | Giao dịch chi và duyệt ứng tiền không được làm số dư tiền mặt âm | Cao |
| FR-06 | Người dùng được phép tạo yêu cầu ứng tiền với lý do tối thiểu 15 ký tự và số tiền nguyên dương | Cao |
| FR-07 | Quản lý duyệt/từ chối yêu cầu đến 50.000.000 VND; yêu cầu lớn hơn có thể chuyển CEO kèm lý do từ 15 ký tự; CEO duyệt/từ chối yêu cầu đã chuyển | Cao |
| FR-08 | Nhân viên chỉ xem yêu cầu của mình; quản lý xem hàng chờ; CEO xem yêu cầu đã chuyển | Cao |
| FR-09 | Hệ thống hiển thị các khoản phải thu/phải trả và nhắc các khoản phải thu có ngày đến hạn đã qua khi bật tùy chọn | Trung bình |
| FR-10 | Hệ thống so sánh chi phí theo danh mục với ngân sách mẫu và cảnh báo tại ngưỡng 80% hoặc khi vượt ngân sách | Cao |
| FR-11 | Người dùng xem danh sách doanh thu đã thu và chờ thu, tìm kiếm, xuất CSV theo kỳ | Trung bình |
| FR-12 | Quản trị viên thêm, đổi vai trò hoặc xóa người dùng demo; không cho phép xóa người dùng quản trị viên | Trung bình |
| FR-13 | Quản trị viên cập nhật thông tin doanh nghiệp và bật/tắt cảnh báo ngân sách, nhắc nợ | Trung bình |
| FR-14 | Hệ thống ghi nhật ký thao tác và hiển thị thông báo trong phiên | Trung bình |

## 5. Yêu cầu phi chức năng

| Mã | Yêu cầu |
|---|---|
| NFR-01 | Ứng dụng chạy trên trình duyệt hiện đại, không cần cài thư viện phía máy khách |
| NFR-02 | Giao diện tiếng Việt, bố cục dùng được ở màn hình máy tính và thiết bị di động |
| NFR-03 | Dữ liệu demo tồn tại sau khi tải lại trang trên cùng trình duyệt nhờ `localStorage` |
| NFR-04 | Nội dung động do người dùng nhập phải được escape trước khi chèn vào HTML |
| NFR-05 | Tất cả phép tính tiền dùng số nguyên VND; ngày giao dịch phải là ngày ISO hợp lệ |
| NFR-06 | Mã nguồn không gửi dữ liệu ra dịch vụ bên ngoài; font tải từ Google Fonts là ngoại lệ hiển thị và có thể bỏ qua nếu ngoại tuyến |
| NFR-07 | Không xem bản demo là hệ thống bảo mật hoặc lưu trữ dữ liệu tài chính thật |

## 6. Quy tắc nghiệp vụ

- Hạn mức duyệt của quản lý: 50.000.000 VND, bao gồm cả đúng 50 triệu.
- Lý do tạo đề nghị ứng tiền và lý do chuyển cấp có tối thiểu 15 ký tự sau khi bỏ khoảng trắng đầu/cuối.
- Khoản thu/chi và yêu cầu ứng tiền phải là số nguyên dương an toàn trong JavaScript.
- Chỉ CEO xử lý yêu cầu ở trạng thái `forwarded`; chỉ quản lý xử lý yêu cầu `pending` theo hạn mức.
- Giao dịch chi và duyệt ứng tiền yêu cầu số dư đủ.
- Khoản phải thu chỉ được nhắc quá hạn nếu có ngày đến hạn hợp lệ nhỏ hơn ngày hiện tại.

## 7. Dữ liệu và ràng buộc triển khai

Các thực thể chính: User, Transaction, AdvanceRequest, Account, Budget, CompanySettings, Notification và ActivityLog. Mô hình dữ liệu chi tiết ở [MODELING.md](MODELING.md).

MVP hiện lưu dữ liệu ở trình duyệt. Nếu triển khai thực tế, cần thay xác thực và lưu trữ bằng API/máy chủ, cơ sở dữ liệu, nhật ký kiểm toán và kiểm soát truy cập phía máy chủ.

## 8. Tiêu chí chấp nhận MVP

- Đăng nhập demo được với các vai trò và hiển thị đúng giao diện theo quyền.
- Giao dịch hợp lệ cập nhật danh sách, số dư và tổng tháng; dữ liệu còn sau khi tải lại.
- Không thể lưu giao dịch sai ngày/số tiền hoặc chi vượt số dư.
- Luồng ứng tiền tuân theo hạn mức, trạng thái và quyền đã nêu.
- Dashboard, cảnh báo ngân sách, công nợ và CSV hiển thị dữ liệu mẫu nhất quán.
- Unit test chạy bằng `node --test tests/finance-core.test.js`; test giao diện được ghi lại trong Test Plan.
