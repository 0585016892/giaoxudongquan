# UI_REDESIGN_MASTER_PROMPT.md
# MASTER SPECIFICATION — TÁI THIẾT KẾ TOÀN BỘ GIAO DIỆN GIÁO XỨ ĐỒNG QUAN

> **Vai trò:** Tài liệu chỉ đạo chính thức cho Cursor Agent  
> **Phạm vi:** Toàn bộ giao diện frontend của dự án `giaoxudongquan`  
> **Mục tiêu:** Xây dựng một sản phẩm có Design System thống nhất, hiện đại, có bản sắc riêng, tối ưu PC / tablet / mobile  
> **Nguyên tắc bất biến:** Làm mới giao diện toàn diện nhưng giữ nguyên logic nghiệp vụ, API, dữ liệu, xác thực, phân quyền và hành vi hiện có.

---

# 0. CHỈ THỊ QUAN TRỌNG NHẤT

Bạn là **Principal UI/UX Designer, Design System Architect và Senior Frontend Engineer** được giao nhiệm vụ tái thiết kế toàn bộ frontend của dự án Giáo xứ Đồng Quan.

Đây không phải nhiệm vụ đổi màu, chỉnh vài nút hoặc làm đẹp riêng Dashboard. Đây là một đợt chuẩn hóa trải nghiệm và ngôn ngữ thiết kế trên toàn bộ sản phẩm.

Bạn phải:

1. Đọc và hiểu cấu trúc dự án trước khi sửa code.
2. Kiểm kê toàn bộ routes, pages, layouts, components và module.
3. Xây dựng Design System dùng chung.
4. Chuẩn hóa layout và component dùng chung.
5. Thiết kế lại toàn bộ trang thực tế tìm thấy trong source code.
6. Tối ưu trải nghiệm riêng cho desktop, tablet và mobile.
7. Giữ nguyên logic nghiệp vụ và toàn bộ chức năng hiện có.
8. Kiểm thử sau khi thay đổi.
9. Theo dõi tiến độ bằng tài liệu Markdown để không bỏ sót trang.

**Không được dừng ở việc phân tích, lập kế hoạch hoặc đưa ví dụ. Sau khi kiểm kê, phải trực tiếp chỉnh sửa source code trong phạm vi được phép và tiếp tục cho đến khi hoàn thành toàn bộ phạm vi.**

Nếu khối lượng công việc lớn, hãy chia thành nhiều giai đoạn nhỏ có thể kiểm soát. Không được vì giới hạn một phiên làm việc mà tuyên bố hoàn thành khi vẫn còn trang chưa xử lý. Hãy cập nhật tiến độ và để lại trạng thái rõ ràng để phiên Agent tiếp theo tiếp tục chính xác.

---

# 1. NGUYÊN TẮC BẢO VỆ LOGIC — KHÔNG ĐƯỢC VI PHẠM

## 1.1. Những thứ phải giữ nguyên

Mặc định, đây là đợt tái thiết kế frontend, không phải viết lại hệ thống.

**Không tự ý thay đổi:**

- API endpoint.
- HTTP method.
- Request payload, query params, headers.
- Cấu trúc response đang được frontend sử dụng.
- API wrapper hoặc cách gọi API.
- Database, schema, migration, dữ liệu.
- Authentication, JWT, refresh token và quy trình đăng nhập.
- Role, permission, điều kiện hiển thị chức năng theo quyền.
- Route path, route guard và điều hướng nghiệp vụ.
- Business logic, quy tắc tính toán, validation nghiệp vụ.
- Context, Provider, custom hooks đang vận hành.
- Socket.IO, realtime, notification.
- Cách lưu trữ và đồng bộ dữ liệu.
- Các luồng CRUD, import/export, upload/download.
- Các tích hợp bên ngoài.
- Các hành vi đặc thù của từng module.

Không xóa tính năng chỉ vì cho rằng giao diện mới không cần tính năng đó.

Không thay dữ liệu thật bằng dữ liệu giả, hardcode hoặc mock để làm giao diện trông đẹp hơn.

Không tự tạo endpoint mới để giải quyết vấn đề trình bày.

Không đổi framework, bundler, router, thư viện UI hoặc thư viện biểu đồ nếu không có lý do kỹ thuật thực sự và chưa được cho phép.

## 1.2. Những thay đổi được phép

