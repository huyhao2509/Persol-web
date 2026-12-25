# Hướng dẫn sử dụng nhanh

Tài liệu này viết theo hướng dễ đọc, dễ làm theo, không rườm rà.
Mục tiêu là giúp bạn chạy dự án ổn định và biết chỉnh các phần quan trọng.

## 1) Chạy dự án

Cách đơn giản nhất:

1. Mở thư mục dự án trong VS Code.
2. Cài extension Live Server (nếu chưa có).
3. Mở file `index.html` rồi bấm Go Live.

Trang chi tiết sản phẩm dùng tham số `productId`:

- `product-detail.html?productId=1`

## 2) Cấu trúc chính của dự án

- `index.html`: Trang chính.
- `product-detail.html`: Trang chi tiết sản phẩm.
- `asset/css/main.css`: CSS nền dùng chung cho mọi trang.
- `asset/css/features.css`: CSS cho sản phẩm, bộ lọc, biểu mẫu, hộp thoại.
- `asset/css/product.css`: CSS riêng cho trang chi tiết.
- `asset/js/products.js`: Dữ liệu sản phẩm + hàm tiện ích.
- `asset/js/filter.js`: Render danh sách sản phẩm, tìm kiếm, lọc, sắp xếp.
- `asset/js/cart.js`: Logic giỏ hàng.
- `asset/js/wishlist.js`: Logic yêu thích.
- `asset/js/modal.js`: Hộp thoại dùng chung, thông báo, xem nhanh.
- `asset/js/checkout.js`: Luồng thanh toán.
- `asset/js/ui.js`: Giao diện giỏ hàng, yêu thích, menu di động.
- `asset/js/product-detail.js`: Logic trang chi tiết.

## 3) Thứ tự script cần giữ

Trong `index.html`, script nên được load theo thứ tự này để tránh lỗi phụ thuộc:

```html
<script src="asset/js/slider.js"></script>
<script src="asset/js/products.js"></script>
<script src="asset/js/cart.js"></script>
<script src="asset/js/wishlist.js"></script>
<script src="asset/js/modal.js"></script>
<script src="asset/js/filter.js"></script>
<script src="asset/js/contact.js"></script>
<script src="asset/js/checkout.js"></script>
<script src="asset/js/animations.js"></script>
<script src="asset/js/ui.js"></script>
```

Trang `product-detail.html` cũng cần giữ thứ tự: `products`, `cart`, `wishlist`, `modal`, `filter`, `checkout`, `animations`, `ui`, `product-detail`.

Nếu bạn đổi thứ tự, dễ gặp lỗi kiểu “hàm chưa được định nghĩa”.

## 4) Các tính năng hiện có

- Tìm kiếm sản phẩm.
- Lọc theo loại giá và sắp xếp.
- Xem nhanh sản phẩm bằng modal.
- Thêm vào giỏ hàng, chỉnh số lượng, xóa sản phẩm.
- Danh sách yêu thích.
- Thanh toán cơ bản bằng form.
- Form liên hệ.
- Trang chi tiết theo `productId`.

## 5) Dữ liệu được lưu ở đâu?

Dự án đang dùng Local Storage của trình duyệt:

- `cart`: Giỏ hàng.
- `wishlist`: Danh sách yêu thích.
- `orders`: Đơn hàng.

Muốn reset dữ liệu test nhanh, mở DevTools Console và chạy:

```javascript
localStorage.clear();
```

## 6) Chỉnh nội dung sản phẩm

Sửa trong file `asset/js/products.js`.

Mỗi sản phẩm gồm các trường cơ bản:

- `id`
- `title`
- `price`
- `image`
- `category`
- `description`
- `rating`
- `reviews`

Lưu ý:

- `id` không được trùng.
- `image` nên dùng đúng đường dẫn trong thư mục `asset/img`.

## 7) Những lỗi hay gặp

### Không hiện sản phẩm

- Kiểm tra `asset/js/products.js` có load không.
- Kiểm tra console có báo lỗi JS không.

### Nút giỏ hàng / yêu thích bấm không chạy

- Thường do load sai thứ tự script.
- Kiểm tra lại danh sách script ở mục 3.

### Mở trang chi tiết nhưng không thấy dữ liệu

- URL phải có `productId`, ví dụ: `product-detail.html?productId=2`.
- Kiểm tra `id` đó có tồn tại trong `products.js` không.

## 8) Gợi ý khi deploy Vercel

Với dự án tĩnh HTML/CSS/JS, bạn không cần cấu hình phức tạp:

- Chỉ cần push lên nhánh đã kết nối với Vercel.
- Vercel sẽ tự build/deploy.
- Nếu cập nhật không thấy ngay, thử hard refresh (`Ctrl + F5`).

## 9) Ghi chú ngắn

- Tài liệu này ưu tiên dễ hiểu cho người mới.
- Nếu bạn muốn, có thể tách thêm một bản “Checklist vận hành” chỉ 1 trang để team dùng hằng ngày.
