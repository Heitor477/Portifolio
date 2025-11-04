document.addEventListener("DOMContentLoaded", function() {
    
    const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
    
    navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
    const headerOffset = document.querySelector('.header').offsetHeight;
    const elementPosition = targetSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
    top: offsetPosition,
    behavior: "smooth"
    });
    }
    });
    });
    
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    const toggleIcon = themeToggleButton.querySelector('i');
    
    const applySavedTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    toggleIcon.classList.remove('fa-moon');
    toggleIcon.classList.add('fa-sun');
    } else {
    body.classList.remove('dark-mode');
    toggleIcon.classList.remove('fa-sun');
    toggleIcon.classList.add('fa-moon');
    }
    };
    
    themeToggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
    toggleIcon.classList.remove('fa-moon');
    toggleIcon.classList.add('fa-sun');
    } else {
    localStorage.setItem('theme', 'light');
    toggleIcon.classList.remove('fa-sun');
    toggleIcon.classList.add('fa-moon');
    }
    });
    
    applySavedTheme();
    });