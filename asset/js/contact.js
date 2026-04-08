class ContactForm {
    constructor() {
        this.insert();
        this.bind();
    }

    insert() {
        const html = `
        <section id="contactSection" class="section-contact">
            <div class="contact-container">
                <div class="contact-header">
                    <h2>Lien he voi chung toi</h2>
                    <p>Hay de lai thong tin, chung toi se lien he som nhat.</p>
                </div>
                <div class="contact-content">
                    <div class="contact-info">
                        <div class="info-item"><i class="fa-solid fa-phone"></i><div><h4>So dien thoai</h4><p>1900 9112</p></div></div>
                        <div class="info-item"><i class="fa-solid fa-envelope"></i><div><h4>Email</h4><p>contact@youreyes.com</p></div></div>
                        <div class="info-item"><i class="fa-solid fa-location-dot"></i><div><h4>Dia chi</h4><p>116 Nguyen Cong Tru, Da Nang</p></div></div>
                    </div>
                    <form id="contactForm" class="contact-form">
                        <div class="form-group"><label>Ho ten *</label><input name="name" required><span class="error-message"></span></div>
                        <div class="form-group"><label>Email *</label><input type="email" name="email" required><span class="error-message"></span></div>
                        <div class="form-group"><label>Noi dung *</label><textarea name="message" rows="5" required></textarea><span class="error-message"></span></div>
                        <button class="btn btn-primary btn-submit" type="submit">Gui tin nhan</button>
                    </form>
                </div>
            </div>
        </section>`;

        const afterNode = document.querySelector('.section__ctf-img') || document.querySelector('.container');
        if (afterNode) afterNode.insertAdjacentHTML('afterend', html);
    }

    bind() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = this.getFormData(form);
            if (!this.isValid(formData)) {
                return;
            }

            this.toast('Da gui lien he thanh cong');
            form.reset();
        });
    }

    getFormData(form) {
        return {
            name: form.elements.name.value.trim(),
            email: form.elements.email.value.trim(),
            message: form.elements.message.value.trim()
        };
    }

    isValid(data) {
        return Boolean(data.name && data.email && data.message);
    }

    toast(message) {
        const n = document.createElement('div');
        n.className = 'notification notification-success show';
        n.textContent = message;
        document.body.appendChild(n);
        setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 250); }, 1300);
    }
}

document.addEventListener('DOMContentLoaded', () => new ContactForm());
