// shortcut: gửi qua ứng dụng email của khách, chuyển sang gọi API khi có backend.
document.getElementById('contactForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    if (!validateTrimmed(form)) return;

    const { name, email, message } = Object.fromEntries(new FormData(form));
    const subject = encodeURIComponent(`Liên hệ từ ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);

    window.location.href = `mailto:contact@youreyes.com?subject=${subject}&body=${body}`;
    showToast('Đang mở ứng dụng email để gửi tin nhắn');
});
