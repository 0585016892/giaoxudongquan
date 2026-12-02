# Tiến độ redesign giao diện Giáo xứ Đồng Quan

## 1. Audit và phạm vi

Ứng dụng React 19 chạy bằng Create React App. `src/index.js` gắn `UserProvider` và `RagProvider`. `App.js` tạo BrowserRouter và `AppRoutes.jsx` khai báo các màn hình. Ant Design 6 là thư viện chính. Recharts phục vụ báo cáo, CKEditor phục vụ nội dung, Leaflet phục vụ bản đồ, dnd-kit phục vụ kéo thả và Socket.IO phục vụ thông báo, khảo kinh và AI. Repo này chứa frontend, gọi backend qua biến môi trường CRA `REACT_APP_API_URL`.

Có 34 route hiển thị, gồm 2 route công khai, 31 route bảo vệ, 1 fallback và 3 lớp route bọc không có path. Có 34 page gắn với route và 1 page có source nhưng chưa gắn route. Lộc Xuân có 6 màn hình nội bộ chuyển qua state cùng một URL. Bảng bên dưới theo thứ tự nhóm triển khai. Các route quản trị dùng chung `ProtectedRoute → RoleGuard → AdminLayout`. Role đi qua guard gồm `admin`, `priest`, `liturgy_manager`, `media_manager`. Nhóm Hệ thống ở sidebar có điều kiện `admin`. Các quyền thao tác chi tiết thuộc từng module.

