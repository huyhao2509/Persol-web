function initSlider(sliderElement) {
    const imageList = sliderElement.querySelector('.list-image');
    if (!imageList) return;

    const images = imageList.querySelectorAll('.list-image-item');
    const leftButton = sliderElement.querySelector('.btn-left');
    const rightButton = sliderElement.querySelector('.btn-right');
    const indexItems = sliderElement.querySelectorAll('.index-item');
    let currentIndex = 0;

    if (!images.length || !leftButton || !rightButton) return;

    function renderCurrentIndex(index) {
        imageList.style.transform = `translateX(-${index * 100}%)`;
        indexItems.forEach((item, itemIndex) => {
            item.classList.toggle('active', itemIndex === index);
        });
    }

    function goPrevious() {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1;
        renderCurrentIndex(currentIndex);
    }

    function goNext() {
        currentIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
        renderCurrentIndex(currentIndex);
    }

    leftButton.addEventListener('click', goPrevious);
    rightButton.addEventListener('click', goNext);
    setInterval(goNext, 5000);
}

document.querySelectorAll('.wrapper-slide').forEach((sliderElement) => {
    initSlider(sliderElement);
});
