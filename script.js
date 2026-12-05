document.querySelectorAll('img[data-gif]').forEach(img => {
    const staticSrc = img.src;
    const gifSrc = img.dataset.gif;

    img.addEventListener('mouseenter', () => {
        img.src = gifSrc;

        hoverTimer = setTimeout(() => {
            img.src = gifSrc;
        }, 3000);
    });

    img.addEventListener('mouseleave', () => {
        clearTimeout(hoverTimer);
        img.src = staticSrc;
    });

});