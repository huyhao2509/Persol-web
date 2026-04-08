# HƯỚNG DẪN SỬ DỤNG & TÍCH HỢP

## 📖 Giới thiệu chung

Dự án Your Eyes đã được phát triển thêm 7 tính năng chính với vanilla JavaScript:

1. **Giỏ hàng** - Quản lý sản phẩm mà khách hàng muốn mua
2. **Yêu thích** - Lưu các sản phẩm yêu thích
3. **Tìm kiếm & Lọc** - Tìm sản phẩm dễ dàng
4. **Modal sản phẩm** - Xem chi tiết sản phẩm
5. **Form liên hệ** - Liên hệ với cửa hàng
6. **Thanh toán** - Mua hàng
7. **Animation** - Hiệu ứng mượt mà

---

## 🔌 Cách kết nối các tính năng

### Bước 1: Thêm CSS
Đảm bảo file `features.css` được import trong `<head>` của HTML:
```html
<link rel="stylesheet" href="asset/css/features.css">
```

### Bước 2: Thêm Scripts theo thứ tự
```html
<!-- Dữ liệu sản phẩm (phải đầu tiên) -->
<script src="js/products.js"></script>

<!-- Giỏ hàng & Yêu thích -->
<script src="js/cart.js"></script>
<script src="js/wishlist.js"></script>

<!-- Modal & Filter -->
<script src="js/modal.js"></script>
<script src="js/filter.js"></script>

<!-- Form & Checkout -->
<script src="js/contact.js"></script>
<script src="js/checkout.js"></script>

<!-- Animation & UI (phải cuối cùng) -->
<script src="js/animations.js"></script>
<script src="js/ui.js"></script>

<!-- Script slider có sẵn -->
<script src="index.js"></script>
```

### Bước 3: Thêm HTML Elements

#### Trong Header - Thêm badge cho Cart
```html
<a href="#" class="cart-link" title="Giỏ hàng">
    <i class="fa-solid fa-cart-shopping"></i>
    <span class="cart-badge">0</span>
</a>
```

#### Trong Header - Thêm badge cho Wishlist
```html
<a href="#" class="wishlist-link" title="Yêu thích">
    <i class="fa-regular fa-heart"></i>
    <span class="wishlist-badge">0</span>
</a>
```

#### Trong Header - Thêm Search Box
```html
<div class="search-box">
    <input type="text" id="searchInput" class="search-input" placeholder="Tìm kiếm...">
    <button class="search-btn"><i class="fa-solid fa-magnifying-glass"></i></button>
</div>
```

#### Thêm Filters trước danh sách sản phẩm
```html
<div class="filters-section">
    <div class="filter-group">
        <label for="categoryFilter">Loại sản phẩm:</label>
        <select id="categoryFilter" class="filter-select">
            <option value="all">Tất cả</option>
            <option value="basic">Cơ bản</option>
            <option value="standard">Tiêu chuẩn</option>
            <option value="premium">Premium</option>
            <option value="ultra-premium">Ultra Premium</option>
        </select>
    </div>
</div>
```

---

## 💻 Ví dụ sử dụng trong code

### 1. Lấy thông tin sản phẩm
```javascript
// Lấy sản phẩm theo ID
const product = getProductById(1);
console.log(product.title);  // "Tròng kính phân cực Chemi PolarCoat"

// Lấy tất cả sản phẩm
console.log(products);  // Array của 12 sản phẩm

// Format giá
console.log(formatPrice(6930000));  // "6,930,000₫"
```

### 2. Quản lý Giỏ hàng
```javascript
// Thêm vào giỏ
const product = getProductById(1);
cart.addItem(product, 2);  // Thêm 2 cái sản phẩm 1

// Lấy số lượng
console.log(cart.getItemCount());  // 2

// Lấy tổng tiền
console.log(cart.getTotal());  // 13860000

// Xóa khỏi giỏ
cart.removeItem(1);

// Xóa tất cả
cart.clear();

// Lắng nghe thay đổi
cart.subscribe((items) => {
    console.log('Giỏ thay đổi:', items);
});
```

### 3. Quản lý Yêu thích
```javascript
// Thêm yêu thích
const product = getProductById(1);
wishlist.addItem(product);

// Kiểm tra có trong yêu thích không
if (wishlist.isInWishlist(1)) {
    console.log('Sản phẩm 1 đã được yêu thích');
}

// Xóa khỏi yêu thích
wishlist.removeItem(1);

// Lấy tất cả
console.log(wishlist.getAll());

// Đếm số lượng
console.log(wishlist.getCount());
```

