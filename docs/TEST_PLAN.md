# Test Plan và Test Case

## Phạm vi

Kiểm thử đăng nhập demo, quyền vai trò, dashboard, giao dịch, ngân sách, công nợ, ứng tiền, cài đặt và CSV. Các ca UI bên dưới là kế hoạch thực thi; trạng thái “Chưa chạy” phải được cập nhật sau khi nhóm thực hiện thủ công.

## Môi trường và dữ liệu

- Trình duyệt Chromium/Firefox hiện đại; Node.js 20+ cho unit test.
- Dữ liệu mẫu được tạo trong tháng hiện tại; lưu ở `localStorage`.
- Tài khoản demo và mật khẩu xem trong `README.md`.
- Trước mỗi lượt kiểm thử chấp nhận, xóa dữ liệu `flowledger_state_v6` trong `localStorage` để khôi phục dữ liệu mẫu.

## Unit test

Chạy:

```sh
node --test tests/finance-core.test.js
```

Các unit test bao phủ định dạng tháng/ngày, cộng tổng kỳ, số tiền VND, kiểm tra giao dịch, kiểm tra yêu cầu ứng tiền, quyền duyệt và escape HTML. Ghi lại kết quả thực tế của lần chạy khi nộp.

## Test Case chức năng

| ID | Chức năng | Dữ liệu / thao tác | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|---|
| TC-01 | Đăng nhập | Nhân viên 1, mật khẩu `123456`, đúng vai trò | Vào dashboard; thấy chức năng nhân viên | Chưa chạy |
| TC-02 | Đăng nhập sai mật khẩu | Nhân viên 1, mật khẩu sai | Báo lỗi; không vào ứng dụng | Chưa chạy |
| TC-03 | Vai trò đăng nhập | Email nhân viên nhưng chọn CEO | Bị từ chối | Chưa chạy |
| TC-04 | Ghi nhận giao dịch thu | Quản lý nhập giao dịch có đủ trường, số tiền 1.000.000 | Giao dịch xuất hiện; số dư tăng | Chưa chạy |
| TC-05 | Ghi nhận giao dịch chi | Quản lý nhập khoản chi hợp lệ nhỏ hơn số dư | Giao dịch xuất hiện; số dư giảm | Chưa chạy |
| TC-06 | Số tiền bằng 0 | Lưu giao dịch với 0 | Bị từ chối; không đổi số dư | Chưa chạy |
| TC-07 | Số tiền thập phân | Lưu giao dịch với 1,5 VND | Bị từ chối | Chưa chạy |
| TC-08 | Ngày không hợp lệ | Nhập `30/02/2026` hoặc giá trị ISO sai | Bị từ chối | Chưa chạy |
| TC-09 | Chi vượt số dư | Nhập khoản chi lớn hơn tiền mặt hiện có | Bị từ chối; số dư không đổi | Chưa chạy |
| TC-10 | Tạo yêu cầu ứng | Nhân viên nhập lý do từ 15 ký tự và số tiền dương | Yêu cầu ở trạng thái chờ duyệt; có log | Chưa chạy |
| TC-11 | Lý do ứng quá ngắn | Nhân viên nhập lý do dưới 15 ký tự | Bị từ chối; không thêm yêu cầu | Chưa chạy |
| TC-12 | Quản lý duyệt hạn mức | Yêu cầu pending đúng 50.000.000 VND, đủ tiền | Quản lý duyệt được; có khoản chi mới | Chưa chạy |
| TC-13 | Ranh giới vượt hạn mức | Yêu cầu pending 50.000.001 VND | Không có nút duyệt; có thể chuyển CEO | Chưa chạy |
| TC-14 | Chuyển yêu cầu lên CEO | Quản lý nhập lý do chuyển từ 15 ký tự | Trạng thái forwarded; CEO nhận thông báo | Chưa chạy |
| TC-15 | CEO duyệt yêu cầu | CEO mở yêu cầu forwarded và duyệt | Trạng thái approved; số dư giảm | Chưa chạy |
| TC-16 | Duyệt thiếu tiền | Yêu cầu hợp lệ nhưng số dư nhỏ hơn tiền ứng | Duyệt bị chặn; trạng thái không đổi | Chưa chạy |
| TC-17 | Cô lập yêu cầu nhân viên | Nhân viên 1 mở danh sách ứng tiền | Chỉ thấy yêu cầu của mình | Chưa chạy |
| TC-18 | Cảnh báo ngân sách | Tăng chi phí một danh mục qua 80% ngân sách | Hiện tỷ lệ và trạng thái gần/vượt ngân sách | Chưa chạy |
| TC-19 | Tắt cảnh báo ngân sách | Admin tắt cảnh báo và lưu | Cài đặt còn sau reload; widget báo đang tắt | Chưa chạy |
| TC-20 | Nhắc công nợ | Dữ liệu mẫu có khoản phải thu quá hạn 3–7 ngày | Hiện nhắc trong bảng thông báo khi bật tùy chọn | Chưa chạy |
| TC-21 | Xuất CSV | Mở Doanh thu và nhấn xuất báo cáo | Tải CSV UTF-8; có tiêu đề và hàng đúng kỳ | Chưa chạy |
| TC-22 | Thêm tài khoản trùng email | Admin nhập email đã tồn tại | Báo lỗi; danh sách không đổi | Chưa chạy |
| TC-23 | Tìm kiếm | Nhập từ khóa đối tác trong ô tìm kiếm | Danh sách chỉ hiển thị kết quả khớp | Chưa chạy |
| TC-24 | Lưu trạng thái | Tạo giao dịch rồi tải lại trang | Giao dịch và số dư vẫn còn trên cùng trình duyệt | Chưa chạy |

## Kết quả thực hiện và xử lý lỗi

Sau khi chạy, nhóm điền trình duyệt/phiên bản, ngày, người kiểm thử, trạng thái Pass/Fail và bằng chứng. Ghi lỗi theo mã, bước tái hiện, kết quả mong đợi/thực tế, mức độ và commit sửa lỗi. Không ghi “Pass” trước khi thực sự chạy ca kiểm thử.
