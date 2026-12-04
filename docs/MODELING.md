# Mô hình hóa hệ thống

## Use Case Diagram

```mermaid
flowchart LR
  employee[Nhân viên]
  manager[Quản lý]
  ceo[CEO]
  admin[Quản trị viên]
  finance[Kế toán / Chủ doanh nghiệp]

  subgraph system[An Tín - Quản lý tài chính SME]
    login((Đăng nhập))
    dashboard((Xem dashboard))
    transaction((Ghi nhận giao dịch))
    revenue((Xem và xuất doanh thu))
    accounts((Xem công nợ và số dư))
    budget((Xem cảnh báo ngân sách))
    request((Tạo yêu cầu ứng tiền))
    review((Duyệt hoặc từ chối yêu cầu))
    forward((Chuyển yêu cầu lên CEO))
    users((Quản lý người dùng demo))
    settings((Cập nhật cài đặt))
  end

  employee --> login
  employee --> request
  employee --> dashboard
  manager --> login
  manager --> transaction
  manager --> review
  manager --> forward
  manager --> dashboard
  ceo --> login
  ceo --> review
  ceo --> dashboard
  admin --> login
  admin --> transaction
  admin --> users
  admin --> settings
  admin --> dashboard
  finance --> revenue
  finance --> accounts
  finance --> budget
  finance --> dashboard
  transaction -. cập nhật .-> dashboard
  review -. tạo khoản chi .-> transaction
  forward -. yêu cầu vượt hạn mức .-> review
```

Ranh giới quyền được kiểm tra trong mã giao diện demo; không thay thế kiểm soát quyền ở máy chủ.

## Đặc tả 5 Use Case

### UC-01 — Đăng nhập

- **Actor:** Nhân viên, Quản lý, CEO, Quản trị viên.
- **Tiền điều kiện:** Có tài khoản demo.
- **Hậu điều kiện:** Giao diện mở theo vai trò; thao tác đăng nhập được ghi log.
- **Luồng chính:** (1) Actor chọn vai trò, nhập email và mật khẩu. (2) Hệ thống so khớp ba giá trị. (3) Hiển thị dashboard.
- **Ngoại lệ:** Email, mật khẩu hoặc vai trò không khớp thì báo lỗi và giữ nguyên màn hình đăng nhập.

### UC-02 — Ghi nhận giao dịch thu/chi

- **Actor:** Quản lý hoặc Quản trị viên.
- **Tiền điều kiện:** Đã đăng nhập đúng vai trò.
- **Hậu điều kiện:** Giao dịch được thêm, số dư thay đổi theo loại giao dịch và dữ liệu được lưu.
- **Luồng chính:** (1) Actor mở biểu mẫu giao dịch. (2) Chọn thu/chi, nhập danh mục, mô tả, đối tác, ngày và số tiền. (3) Hệ thống kiểm tra trường bắt buộc, ngày thật và số nguyên dương. (4) Với khoản chi, kiểm tra số dư. (5) Lưu và cập nhật dashboard.
- **Ngoại lệ:** Dữ liệu không hợp lệ hoặc chi vượt số dư thì không lưu và hiển thị thông báo.

### UC-03 — Gửi yêu cầu ứng tiền

- **Actor:** Nhân viên hoặc Quản lý.
- **Tiền điều kiện:** Đã đăng nhập; có quyền tạo yêu cầu.
- **Hậu điều kiện:** Yêu cầu ở trạng thái `pending`, có lịch sử và thông báo cho quản lý.
- **Luồng chính:** (1) Actor mở biểu mẫu. (2) Nhập lý do tối thiểu 15 ký tự, số tiền dương và loại chi phí. (3) Hệ thống tạo yêu cầu gắn với người gửi. (4) Hiển thị yêu cầu ở danh sách phù hợp.
- **Ngoại lệ:** Thiếu lý do hoặc số tiền không hợp lệ thì giữ biểu mẫu và thông báo lỗi.

### UC-04 — Duyệt, từ chối hoặc chuyển yêu cầu

- **Actor:** Quản lý; CEO xử lý yêu cầu đã chuyển.
- **Tiền điều kiện:** Yêu cầu đang ở trạng thái phù hợp; actor đã đăng nhập.
- **Hậu điều kiện:** Cập nhật trạng thái và lịch sử; nếu duyệt thì ghi nhận khoản chi và giảm số dư.
- **Luồng chính:** (1) Quản lý mở hàng chờ. (2) Yêu cầu không quá 50 triệu có thể được duyệt/từ chối. (3) Yêu cầu trên 50 triệu có thể bị từ chối hoặc chuyển CEO với lý do. (4) CEO duyệt/từ chối yêu cầu đã chuyển. (5) Hệ thống cập nhật log và thông báo.
- **Ngoại lệ:** Không đúng vai trò/trạng thái/hạn mức thì từ chối thao tác; nếu số dư không đủ thì không cho duyệt.

### UC-05 — Xem báo cáo và xuất doanh thu

- **Actor:** Kế toán hoặc Chủ doanh nghiệp.
- **Tiền điều kiện:** Ứng dụng có dữ liệu giao dịch.
- **Hậu điều kiện:** Bảng doanh thu CSV theo kỳ được tải xuống nếu người dùng yêu cầu.
- **Luồng chính:** (1) Actor mở dashboard hoặc mục Doanh thu. (2) Hệ thống tổng hợp giao dịch đã thu và hóa đơn chờ thu của tháng báo cáo. (3) Actor lọc bằng ô tìm kiếm nếu cần. (4) Actor nhấn xuất; trình duyệt tải CSV UTF-8.
- **Ngoại lệ:** Không có bản ghi khớp thì hiển thị danh sách trống; tệp vẫn có hàng tiêu đề.

## Class Diagram

```mermaid
classDiagram
  class User {
    +string id
    +string name
    +string email
    +Role role
    +login(email, password)
  }
  class Employee
  class Manager
  class CEO
  class Admin
  class Transaction {
    +number id
    +TransactionType type
    +string category
    +string description
    +string partner
    +number amount
    +date date
    +validate()
  }
  class AdvanceRequest {
    +number id
    +string reason
    +number amount
    +RequestStatus status
    +string forwardedReason
    +submit()
    +approve()
    +reject()
    +forwardToCEO(reason)
  }
  class Account {
    +string name
    +AccountType type
    +number amount
    +date dueDate
  }
  class Budget {
    +string category
    +number limit
    +getUsagePercent()
  }
  class CompanySettings {
    +string name
    +string taxCode
    +string address
    +boolean budgetAlerts
    +boolean receivableReminders
    +save()
  }
  class AppState {
    +number cash
    +User[] users
    +Transaction[] transactions
    +AdvanceRequest[] requests
    +Account[] accounts
    +Budget[] budgets
    +save()
    +load()
  }

  User <|-- Employee
  User <|-- Manager
  User <|-- CEO
  User <|-- Admin
  AppState "1" o-- "0..*" User
  AppState "1" o-- "0..*" Transaction
  AppState "1" o-- "0..*" AdvanceRequest
  AppState "1" o-- "0..*" Account
  AppState "1" o-- "0..*" Budget
  AppState "1" *-- "1" CompanySettings
  Employee "1" --> "0..*" AdvanceRequest : submits
  Manager "0..1" --> "0..*" AdvanceRequest : reviews
  CEO "0..1" --> "0..*" AdvanceRequest : reviews escalated
```

Trong MVP, các lớp trên được lưu dưới dạng đối tượng JavaScript trong trạng thái ứng dụng; sơ đồ thể hiện mô hình miền, không phải các lớp ES6 hiện có.