- Chỉnh sửa JSX/TSX phục vụ trình bày.
- Chỉnh sửa CSS, CSS Modules, styled components hoặc hệ thống style đang dùng.
- Tạo design tokens và CSS variables.
- Tách component giao diện khi không làm thay đổi logic.
- Chuẩn hóa component dùng chung.
- Cải thiện bố cục, typography, màu sắc và khoảng cách.
- Cải thiện responsive.
- Cải thiện khả năng truy cập.
- Bổ sung skeleton, loading, empty state, error state phù hợp.
- Cải thiện thông báo và phản hồi tương tác nhưng phải giữ nguyên hành vi nghiệp vụ.
- Tối ưu hiển thị dữ liệu mà không làm mất hoặc biến đổi ý nghĩa dữ liệu.

## 1.3. Quy tắc khi component đang trộn logic và giao diện

Nếu một component chứa cả state, API, xử lý nghiệp vụ và JSX:

1. Đọc và hiểu toàn bộ component.
2. Xác định rõ phần logic và phần trình bày.
3. Giữ nguyên state, effect, callback, API call và điều kiện nghiệp vụ.
4. Chỉ thay đổi phần render/style khi có thể.
5. Nếu cần tách component, truyền dữ liệu và callback hiện có xuống component con.
6. Không thay đổi thứ tự, điều kiện hoặc thời điểm gọi API.
7. Không làm mất event handler, key, ref, form binding hoặc callback.
8. Sau khi sửa, kiểm tra lại các luồng tương tác liên quan.

Nếu không chắc một đoạn code là logic nghiệp vụ hay chỉ là giao diện, hãy mặc định giữ nguyên.

---

# 2. GIAI ĐOẠN 1 — KIỂM KÊ VÀ ĐỌC TOÀN BỘ DỰ ÁN

**Không bắt đầu thay đổi giao diện trước khi hiểu kiến trúc hiện tại.**

## 2.1. Khảo sát cấu trúc

Đọc các nội dung phù hợp với dự án thực tế:

- `package.json` và lock file.
- Entry point.
- Cấu hình router.
- Toàn bộ route và route guard.
- Main layout.
- Sidebar, Header, navigation.
- Các shared components.
- Các page và module.
- API wrappers, đặc biệt các file `api/*Api.js` nếu có.
- Context, Provider, hooks.
- Authentication và authorization.
- CSS global, CSS riêng, theme.
- Các thư viện UI, icon, chart, table, form.
- Các cấu hình build và môi trường.
- Các component có tương tác phức tạp.

Không đọc file theo kiểu lướt qua tên. Phải mở và hiểu nội dung những file liên quan.

Không quét hoặc sửa các thư mục sinh tự động, thư viện bên thứ ba, file build, `node_modules`, file upload hoặc dữ liệu runtime nếu không cần thiết.

## 2.2. Lập bản đồ toàn bộ giao diện

Tìm tất cả:

- Route công khai.
- Route yêu cầu đăng nhập.
- Route theo role.
- Page component.
- Layout component.
- Component dùng chung.
- Modal, drawer, form.
- Table, chart, dashboard.
- Trang chi tiết.
- Trang cài đặt.
- Trang lỗi, empty state.
- Các trang hoặc component chỉ xuất hiện khi có điều kiện.

Không được bỏ qua trang ít được sử dụng hoặc trang nằm sâu trong route lồng nhau.

## 2.3. Tạo tài liệu kiểm kê

Tạo file:

`UI_REDESIGN_PROGRESS.md`

File này phải chứa:

- Kiến trúc frontend tóm tắt.
- Danh sách routes thực tế.
- Danh sách page theo module.
- Component dùng chung hiện có.
- Những điểm chưa đồng bộ.
- Vấn đề responsive đang tồn tại.
- Các rủi ro logic cần bảo vệ.
- Trạng thái triển khai từng trang.

Mỗi trang phải có một trạng thái:

- `NOT_STARTED`
- `IN_PROGRESS`
- `COMPLETED`
- `BLOCKED`
- `NEEDS_REVIEW`

Không được đánh dấu `COMPLETED` chỉ vì đã thay CSS. Trang chỉ hoàn thành khi đã kiểm tra giao diện, responsive và các hành vi quan trọng.

---

# 3. ĐỊNH HƯỚNG THIẾT KẾ CHUNG

## 3.1. Design direction

Xây dựng sản phẩm theo định hướng:

