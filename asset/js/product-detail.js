(function () {
    let currentProduct = null;

    function getProductIdFromUrl() {
        const params = new URLSearchParams(window.location.search);
        return params.get('productId') || '1';
    }

    function bindThumbnailClicks() {
        const main = document.getElementById('detailMainImage');
        document.querySelectorAll('.thumbnail-images .thumbnail').forEach((thumb) => {
            thumb.addEventListener('click', () => {
                if (main) main.src = thumb.src;
            });
        });
    }

    function renderProduct(product) {
        currentProduct = product;
        const main = document.getElementById('detailMainImage');
        const title = document.getElementById('detailProductTitle');
        const price = document.getElementById('detailProductPrice');
        const desc = document.getElementById('detailProductDescription');
        const cat = document.getElementById('detailProductCategory');

        if (main) {
            main.src = product.image;
            main.alt = product.title;
        }
        if (title) title.textContent = product.title;
        if (price) price.textContent = formatPrice(product.price);
        if (desc) desc.textContent = product.description;
        if (cat) cat.textContent = getCategoryLabel(product.category);
        document.title = product.title + ' - Chi tiet san pham';
    }

    function bindActions() {
        const addBtn = document.getElementById('detailAddToCart');
        const buyBtn = document.getElementById('detailBuyNow');

        if (addBtn) {
            addBtn.addEventListener('click', () => {
                if (!currentProduct) return;
                cart.addItem(currentProduct, 1);
            });
        }

        if (buyBtn) {
            buyBtn.addEventListener('click', () => {
                if (!currentProduct) return;
                cart.addItem(currentProduct, 1);
                window.location.href = 'index.html?checkout=1';
            });
        }
    }

    function initDetailPage() {
        const product = getProductById(getProductIdFromUrl());
        if (product) {
            renderProduct(product);
        }

        bindThumbnailClicks();
        bindActions();
    }

    document.addEventListener('DOMContentLoaded', () => {
        initDetailPage();
    });
})();
