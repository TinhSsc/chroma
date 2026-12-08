# Chroma

**Thử màu sắc & font chữ cho website — xem kết quả ngay trên trang mẫu, đổi màu/font là trang thay đổi tức thì.**

[![Giấy phép MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Kiểm tra tự động](https://github.com/TinhSsc/chroma/actions/workflows/ci.yml/badge.svg)](https://github.com/TinhSsc/chroma/actions/workflows/ci.yml)
[![Mở bản dùng thử](https://img.shields.io/badge/-Dùng%20thử%20ngay-0284c7?style=flat)](https://tinhssc.github.io/chroma/)

> Chroma is a web app to test website colors and fonts with an instant preview on sample pages — pick a palette and a font, and see them live on complete sample websites.

## Dùng thử ngay

**[https://tinhssc.github.io/chroma/](https://tinhssc.github.io/chroma/)** — mở trang là dùng được ngay, không cần cài đặt, không cần đăng ký tài khoản.

![Giao diện Chroma trên máy tính: cột trái chọn màu và font, bên phải là trang mẫu đang dùng theme đã chọn](docs/images/chroma-desktop.png)

## Chroma giúp bạn làm gì?

Trước khi áp một theme (bảng màu + font chữ) lên website thật, ai cũng muốn biết nó nhìn có ổn không. Chroma là "bàn thử" cho việc đó: bạn chọn màu và font, rồi xem ngay chúng hiển thị trên những trang web mẫu dựng sẵn — đổi một ô màu là cả trang mẫu đổi theo, không cần bấm nút xem trước, không cần sửa website thật.

## Tính năng

### Bảng màu

- Thanh màu chứa tối đa 12 màu, sắp xếp theo thứ tự bạn muốn dùng trên website.
- Bấm vào một ô màu để đổi: dán trực tiếp mã HEX vào là màu áp dụng ngay, hoặc chấm màu ở bất kỳ đâu trên màn hình.
- Bấm dấu **+** ở giữa hai ô màu để chèn thêm một màu mới là màu pha trộn của hai màu kề bên.
- Thêm màu mới: màu được chèn đúng vào vị trí hợp với sắc độ (hue) trong bảng, thay vì bị đẩy xuống cuối.
- Sắp xếp lại toàn bộ bảng màu theo hue, xóa màu không dùng (luôn giữ lại ít nhất một màu), hoặc đặt lại bảng màu mặc định.

### Font chữ

- Kho font lớn (Google Fonts) với ô tìm kiếm theo tên; mỗi font hiển thị đúng theo kiểu chữ của nó để bạn so sánh trực quan.
- Chọn font nào là trang mẫu đổi sang font đó ngay lập tức.
- Tải file font của riêng bạn lên máy (định dạng woff2, ttf, otf...) để dùng thử ngay trong phiên xem.

### Xem trước trên trang mẫu

Chín trang mẫu hoàn chỉnh để thử theme trên nhiều kiểu giao diện khác nhau:

| Trang mẫu | Kiểu giao diện |
| --- | --- |
| Landing · Ritual | Trang giới thiệu sản phẩm |
| Blog · Fieldnotes | Trang bài viết / blog |
| Dashboard · Ledger | Bảng điều khiển, biểu đồ |
| Store · Clay & Current | Cửa hàng trực tuyến |
| Portfolio · Form Office | Hồ sơ năng lực |
| Docs · Beacon | Trang tài liệu hướng dẫn |
| Booking · Open Kiln | Trang đặt lịch / đặt chỗ |
| Inbox · Studio | Hộp thư đến |
| Mẫu UI | Các khối giao diện lẻ |

- Chuyển qua lại giữa các trang mẫu để đánh giá cùng một theme trên nhiều giao diện, thay vì chỉ nhìn trên một trang duy nhất.
- Xem toàn bộ trang, hoặc chỉ xem riêng từng mục (header, hero, nội dung, chân trang...) để soi màu và font thật kỹ.
- Ba khung thiết bị: **Desktop** (1440px), **Tablet** (768px) và **Mobile** (390px) — đổi khung là đổi ngay kích thước xem trước, theme giữ nguyên.
- Tô trực tiếp: chọn một màu trong bảng rồi bôi lên từng vùng cụ thể của trang mẫu (nút bấm, tiêu đề, nền...) để xem màu đó hợp ở vị trí nào, làm sai thì hoàn tác được.

<img src="docs/images/chroma-mobile.png" alt="Giao diện Chroma trên điện thoại" width="300">

### Lưu, chia sẻ và xuất kết quả

- **Tự lưu trong trình duyệt:** theme đang làm (màu + font) được lưu tự động. Đóng trang, tải lại trang hay tắt trình duyệt rồi mở lại, theme vẫn còn nguyên — không cần tài khoản.
- **Chia sẻ theme bằng một đường link:** xem mục bên dưới.
- **Xuất kết quả:** tải ảnh PNG của bản xem trước, tải bảng màu dưới dạng CSS, tải trang mẫu dưới dạng HTML, hoặc copy thông tin bản xem trước để gửi cho người làm website / công cụ AI tái tạo lại đúng theme đó.
- **Hai ngôn ngữ giao diện:** tiếng Anh và tiếng Việt, chuyển đổi ngay trên đầu trang.

## Cách dùng thử

1. Mở [trang Chroma](https://tinhssc.github.io/chroma/).
2. Chọn màu trong cột bên trái (dán mã HEX, chấm màu từ màn hình, hoặc pha thêm màu mới) và chọn một font trong danh sách.
3. Nhìn sang trang mẫu bên phải: màu và font mới áp dụng tức thì. Chuyển qua lại giữa các trang mẫu và các khung Desktop / Tablet / Mobile để so sánh trực quan nhất.

## Chia sẻ theme bằng đường link

Mở Chroma kèm thông tin theme trên địa chỉ là trang mở ra sẽ hiển thị đúng theme đó — bảng màu và font chữ trong link. Ví dụ:

[https://tinhssc.github.io/chroma/?colors=0284c7,ffffff,0f172a,38bdf8&font=Inter](https://tinhssc.github.io/chroma/?colors=0284c7,ffffff,0f172a,38bdf8&font=Inter)

Trong đó:

- `colors=` là các mã màu HEX (không có dấu `#`), cách nhau bằng dấu phẩy, theo đúng thứ tự trong bảng màu.
- `font=` là tên font chữ, ví dụ `Inter` hay `Playfair Display`.

Gửi đường link này cho bất kỳ ai, họ mở ra sẽ thấy ngay bảng màu và font bạn đã chọn, không cần làm lại từ đầu.

## Giấy phép

MIT — xem chi tiết trong file [LICENSE](LICENSE). Bạn dùng Chroma cho mục đích cá nhân hay thương mại đều được, chỉ cần giữ lại thông báo bản quyền.
