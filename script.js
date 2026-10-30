const authModel = document.querySelector('.auth-model');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const closebtnModel = document.querySelector('.close-btn');

const loginBtn = document.getElementById('loginBtn');
const profileBox = document.getElementById('profileBox');
const avatarCircle = document.querySelector('.avatar-circle');
const logoutBtn = document.getElementById('logoutBtn');

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const alertBox = document.getElementById('alertBox');

// Navigation & Modal Controls
registerLink.addEventListener('click', (e) => {
    e.preventDefault();
    authModel.classList.add('slide');
});

loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    authModel.classList.remove('slide');
});

loginBtn.addEventListener('click', () => authModel.classList.add('show'));
closebtnModel.addEventListener('click', () => authModel.classList.remove('show', 'slide'));
avatarCircle.addEventListener('click', () => profileBox.classList.toggle('show'));

// Registration Flow
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Show toast message
    alertBox.classList.add('show');

    // Reset inputs
    registerForm.reset();

    // After 2.5 seconds (matching progress bar), hide toast and slide back to login modal
    setTimeout(() => {
        alertBox.classList.remove('show');
        authModel.classList.remove('slide');
    }, 2500);
});

// Login Flow
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset login form fields
    loginForm.reset();

    // Close modal
    authModel.classList.remove('show', 'slide');

    // Switch navigation elements: Hide Login Button, Show Profile Box
    loginBtn.style.display = 'none';
    profileBox.style.display = 'block';
});

// Logout Flow
logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Hide dropdown & profile box, revert back to Login Button
    profileBox.classList.remove('show');
    profileBox.style.display = 'none';
    loginBtn.style.display = 'block';
});