| Nhóm | Route | Page | Bề mặt và luồng cần soát | Trạng thái |
|---|---|---|---|---|
| Công khai | `/` | Login | Xác thực, validation, ghi nhớ, trợ giúp | `COMPLETED` |
| Công khai | `/xac-thuc` | VerifyCertificate | Thông tin từ mã query và trạng thái tải. Source chưa có yêu cầu xác minh máy chủ | `COMPLETED` |
| Công khai | `*` | NotFound | Về trang đăng nhập, quay lại, lối tắt | `COMPLETED` |
| Điều hành | `/giao-xu` | Dashboard | Lịch, thống kê, mục xem nhanh, drawer | `NEEDS_REVIEW` |
| Giáo xứ | `/quan-ly` | ChurchPage | Danh sách, form, upload, bản đồ, bản quyền | `NEEDS_REVIEW` |
| Giáo xứ | `/diocese-management` | DioceseManagement | Tabs giáo phận/giáo hạt, lọc, bảng, form | `NEEDS_REVIEW` |
| Giáo xứ | `/parishioners` | ParishionerList | Bộ lọc, hộ gia đình, chi tiết, Excel, form | `NEEDS_REVIEW` |
| Giáo xứ | `/doan-the` | GroupsPage | Danh sách hội đoàn, tra cứu, form và ảnh | `NEEDS_REVIEW` |
| Giáo xứ | `/announcements` | NotificationManagementPage | Danh sách, phân loại, đọc, tạo, xác nhận | `NEEDS_REVIEW` |
| Giáo lý | `/catechism-programs` | CatechismProgramsPage | Danh mục, lọc, trạng thái, modal | `NEEDS_REVIEW` |
| Giáo lý | `/marriage-students` | StudentsPage | Form mở được. Danh sách gặp lỗi phương thức API đã có trong baseline | `BLOCKED` |
| Giáo lý | `/exam-prayer` | ExamManagementPage | Kết quả, lọc, chi tiết và Socket.IO | `NEEDS_REVIEW` |
| Giáo lý | Chưa gắn route | LessonQuestionManager | Bài học, câu hỏi, bộ lọc, form và chi tiết. Chưa có lối vào để nghiệm thu tích hợp | `BLOCKED` |
| Bí tích & phụng vụ | `/sacraments` | SacramentPage | Sổ theo loại, biểu mẫu, nhập dữ liệu, in trích lục | `NEEDS_REVIEW` |
| Bí tích & phụng vụ | `/certificates` | CertificatePage | Bảng, tạo chứng nhận, template, QR, xuất/in | `COMPLETED` |
| Bí tích & phụng vụ | `/lich-phung-vu` | AdminScheduleCalendar | Lịch, chuyển tuần, sao chép, chỉnh sự kiện | `NEEDS_REVIEW` |
| Bí tích & phụng vụ | `/dailyverse` | DailyVerseAdmin | Lời Chúa, dữ liệu theo ngày, nhập và xem chi tiết | `NEEDS_REVIEW` |
| Nội dung | `/slides` | SlideManager | Upload, xem trước, thứ tự và trạng thái | `NEEDS_REVIEW` |
| Nội dung | `/news` | EventAdmin | Danh sách, CKEditor, upload, preview | `NEEDS_REVIEW` |
| Nội dung | `/feedbacks` | ContactPage | Hộp thư, phản hồi, cấu hình trả lời tự động | `NEEDS_REVIEW` |
| Thư viện | `/documents` | DocumentPage | Danh mục, chi tiết, upload/download, phân trang | `NEEDS_REVIEW` |
| Thư viện | `/prayers` | PrayerManager | Tìm kinh, nhóm, bảng và biên tập nội dung | `COMPLETED` |
| Thư viện | `/gallery` | Gallery | Album, masonry, slideshow và thao tác bàn phím | `COMPLETED` |
| Thư viện | `/media-library` | MediaManager | Audio/video, trình phát, upload, chi tiết | `NEEDS_REVIEW` |
| Báo cáo | `/reports` | ReportDashboard | Các tab, ngày/lọc, biểu đồ, bảng, xuất báo cáo | `NEEDS_REVIEW` |
| Báo cáo | `/reports-faithedu` | FaithEduSystemDashboard | KPI, biểu đồ hệ thống, bảng chi tiết | `NEEDS_REVIEW` |
| Báo cáo | `/statistics` | VisitorAnalytics | Lọc, biểu đồ, lịch sử truy cập, chi tiết IP | `NEEDS_REVIEW` |
| Hệ thống | `/admins` | AdminManager | Dropdown giáo xứ tìm theo tên, danh sách, quyền, hồ sơ, reset mật khẩu và upload | `NEEDS_REVIEW` |
| Hệ thống | `/admin-license` | AdminLicensePage | Gói dịch vụ, kích hoạt, lịch sử và chi tiết | `NEEDS_REVIEW` |
| Hệ thống | `/activity-logs` | ActivityLogsPage | Bảng, lọc, chọn nhiều, chi tiết và xóa | `NEEDS_REVIEW` |
| Hệ thống | `/settings` | SettingsPage | Các nhóm cấu hình, lưu và sao lưu | `NEEDS_REVIEW` |
| Hệ thống | `/cors` | CorsManagementPage | Danh sách origin, thử cấu hình, bật tắt, modal | `NEEDS_REVIEW` |
| Hệ thống | `/rag` | RagTrainingPage | Đồng bộ và embedding, hiển thị tiến trình Socket.IO | `NEEDS_REVIEW` |
| Tài khoản | `/profile` | ProfilePage | Hồ sơ, avatar, đổi mật khẩu | `NEEDS_REVIEW` |
| Lộc Xuân | `/lucky-spring` | LuckySpringAdminPage | Điều hướng các màn hình nội bộ, lỗi và tải lại | `NEEDS_REVIEW` |
| Lộc Xuân | Tab Tổng quan | LuckyOverview | Tóm tắt, liên kết nhanh, skeleton | `NEEDS_REVIEW` |
| Lộc Xuân | Tab Chiến dịch | LuckyCampaigns | Danh sách, chi tiết, form và trạng thái | `NEEDS_REVIEW` |
| Lộc Xuân | Tab Phần thưởng | LuckyPrizes | Danh sách, lọc chiến dịch, cấu hình quà | `NEEDS_REVIEW` |
| Lộc Xuân | Tab Kho thẻ cào | LuckyInventory | Tồn kho, form và import thẻ | `NEEDS_REVIEW` |
| Lộc Xuân | Tab Duyệt lì xì | LuckyTransfers | Bộ lọc, chi tiết và duyệt giao dịch | `NEEDS_REVIEW` |
| Lộc Xuân | Tab Lịch sử nhận lộc | LuckyHistory | Lịch sử, số liệu và phân trang | `NEEDS_REVIEW` |

