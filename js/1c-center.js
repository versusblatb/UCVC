// ==========================================
// СКРИПТЫ ДЛЯ 1C-CENTER
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Анимация карточек при наведении
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.service-icon');
            icon.style.animation = 'floatIcon 0.6s ease-out';
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.service-icon');
            icon.style.animation = 'floatIcon 3s infinite ease-in-out';
        });
    });

    // Добавляем задержку анимации карточек
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.style.animationDelay = (index * 0.1) + 's';
    });
});