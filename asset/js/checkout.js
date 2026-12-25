// shortcut: đơn hàng chỉ lưu trên trình duyệt của khách, chuyển sang gọi API khi có backend.
class Checkout {
    constructor() {
        this.orders = readStoredList('orders');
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
            shipping: SHIPPING_FEE,
            total: cart.getTotal() + SHIPPING_FEE,
            status: 'pending'
        };

        this.orders.push(order);
        this.save();
        return order;
    }
}

const checkout = new Checkout();

// Khách nhập toàn khoảng trắng vẫn qua được "required", nên cắt rồi kiểm tra lại.
function validateTrimmed(form) {
    form.querySelectorAll('input, textarea').forEach((field) => {
        field.value = field.value.trim();
    });
    return form.reportValidity();
}

function buildTotalsHtml() {
    const subtotal = cart.getTotal();
    return `
        <dl class="totals">
            <div><dt>Tạm tính</dt><dd>${formatPrice(subtotal)}</dd></div>
            <div><dt>Phí vận chuyển</dt><dd>${formatPrice(SHIPPING_FEE)}</dd></div>
            <div class="totals-final"><dt>Tổng cộng</dt><dd>${formatPrice(subtotal + SHIPPING_FEE)}</dd></div>
        </dl>`;
}

class CheckoutUI {
    constructor() {
        this.build();
        this.form = document.getElementById('checkoutForm');
        this.formView = document.getElementById('checkoutFormView');
        this.successView = document.getElementById('checkoutSuccess');
        this.form.addEventListener('submit', (event) => {
            event.preventDefault();
            this.submit();
        });
    }

    build() {
        this.dialog = createDialog('checkoutModal', 'Thanh toán', `
            <div id="checkoutFormView">
                <h2>Thanh toán</h2>
                <div class="checkout-layout">
                    <form id="checkoutForm" class="form-grid">
                        <label>Họ tên *<input name="fullName" autocomplete="name" required></label>
                        <label>Email *<input name="email" type="email" autocomplete="email" required></label>
                        <label>Điện thoại *<input name="phone" type="tel" autocomplete="tel" required
                            pattern="(0|\\+84)[0-9]{9}" title="Số điện thoại gồm 10 chữ số, ví dụ 0912345678"></label>
                        <label>Thành phố *<input name="city" autocomplete="address-level1" required></label>
                        <label class="form-wide">Địa chỉ *<input name="address" autocomplete="street-address" required></label>
                        <label class="form-wide">Ghi chú<textarea name="note" rows="3"></textarea></label>
                    </form>
                    <div class="checkout-summary">
                        <h3>Đơn hàng của bạn</h3>
                        <div id="checkoutItems"></div>
                        <button type="submit" form="checkoutForm" class="btn btn-primary btn-block">Đặt hàng</button>
                    </div>
                </div>
            </div>
            <div id="checkoutSuccess" class="checkout-success" hidden></div>`);
    }

    open() {
        if (!cart.items.length) {
            showToast('Giỏ hàng đang trống');
            return;
        }

        this.renderSummary();
        this.formView.hidden = false;
        this.successView.hidden = true;
        this.dialog.showModal();
    }

    renderSummary() {
        const itemsHtml = cart.items.map((item) => `
            <li><span>${item.title} × ${item.quantity}</span><span>${formatPrice(item.price * item.quantity)}</span></li>
        `).join('');

        document.getElementById('checkoutItems').innerHTML =
            `<ul class="checkout-items">${itemsHtml}</ul>${buildTotalsHtml()}`;
    }

    submit() {
        if (!cart.items.length || !validateTrimmed(this.form)) return;

        const order = checkout.createOrder(Object.fromEntries(new FormData(this.form)));
        cart.clear();
        this.form.reset();

        this.successView.innerHTML = `
            <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
            <h2>Đặt hàng thành công</h2>
            <p>Mã đơn: <strong>${order.id}</strong></p>
            <p>Tổng tiền: <strong>${formatPrice(order.total)}</strong></p>
            <button type="button" class="btn btn-primary" data-close>Đóng</button>`;
        this.formView.hidden = true;
        this.successView.hidden = false;
        this.successView.querySelector('button').focus();
    }
}

let checkoutUI;
document.addEventListener('DOMContentLoaded', () => { checkoutUI = new CheckoutUI(); });

function openCheckout() {
    checkoutUI.open();
}
