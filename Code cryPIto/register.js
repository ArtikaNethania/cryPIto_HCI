document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const countrySelect = document.getElementById('country');
    const accountTypeRadios = document.querySelectorAll('input[name="accountType"]');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const countryError = document.getElementById('countryError');
    const accountTypeError = document.getElementById('accountTypeError'); 

    const notificationPopup = document.getElementById('notificationPopup');
    const notificationMessage = document.getElementById('notificationMessage');

    const showNotification = (message, isSuccess = true) => {
        if (notificationPopup && notificationMessage) {
            notificationMessage.textContent = message;
            notificationPopup.className = 'notification-popup ' + (isSuccess ? 'success' : 'error');
            notificationPopup.style.display = 'flex'; 

            setTimeout(() => {
                notificationPopup.style.display = 'none';
            }, 3000); 
        } else {
            alert(message);
        }
    };

    const countries = [
        "United States", "Canada", "United Kingdom", "Australia", "Germany",
        "France", "Japan", "China", "India", "Brazil", "Indonesia", "Other"
    ];
    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country.toLowerCase().replace(/\s/g, '');
        option.textContent = country;
        countrySelect.appendChild(option);
    });

    const showError = (element, message) => {
        element.textContent = message;
        element.parentNode.classList.add('error');
    };

    const hideError = (element) => {
        element.textContent = '';
        element.parentNode.classList.remove('error');
    };

    const validateUsername = () => {
        const username = usernameInput.value.trim();
        if (username.length < 3) {
            showError(usernameError, 'Username must be at least 3 characters long.');
            return false;
        }
        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            showError(usernameError, 'Username can only contain letters, numbers, and underscores.');
            return false;
        }
        hideError(usernameError);
        return true;
    };

    const validateEmail = () => {
        const email = emailInput.value.trim();
        if (!email) {
            showError(emailError, 'Email cannot be empty.');
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showError(emailError, 'Please enter a valid email address.');
            return false;
        }
        hideError(emailError);
        return true;
    };

    const validatePassword = () => {
        const password = passwordInput.value;
        if (password.length < 8) {
            showError(passwordError, 'Password must be at least 8 characters long.');
            return false;
        }
        if (!/[A-Z]/.test(password)) {
            showError(passwordError, 'Password must contain at least one uppercase letter.');
            return false;
        }
        if (!/[a-z]/.test(password)) {
            showError(passwordError, 'Password must contain at least one lowercase letter.');
            return false;
        }
        if (!/[0-9]/.test(password)) {
            showError(passwordError, 'Password must contain at least one number.');
            return false;
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            showError(passwordError, 'Password must contain at least one special character.');
            return false;
        }
        hideError(passwordError);
        return true;
    };

    const validateConfirmPassword = () => {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        if (confirmPassword !== password) {
            showError(confirmPasswordError, 'Passwords do not match.');
            return false;
        }
    
        if (validatePassword()) { 
            hideError(confirmPasswordError);
        }
        return true;
    };

    const validateCountry = () => {
        if (countrySelect.value === '') {
            showError(countryError, 'Please select your country.');
            return false;
        }
        hideError(countryError);
        return true;
    };

    usernameInput.addEventListener('blur', validateUsername);
    emailInput.addEventListener('blur', validateEmail);
    passwordInput.addEventListener('blur', validatePassword);
    confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
    countrySelect.addEventListener('change', validateCountry); 

    passwordInput.addEventListener('input', () => {
        if (confirmPasswordInput.value !== '') {
            validateConfirmPassword();
        }
    });


    registerForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const isUsernameValid = validateUsername();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isCountryValid = validateCountry();

        if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid && isCountryValid) {
            const formData = {
                username: usernameInput.value.trim(),
                email: emailInput.value.trim(),
                password: passwordInput.value,
                country: countrySelect.value,
                accountType: document.querySelector('input[name="accountType"]:checked').value
            };

            console.log('Registration Data:', formData);

            alert('Form submitted successfully!');

            registerForm.reset();
            document.querySelectorAll('.form-group.error').forEach(el => el.classList.remove('error'));


        } else {
            console.log('Form has validation errors.');
          
            const firstErrorElement = document.querySelector('.form-group.error .error-message');
            if (firstErrorElement) {
                firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
});