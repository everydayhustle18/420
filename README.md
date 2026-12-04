# An Tín — Quản lý tài chính SME

Ứng dụng MVP chạy trên trình duyệt, giúp một doanh nghiệp nhỏ theo dõi thu chi, công nợ, ngân sách và đề nghị ứng tiền. Giao diện tiếng Việt, dữ liệu mẫu được tạo theo tháng hiện tại và lưu trong `localStorage`.

## Chạy thử

1. Cài Python 3 hoặc dùng máy chủ tĩnh bất kỳ.
2. Mở terminal tại thư mục `sme-finance-app`.
3. Chạy `python -m http.server 8000`.
4. Mở `http://localhost:8000` trong trình duyệt hiện đại.

Không cần cài thư viện. Có thể mở `index.html` trực tiếp, nhưng chạy máy chủ cục bộ giúp hành vi lưu dữ liệu nhất quán hơn.

## Tài khoản demo

Mật khẩu của tất cả tài khoản mẫu là `123456`.

| Vai trò | Email |
|---|---|
| Nhân viên | `nhanvien1@flowledger.vn` |
| Nhân viên | `nhanvien2@flowledger.vn` |
| Nhân viên | `nhanvien3@flowledger.vn` |
| Nhân viên | `nhanvien4@flowledger.vn` |
| Nhân viên | `nhanvien5@flowledger.vn` |
| Quản lý | `quanly@flowledger.vn` |
| CEO | `ceo@flowledger.vn` |
| Quản trị viên | `admin@flowledger.vn` |

Để thử duyệt ứng tiền: đăng nhập nhân viên, tạo yêu cầu có lý do ít nhất 15 ký tự, rồi đăng nhập quản lý. Quản lý duyệt yêu cầu đến 50 triệu đồng; yêu cầu lớn hơn phải chuyển CEO. Việc duyệt bị chặn nếu số dư tiền mặt không đủ.

## Chức năng chính

- Tổng quan doanh thu, chi phí, lợi nhuận, dòng tiền và phân bổ ngân sách.
- Ghi nhận khoản thu/chi; kiểm tra dữ liệu, ngày giao dịch và số dư trước khi ghi nhận khoản chi.
- Theo dõi doanh thu đã thu và hóa đơn chờ thu; xuất danh sách doanh thu ra CSV.
- Theo dõi số dư, khoản phải thu/phải trả và nhắc khoản phải thu quá hạn.
- Tạo, xem, duyệt, từ chối hoặc chuyển cấp yêu cầu ứng tiền.
- Quản lý tài khoản demo, vai trò, thông tin doanh nghiệp và tùy chọn cảnh báo.
- Ghi nhật ký hoạt động và thông báo.

## Kiểm thử

Chạy unit test bằng Node.js 20 trở lên:

```sh
node --test tests/finance-core.test.js
```

Kịch bản kiểm thử giao diện và kiểm thử chấp nhận nằm trong [docs/TEST_PLAN.md](docs/TEST_PLAN.md).

## Hồ sơ bài tập

- [SRS và phạm vi](docs/SRS.md)
- [Kế hoạch thu thập yêu cầu](docs/RESEARCH_PLAN.md)
- [Use Case và sơ đồ UML](docs/MODELING.md)
- [Kế hoạch Scrum](docs/SCRUM_PLAN.md)
- [Test Plan và Test Case](docs/TEST_PLAN.md)

Các kế hoạch phỏng vấn/khảo sát và phân công Scrum là mẫu để nhóm điền dữ liệu thật; không khẳng định nhóm đã tiến hành các hoạt động đó. Thay chỗ trống thành viên bằng thông tin nhóm, bổ sung biên bản phỏng vấn/khảo sát và cập nhật kết quả kiểm thử trước khi nộp.

## Giới hạn và an toàn dữ liệu

Đây là MVP front-end dùng dữ liệu mẫu. Đăng nhập và phân quyền chỉ chạy trong trình duyệt; mật khẩu mẫu được lưu dạng văn bản trong mã nguồn và dữ liệu được lưu cục bộ. Không nhập dữ liệu tài chính thật hoặc thông tin cá nhân nhạy cảm. Bản này chưa có máy chủ, cơ sở dữ liệu tập trung, kiểm soát truy cập đáng tin cậy, sao lưu, mã hóa, tích hợp ngân hàng/kế toán hay lịch chạy nền; không dùng trong môi trường sản xuất.