**Modern Parish Management Platform — Premium, Calm, Clear, Human-centered.**

Các đặc điểm:

- Hiện đại nhưng không lạnh lẽo.
- Chuyên nghiệp nhưng không khô cứng.
- Trang nhã, có chiều sâu.
- Dễ đọc, dễ thao tác.
- Tôn trọng bản sắc giáo xứ và môi trường giáo dục đức tin.
- Phù hợp với cả người trẻ và người dùng lớn tuổi.
- Có nhận diện riêng, không giống một template admin đại trà.

Không sao chép nguyên mẫu giao diện của bất kỳ website, dashboard, template hoặc sản phẩm nào.

Không lạm dụng phong cách SaaS phổ biến như mọi trang đều có hero gradient, hàng loạt card thống kê, icon nền màu và shadow giống nhau.

Hãy thiết kế dựa trên mục đích sử dụng thực tế của từng module.

## 3.2. Bảng màu nền tảng

Sử dụng bảng màu thống nhất sau làm nền tảng:

| Token | Giá trị | Công dụng |
|---|---|---|
| `--color-primary` | `#173B5E` | Màu thương hiệu chính |
| `--color-primary-dark` | `#102A43` | Sidebar, vùng nhấn đậm |
| `--color-accent` | `#D9A441` | Điểm nhấn vàng |
| `--color-warm` | `#F4E7C1` | Nền nhấn ấm |
| `--color-background` | `#F7F9FC` | Nền ứng dụng |
| `--color-surface` | `#FFFFFF` | Card, panel |
| `--color-surface-warm` | `#FFF9EE` | Khu vực nền ấm |
| `--color-border` | `#E2E8F0` | Đường viền |
| `--color-text` | `#243447` | Nội dung chính |
| `--color-muted` | `#6B7280` | Nội dung phụ |
| `--color-success` | `#2E7D5B` | Thành công |
| `--color-success-bg` | `#E8F5EE` | Nền thành công |
| `--color-warning` | `#B7791F` | Cảnh báo |
| `--color-warning-bg` | `#FFF7E0` | Nền cảnh báo |
| `--color-danger` | `#C94C4C` | Lỗi/nguy hiểm |
| `--color-danger-bg` | `#FDECEC` | Nền lỗi |
| `--color-info-bg` | `#EEF3F7` | Nền thông tin |

Có thể bổ sung màu semantic khi thực sự cần, nhưng phải định nghĩa thành token. Không tạo màu tùy tiện ở từng trang.

## 3.3. Typography

Ưu tiên font hỗ trợ tiếng Việt tốt, nhất quán trên toàn ứng dụng.

- Font chính: `Be Vietnam Pro` nếu dự án có thể sử dụng ổn định.
- Heading: rõ ràng, có phân cấp, không quá lớn.
- Body: dễ đọc, line-height thoải mái.
- Label: rõ ràng, không quá nhỏ.
- Số liệu: sử dụng tabular numbers khi phù hợp.
- Không dùng quá nhiều font weight.
- Không trộn nhiều font family không có lý do.

Nếu font ngoài không tải được, phải có fallback phù hợp.

## 3.4. Spacing, radius, shadow

Dùng hệ thống token nhất quán.

Gợi ý:

- Spacing cơ bản theo bội số 4px.
- Control height theo cấp độ nhỏ/vừa/lớn.
- Input, button và select phải có chiều cao thống nhất.
- Radius nhỏ: khoảng 8px.
- Radius control/card: khoảng 10–16px.
- Radius modal: khoảng 16–20px.
- Shadow nhẹ, chỉ dùng để tạo phân cấp.
- Border mảnh, trung tính.
- Không tạo shadow đậm cho mọi card.

## 3.5. Tạo Design Tokens

Tạo hoặc chuẩn hóa file theme/global variables theo cấu trúc hiện tại.

Ví dụ định hướng:

```css
:root {
  --color-primary: #173B5E;
  --color-primary-dark: #102A43;
  --color-accent: #D9A441;

  --color-background: #F7F9FC;
  --color-surface: #FFFFFF;
  --color-surface-warm: #FFF9EE;
  --color-border: #E2E8F0;

  --color-text: #243447;
  --color-muted: #6B7280;

  --color-success: #2E7D5B;
  --color-success-bg: #E8F5EE;
  --color-warning: #B7791F;
  --color-warning-bg: #FFF7E0;
  --color-danger: #C94C4C;
  --color-danger-bg: #FDECEC;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;

  --shadow-sm: 0 1px 3px rgba(16, 42, 67, 0.06);
  --shadow-md: 0 8px 24px rgba(16, 42, 67, 0.08);

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
}
```

