(function () {
    function renderProduct(product) {
        const image = document.getElementById('detailMainImage');
        image.src = product.image;
        image.alt = product.title;

        document.getElementById('detailProductTitle').textContent = product.title;
        document.getElementById('detailProductPrice').textContent = formatPrice(product.price);
        document.getElementById('detailProductDescription').textContent = product.description;
        document.getElementById('detailProductCategory').textContent = getCategoryLabel(product.category);
        document.getElementById('detailProductRating').textContent =
            `${product.rating.toLocaleString('vi-VN', { minimumFractionDigits: 1 })}/5 (${product.reviews} đánh giá)`;
        document.getElementById('detailAddToCart').dataset.productId = product.id;
        document.getElementById('detailWishlist').dataset.productId = product.id;
        document.getElementById('detailZoom').style.setProperty('--zoom-image', `url("${image.src}")`);
        renderProducts(products
            .filter((item) => item.category === product.category && item.id !== product.id)
            .slice(0, 4));
        document.title = `${product.title} - Your Eyes`;

        document.getElementById('detailBuyNow').addEventListener('click', () => {
            cart.addItem(product);
            openCheckout();
        });
    }

    function renderNotFound() {
        document.title = 'Không tìm thấy sản phẩm - Your Eyes';
        document.querySelector('main').innerHTML = `
            <div class="container empty-state">
                <h1>Không tìm thấy sản phẩm</h1>
                <p>Sản phẩm này không tồn tại hoặc đã ngừng bán.</p>
                <a class="btn btn-primary" href="index.html#products">Xem tất cả sản phẩm</a>
            </div>`;
    }

    const product = getProductById(new URLSearchParams(window.location.search).get('productId'));
    if (product) {
        renderProduct(product);
    } else {
        renderNotFound();
    }
})();
