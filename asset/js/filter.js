function renderProducts(productList = products) {
    const container = document.querySelector('.section-list-product');
    if (!container) return;

    if (!productList.length) {
        container.innerHTML = '<p class="no-results">Khong tim thay san pham phu hop</p>';
        return;
    }

    container.innerHTML = productList.map(buildProductCardHtml).join('');
    bindProductEvents();
    updateWishlistButtons();
}

function buildProductCardHtml(product) {
    return `
    <div class="product" data-product-id="${product.id}">
        <div class="product-image-wrapper">
            <a href="product-detail.html?productId=${product.id}" class="product-detail-link">
                <img src="${product.image}" alt="${product.title}">
            </a>
            <div class="product-overlay">
                <button class="btn btn-primary btn-view-detail" data-product-id="${product.id}">
                    <i class="fa-solid fa-eye"></i> Xem chi tiet
                </button>
            </div>
        </div>
        <div class="product-info">
            <p class="product-type-badge">${getCategoryLabel(product.category)}</p>
            <h3 class="product-title">
                <a href="product-detail.html?productId=${product.id}" class="product-detail-link">${product.title}</a>
            </h3>
            <div class="product-rating-small">
                <i class="fa-solid fa-star"></i>
                <span>${product.rating}</span>
                <span class="review-count">(${product.reviews})</span>
            </div>
            <p class="product-price">${formatPrice(product.price)}</p>
            <div class="product-actions-small">
                <button class="btn btn-small btn-wishlist" data-product-id="${product.id}">
                    <i class="fa-regular fa-heart"></i>
                </button>
                <button class="btn btn-small btn-add-to-cart-quick" data-product-id="${product.id}">
                    <i class="fa-solid fa-cart-shopping"></i>
                </button>
            </div>
        </div>
    </div>`;
}

function bindProductEvents() {
    bindViewDetailButtons();
    bindQuickAddCartButtons();
    bindWishlistButtons();
}

function bindViewDetailButtons() {
    document.querySelectorAll('.btn-view-detail').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();

            const productId = button.dataset.productId;
            if (productModal) {
                productModal.open(productId);
            }
        });
    });
}

function bindQuickAddCartButtons() {
    document.querySelectorAll('.btn-add-to-cart-quick').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();

            const productId = button.dataset.productId;
            const product = getProductById(productId);
            if (product) {
                cart.addItem(product, 1);
            }
        });
    });
}

function bindWishlistButtons() {
    document.querySelectorAll('.btn-wishlist').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();

            const productId = button.dataset.productId;
            const product = getProductById(productId);
            if (!product) return;

            if (wishlist.isInWishlist(productId)) {
                wishlist.removeItem(productId);
            } else {
                wishlist.addItem(product);
            }

            updateWishlistButtons();
        });
    });
}

function getFilterState() {
    const category = document.getElementById('categoryFilter')?.value || 'all';
    const priceRange = document.getElementById('priceFilter')?.value || 'all';
    const sortBy = document.getElementById('sortFilter')?.value || 'default';
    const query = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();

    return { category, priceRange, sortBy, query };
}

function applyFilters() {
    const state = getFilterState();
    let filteredProducts = [...products];

    filteredProducts = filterByCategory(filteredProducts, state.category);
    filteredProducts = filterByPrice(filteredProducts, state.priceRange);
    filteredProducts = filterBySearch(filteredProducts, state.query);
    filteredProducts = sortProducts(filteredProducts, state.sortBy);

    renderProducts(filteredProducts);
}

function filterByCategory(productList, category) {
    if (category === 'all') return productList;
    return productList.filter((product) => product.category === category);
}

function filterByPrice(productList, priceRange) {
    if (priceRange === 'all') return productList;

    const [minRaw, maxRaw] = priceRange.split('-');
    const min = Number(minRaw || 0);
    const max = Number(maxRaw || Number.MAX_SAFE_INTEGER);

    return productList.filter((product) => product.price >= min && product.price <= max);
}

function filterBySearch(productList, query) {
    if (!query) return productList;

    return productList.filter((product) => (
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    ));
}

function sortProducts(productList, sortBy) {
    const cloned = [...productList];

    if (sortBy === 'price-low') cloned.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') cloned.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') cloned.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'new') cloned.sort((a, b) => b.id - a.id);

    return cloned;
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
});