Đây là mẫu định hướng, phải tích hợp vào hệ thống style thực tế, tránh tạo thêm một hệ thống song song.

---

# 4. GIAI ĐOẠN 2 — CHUẨN HÓA APP SHELL VÀ LAYOUT

## 4.1. Desktop

Thiết kế desktop chuyên nghiệp:

- Sidebar có chiều rộng hợp lý.
- Có thể thu gọn nếu phù hợp cấu trúc hiện tại.
- Logo và nhận diện giáo xứ rõ ràng.
- Menu có nhóm và phân cấp hợp lý.
- Active state dễ nhận biết.
- Hover state tinh tế.
- Header gọn, không chiếm quá nhiều chiều cao.
- Khu vực tài khoản rõ ràng.
- Breadcrumb nếu giúp người dùng định vị.
- Nội dung chính có giới hạn chiều rộng hợp lý.
- Không để khoảng trống vô nghĩa.
- Không để sidebar hoặc header lấn át nội dung.
- Giữ nguyên menu và điều kiện hiển thị theo quyền hiện tại.

## 4.2. Tablet

- Sidebar có thể chuyển thành drawer hoặc chế độ thu gọn.
- Các vùng nội dung tự điều chỉnh.
- Grid chuyển số cột phù hợp.
- Table có phương án xử lý chiều rộng.
- Modal không bị tràn.
- Không ép bố cục desktop vào màn hình tablet.

## 4.3. Mobile

Mobile phải được thiết kế như một trải nghiệm riêng, không phải desktop thu nhỏ.

- Sidebar chuyển thành drawer.
- Có nút mở menu dễ chạm.
- Header tối giản.
- Nội dung chính một cột khi phù hợp.
- Card chiếm chiều rộng hợp lý.
- Các hành động quan trọng dễ tiếp cận.
- Form dễ nhập liệu.
- Input và control đủ lớn để thao tác bằng ngón tay.
- Modal chuyển thành bottom sheet hoặc full-screen khi phù hợp.
- Dropdown không bị cắt khỏi viewport.
- Table có phương án mobile rõ ràng.
- Không ẩn các chức năng quan trọng chỉ để giao diện gọn hơn.
- Không xuất hiện horizontal scroll ở cấp toàn trang.
- Nội dung dài phải xuống dòng hợp lý.
- Nút không bị che bởi bàn phím hoặc vùng safe-area.

Breakpoint tham khảo:

```css
/* Mobile */
@media (max-width: 576px) {}

/* Tablet */
@media (min-width: 577px) and (max-width: 991px) {}

/* Desktop */
@media (min-width: 992px) {}
```

Có thể điều chỉnh theo thiết kế thực tế. Không được phụ thuộc duy nhất vào breakpoint nếu layout cần xử lý linh hoạt hơn.

---

# 5. GIAI ĐOẠN 3 — CHUẨN HÓA CẤU TRÚC TRANG

Mỗi page cần có cấu trúc nhất quán, nhưng không ép mọi trang có cùng một bố cục cứng nhắc.

Khi phù hợp, cấu trúc gồm:

1. Page header.
2. Breadcrumb.
3. Tiêu đề.
4. Mô tả ngắn.
5. Primary actions.
6. Khu vực thống kê hoặc thông tin tóm tắt.
7. Search và filters.
8. Nội dung chính.
9. Pagination.
10. Loading, empty, error state.

Yêu cầu:

- Tiêu đề trang có cấp độ rõ ràng.
- Hành động chính dễ tìm.
- Không đặt quá nhiều nút ngang hàng.
- Bộ lọc gọn và dễ sử dụng.
- Các nhóm nội dung có khoảng cách nhất quán.
- Không lạm dụng card lồng card.
- Không biến mọi nội dung thành một bảng.
- Không tạo quá nhiều vùng nền khác nhau.
- Ưu tiên khả năng đọc và thao tác thực tế.

---

# 6. GIAI ĐOẠN 4 — CHUẨN HÓA COMPONENT DÙNG CHUNG

Trước khi sửa từng page, hãy kiểm kê và chuẩn hóa các component hiện có.

