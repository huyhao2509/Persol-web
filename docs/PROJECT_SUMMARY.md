# Tóm tắt dự án (đọc nhanh)

## Dự án này là gì?

Đây là website bán kính mắt viết bằng:

- HTML
- CSS
- JavaScript thuần (không dùng framework)

Mục tiêu chính là dễ học, dễ sửa, dễ mở rộng.

## Chạy dự án trong 1 phút

1. Mở thư mục dự án bằng VS Code.
2. Mở `index.html`.
3. Chạy bằng Live Server.
4. Muốn vào trang chi tiết thì dùng URL: `product-detail.html?productId=1`.

## Tính năng đã có

- Tìm kiếm sản phẩm.
- Lọc theo loại, theo khoảng giá.
- Sắp xếp sản phẩm.
- Xem nhanh sản phẩm bằng modal.
- Thêm vào giỏ hàng.
- Danh sách yêu thích.
- Thanh toán cơ bản (dùng localStorage).
- Form liên hệ.
- Trang chi tiết theo `productId`.

## Dữ liệu lưu ở đâu?

Dữ liệu người dùng hiện lưu trên trình duyệt:

- `cart`: giỏ hàng
- `wishlist`: yêu thích
- `orders`: đơn hàng

Nếu cần reset dữ liệu test:

```javascript
localStorage.clear();
```

## Cấu trúc chính

- `index.html`: Trang chính.
- `product-detail.html`: Trang chi tiết.
- `asset/css/main.css`: CSS nền dùng chung cho mọi trang.
- `asset/css/features.css`: CSS cho sản phẩm, bộ lọc, biểu mẫu, hộp thoại.
- `asset/css/product.css`: CSS riêng trang chi tiết.
- `asset/js/products.js`: Dữ liệu sản phẩm.
- `asset/js/filter.js`: Render + tìm kiếm/lọc/sắp xếp.
- `asset/js/cart.js`: Giỏ hàng.
- `asset/js/wishlist.js`: Yêu thích.
- `asset/js/modal.js`: Hộp thoại dùng chung, thông báo, xem nhanh.
- `asset/js/checkout.js`: Luồng thanh toán.
- `asset/js/ui.js`: Giao diện giỏ hàng, yêu thích, menu di động.
- `asset/js/product-detail.js`: Logic trang chi tiết.

## Lưu ý để tránh lỗi

- Đừng đổi bừa thứ tự script trong `index.html`.
- Khi sửa dữ liệu sản phẩm, nhớ giữ `id` không trùng nhau.
- Nếu sửa ảnh, kiểm tra lại đường dẫn trong `asset/img`.

## Hướng mở rộng gợi ý

- Thêm phân trang sản phẩm.
- Thêm trang lịch sử đơn hàng.
- Tách dữ liệu sản phẩm ra file JSON riêng.
- Bổ sung phần đăng nhập/đăng ký.

---

Nếu bạn mới vào dự án, chỉ cần đọc file này + `SETUP_GUIDE.md` là đủ để làm việc.
