// Form validation
document.addEventListener('DOMContentLoaded', () => {
    // Registration form validation
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
        
        // Real-time validation
        const inputs = registrationForm.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', () => validateInput(input));
            input.addEventListener('blur', () => validateInput(input));
        });
    }

    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
});

function validateInput(input) {
    const isValid = input.checkValidity();
    input.classList.toggle('is-invalid', !isValid);
    input.classList.toggle('is-valid', isValid);
    
    // Update custom validation message
    const feedbackElement = input.nextElementSibling;
    if (feedbackElement && feedbackElement.classList.contains('invalid-feedback')) {
        feedbackElement.textContent = input.validationMessage;
    }
}

function handleRegistrationSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        return;
    }

    // Check if passwords match
    const password = form.querySelector('#password');
    const confirmPassword = form.querySelector('#confirmPassword');
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords don't match");
        validateInput(confirmPassword);
        return;
    }

    // Show success message
    const successMessage = document.getElementById('registrationSuccess');
    if (successMessage) {
        successMessage.classList.remove('d-none');
        form.reset();
        form.classList.remove('was-validated');
        setTimeout(() => {
            successMessage.classList.add('d-none');
        }, 5000);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        return;
    }

    // Verify anti-spam question
    const antiSpam = form.querySelector('#antiSpam');
    if (antiSpam && antiSpam.value.toLowerCase() !== 'engineering') {
        antiSpam.setCustomValidity('Incorrect answer to anti-spam question');
        validateInput(antiSpam);
        return;
    }

    // Show success message
    const successMessage = document.getElementById('contactSuccess');
    if (successMessage) {
        successMessage.classList.remove('d-none');
        form.reset();
        form.classList.remove('was-validated');
        setTimeout(() => {
            successMessage.classList.add('d-none');
        }, 5000);
    }
}