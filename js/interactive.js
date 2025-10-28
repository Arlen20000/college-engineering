// Interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Program filter functionality
    initializeProgramFilter();
    
    // FAQ accordion functionality
    initializeFaqTooltips();
    
    // Fade-in animation on scroll
    initializeFadeInAnimation();
});

function initializeProgramFilter() {
    const filterButtons = document.querySelectorAll('[data-program-filter]');
    const programCards = document.querySelectorAll('[data-program-type]');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-program-filter');
            
            // Update active state of filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter program cards
            programCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-program-type') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.add('visible'), 10);
                } else {
                    card.classList.remove('visible');
                    setTimeout(() => card.style.display = 'none', 500);
                }
            });
        });
    });
}

function initializeFaqTooltips() {
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach(tooltipTriggerEl => {
        new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

function initializeFadeInAnimation() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}