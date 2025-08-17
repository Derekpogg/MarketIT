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
            // Validate before submission
            const name = this.querySelector('#name').value.trim();
            const email = this.querySelector('#email').value.trim();
            const service = this.querySelector('#service').value.trim();
            const message = this.querySelector('#message').value.trim();
            
            if (!name || !email || !service || !message) {
                e.preventDefault();
                showNotification('Please fill in all fields.', 'error');
                return false;
            }
            
            if (!isValidEmail(email)) {
                e.preventDefault();
                showNotification('Please enter a valid email address.', 'error');
                return false;
            }
            
            // If validation passes, let Formspree handle the submission
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.querySelector('.btn__text').textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Formspree will handle the rest automatically
            showNotification('Sending message...', 'info');
        });
    }
}