### Layout và component

- `AdminLayout` chứa `AdminSidebar`, `AdminHeader`, outlet và Drawer. Sidebar có nhóm menu có điều kiện. Header có dropdown hồ sơ, bảng thông báo và `HelpModal` với các tab hướng dẫn và chat.
- `PageHeroHeader`, `AppButton`, `StatCard` là component dùng chung hiện có. Modal, Drawer, Form, Table, Pagination, Empty, Spin và Upload chủ yếu dùng trực tiếp từ Ant Design. Các trang có style cục bộ cho bảng, bộ lọc, biểu đồ và thao tác.
- `DocumentCard` và `GlobalRagOverlay` có source nhưng chưa được mount. `AdminGuard` trỏ tới `MobileBlocked`, cả hai chưa được dùng trong cây route. `components/RoleGuard.jsx` và bản header `pages/a.js` cũng nằm ngoài cây route.
- `/giao-xu/login` là đích redirect của guard. `/donations`, `/finance-reports`, `/lessons`, `/readings`, `/servers` là đích menu chưa khai báo route và hiện rơi vào fallback. Giữ hành vi router hiện tại.

### Điểm chưa đồng bộ

- Các ConfigProvider theo trang, theme nội tuyến và font import lặp tạo nhiều biến thể về nút, input, card, badge, tiêu đề và modal. Các tiêu đề nhiều cấp dùng uppercase, font serif và họa tiết khác nhau.
- Shell chuyển Drawer tại 768px, khiến ngang tablet dễ chật khi dùng bảng nhiều cột. Nhiều module dựa vào chiều rộng cố định, Space ngang, modal hoặc drawer rộng và vùng cuộn cục bộ. Tài khoản trên header dùng div làm trigger, khó tiếp cận bằng bàn phím.
- Dashboard, lịch, danh mục đa phương tiện, báo cáo, bản đồ, form dài và mẫu in có cấu trúc khác nhau. Cần quy tắc trình bày riêng theo công việc, dùng chung token và component.

### Hành vi cần bảo vệ

- Giữ 37 file API, Axios interceptor Bearer và multipart, request/response, route/guard, context và hook nghiệp vụ. Giữ role/menu gate và quyền thêm, sửa, xóa tại từng page.
- Giữ callback và binding Ant Design, điều kiện hiển thị, tham số tìm kiếm, bộ lọc, phân trang, lựa chọn hàng, tải dữ liệu và validation.
- Giữ Socket.IO, quyền trình duyệt và luồng thông báo, liên kết sâu xác thực chứng chỉ, map/marker, drag/drop, upload, Excel, PDF, QR và markup của vùng in.
- Test baseline `npm test -- --watchAll=false --runInBand` lỗi ngay ở resolver Jest khi import React Router. Test còn dùng kỳ vọng mẫu CRA “learn react”.

## 2. Thứ tự triển khai

| Phase | Công việc | Trạng thái |
|---|---|---|
| 1 | Audit và chốt phạm vi | `COMPLETED` |
| 2 | Token, theme Ant Design, typography và trạng thái | `COMPLETED` |
| 3 | App Shell, sidebar, header và drawer | `COMPLETED` |
| 4 | Page header, nút, form, bảng, modal và trạng thái dùng chung | `COMPLETED` |
| 5 | Redesign theo nhóm trong bảng kiểm kê | `NEEDS_REVIEW` |
| 6 | Build, responsive, route, console và kiểm thử chức năng | `NEEDS_REVIEW` |
| 7 | Đối chiếu phạm vi và báo cáo nghiệm thu | `COMPLETED` |

### Phase 2 · Design System

