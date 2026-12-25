function renderProducts(productList = products) {
    const container = document.querySelector('.section-list-product');
    if (!container) return;

    container.innerHTML = productList.length
        ? productList.map(buildProductCardHtml).join('')
        : '<p class="empty-state">Không tìm thấy sản phẩm phù hợp. Thử đổi từ khóa hoặc xóa bộ lọc.</p>';
    updateWishlistButtons();
}

function buildProductCardHtml(product) {
    const detailUrl = `product-detail.html?productId=${product.id}`;

    return `
    <article class="product">
        <div class="product-media">
            <a href="${detailUrl}" tabindex="-1" aria-hidden="true">
                <img src="${product.image}" alt="" width="900" height="900" loading="lazy">
            </a>
            <button type="button" class="btn-wishlist" data-product-id="${product.id}" aria-label="Yêu thích ${product.title}"></button>
            <button type="button" class="btn-quick-view" data-product-id="${product.id}" aria-label="Xem nhanh ${product.title}">Xem nhanh</button>
        </div>
        <div class="product-body">
            <p class="product-category">${getCategoryLabel(product.category)}</p>
            <h3 class="product-title"><a href="${detailUrl}">${product.title}</a></h3>
            <p class="product-rating">
                <i class="fa-solid fa-star" aria-hidden="true"></i>
                ${product.rating.toLocaleString('vi-VN', { minimumFractionDigits: 1 })}
                <span>(${product.reviews} đánh giá)</span>
            </p>
            <div class="product-buy">
                <p class="product-price">${formatPrice(product.price)}</p>
                <button type="button" class="btn-icon btn-add-to-cart" data-product-id="${product.id}" aria-label="Thêm ${product.title} vào giỏ">
                    <i class="fa-solid fa-cart-plus"></i>
                </button>
            </div>
        </div>
    </article>`;
}

function getFilterState() {
    const category = document.getElementById('categoryFilter')?.value || 'all';
    const priceRange = document.getElementById('priceFilter')?.value || 'all';
    const sortBy = document.getElementById('sortFilter')?.value || 'default';
    const query = document.getElementById('searchInput')?.value || '';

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

    document.querySelectorAll('.product-tab').forEach((tab) => {
        tab.setAttribute('aria-pressed', String(tab.dataset.sort === state.sortBy));
    });
}

function filterByCategory(productList, category) {
    if (category === 'all') return productList;
    return productList.filter((product) => product.category === category);
}

function filterByPrice(productList, priceRange) {
    if (priceRange === 'all') return productList;

    const [minRaw, maxRaw] = priceRange.split('-');
    const min = Number(minRaw);
    const max = Number(maxRaw || Infinity);

    return productList.filter((product) => product.price >= min && product.price < max);
}

// Bỏ dấu để gõ "trong kinh" vẫn tìm ra "Tròng kính".
function normalizeText(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim();
}

function filterBySearch(productList, query) {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) return productList;

    return productList.filter((product) => (
        normalizeText(`${product.title} ${product.description}`).includes(normalizedQuery)
    ));
}

function sortProducts(productList, sortBy) {
    const cloned = [...productList];

    if (sortBy === 'price-low') cloned.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') cloned.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') cloned.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'new') cloned.sort((a, b) => b.id - a.id);
    if (sortBy === 'best-seller') cloned.sort((a, b) => b.reviews - a.reviews);

    return cloned;
}

function setupFilterControls() {
    const searchInput = document.getElementById('searchInput');
    const filters = document.getElementById('productFilters');
    const sortFilter = document.getElementById('sortFilter');

    // Trang chi tiết gửi từ khóa sang đây qua ?q=
    searchInput.value = new URLSearchParams(window.location.search).get('q') || '';

    searchInput.form.addEventListener('submit', (event) => {
        event.preventDefault();
        applyFilters();
        document.getElementById('products').scrollIntoView();
    });

    filters.addEventListener('change', applyFilters);
    filters.addEventListener('reset', () => {
        searchInput.value = '';
        // Sự kiện reset chạy trước khi các ô về mặc định.
        setTimeout(applyFilters);
    });

    document.querySelectorAll('.product-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
            sortFilter.value = tab.dataset.sort;
            applyFilters();
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Trang chi tiết chỉ dùng lại thẻ sản phẩm, không có bộ lọc.
    if (!document.getElementById('productFilters')) return;

    setupFilterControls();
    applyFilters();
});
