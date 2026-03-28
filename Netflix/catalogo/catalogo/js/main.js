import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('Main.js loaded');
    const activeProfile = JSON.parse(localStorage.getItem('activeProfile'));

    if (activeProfile) {
        const profileName = document.getElementById('profile-name');
        const profileImg = document.getElementById('profile-img');
        
        if (profileName) profileName.textContent = activeProfile.name;
        if (profileImg) profileImg.src = activeProfile.img;
    }

    const container = document.getElementById('main-content');
    console.log('Container:', container);
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
            console.log('Added carousel for', category.title);
        });
    }
});
