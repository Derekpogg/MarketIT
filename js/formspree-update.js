// Form Handling with Formspree
function initFormHandling() {
    const contactForm = document.querySelector('.contact__form');
    
    if (contactForm) {
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
        
        // Form submission handling with Formspree
        contactForm.addEventListener('submit', function(e) {
            // Let Formspree handle the submission
            // Just show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.querySelector('.btn__text').textContent;
            
            submitBtn.querySelector('.btn__text').textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Formspree will handle the rest automatically
            // The form will submit to Formspree and redirect back
        });
    }
}
