class Wishlist {
    constructor() {
        this.items = this.load();
        this.listeners = [];
    }

    load() {
        const raw = localStorage.getItem('wishlist');
        return raw ? JSON.parse(raw) : [];
    }

    save() {
        localStorage.setItem('wishlist', JSON.stringify(this.items));
        this.listeners.forEach((cb) => cb(this.items));
    }

    addItem(product) {
        const productId = parseInt(product.id);
        const alreadyExists = this.items.some((item) => item.id === productId);
        if (alreadyExists) return false;

        this.items.push({
            id: productId,
            title: product.title,
            price: product.price,
            image: product.image
        });

        this.save();
        return true;
    }

    removeItem(productId) {
        const parsedId = parseInt(productId);
        this.items = this.items.filter((item) => item.id !== parsedId);
        this.save();
    }

    isInWishlist(productId) {
        const parsedId = parseInt(productId);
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
        const productId = parseInt(btn.dataset.productId);
        const isActive = wishlist.isInWishlist(productId);

        btn.classList.toggle('active', isActive);
        btn.innerHTML = isActive
            ? '<i class="fa-solid fa-heart"></i>'
            : '<i class="fa-regular fa-heart"></i>';
    });
}

wishlist.subscribe(updateWishlistButtons);
document.addEventListener('DOMContentLoaded', updateWishlistButtons);
