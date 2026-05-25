const pages = document.querySelectorAll('.page');
let flippedCount = 0;

pages.forEach((page, index) => {
    page.style.zIndex = pages.length - index;
    
    page.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevents clicking the whole book
        if (!page.classList.contains('flipped')) {
            page.classList.add('flipped');
            page.style.zIndex = flippedCount++;
        } else {
            page.classList.remove('flipped');
            page.style.zIndex = pages.length - index;
        }
    });
});