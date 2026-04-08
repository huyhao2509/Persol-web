class Cart {
    constructor() {
        this.items = this.load();
        this.listeners = [];
    }

    load() {
        const raw = localStorage.getItem('cart');
        return raw ? JSON.parse(raw) : [];
    }

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.listeners.forEach((cb) => cb(this.items));
    }

    addItem(product, quantity = 1) {
        const productId = parseInt(product.id);
        const safeQuantity = Math.max(1, parseInt(quantity) || 1);
        const existingItem = this.items.find((item) => item.id === productId);

        if (existingItem) {
            existingItem.quantity += safeQuantity;
        } else {
            this.items.push({
                id: productId,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: safeQuantity
            });
        }

        this.save();
    }

    removeItem(productId) {
        const parsedId = parseInt(productId);
        this.items = this.items.filter((item) => item.id !== parsedId);
        this.save();
    }

    updateQuantity(productId, quantity) {
        const parsedId = parseInt(productId);
        const safeQuantity = Math.max(1, parseInt(quantity) || 1);
        const existingItem = this.items.find((item) => item.id === parsedId);

        if (existingItem) {
            existingItem.quantity = safeQuantity;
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
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
}

cart.subscribe(updateCartBadge);
document.addEventListener('DOMContentLoaded', updateCartBadge);