### 4. Tìm kiếm & Lọc
```javascript
// Tìm kiếm
productFilter.search('phi cầu');

// Lọc theo danh mục
productFilter.filterByCategory('premium');

// Lọc theo giá (từ 1 đến 5 triệu)
productFilter.filterByPrice(1000000, 5000000);

// Sắp xếp
productFilter.sortBy('price-low');      // Giá tăng dần
productFilter.sortBy('price-high');     // Giá giảm dần
productFilter.sortBy('rating');         // Đánh giá cao
productFilter.sortBy('new');            // Mới nhất

// Lấy kết quả
const filtered = productFilter.getFiltered();

// Reset
productFilter.resetFilters();

// Lắng nghe sự kiện lọc
window.addEventListener('productsFiltered', (e) => {
    console.log('Sản phẩm đã lọc:', e.detail.products);
});
```

### 5. Mở Modal sản phẩm
```javascript
// productModal được tạo tự động
// Mở modal sản phẩm
productModal.open(1);  // Mở sản phẩm có ID 1

// Đóng modal
productModal.close();
```

### 6. Thanh toán
```javascript
// Tạo đơn hàng
const customerInfo = {
    fullName: 'Nguyễn Văn A',
    email: 'email@example.com',
    phone: '0123456789',
    address: '123 Đường ABC',
    note: 'Giao hàng buổi sáng',
    paymentMethod: 'cod'
};

const order = checkout.createOrder(customerInfo);
console.log(order.id);  // "ORD-1234567890"

// Lấy tất cả đơn hàng
const orders = checkout.getOrders();

// Lấy đơn hàng theo ID
const order = checkout.getOrderById('ORD-1234567890');
```

### 7. Hiệu ứng
```javascript
// Pulse cart badge
pulseCartBadge();

// Thông báo
showQuickNotification('Thêm thành công!');
```

---

## 🎯 Workflow Típico

### Một khách hàng mua hàng:

1. **Trang chủ tải**
   - Sản phẩm được render từ `products.js`
   - Modal được tạo
   - Event listeners được attach

2. **Khách tìm kiếm**
   - Nhập từ khóa vào search box
   - `filter.js` xử lý tìm kiếm
   - Sản phẩm render lại

3. **Khách click "Xem chi tiết"**
   - `modal.js` mở modal
   - Hiển thị thông tin sản phẩm

4. **Khách "Thêm vào giỏ"**
   - `cart.js` thêm sản phẩm
   - Badge cart cập nhật
   - Thông báo hiển thị

5. **Khách click icon Giỏ**
   - `ui.js` mở CartUI
   - Hiển thị danh sách sản phẩm trong giỏ

6. **Khách "Thanh toán"**
   - `ui.js` mở CheckoutUI
   - Khách nhập thông tin
   - `checkout.js` tạo đơn hàng

7. **Đơn hàng được tạo thành công**
   - Thông báo "Đặt hàng thành công"
   - Dữ liệu lưu vào localStorage

---

## 🔄 Luồng Dữ liệu

```
products.js (Dữ liệu)
    ↓
filter.js (Lọc dữ liệu)
    ↓
render products (HTML)
    ↓
modal.js (Modal chi tiết)
    ↓
cart.js (Thêm vào giỏ)
    ↓
checkout.js (Thanh toán)
    ↓
localStorage (Lưu lại)
```

---

## 🎨 Tùy chỉnh Giao diện

### Thay đổi màu chủ đề

Tìm và thay đổi trong `features.css`:

```css
/* Màu chính */
.btn-primary {
    background-color: #333;  /* Thay đổi */
}

/* Màu delete/danger */
.btn-danger {
    background-color: #d32f2f;  /* Thay đổi */
}

/* Màu giá */
.product-price h3,
.cart-item-total {
    color: #d32f2f;  /* Thay đổi */
}
```

### Thêm ảnh mới cho sản phẩm

1. Thêm ảnh vào `asset/img/`
2. Cập nhật `js/products.js`:
```javascript
{
    id: 13,
    image: './asset/img/your-new-image.jpg'  // Đường dẫn ảnh
}
```

---

## ⚠️ Lưu ý Quan trọng

1. **Thứ tự Script**: Phải load `products.js` trước các file khác
2. **localStorage**: Dữ liệu được lưu, nhưng xóa nó sẽ xóa cả giỏ, yêu thích và đơn hàng
3. **CORS**: Nếu chạy qua `file://`, một số tính năng có thể bị hạn chế
4. **Browser Support**: Tất cả tính năng hoạt động trên các trình duyệt hiện đại

---

## 🐛 Khắc phục Sự cố

### Sản phẩm không hiển thị
- Kiểm tra xem `products.js` có được load không
- Mở DevTools và kiểm tra `console` có lỗi không

### Giỏ hàng không lưu
- Kiểm tra localStorage: Mở DevTools → Application → LocalStorage
- Xóa cache trình duyệt

### Modal không mở
- Kiểm tra xem `modal.js` có được load không
- Kiểm tra CSS `features.css` có được load không

### Animation không hoạt động
- Kiểm tra xem `animations.js` có được load không

---

## 📞 Support

Nếu gặp vấn đề, kiểm tra:
1. Bảng điều khiển trình duyệt (Console)
2. Tất cả các file JS đã được load
3. CSS file được link đúng
4. Không có xung đột CSS/JS

---

**Happy Coding! 🚀**
