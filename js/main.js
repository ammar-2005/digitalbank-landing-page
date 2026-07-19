
const navbarToggleBtn = document.querySelector('.navbar-toggle-btn');
const navbarNav = document.querySelector('.navbar-nav');

const navbarToggleFun = function () {
    navbarToggleBtn.classList.toggle('active');
    navbarNav.classList.toggle('active');
};

navbarToggleBtn.addEventListener('click', navbarToggleFun);