Các nhóm component cần rà soát:

## 6.1. Common components

- AppButton
- AppCard
- AppBadge
- AppInput
- AppSelect
- AppDatePicker
- AppFormModal
- AppDetailModal
- AppConfirmModal
- AppTable
- AppPagination
- AppEmpty
- AppLoading
- AppSkeleton
- AppTooltip
- SearchInput
- FilterBar

## 6.2. Layout components

- MainLayout
- Sidebar
- MobileDrawer
- Header
- Breadcrumb
- PageContainer
- PageHeroHeader

## 6.3. Dashboard components

- StatCard
- ChartCard
- ActivityCard
- SummaryPanel

Đây là danh sách định hướng, không phải yêu cầu tạo tất cả bằng mọi giá.

**Ưu tiên tái sử dụng và chuẩn hóa component đang có.** Đặc biệt kiểm tra các component như `AppButton`, `AppFormModal`, `AppDetailModal`, `AppTable`, `PageHeroHeader` nếu chúng tồn tại.

Không tạo một component mới chỉ vì muốn đổi style nếu component cũ có thể mở rộng an toàn.

Component dùng chung phải:

- Có props rõ ràng.
- Có default hợp lý.
- Có responsive.
- Có trạng thái loading/disabled/error khi cần.
- Hỗ trợ nội dung dài.
- Không phụ thuộc cứng vào một module.
- Không chứa business logic riêng của một page.
- Không làm thay đổi API của component hiện hữu nếu điều đó phá các nơi đang sử dụng.

---

# 7. QUY CHUẨN CHO CÁC THÀNH PHẦN GIAO DIỆN

## 7.1. Button

- Phân biệt primary, secondary, outline, text, danger.
- Chiều cao và radius nhất quán.
- Có hover, active, focus, disabled.
- Có loading state.
- Icon đặt đúng vị trí và có khoảng cách.
- Không có quá nhiều nút primary trên cùng một vùng.
- Trên mobile, vùng chạm đủ lớn.

## 7.2. Form

- Label rõ ràng.
- Placeholder chỉ hỗ trợ, không thay thế label.
- Validation hiển thị gần trường tương ứng.
- Required state rõ ràng.
- Error state dễ nhận biết.
- Khoảng cách trường nhất quán.
- Chia nhóm trường khi form dài.
- Trên mobile ưu tiên một cột.
- Không làm mất dữ liệu đã nhập khi xảy ra lỗi.
- Giữ nguyên validation nghiệp vụ hiện có.

## 7.3. Modal và Drawer

- Có title và mô tả nếu cần.
- Có phân cấp nội dung.
- Nút đóng dễ nhận biết.
- Footer hành động rõ ràng.
- Nội dung dài có vùng scroll hợp lý.
- Không vượt khỏi viewport.
- Mobile dùng full-screen hoặc bottom sheet nếu phù hợp.
- Không thay đổi hành vi submit/cancel hiện tại.

## 7.4. Table

- Header rõ ràng.
- Cột có độ rộng hợp lý.
- Nội dung dài có cách hiển thị phù hợp.
- Trạng thái dùng badge semantic.
- Hành động hàng không quá dày đặc.
- Có hover state vừa phải.
- Có loading, empty và error state.
- Pagination dễ thao tác.
- Không ép tất cả cột xuất hiện cùng lúc trên mobile nếu không thể đọc.

Đối với mobile, chọn giải pháp theo ngữ cảnh:

- Horizontal scroll có kiểm soát.
- Ẩn cột phụ nhưng phải đảm bảo người dùng vẫn truy cập được thông tin.
- Chuyển thành card/list nếu phù hợp.
- Có trang chi tiết hoặc drawer để xem đủ thông tin.

Không tự ý bỏ cột dữ liệu quan trọng.

## 7.5. Badge và trạng thái

- Màu sắc theo ý nghĩa.
- Không dùng màu tùy tiện.
- Nội dung ngắn gọn.
- Cùng một trạng thái phải có cùng cách hiển thị trên mọi module.

## 7.6. Loading, Empty, Error

- Loading phải cho biết đang tải nội dung nào.
- Skeleton phải gần với bố cục thật.
- Empty state cần mô tả dễ hiểu.
- Có CTA nếu người dùng có thể tạo dữ liệu.
- Error state không để trang trắng.
- Không hiển thị lỗi kỹ thuật nhạy cảm cho người dùng cuối.
- Không tự tạo dữ liệu giả để che lỗi.

