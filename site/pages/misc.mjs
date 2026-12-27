import { page, img, down, arrow, crumbs, SITE, V, DL } from '../layout.mjs';

const apk = `/mobile/KitSolid-Mobile-${V.mobile}.apk`;
const pc = `/mobile/KitSolid-Mobile-PC-${V.mobile}.zip`;

export const mobile = () => page({
  url: '/mobile/', key: 'mobile', title: 'KitSolid Mobile: điều khiển SOLIDWORKS từ điện thoại',
  desc: 'KitSolid Mobile 0.8 biến điện thoại Android thành màn hình điều khiển KitSolid V9 và SOLIDWORKS trên PC. Ghép nối bằng QR qua Wi-Fi, USB hoặc Tailscale.',
  css: ['mobile'],
  ld: [
    crumbs([['Trang chủ', '/'], ['Mobile', '/mobile/']]),
    { '@type': 'SoftwareApplication', name: 'KitSolid Mobile', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Android 7 trở lên', softwareVersion: V.mobile, url: `${SITE}/mobile/`, downloadUrl: SITE + apk, inLanguage: 'vi', publisher: { '@id': `${SITE}/#org` } },
  ],
  body: `<div class="mb">
<section class="mb-hero"><div>
<h1>Điều khiển SOLIDWORKS từ điện thoại</h1>
<p class="lead">KitSolid Mobile chiếu cửa sổ KitSolid V9 hoặc SOLIDWORKS từ PC lên điện thoại Android. Bạn xoay mô hình, đo chi tiết và ghi kích thước ngay tại máy gia công.</p>
<p class="cta"><a class="btn" href="${apk}">Tải APK ${V.mobile} ${down}</a><a class="btn ghost" href="${pc}">Bộ kết nối cho PC ${down}</a></p>
<p class="note">Bản thử nghiệm. APK 230 KB, Android 7 trở lên. Bộ kết nối PC 21,9 MB, Windows 10 hoặc 11 64-bit, chưa có chữ ký số. <a href="/mobile/SHA256SUMS.txt">Mã SHA-256</a></p>
</div><figure>${img('/assets/img/mobile.webp', 'Màn hình KitSolid Mobile với năm cách kết nối: Wi-Fi, USB, điểm phát sóng, Tailscale, Ethernet', 'fetchpriority="high"')}</figure></section>
<section><h2>Ghép nối lần đầu</h2>
<ol class="mb-steps">
<li><h3>Mở trên Windows</h3><p>Giải nén toàn bộ tệp ZIP. Mở <b class="ui">KitSolid-Mobile-PC.exe</b>, chọn địa chỉ mạng của máy tính và bấm <b class="ui">Bật kết nối</b>.</p></li>
<li><h3>Quét QR bằng điện thoại</h3><p>Cài APK, mở KitSolid Mobile và quét QR trên PC. Cũng có thể nhập địa chỉ IPv4 và mã trong vòng 5 phút.</p></li>
<li><h3>Chọn ứng dụng</h3><p>Giữ PC mở khóa. Xoay ngang điện thoại, nhấn <b class="ui">Thêm</b> để chọn KitSolid hoặc SOLIDWORKS. Dùng xong, chọn <b class="ui">Thêm</b> rồi <b class="ui">Ngắt kết nối</b>.</p></li>
</ol>
<p class="note">Đang dùng bản cũ thì cập nhật cả hai phía lên ${V.mobile}. Máy tính cần có <a href="/#tai-ve">KitSolid Desktop V9</a> và SOLIDWORKS.</p></section>
<section><h2>Thao tác trên màn hình</h2>
<table class="gest"><thead><tr><th scope="col">Muốn</th><th scope="col">Làm trên điện thoại</th></tr></thead><tbody>
<tr><th scope="row">Bấm chuột trái</th><td>Chạm một ngón. Chạm hai lần để mở</td></tr>
<tr><th scope="row">Kéo chuột</th><td>Giữ và kéo một ngón</td></tr>
<tr><th scope="row">Bấm chuột phải</th><td>Nhấn Phải rồi chạm một lần</td></tr>
<tr><th scope="row">Phóng to vùng xem</th><td>Tách hai ngón. Nhấn Vừa để xem lại cả cửa sổ</td></tr>
<tr><th scope="row">Xoay mô hình</th><td>Nhấn Giữa rồi kéo</td></tr>
<tr><th scope="row">Lăn chuột</th><td>Nhấn Cuộn rồi vuốt dọc</td></tr>
</tbody></table></section>
<section class="mb-net"><h2>Chọn cách kết nối</h2><div>
<details open><summary>Wi-Fi hoặc Ethernet</summary><p>Dùng cùng mạng nội bộ và chọn địa chỉ Wi-Fi hoặc Ethernet trên PC. Mạng dành cho khách có thể chặn các thiết bị nhìn thấy nhau.</p></details>
<details><summary>USB hoặc điểm phát sóng</summary><p>Cắm cáp dữ liệu và bật chia sẻ Internet qua USB trên Android, hoặc cho PC vào điểm phát sóng của điện thoại. Bấm Tìm lại mạng trên PC và chọn địa chỉ mới. <a href="https://support.google.com/android/answer/9059108?hl=vi" rel="noopener">Hướng dẫn của Android</a></p></details>
<details><summary>4G, 5G qua Tailscale</summary><p>Cài <a href="https://tailscale.com/download" rel="noopener">Tailscale</a> trên cả hai thiết bị, vào cùng mạng riêng và chọn địa chỉ Tailscale của PC. Ghép nối trước khi rời máy. Không mở cổng điều khiển ra Internet.</p></details>
<details><summary>An toàn khi dùng</summary><p>Người cầm điện thoại có thể mở, sửa và lưu tệp trên PC, nên chỉ ghép với thiết bị tin cậy. Mỗi phiên cần mã mới và tự dừng sau 15 phút không thao tác. Camera chỉ dùng để quét QR.</p></details>
<details><summary>Giới hạn của bản thử nghiệm</summary><p>Một số hộp thoại và lệnh phụ thuộc phiên bản SOLIDWORKS, quyền truy cập và tài liệu đang mở. Bản này chưa được kiểm thử đầy đủ trên mọi điện thoại và mọi kiểu kết nối. Hãy thử trên bản sao trước.</p></details>
</div></section>
</div>`,
});

export const notFound = () => page({
  url: '/404', title: 'Không tìm thấy trang', desc: 'Trang bạn tìm không còn ở địa chỉ này.', noindex: true,
  body: `<section class="lost"><h1>Trang này không còn ở đây</h1><p class="lead">Website vừa được sắp xếp lại nên một số địa chỉ đã đổi.</p><p class="cta"><a class="btn" href="/huong-dan">Mở hướng dẫn ${arrow}</a><a class="btn ghost" href="/">Về trang chủ</a></p></section>`,
});

// Địa chỉ cũ. Vercel đã chuyển hướng bằng vercel.json, tệp này dự phòng cho nơi khác.
export const stub = (to) => `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>KitSolid</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0;url=${SITE}${to}"></head><body><a href="${SITE}${to}">Trang đã chuyển sang địa chỉ mới</a></body></html>\n`;
export { DL };
