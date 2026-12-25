class CartUI {
    constructor() {
        this.dialog = createDialog('cartModal', 'Giỏ hàng',
            '<h2>Giỏ hàng của bạn</h2><div id="cartContent"></div>');
        this.content = document.getElementById('cartContent');

        cart.subscribe(() => this.render());
        this.content.addEventListener('click', (event) => this.handleClick(event));
        this.content.addEventListener('change', (event) => {
            cart.updateQuantity(event.target.dataset.id, event.target.value);
        });
    }

    open() {
        this.render();
        this.dialog.showModal();
    }

    render() {
        // Vẽ lại sẽ làm mất focus, nên trả focus về đúng nút vừa bấm.
        const { action, id } = document.activeElement?.dataset || {};
        this.content.innerHTML = cart.items.length
            ? this.buildCartHtml()
            : '<p class="empty-state">Giỏ hàng đang trống.</p>';

        if (action && this.dialog.open) {
            const sameButton = this.content.querySelector(`[data-action="${action}"][data-id="${id}"]:enabled`);
            (sameButton || this.dialog.querySelector('.modal-close')).focus();
        }
    }

    buildCartHtml() {
        const itemsHtml = cart.items.map((item) => `
            <li class="line-item">
                <img src="${item.image}" alt="">
                <div class="line-item-info">
                    <h3>${item.title}</h3>
                    <p>${formatPrice(item.price)}</p>
                </div>
                <div class="quantity">
                    <button type="button" data-action="minus" data-id="${item.id}" aria-label="Giảm số lượng" ${item.quantity === 1 ? 'disabled' : ''}>−</button>
                    <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" aria-label="Số lượng">
                    <button type="button" data-action="plus" data-id="${item.id}" aria-label="Tăng số lượng">+</button>
                </div>
                <p class="line-item-total">${formatPrice(item.price * item.quantity)}</p>
                <button type="button" class="btn-icon" data-action="remove" data-id="${item.id}" aria-label="Xóa ${item.title}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </li>`).join('');

        return `
            <ul class="line-items">${itemsHtml}</ul>
            ${buildTotalsHtml()}
            <div class="action-row action-row-end">
                <button type="button" class="btn btn-secondary" data-close>Tiếp tục mua sắm</button>
                <button type="button" class="btn btn-primary" data-action="checkout">Thanh toán</button>
            </div>`;
    }

    handleClick(event) {
        const button = event.target.closest('[data-action]');
        if (!button) return;

        const { action, id } = button.dataset;
        const item = cart.items.find((cartItem) => cartItem.id === Number(id));

        if (action === 'minus') cart.updateQuantity(id, item.quantity - 1);
        if (action === 'plus') cart.updateQuantity(id, item.quantity + 1);
        if (action === 'remove') cart.removeItem(id);
        if (action === 'checkout') {
            this.dialog.close();
            openCheckout();
        }
    }
}

class WishlistUI {
    constructor() {
        this.dialog = createDialog('wishlistModal', 'Danh sách yêu thích',
            '<h2>Danh sách yêu thích</h2><div id="wishlistContent"></div>');
        this.content = document.getElementById('wishlistContent');

        wishlist.subscribe(() => this.render());
        this.content.addEventListener('click', (event) => {
            const button = event.target.closest('.remove-from-wishlist');
            if (!button) return;
            wishlist.removeItem(button.dataset.id);
            this.dialog.querySelector('.modal-close').focus();
        });
    }

    open() {
        this.render();
        this.dialog.showModal();
    }

    render() {
        const itemsHtml = wishlist.getAll().map((item) => `
            <li class="line-item">
                <img src="${item.image}" alt="">
                <div class="line-item-info">
                    <h3><a href="product-detail.html?productId=${item.id}">${item.title}</a></h3>
                    <p>${formatPrice(item.price)}</p>
                </div>
                <button type="button" class="btn btn-secondary btn-add-to-cart" data-product-id="${item.id}">Thêm vào giỏ</button>
                <button type="button" class="btn-icon remove-from-wishlist" data-id="${item.id}" aria-label="Xóa ${item.title}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </li>`).join('');

        this.content.innerHTML = itemsHtml
            ? `<ul class="line-items">${itemsHtml}</ul>`
            : '<p class="empty-state">Chưa có sản phẩm yêu thích.</p>';
    }
}

function setupMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const header = document.querySelector('.header');

    function setOpen(isOpen) {
        header.classList.toggle('menu-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
    }

    toggle.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
    document.querySelector('.header__nav').addEventListener('click', (event) => {
        if (event.target.closest('a')) setOpen(false);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const cartUI = new CartUI();
    const wishlistUI = new WishlistUI();

    document.querySelector('.cart-link').addEventListener('click', () => cartUI.open());
    document.querySelector('.wishlist-link').addEventListener('click', () => wishlistUI.open());
    setupMobileMenu();
});