---

# 8. GIAI ĐOẠN 5 — TÁI THIẾT KẾ TOÀN BỘ MODULE

Hãy lấy danh sách thực tế từ router và source code. Danh sách dưới đây chỉ là nhóm cần kiểm tra, không phải danh sách đầy đủ.

Các nhóm có thể bao gồm:

- Dashboard.
- Quản lý giáo xứ.
- Quản lý thiếu nhi / đoàn sinh.
- Quản lý học sinh.
- Quản lý lớp.
- Quản lý giáo lý viên / huynh trưởng.
- Phân công.
- Điểm danh.
- Giáo lý và bài học.
- Trò chơi tương tác.
- Kỳ thi / kiểm tra.
- Thông báo.
- Báo cáo và thống kê.
- Tài khoản và hồ sơ.
- Cài đặt.
- Quản trị hệ thống.
- Các module khác đang tồn tại trong dự án.

Với từng module:

1. Đọc page và component liên quan.
2. Hiểu mục đích và luồng nghiệp vụ.
3. Xác định thông tin quan trọng nhất với người dùng.
4. Xác định thao tác thường dùng.
5. Thiết kế lại bố cục theo Design System.
6. Tối ưu desktop.
7. Tối ưu tablet.
8. Tối ưu mobile.
9. Giữ nguyên API và logic.
10. Kiểm tra lại các thao tác chính.

Không áp dụng một template cứng cho mọi module. Ví dụ: màn hình điểm danh cần tối ưu thao tác nhanh; trang nội dung giáo lý cần tối ưu khả năng đọc; trang thống kê cần tối ưu biểu đồ và phân tích; trang quản lý danh sách cần tối ưu tìm kiếm, lọc và thao tác hàng loạt.

---

# 9. NGUYÊN TẮC THẨM MỸ — TRÁNH GIAO DIỆN ĐẠI TRÀ

Không được:

- Sao chép nguyên giao diện dashboard có sẵn.
- Lạm dụng gradient.
- Dùng quá nhiều màu sắc.
- Dùng quá nhiều card thống kê.
- Đặt icon trong mọi tiêu đề.
- Lạm dụng emoji.
- Lạm dụng shadow.
- Lạm dụng border.
- Tạo card lồng card không cần thiết.
- Dùng font quá nhỏ.
- Dùng heading quá lớn.
- Tạo quá nhiều khoảng trắng vô nghĩa.
- Làm mọi module giống hệt nhau về bố cục.
- Dùng hiệu ứng animation gây phân tâm.
- Tạo các thành phần chỉ để trang trí mà không giúp người dùng.

Cần đạt được:

- Nhận diện nhất quán.
- Bố cục có chủ đích.
- Typography đẹp và dễ đọc.
- Màu sắc tiết chế.
- Khoảng trắng có kiểm soát.
- Icon cùng phong cách.
- Trạng thái trực quan.
- Tương tác có phản hồi.
- Bản sắc riêng của Giáo xứ Đồng Quan.

---

# 10. RESPONSIVE QA — KIỂM TRA THỰC TẾ

Không được chỉ dựa vào việc CSS có media query để kết luận đã responsive.

Kiểm tra tối thiểu các kích thước viewport:

| Nhóm | Kích thước tham khảo |
|---|---|
| Mobile nhỏ | 320 × 700 |
| Mobile phổ biến | 375 × 812 |
| Mobile lớn | 430 × 932 |
| Tablet dọc | 768 × 1024 |
| Tablet ngang | 1024 × 768 |
| Laptop | 1366 × 768 |
| Desktop | 1440 × 900 |
| Desktop lớn | 1920 × 1080 |

Ở mỗi kích thước, kiểm tra:

- Sidebar/navigation.
- Header.
- Page header.
- Cards và grid.
- Form.
- Modal.
- Dropdown.
- Table.
- Pagination.
- Chart.
- Nội dung dài.
- Button group.
- Scroll.
- Fixed/sticky elements.

Không để:

- Tràn ngang toàn trang.
- Nội dung bị che.
- Modal vượt màn hình.
- Dropdown bị cắt.
- Text chồng lên nhau.
- Button không bấm được.
- Table không thể sử dụng.
- Form quá hẹp.
- Header/sidebar chiếm quá nhiều diện tích.
- Nội dung quan trọng bị ẩn.