- `src/index.css` định nghĩa bảng màu, font Be Vietnam Pro với fallback hệ thống, khoảng cách 4px, radius, shadow, focus và các cỡ control.
- `src/styles/parishTheme.js` đưa token vào Ant Design, kể cả thông báo và xác nhận dùng API tĩnh. `public/index.html` tải font chung.
- Quy chuẩn màn hình dùng nền xám xanh nhẹ, surface trắng, xanh Đồng Quan cho hành động chính, vàng cho điểm nhấn. Cảnh báo và lỗi dùng chữ đậm màu cùng nội dung mô tả. Giá trị số dùng tabular numbers ở các vùng cần so sánh.
- Build baseline thành công. CRA báo dữ liệu Browserslist cũ và kích thước bundle cao.

### Phase 3–4 · Khung ứng dụng và component

- `AdminLayout`, `AdminSidebar`, `AdminHeader` và `admin-layout.css` triển khai nhận diện, sidebar xanh có chế độ thu gọn, Drawer dưới 1200px, header có vùng chạm 44px, menu tài khoản có thể mở bằng bàn phím và liên kết bỏ qua điều hướng. Các nhóm menu, đích điều hướng và callback giữ nguyên.
- `PageHeroHeader`, `AppButton` và `StatCard` dùng CSS chung. `components.css` chuẩn hóa vùng cuộn bảng, form, popup, modal và HelpModal với tab ngang, vùng cuộn tin nhắn và tên điều khiển rõ ràng.

### Phase 5 · Màn hình đã cập nhật

- Công khai. Đăng nhập dùng ảnh nhà thờ có sẵn, bố cục hai vùng và form ưu tiên ở mobile. Trang 404 có lối tắt. Tra cứu chứng chỉ trình bày dữ liệu query dưới dạng danh mục, giữ cách đọc tham số hiện có. Source chưa có dịch vụ xác minh chứng chỉ.
- Điều hành và giáo xứ. Dashboard tách lịch tuần, chỉ số và hoạt động. Giáo phận, giáo xứ, hộ gia đình, hội đoàn và thông báo dùng tiêu đề theo tác vụ, bộ lọc và vùng cuộn bảng.
- Giáo lý và bí tích. Chương trình, học viên, khảo kinh, kho bài học và sổ bí tích dùng cùng hệ thống hành động và biểu mẫu. Lịch có vùng cuộn đủ bảy ngày. Chứng nhận giữ khổ A4 khi cuộn xem trước, in và xuất PDF.
- Nội dung và thư viện. Slide, bản tin, hòm thư, tài liệu, kinh nguyện, gallery và media giữ bố cục theo dữ liệu. Gallery dùng lưới ảnh và trình chiếu. Báo cáo thống nhất điều khiển và khung biểu đồ.
- Hệ thống, hồ sơ và Lộc Xuân. Cài đặt, quản trị viên, gói FaithEdu, nhật ký, CORS, huấn luyện và hồ sơ dùng theme chung. Lộc Xuân áp dụng cho cả sáu màn hình điều hướng nội bộ, với vàng nhấn trên nền ấm.
- Ngoài cây router, giao diện `LessonQuestionManager`, `MobileBlocked`, `DocumentCard` và `GlobalRagOverlay` đã được chuẩn hóa tại source. Giữ bản header cũ `pages/a.js` trong repo phục vụ tham chiếu.

## 3. Nghiệm thu

**41/41 màn hình đã cập nhật giao diện tại source.** Có 6 mục `COMPLETED`, 33 mục `NEEDS_REVIEW` và 2 mục `BLOCKED`. Các mục cần xem lại đã render trong kiểm thử tự động và còn luồng nghiệp vụ chưa được xác nhận. Hai mục bị chặn có lỗi baseline hoặc thiếu đường dẫn.

### Phạm vi và kết quả build

