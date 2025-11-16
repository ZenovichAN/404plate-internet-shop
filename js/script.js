// Только бургер-меню
document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burger');
    const headerNav = document.getElementById('headerNav');
    
    if (burger && headerNav) {
        burger.addEventListener('click', function() {
            this.classList.toggle('active');
            headerNav.classList.toggle('active');
        });
    }

    // Закрытие меню при клике вне его области
    document.addEventListener('click', function(event) {
        if (headerNav && headerNav.classList.contains('active') && 
            burger && !headerNav.contains(event.target) && 
            !burger.contains(event.target)) {
            headerNav.classList.remove('active');
            burger.classList.remove('active');
        }
    });

    function handleResize() {
        if (window.innerWidth > 959 && headerNav && headerNav.classList.contains('active')) {
            headerNav.classList.remove('active');
            if (burger) burger.classList.remove('active');
        }
    }

    window.addEventListener('resize', debounce(handleResize, 250));
});

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}