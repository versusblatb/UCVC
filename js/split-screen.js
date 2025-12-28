// ==========================================
// СКРИПТЫ ДЛЯ ГЛАВНОЙ РАЗВИЛКИ
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Создание частиц
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        const particleCount = window.innerWidth > 768 ? 30 : 15;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // Эффект при наведении на блоки
    document.querySelectorAll('.split').forEach(split => {
        const iconWrapper = split.querySelector('.icon-wrapper');
        
        split.addEventListener('mouseenter', () => {
            iconWrapper.style.animation = 'pulse 0.6s ease-out';
            
            // Добавляем свечение
            split.style.boxShadow = 'inset 0 0 50px rgba(255,255,255,0.2)';
        });
        
        split.addEventListener('mouseleave', () => {
            iconWrapper.style.animation = 'pulse 2s infinite';
            split.style.boxShadow = 'none';
        });
    });

    // Задержка анимации контента
    setTimeout(() => {
        document.querySelectorAll('.split-content').forEach((content, index) => {
            content.style.animationDelay = (index * 0.2) + 's';
        });
    }, 100);
});