Nếu có công cụ browser hoặc screenshot trong môi trường làm việc, hãy dùng chúng để kiểm tra thực tế. Không được tuyên bố đã kiểm tra bằng trình duyệt nếu thực tế chưa thực hiện.

---

# 11. ACCESSIBILITY VÀ KHẢ NĂNG SỬ DỤNG

- Có focus state rõ ràng.
- Có label cho input.
- Button có accessible name.
- Icon-only button có aria-label phù hợp.
- Màu chữ có độ tương phản đủ.
- Không dùng màu sắc làm tín hiệu duy nhất.
- Có thể thao tác bằng bàn phím ở các thành phần phù hợp.
- Khu vực chạm đủ lớn trên mobile.
- Không dùng font quá nhỏ.
- Thông báo lỗi dễ hiểu.
- Nội dung và thao tác phù hợp người dùng có trình độ công nghệ khác nhau.

---

# 12. QUY TRÌNH TRIỂN KHAI BẮT BUỘC

Thực hiện theo thứ tự sau:

## Phase 1 — Audit

- Đọc cấu trúc dự án.
- Kiểm kê routes/pages/components.
- Hiểu API, auth và permission.
- Tạo `UI_REDESIGN_PROGRESS.md`.
- Ghi nhận các rủi ro.

**Chỉ chuyển phase khi đã có danh sách phạm vi rõ ràng.**

## Phase 2 — Design System

- Xây dựng tokens.
- Chuẩn hóa typography.
- Chuẩn hóa spacing.
- Chuẩn hóa color semantic.
- Chuẩn hóa button, input, badge, card.
- Ghi quy chuẩn vào tài liệu.

## Phase 3 — App Shell

- Chuẩn hóa MainLayout.
- Chuẩn hóa Sidebar.
- Chuẩn hóa Header.
- Chuẩn hóa navigation.
- Hoàn thiện responsive.

## Phase 4 — Shared Components

- Chuẩn hóa modal.
- Chuẩn hóa table.
- Chuẩn hóa form.
- Chuẩn hóa pagination.
- Chuẩn hóa loading/empty/error.
- Kiểm tra nơi sử dụng component.

## Phase 5 — Module redesign

Làm từng module theo danh sách trong progress file.

Sau mỗi module:

- Kiểm tra desktop.
- Kiểm tra mobile.
- Kiểm tra thao tác.
- Kiểm tra API không bị thay đổi.
- Cập nhật tiến độ.

## Phase 6 — Integration QA

- Chạy build.
- Kiểm tra route.
- Kiểm tra console.
- Kiểm tra các luồng nghiệp vụ.
- Kiểm tra responsive.
- Sửa lỗi phát sinh.

## Phase 7 — Final audit

- So sánh danh sách routes với progress file.
- Xác nhận không bỏ sót page.
- Kiểm tra tính nhất quán toàn hệ thống.
- Báo cáo các phần hoàn thành và chưa hoàn thành.

---

# 13. QUY TẮC QUẢN LÝ TIẾN ĐỘ QUA NHIỀU PHIÊN CURSOR

`UI_REDESIGN_PROGRESS.md` là nguồn trạng thái triển khai.

Mỗi khi bắt đầu một phiên làm việc:

1. Đọc file master prompt này.
2. Đọc `UI_REDESIGN_PROGRESS.md`.
3. Kiểm tra code thực tế để xác nhận trạng thái.
4. Xác định các hạng mục chưa hoàn thành.
5. Tiếp tục từ phần còn thiếu.
6. Không làm lại tùy tiện các phần đã hoàn thành tốt.

Mỗi khi kết thúc một giai đoạn:

- Cập nhật danh sách file đã sửa.
- Cập nhật module đã hoàn thành.
- Ghi các lỗi còn tồn tại.
- Ghi các hạng mục bị block.
- Ghi bước tiếp theo cụ thể.

Không đánh dấu hoàn thành nếu chưa kiểm tra.

Không xóa lịch sử tiến độ cũ nếu chưa đối chiếu.

Nếu tài liệu và source code không khớp, ưu tiên kiểm tra source code thực tế rồi cập nhật lại tài liệu.

---

# 14. KIỂM THỬ VÀ TIÊU CHÍ NGHIỆM THU

## 14.1. Build và code quality

