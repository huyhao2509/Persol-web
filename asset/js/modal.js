// Dùng <dialog> để trình duyệt tự lo phím Escape, giữ focus và lớp phủ.
function createDialog(id, label, bodyHtml) {
    const dialog = document.createElement('dialog');
    dialog.id = id;
    dialog.className = 'modal';
    dialog.setAttribute('aria-label', label);
    dialog.innerHTML = `
        <button type="button" class="modal-close" data-close aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
        <div class="modal-body">${bodyHtml}</div>`;

    dialog.addEventListener('click', (event) => {
        if (event.target.closest('[data-close]')) dialog.close();
    });
    // pointerdown thay vì click: kéo chọn chữ rồi thả chuột ra ngoài sẽ không đóng hộp thoại.
    dialog.addEventListener('pointerdown', (event) => {
        if (event.target === dialog) dialog.close();
    });

    document.body.append(dialog);
    return dialog;
}

let toastTimer;

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.popover = 'manual';
        document.body.append(toast);
    }

    // Mở lại popover để thông báo luôn nằm trên <dialog> đang mở.
    toast.hidePopover();
    toast.showPopover();
    toast.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.hidePopover(), 2000);
}

class ProductModal {
    constructor() {
        this.dialog = createDialog('productModal', 'Xem nhanh sản phẩm', '');
    }

    open(productId) {
        const product = getProductById(productId);
        if (!product) return;

        this.dialog.querySelector('.modal-body').innerHTML = `
            <div class="product-modal">
                <img src="${product.image}" alt="${product.title}">
                <div>
                    <p class="product-category">${getCategoryLabel(product.category)}</p>
                    <h2>${product.title}</h2>
                    <p class="product-price">${formatPrice(product.price)}</p>
                    <p>${product.description}</p>
                    <div class="action-row">
                        <button type="button" class="btn btn-primary btn-add-to-cart" data-product-id="${product.id}">Thêm vào giỏ</button>
                        <button type="button" class="btn-wishlist" data-product-id="${product.id}" aria-label="Yêu thích"></button>
                    </div>
                    <a class="text-link" href="product-detail.html?productId=${product.id}">Xem trang chi tiết</a>
                </div>
            </div>`;
        updateWishlistButtons();
        this.dialog.showModal();
    }
}

let productModal;
document.addEventListener('DOMContentLoaded', () => { productModal = new ProductModal(); });

document.addEventListener('click', (event) => {
    const button = event.target.closest('.btn-quick-view');
    if (button) productModal.open(button.dataset.productId);
});
