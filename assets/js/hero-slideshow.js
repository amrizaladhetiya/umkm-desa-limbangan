/**
 * Hero Section Background Slideshow
 * Changes background images automatically every 5 seconds with smooth 1.5s fade transition.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Array of 3 hero background image paths
    const heroImages = [
        'assets/images/1.jpg',
        'assets/images/2.jpg',
        'assets/images/3.jpg'
    ];

    const slideshowContainer = document.getElementById('hero-slideshow');
    if (!slideshowContainer) return;

    // Create img elements for each image in the array
    const slides = heroImages.map((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Bendiljati Wetan Landscape ${index + 1}`;
        img.className = `hero-slide${index === 0 ? ' active' : ''}`;
        
        // Hide broken image icon if image is missing in assets/images/
        img.addEventListener('error', () => {
            img.style.visibility = 'hidden';
        });
        
        img.addEventListener('load', () => {
            img.style.visibility = 'visible';
        });

        slideshowContainer.appendChild(img);
        return img;
    });

    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds per slide

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, slideInterval);
});
