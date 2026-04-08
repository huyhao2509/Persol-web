class ProductModal {
    constructor() {
        this.build();
        this.bind();
    }

    get modal() {
        return document.getElementById('productModal');
    }

    build() {
        const html = `
        <div id="productModal" class="modal" style="display:none;">
            <div class="modal-content modal-lg">
                <button class="modal-close" id="productModalClose">&times;</button>
                <div class="modal-body">
                    <div class="product-modal-container">
                        <div class="product-modal-image"><img id="modalProductImage" src="" alt=""></div>
                        <div class="product-modal-info">
                            <h2 id="modalProductTitle"></h2>
                            <p class="product-type-badge" id="modalProductCategory"></p>
                            <div class="product-price"><h3 id="modalProductPrice"></h3></div>
                            <p id="modalProductDescription"></p>
                            <div class="product-actions">
                                <button class="btn btn-primary" id="modalAddToCart">Them vao gio</button>
                                <button class="btn btn-secondary" id="modalAddWishlist">Yeu thich</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    }

    bind() {
        const closeButton = document.getElementById('productModalClose');
        const addToCartButton = document.getElementById('modalAddToCart');
        const addWishlistButton = document.getElementById('modalAddWishlist');

        closeButton.addEventListener('click', () => this.close());
        this.modal.addEventListener('click', (event) => {
            if (event.target === this.modal) {
                this.close();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.modal.style.display === 'flex') {
                this.close();
            }
        });

        addToCartButton.addEventListener('click', () => {
            const productId = addToCartButton.dataset.productId;
            const product = getProductById(productId);
            if (product) {
                cart.addItem(product, 1);
            }
            this.toast('Da them vao gio hang');
        });

        addWishlistButton.addEventListener('click', () => {
            const productId = addWishlistButton.dataset.productId;
            const product = getProductById(productId);
            if (!product) return;

            if (wishlist.isInWishlist(productId)) {
                wishlist.removeItem(productId);
            } else {
                wishlist.addItem(product);
            }

            updateWishlistButtons();
            this.toast('Da cap nhat yeu thich');
        });
    }

    open(productId) {
        const product = getProductById(productId);
        if (!product) return;

        document.getElementById('modalProductImage').src = product.image;
        document.getElementById('modalProductTitle').textContent = product.title;
        document.getElementById('modalProductCategory').textContent = getCategoryLabel(product.category);
        document.getElementById('modalProductPrice').textContent = formatPrice(product.price);
        document.getElementById('modalProductDescription').textContent = product.description;
        document.getElementById('modalAddToCart').dataset.productId = String(product.id);
        document.getElementById('modalAddWishlist').dataset.productId = String(product.id);

        this.modal.style.display = 'flex';
        document.body.classList.add('modal-open');
    }

    close() {
        this.modal.style.display = 'none';
        document.body.classList.remove('modal-open');
    }

    toast(message) {
        const n = document.createElement('div');
        n.className = 'notification notification-success show';
        n.textContent = message;
        document.body.appendChild(n);
        setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 250); }, 1200);
    }
}

let productModal;
document.addEventListener('DOMContentLoaded', () => { productModal = new ProductModal(); });
