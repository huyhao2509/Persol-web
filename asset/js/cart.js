const SHIPPING_FEE = 30000;

function readStoredList(key) {
    try {
        const list = JSON.parse(localStorage.getItem(key));
        return Array.isArray(list) ? list : [];
    } catch {
        return [];
    }
}

class Cart {
    constructor() {
        this.items = this.load();
        this.listeners = [];
    }

    // Lấy lại tên, giá, ảnh từ products để giỏ cũ không giữ dữ liệu lỗi thời.
    load() {
        return readStoredList('cart').flatMap((item) => {
            const product = getProductById(item?.id);
            return product ? [this.createItem(product, item.quantity)] : [];
        });
    }

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.listeners.forEach((cb) => cb(this.items));
    }

    createItem(product, quantity) {
        return {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: Math.max(1, parseInt(quantity, 10) || 1)
        };
    }

    addItem(product) {
        const existingItem = this.items.find((item) => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push(this.createItem(product, 1));
        }

        this.save();
    }

    removeItem(productId) {
        const parsedId = parseInt(productId, 10);
        this.items = this.items.filter((item) => item.id !== parsedId);
        this.save();
    }

    updateQuantity(productId, quantity) {
        const parsedId = parseInt(productId, 10);
        const existingItem = this.items.find((item) => item.id === parsedId);

        if (existingItem) {
            existingItem.quantity = Math.max(1, parseInt(quantity, 10) || 1);
            this.save();
        }
    }

    clear() {
        this.items = [];
        this.save();
    }

    getItemCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }

    subscribe(cb) {
        this.listeners.push(cb);
    }
}

const cart = new Cart();

function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (!badge) return;
    const count = cart.getItemCount();
    badge.textContent = String(count);
    badge.hidden = count === 0;
}

cart.subscribe(updateCartBadge);
document.addEventListener('DOMContentLoaded', updateCartBadge);

// Dùng chung cho mọi nút "Thêm vào giỏ": thẻ sản phẩm, xem nhanh, yêu thích, trang chi tiết.
document.addEventListener('click', (event) => {
    const button = event.target.closest('.btn-add-to-cart');
    const product = button && getProductById(button.dataset.productId);
    if (!product) return;

    cart.addItem(product);
    showToast('Đã thêm vào giỏ hàng');
});