- Đối chiếu trực tiếp với router cho thấy 34/34 route hiển thị xuất hiện trong bảng tiến độ và mỗi route có source giao diện đã cập nhật. Phạm vi trình bày gồm 34 page gắn route, 6 màn hình Lộc Xuân theo tab và 1 page bài học chưa gắn route.
- `npm run build` thành công. CRA vẫn báo dữ liệu Browserslist cũ và kích thước bundle khoảng 1,64 MB gzip cho entry chính. `git diff --check` đạt.
- `npm test -- --watchAll=false --runInBand` gặp lỗi resolver Jest với `react-router-dom` cả ở baseline và sau thay đổi.
- Kiểm tra diff xác nhận router, các guard, API wrappers, context, hooks, socket, quy tắc quyền và dependency được giữ nguyên. Các thay đổi trong callback tải danh sách học viên bổ sung phản hồi lỗi trên giao diện.
- Tệp chính gồm `src/index.css`, `src/styles/parishTheme.js`, `src/styles/components.css`, `src/styles/module-views.css`, `src/styles/public-pages.css` và bộ `AdminLayout`. Các module cập nhật JSX và style tại các tệp trong bảng kiểm kê.

### Responsive và chức năng

- Kiểm tra Chrome trên localhost ở 320×700, 375×812, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 và 1920×1080. Cả 272 lượt quét render nội dung và giữ chiều rộng toàn trang trong viewport. Bảng, lịch và bản xem trước A4 có vùng cuộn riêng. Ảnh chụp sạch đã đối chiếu cho đăng nhập, shell, Dashboard, lịch, giáo xứ và Lộc Xuân.
- Desktop có sidebar thu gọn và cột nội dung rộng tới 1540px. Tablet dùng Drawer khi dưới 1200px. Mobile ưu tiên một cột, nhóm nút xuống hàng, bảng cuộn trong vùng nội dung và modal có chiều cao theo viewport.
- Đã mở và kiểm tra form modal hoặc Drawer ở 320px trên 15 route. Đã thử đăng nhập, đăng xuất, quên mật khẩu, redirect guard, role teacher và priest, mở menu tài khoản bằng bàn phím, mở trợ giúp, bảng thông báo, đánh dấu đã đọc, thu gọn sidebar desktop và chuyển qua cả sáu màn hình Lộc Xuân.
- Đã thử tìm kiếm, phân trang, xem chi tiết, validation, tạo, sửa và xác nhận xóa kinh nguyện. Đối chiếu phương thức và payload khi tạo và sửa bằng phản hồi API kiểm thử. Đã thử lọc ảnh, chuyển ảnh khi trình chiếu, tải ảnh, mở chi tiết lịch, in A4, tải PDF, nhập danh sách Excel và tải ZIP ở trang chứng chỉ. Kiểm tra liên kết tra cứu QR và trở về từ trang 404.
- Trong 272 lượt quét, không có exception JavaScript làm hỏng render. Console còn các cảnh báo Ant Design, CKEditor và lỗi tải học viên có sẵn trước redesign.

- Kiểm tra riêng dropdown giáo xứ của `AdminManager` trên Chrome ở 1440px và 320px. Tìm được tên có dấu và không dấu, chọn giáo xứ lọc đúng nhân sự, mục Tất cả khôi phục danh sách và kết quả trống có thông báo.

### Hạng mục cần đối chiếu tiếp

- Môi trường Chrome dùng phản hồi API kiểm thử cục bộ. Chưa nghiệm thu trên backend thật các thao tác ghi dữ liệu, import/export/upload gắn với máy chủ, xác minh từ máy chủ, quyền dữ liệu theo tài khoản thật và các luồng Socket.IO đang hoạt động. Biến môi trường project trỏ tới backend từ xa.
- `StudentsPage` gọi `studentApi.getStudents` đã có ở baseline, còn wrapper hiện tại cung cấp `getAll`. Giao diện hiển thị lỗi tải rõ ràng. Việc sửa phối hợp giữa page và API thuộc phạm vi nghiệp vụ.
- `LessonQuestionManager` đã đổi giao diện tại source. Router chưa có đường dẫn liên kết tới component. Menu `/lessons` vẫn đi tới trang 404 theo cấu hình hiện tại.
- Dashboard có vòng tải lại dữ liệu đã có từ baseline do quan hệ phụ thuộc giữa `fetchDashboard` và `data`. QA giới hạn phản hồi lặp trong phiên kiểm thử để đo giao diện có dữ liệu.
