# Bài Tập Thực Hành Lập Trình Web (CSE122)

## Mô tả (Description)

Repository tổng hợp các bài tập thực hành môn **Lập trình Web (HTML5, CSS3 và JavaScript thuần)**, được tổ chức chuẩn hóa theo từng thư mục `exNN`. Mỗi bài tập tách biệt rõ ràng mã nguồn HTML, CSS (`css/style.css`), JavaScript (`js/script.js`) và tài nguyên hình ảnh (`images/`), hỗ trợ giao diện đáp ứng (Responsive Design) và khả năng tiếp cận (Accessibility).

## Cấu trúc thư mục

```text
.
├── ex01/ ... ex11/     # Chương 1: HTML5 & CSS cơ bản
├── ex12/               # In lịch tờ theo Ngày – Tháng – Năm
├── ex13/               # Đồng hồ số điện tử thời gian thực (setInterval)
├── ex14/               # Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam
├── ex15/               # Máy tính bỏ túi đơn giản (Calculator)
├── ex16/               # Ứng dụng quản lý danh sách việc cần làm (To-do List)
├── ex17/               # Kiểm tra dữ liệu biểu mẫu (Form Validation)
├── ex18/               # Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột
├── ex19/               # Trang địa danh "Mũi Né – Huyền bí và quyến rũ"
├── ex20/               # Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter
├── ex21/               # Bố cục cổng thông tin 4 vùng với CSS Grid Areas
├── ex22/               # Chuyển đổi giao diện Sáng / Tối (CSS Variables & JS)
├── ex23/               # Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom
├── ex24/               # Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
├── ex25/               # Trang du lịch với Navbar & Grid (Bootstrap 6)
├── ex26/               # Form đăng ký CLB Lập trình Web với Bootstrap 6
├── ex27/               # Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)
├── ex28/               # Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)
├── ex29/               # Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)
├── ex30/               # Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)
└── README.md
```

Mỗi thư mục bài tập tuân thủ cấu trúc:

```text
exNN/
├── index.html
├── css/
│   └── style.css
├── js/          # (đối với các bài có tương tác JavaScript)
│   └── script.js
└── images/      # (đối với các bài có sử dụng hình ảnh)
```

## Cài đặt & Cách sử dụng (Installation & Usage)

### Cách 1: Mở trực tiếp trên trình duyệt

1. Clone repository về máy:
   ```bash
   git clone https://github.com/vanliinh/cse122-2551271174.git
   cd cse122-2551271174
   ```
2. Mở tệp `exNN/index.html` (ví dụ `ex15/index.html`) bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox).

### Cách 2: Chạy bằng VS Code Live Server (Khuyên dùng)

1. Mở thư mục dự án trong **Visual Studio Code**.
2. Cài đặt extension **Live Server**.
3. Nhấn chuột phải vào `exNN/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng

- **HTML5 Semantic**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`.
- **CSS3 Hiện đại**: CSS Variables (`:root`), Flexbox, CSS Grid & Grid Areas, Transitions, Transforms, CSS/SVG Filters, Responsive `@media` queries.
- **JavaScript (ES6+)**: Thao tác DOM an toàn, kiểm tra hợp lệ biểu mẫu, bộ phân tích biểu thức toán học không dùng `eval()`, lưu trữ cục bộ với `localStorage`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: Navbar Drawer, Grid 12 cột với tiền tố breakpoint (`md:col-*`, `lg:col-*`), Form validation, Dialog (`<dialog>`), Accordion (`<details>`), Carousel, Tabs, Tables, Pagination và Admin Dashboard.

## Tác giả (Author)

- **Sinh viên**: Nguyễn Văn Linh
- **Mã sinh viên**: 2551271174
- **Môn học**: Lập trình Web (CSE122)
- **Liên hệ**: vanlinh0227@gmail.com
