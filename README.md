# Persol-web

Website bán kính mắt viết bằng HTML, CSS, JavaScript thuần.

## Cấu trúc hiện tại

```text
Persol-web/
  index.html
  product-detail.html
  README.md
  asset/
    css/
      main.css
      features.css
      product.css
    js/
      slider.js
      products.js
      cart.js
      wishlist.js
      modal.js
      filter.js
      contact.js
      checkout.js
      animations.js
      ui.js
      product-detail.js
    img/
  tests/
    logic.test.js
  docs/
    PROJECT_SUMMARY.md
    SETUP_GUIDE.md
```

## Chạy dự án

1. Mở thư mục dự án trong VS Code.
2. Dùng Live Server mở `index.html`.
3. Trang chi tiết mở theo mẫu: `product-detail.html?productId=1`.

## Tính năng chính

- Tìm kiếm, lọc, sắp xếp sản phẩm.
- Modal xem nhanh sản phẩm.
- Giỏ hàng và danh sách yêu thích.
- Thanh toán cơ bản.
- Form liên hệ (mở ứng dụng email của khách).
- Trang chi tiết theo `productId`.

## Kiểm tra logic

```bash
node --test
```

## Ghi chú

- Toàn bộ script đặt trong `asset/js`.
- CSS chính nằm ở `asset/css`.
- Hướng dẫn chi tiết xem thêm tại `docs/SETUP_GUIDE.md`.
- Ảnh banner `asset/img/hero-1..4.webp` lấy từ Pexels (ảnh số 8453027, 13729108, 10837794, 11531409), theo [giấy phép Pexels](https://www.pexels.com/license/).
