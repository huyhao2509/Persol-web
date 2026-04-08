document.addEventListener('DOMContentLoaded', () => {
    setupFilterControls();
    setupHeaderLinks();
    setupWishlistBadge();
    openCheckoutFromQuery();
});

function setupFilterControls() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.querySelector('.search-btn');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    const resetButton = document.getElementById('resetFiltersBtn');

    if (searchButton && searchInput) {
        searchButton.addEventListener('click', applyFilters);
        searchInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                applyFilters();
            }
        });
    }

    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (priceFilter) priceFilter.addEventListener('change', applyFilters);
    if (sortFilter) sortFilter.addEventListener('change', applyFilters);

    if (resetButton) {
        resetButton.addEventListener('click', () => {
            if (categoryFilter) categoryFilter.value = 'all';
            if (priceFilter) priceFilter.value = 'all';
            if (sortFilter) sortFilter.value = 'default';
            if (searchInput) searchInput.value = '';
            applyFilters();
        });
    }
}

function setupHeaderLinks() {
    const cartLink = document.querySelector('.cart-link');
    const wishlistLink = document.querySelector('.wishlist-link');

    if (cartLink) {
        cartLink.addEventListener('click', (event) => {
            event.preventDefault();
            openCart();
        });
    }

    if (wishlistLink) {
        wishlistLink.addEventListener('click', (event) => {
            event.preventDefault();
            openWishlist();
        });
    }
}

function setupWishlistBadge() {
    const badge = document.querySelector('.wishlist-badge');
    if (badge) {
        badge.textContent = String(wishlist.getCount());
    }

    wishlist.subscribe(() => {
        const currentBadge = document.querySelector('.wishlist-badge');
        if (currentBadge) {
            currentBadge.textContent = String(wishlist.getCount());
        }
    });
}

function openCheckoutFromQuery() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('checkout') !== '1') return;

    setTimeout(() => openCheckout(), 150);

    params.delete('checkout');
    const query = params.toString();
    const cleanUrl = query ? `${location.pathname}?${query}` : location.pathname;
    history.replaceState({}, '', cleanUrl);
}

class CartUI {
    constructor() {
        this.build();
    }

    build() {
        const html = `
        <div id="cartModal" class="modal" style="display:none;">
            <div class="modal-content modal-lg">
                <button class="modal-close" id="cartClose">&times;</button>
                <div class="modal-body"><h2>Gio hang cua ban</h2><div id="cartContent" class="cart-content"></div></div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
        const modal = document.getElementById('cartModal');
        document.getElementById('cartClose').addEventListener('click', () => this.close());
        modal.addEventListener('click', (e) => { if (e.target === modal) this.close(); });
    }

    open() {
        const el = document.getElementById('cartContent');
        if (!cart.items.length) {
            el.innerHTML = '<p class="empty-cart">Gio hang dang trong</p>';
        } else {
            el.innerHTML = this.buildCartHtml();
            this.bindCartActions(el);
        }

        document.getElementById('cartModal').style.display = 'flex';
        document.body.classList.add('modal-open');
    }

    buildCartHtml() {
        const itemsHtml = cart.items.map((item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <p class="price">${formatPrice(item.price)}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
                    <input class="qty-input" data-id="${item.id}" value="${item.quantity}" type="number" min="1">
                    <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
                    <button class="btn btn-danger btn-remove" data-id="${item.id}">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
                <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
            </div>
        `).join('');

