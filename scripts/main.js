const { animate, scroll } = Motion;

const themeSwitcher = document.querySelector('input[type=checkbox]');
const darkCircle = document.querySelector('.darkCircle');
const lightCircle = document.querySelector('.lightCircle');
const body = document.querySelector('body');

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        darkCircle.style.opacity = 1;
    }, 1_000);
});

themeSwitcher.addEventListener('change', () => {
    darkCircle.classList.toggle('grow');
    lightCircle.classList.toggle('grow');

    body.classList.toggle('light');
    body.classList.toggle('dark');
});

const phoneInput = document.getElementById('phone-input');
const passwordInput = document.getElementById('password-input');
const otpInput = document.getElementById('otp-input');
phoneInput.value = '+90 ';

phoneInput.addEventListener('input', () => {
    phoneInput.value =
        '+90 ' +
        (phoneInput.value.replace(/^\+90/, '').match(/[0-9]/g) || [])
            .map((c, i) => (i === 3 || i === 6 ? ' ' + c : c))
            .join('')
            .slice(0, 12);
});

passwordInput.addEventListener('input', () => {
    passwordInput.value = (passwordInput.value.match(/[0-9]/g) || []).join('').slice(0, 6);
});

otpInput.addEventListener('input', () => {
    otpInput.value = (otpInput.value.match(/[0-9]/g) || []).join('').slice(0, 6);
});

const mainContainer = document.getElementById('main-container');
const loginPage = document.getElementById('login-page');
const otpPage = document.getElementById('otp-page');

const loginForm = document.getElementById('login-form');
const otpForm = document.getElementById('otp-form');

const switchPage = (page) => {
    console.log(otpPage.offsetHeight);
    animate(mainContainer, {
        height: page === 'login' ? 'auto' : `${otpPage.offsetHeight}px`,
    });

    animate(
        loginPage,
        {
            opacity: page === 'login' ? 1 : 0,
            x: page === 'login' ? 0 : -100,
        },
        {
            delay: page === 'login' ? 0.2 : 0,
        }
    );

    animate(
        otpPage,
        {
            opacity: page === 'otp' ? 1 : 0,
            left: page === 'otp' ? 0 : '100%',
        },
        {
            delay: page === 'otp' ? 0.2 : 0,
        }
    );
};

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleanNumber = phoneInput.value.replace(/^\+/, '').replace(/ /g, '').slice(0, 12);

    console.log(cleanNumber, passwordInput.value);
    // form submit event
    switchPage('otp');
});

otpForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const otp = otpInput.value;
    console.log(otp);

    switchPage('login');
});