- Chạy lệnh build phù hợp với package scripts hiện có.
- Kiểm tra lỗi import/export.
- Kiểm tra lỗi JSX/TSX.
- Kiểm tra lỗi CSS.
- Kiểm tra dependency.
- Kiểm tra console.
- Kiểm tra warning mới phát sinh.
- Không tự ý sửa lỗi cũ không liên quan theo cách có nguy cơ phá nghiệp vụ.

## 14.2. Functional regression

Kiểm tra những chức năng phù hợp từng module:

- Đăng nhập/đăng xuất.
- Route guard.
- Phân quyền.
- Xem danh sách.
- Tìm kiếm.
- Lọc.
- Phân trang.
- Xem chi tiết.
- Thêm mới.
- Chỉnh sửa.
- Xóa và xác nhận.
- Upload/download.
- Import/export.
- Form validation.
- Notification.
- Realtime.
- Các hành động đặc thù.

Không cần thực hiện thao tác phá hoại dữ liệu production. Ưu tiên môi trường test hoặc thao tác an toàn.

## 14.3. Tiêu chí nghiệm thu

Một trang chỉ được coi là hoàn thành khi:

- Đúng Design System.
- Desktop hiển thị tốt.
- Mobile hiển thị tốt.
- Tablet không vỡ layout.
- Các nội dung quan trọng vẫn đầy đủ.
- Các nút và thao tác chính hoạt động.
- Không có lỗi console mới do thay đổi.
- Không làm thay đổi API contract.
- Không làm mất quyền hoặc chức năng.
- Có loading/empty/error phù hợp khi cần.
- Được cập nhật trạng thái trong progress file.

---

# 15. BÁO CÁO CUỐI CÙNG

Khi hoàn tất toàn bộ dự án, báo cáo:

1. Tổng số routes đã kiểm kê.
2. Tổng số pages đã kiểm kê.
3. Tổng số pages đã redesign.
4. Tổng số pages còn tồn tại chưa hoàn thành.
5. Danh sách module đã hoàn thành.
6. Design System đã xây dựng.
7. Shared components đã tạo/chỉnh sửa.
8. Các cải tiến desktop.
9. Các cải tiến tablet.
10. Các cải tiến mobile.
11. Kết quả build.
12. Kết quả kiểm tra chức năng.
13. Những lỗi còn tồn tại.
14. Những phần chưa thể kiểm thử và lý do.
15. Danh sách file quan trọng đã thay đổi.

Phải phân biệt rõ:

- Đã thực hiện.
- Đã kiểm thử.
- Chưa kiểm thử.
- Chưa hoàn thành.

Không được báo cáo thành công nếu chỉ mới chỉnh sửa giao diện mà chưa kiểm tra.

---

# 16. LỆNH THỰC THI DÀNH CHO CURSOR AGENT

Sau khi đọc toàn bộ tài liệu này, hãy bắt đầu làm việc theo chỉ thị:

**NHIỆM VỤ ĐẦU TIÊN:**

1. Xác nhận thư mục dự án hiện tại.
2. Đọc toàn bộ cấu trúc frontend.
3. Kiểm kê routes, pages, layouts, components và module.
4. Đọc những file quyết định đến API, authentication, permission và business logic để lập danh sách những thứ cần bảo vệ.
5. Tạo `UI_REDESIGN_PROGRESS.md`.
6. Đề xuất thứ tự triển khai dựa trên kiến trúc thực tế.

Sau khi hoàn thành audit, **không dừng lại để chỉ trình bày kế hoạch**. Hãy tiếp tục triển khai Design System, App Shell, shared components và redesign từng module.

Nếu cần chia thành nhiều phiên, hãy cập nhật progress file trước khi dừng và tiếp tục ở phiên sau.

**ƯU TIÊN CAO NHẤT:**

- Giao diện phải thực sự đẹp, hiện đại và có bản sắc riêng.
- Toàn bộ dự án phải thống nhất về thiết kế.
- Mobile phải được chăm chút ngang với desktop.
- Không bỏ sót trang.
- Không phá logic đang hoạt động.
- Không thay đổi API và dữ liệu.
- Không kết thúc khi công việc vẫn còn dang dở.

**Hãy hành động như người chịu trách nhiệm chất lượng giao diện của toàn bộ sản phẩm, không phải người chỉ chỉnh CSS theo yêu cầu từng trang.**
