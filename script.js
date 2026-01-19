// Navbar scroll effect
const header = document.querySelector('.site-header');
const menuToggle = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Archive form validation
const archiveForm = document.getElementById('archiveForm');
archiveForm.addEventListener('submit', e => {
    e.preventDefault();
    const codeInput = document.getElementById('archiveCode');
    const errorMsg = document.getElementById('errorMessage');

    if (codeInput.value === "Alwissam2026") {
        window.open("https://www.youtube.com/@AlWissam", "_blank");
    } else {
        errorMsg.classList.remove('hidden');
        codeInput.classList.add('animate-shake');
        setTimeout(() => {
            errorMsg.classList.add('hidden');
            codeInput.classList.remove('animate-shake');
            codeInput.value = '';
        }, 3000);
    }
});
