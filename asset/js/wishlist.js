class Wishlist {
    constructor() {
        this.items = this.load();
        this.listeners = [];
    }

    load() {
        return readStoredList('wishlist').flatMap((item) => {
            const product = getProductById(item?.id);
            return product ? [this.createItem(product)] : [];
        });
    }

    save() {
        localStorage.setItem('wishlist', JSON.stringify(this.items));
        this.listeners.forEach((cb) => cb(this.items));
    }

    createItem(product) {
        return {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image
        };
    }

    // Trả về true nếu sản phẩm vừa được thêm, false nếu vừa bị xóa.
    toggle(product) {
        if (this.isInWishlist(product.id)) {
            this.removeItem(product.id);
            return false;
        }

        this.items.push(this.createItem(product));
        this.save();
        return true;
    }

    removeItem(productId) {
        const parsedId = parseInt(productId, 10);
        this.items = this.items.filter((item) => item.id !== parsedId);
        this.save();
    }

    isInWishlist(productId) {
        const parsedId = parseInt(productId, 10);
        return this.items.some((item) => item.id === parsedId);
    }

    getAll() {
        return this.items;
    }

    getCount() {
        return this.items.length;
    }

    subscribe(cb) {
        this.listeners.push(cb);
    }
}

const wishlist = new Wishlist();

function updateWishlistButtons() {
    document.querySelectorAll('.btn-wishlist').forEach((btn) => {
        const isActive = wishlist.isInWishlist(btn.dataset.productId);

        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
        btn.innerHTML = `<i class="${isActive ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
    });
}

function updateWishlistBadge() {
    const badge = document.querySelector('.wishlist-badge');
    if (!badge) return;
    badge.textContent = String(wishlist.getCount());
    badge.hidden = wishlist.getCount() === 0;
}

wishlist.subscribe(updateWishlistButtons);
wishlist.subscribe(updateWishlistBadge);
document.addEventListener('DOMContentLoaded', () => {
    updateWishlistButtons();
    updateWishlistBadge();
});

document.addEventListener('click', (event) => {
    const button = event.target.closest('.btn-wishlist');
    const product = button && getProductById(button.dataset.productId);
    if (!product) return;

    const added = wishlist.toggle(product);
    showToast(added ? 'Đã thêm vào yêu thích' : 'Đã bỏ khỏi yêu thích');
});
