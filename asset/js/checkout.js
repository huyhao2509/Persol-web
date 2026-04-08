class Checkout {
    constructor() {
        this.orders = JSON.parse(localStorage.getItem('orders') || '[]');
    }

    save() {
        localStorage.setItem('orders', JSON.stringify(this.orders));
    }

    createOrder(customer) {
        const order = {
            id: 'ORD-' + Date.now(),
            date: new Date().toISOString(),
            customer,
            items: [...cart.items],
            total: cart.getTotal(),
            status: 'pending'
        };

        this.orders.push(order);
        this.save();
        return order;
    }
}

const checkout = new Checkout();

class CheckoutUI {
    constructor() {
        this.build();
        this.bind();
    }

    get modal() {
        return document.getElementById('checkoutModal');
    }

    build() {
        const html = `
        <div id="checkoutModal" class="modal" style="display:none;">
            <div class="modal-content modal-lg">
                <button class="modal-close" id="checkoutClose">&times;</button>
                <div class="modal-body">
                    <h2>Thanh toan</h2>
                    <div class="checkout-container">
                        <div class="checkout-section">
                            <form id="checkoutForm">
                                <div class="form-row">
                                    <div class="form-group"><label>Ho ten *</label><input name="fullName" required></div>
                                    <div class="form-group"><label>Email *</label><input name="email" type="email" required></div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group"><label>Dien thoai *</label><input name="phone" required></div>
                                    <div class="form-group"><label>Thanh pho *</label><input name="city" required></div>
                                </div>
                                <div class="form-group"><label>Dia chi *</label><input name="address" required></div>
                                <div class="form-group"><label>Ghi chu</label><textarea name="note" rows="3"></textarea></div>
                            </form>
                        </div>
                        <div class="checkout-summary">
                            <h3>Don hang cua ban</h3>
                            <div id="checkoutItems" class="checkout-items"></div>
                            <div class="checkout-totals">
                                <div class="total-row"><span>Tam tinh:</span><span id="checkoutSubtotal"></span></div>
                                <div class="total-row"><span>Phi van chuyen:</span><span>30,000₫</span></div>
                                <div class="total-row total"><span>Tong cong:</span><span id="checkoutTotal"></span></div>
                            </div>
                            <button class="btn btn-primary btn-place-order" id="placeOrderBtn">Dat hang</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    }

    bind() {
        document.getElementById('checkoutClose').addEventListener('click', () => this.close());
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

        document.getElementById('placeOrderBtn').addEventListener('click', () => this.submit());
    }

    open() {
        if (!cart.items.length) {
            alert('Gio hang dang trong');
            return;
        }
        if (typeof closeCartModal === 'function') closeCartModal();
        this.renderSummary();
        this.modal.style.display = 'flex';
        document.body.classList.add('modal-open');
    }

    close() {
        this.modal.style.display = 'none';
        document.body.classList.remove('modal-open');
    }

    renderSummary() {
        const items = document.getElementById('checkoutItems');
        const itemsHtml = cart.items.map((item) => `
            <div class="checkout-item">
                <div class="item-info">
                    <p>${item.title}</p>
                    <span class="item-qty">x${item.quantity}</span>
                </div>
                <div class="item-price">${formatPrice(item.price * item.quantity)}</div>
            </div>
        `).join('');

        items.innerHTML = itemsHtml;

        const subtotal = cart.getTotal();
        document.getElementById('checkoutSubtotal').textContent = formatPrice(subtotal);
        document.getElementById('checkoutTotal').textContent = formatPrice(subtotal + 30000);
    }

    submit() {
        const form = document.getElementById('checkoutForm');
        if (!form.reportValidity()) return;

        const data = Object.fromEntries(new FormData(form));
        const order = checkout.createOrder(data);
        cart.clear();

        const body = document.querySelector('#checkoutModal .modal-body');
        body.innerHTML = `
            <div class="success-message">
                <div class="success-icon"><i class="fa-solid fa-check-circle"></i></div>
                <h2>Dat hang thanh cong</h2>
                <div class="order-details">
                    <p><strong>Ma don:</strong> ${order.id}</p>
                    <p><strong>Tong tien:</strong> ${formatPrice(order.total + 30000)}</p>
                </div>
                <button class="btn btn-primary" id="checkoutDoneBtn">Dong</button>
            </div>
        `;

        document.getElementById('checkoutDoneBtn').addEventListener('click', () => this.close());
    }
}

let checkoutUI;
document.addEventListener('DOMContentLoaded', () => { checkoutUI = new CheckoutUI(); });

function openCheckout() {
    if (checkoutUI) checkoutUI.open();
}