        return `
            <div class="cart-items">${itemsHtml}</div>
            <div class="cart-summary">
                <div class="summary-row"><span>Tam tinh:</span><span>${formatPrice(cart.getTotal())}</span></div>
                <div class="summary-row"><span>Phi van chuyen:</span><span>30,000₫</span></div>
                <div class="summary-row total"><span>Tong cong:</span><span>${formatPrice(cart.getTotal() + 30000)}</span></div>
            </div>
            <div class="cart-actions">
                <button class="btn btn-secondary" id="closeCartBtn">Tiep tuc mua sam</button>
                <button class="btn btn-primary" id="goCheckoutBtn"><i class="fa-solid fa-credit-card"></i> Thanh toan</button>
            </div>
        `;
    }

    bindCartActions(container) {
        container.querySelectorAll('.qty-minus').forEach((button) => {
            button.addEventListener('click', () => {
                const id = button.dataset.id;
                const input = container.querySelector(`.qty-input[data-id="${id}"]`);
                cart.updateQuantity(id, (parseInt(input.value) || 1) - 1);
                this.open();
            });
        });

        container.querySelectorAll('.qty-plus').forEach((button) => {
            button.addEventListener('click', () => {
                const id = button.dataset.id;
                const input = container.querySelector(`.qty-input[data-id="${id}"]`);
                cart.updateQuantity(id, (parseInt(input.value) || 1) + 1);
                this.open();
            });
        });

        container.querySelectorAll('.qty-input').forEach((input) => {
            input.addEventListener('change', () => {
                cart.updateQuantity(input.dataset.id, input.value);
                this.open();
            });
        });

        container.querySelectorAll('.btn-remove').forEach((button) => {
            button.addEventListener('click', () => {
                cart.removeItem(button.dataset.id);
                this.open();
            });
        });

        document.getElementById('closeCartBtn').addEventListener('click', () => this.close());
        document.getElementById('goCheckoutBtn').addEventListener('click', () => openCheckout());
    }

    close() {
        document.getElementById('cartModal').style.display = 'none';
        document.body.classList.remove('modal-open');
    }
}

class WishlistUI {
    constructor() {
        this.build();
    }

    build() {
        const html = `
        <div id="wishlistModal" class="modal" style="display:none;">
            <div class="modal-content modal-lg">
                <button class="modal-close" id="wishlistClose">&times;</button>
                <div class="modal-body"><h2>Danh sach yeu thich</h2><div id="wishlistContent" class="wishlist-content"></div></div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
        const modal = document.getElementById('wishlistModal');
        document.getElementById('wishlistClose').addEventListener('click', () => this.close());
        modal.addEventListener('click', (e) => { if (e.target === modal) this.close(); });
    }

    open() {
        const content = document.getElementById('wishlistContent');
        const list = wishlist.getAll();
        if (!list.length) {
            content.innerHTML = '<p class="empty-wishlist">Danh sach yeu thich dang trong</p>';
        } else {
            content.innerHTML = this.buildWishlistHtml(list);
            this.bindWishlistActions(content);
        }

        document.getElementById('wishlistModal').style.display = 'flex';
        document.body.classList.add('modal-open');
    }

    buildWishlistHtml(list) {
        const itemsHtml = list.map((item) => `
            <div class="wishlist-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="wishlist-item-info">
                    <h4>${item.title}</h4>
                    <p class="price">${formatPrice(item.price)}</p>
                </div>
                <div class="wishlist-item-actions">
                    <button class="btn btn-small btn-primary add-from-wishlist" data-id="${item.id}">
                        <i class="fa-solid fa-cart-shopping"></i> Them vao gio
                    </button>
                    <button class="btn btn-small btn-danger remove-from-wishlist" data-id="${item.id}">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');

        return `<div class="wishlist-items">${itemsHtml}</div>`;
    }

    bindWishlistActions(container) {
        container.querySelectorAll('.add-from-wishlist').forEach((button) => {
            button.addEventListener('click', () => {
                const product = getProductById(button.dataset.id);
                if (product) {
                    cart.addItem(product, 1);
                }
            });
        });

        container.querySelectorAll('.remove-from-wishlist').forEach((button) => {
            button.addEventListener('click', () => {
                wishlist.removeItem(button.dataset.id);
                this.open();
            });
        });
    }

    close() {
        document.getElementById('wishlistModal').style.display = 'none';
        document.body.classList.remove('modal-open');
    }
}

let cartUI;
let wishlistUI;
document.addEventListener('DOMContentLoaded', () => {
    cartUI = new CartUI();
    wishlistUI = new WishlistUI();
});

function openCart() { if (cartUI) cartUI.open(); }
function closeCartModal() { if (cartUI) cartUI.close(); }
function openWishlist() { if (wishlistUI) wishlistUI.open(); }
