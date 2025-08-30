/* Navigation menu show/hide */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Menu show */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* Menu hidden */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/* Remove menu mobile */
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/* Accordion skills */
const skillsContent = document.getElementsByClassName('skills__content'),
      skillsHeader = document.querySelectorAll('.skills__header')

function toggleSkills(){
    let itemClass = this.parentNode.className

    for(i = 0; i < skillsContent.length; i++){
        skillsContent[i].className = 'skills__content skills__close'
    }
    if(itemClass === 'skills__content skills__close'){
        this.parentNode.className = 'skills__content skills__open'
    }
}

skillsHeader.forEach((el) =>{
    el.addEventListener('click', toggleSkills)
})

/* Qualification tabs */
const tabs = document.querySelectorAll('[data-target]'),
      tabContents = document.querySelectorAll('[data-content]')

tabs.forEach(tab =>{
    tab.addEventListener('click', () =>{
        const target = document.querySelector(tab.dataset.target)

        tabContents.forEach(tabContent =>{
            tabContent.classList.remove('qualification__active')
        })
        target.classList.add('qualification__active')

        tabs.forEach(tab =>{
            tab.classList.remove('qualification__active')
        })
        tab.classList.add('qualification__active')
    })
})

/* Dynamic GitHub Repositories */
async function loadGitHubRepos() {
    try {
        const response = await fetch('https://api.github.com/users/RishuGupta4269/repos?sort=updated&per_page=6');
        const repos = await response.json();
        
        const reposContainer = document.getElementById('github-repos');
        reposContainer.innerHTML = ''; // Clear loading message
        
        // Filter out forks and profile repo, and limit to 6 repos
        const filteredRepos = repos.filter(repo => !repo.fork && repo.name !== 'RishuGupta4269').slice(0, 6);
        
        if (filteredRepos.length === 0) {
            loadStaticProjects();
            return;
        }
        
        filteredRepos.forEach(repo => {
            const repoCard = createRepoCard(repo);
            reposContainer.appendChild(repoCard);
        });
    } catch (error) {
        console.error('Error fetching GitHub repos:', error);
        // Fallback static content
        loadStaticProjects();
    }
}

function createRepoCard(repo) {
    const card = document.createElement('div');
    card.className = 'project__card';
    
    // Get primary language or default
    const language = repo.language || 'Code';
    
    // Truncate description if too long
    const description = repo.description 
        ? (repo.description.length > 100 
            ? repo.description.substring(0, 100) + '...' 
            : repo.description)
        : 'A coding project showcasing various programming concepts and implementations.';
    
    // Format repo name for display
    const displayName = repo.name
        .replace(/-/g, ' ')
        .replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    
    card.innerHTML = `
        <h3 class="project__title">${displayName}</h3>
        <p class="project__description">${description}</p>
        <div class="project__tech">
            <span class="project__tech-item">${language}</span>
            ${repo.topics ? repo.topics.slice(0, 3).map(topic => 
                `<span class="project__tech-item">${topic}</span>`
            ).join('') : ''}
        </div>
        <div class="project__links">
            <a href="${repo.html_url}" target="_blank" class="project__link" rel="noopener noreferrer">
                <i class="fab fa-github"></i> View Code
            </a>
            ${repo.homepage ? `
                <a href="${repo.homepage}" target="_blank" class="project__link" rel="noopener noreferrer">
                    <i class="fas fa-external-link-alt"></i> Live Demo
                </a>
            ` : ''}
        </div>
    `;
    
    return card;
}

function loadStaticProjects() {
    const staticProjects = [
        {
            title: 'Integrations Dashboard',
            description: 'Real-time Java integrations dashboard for SLA tracking, reducing ticket resolution time by 30%. Built with modern web technologies.',
            tech: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'AngularJS'],
            github: 'https://github.com/RishuGupta4269',
            demo: null
        },
        {
            title: 'COVID-19 Data Forecasting',
            description: 'Deep learning model using RNN and LSTM for time series forecasting with RMSE of 0.0006. Demonstrates advanced ML techniques.',
            tech: ['Python', 'TensorFlow', 'LSTM', 'Data Science'],
            github: 'https://github.com/RishuGupta4269',
            demo: null
        },
        {
            title: 'E-commerce Microservices',
            description: 'Multi-module microservices framework with independent deployments and fault isolation. Handles high-throughput operations.',
            tech: ['Java', 'Spring Boot', 'Docker', 'AWS', 'Redis'],
            github: 'https://github.com/RishuGupta4269',
            demo: null
        },
        {
            title: 'Titanic ML Kaggle',
            description: 'Machine learning project for Titanic survival prediction using various algorithms and data preprocessing techniques.',
            tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
            github: 'https://github.com/RishuGupta4269/Titanic_ML_Kaggle',
            demo: null
        },
        {
            title: 'Sorting Algorithms Visualization',
            description: 'Interactive visualization of various sorting algorithms to help understand their working mechanisms and performance.',
            tech: ['JavaScript', 'HTML5', 'CSS3', 'Canvas API'],
            github: 'https://github.com/RishuGupta4269/Visulization-of-Sorting-Algorithms',
            demo: null
        },
        {
            title: 'Web Development Course Project',
            description: 'Comprehensive web development project covering HTML, CSS, and JavaScript fundamentals with modern best practices.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
            github: 'https://github.com/RishuGupta4269/Coursera_Web_HTML_CSS_JS',
            demo: null
        }
    ];
    
    const reposContainer = document.getElementById('github-repos');
    reposContainer.innerHTML = ''; // Clear any existing content
    
    staticProjects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project__card';
        
        card.innerHTML = `
            <h3 class="project__title">${project.title}</h3>
            <p class="project__description">${project.description}</p>
            <div class="project__tech">
                ${project.tech.map(tech => 
                    `<span class="project__tech-item">${tech}</span>`
                ).join('')}
            </div>
            <div class="project__links">
                <a href="${project.github}" target="_blank" class="project__link" rel="noopener noreferrer">
                    <i class="fab fa-github"></i> View Code
                </a>
                ${project.demo ? `
                    <a href="${project.demo}" target="_blank" class="project__link" rel="noopener noreferrer">
                        <i class="fas fa-external-link-alt"></i> Live Demo
                    </a>
                ` : ''}
            </div>
        `;
        
        reposContainer.appendChild(card);
    });
}

/* Change background header */
function scrollHeader(){
    const nav = document.getElementById('header')
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/* Show scroll up */
function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    if(this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/* Dark light theme */
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'fa-sun'

const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'fa-moon' : 'fa-sun'

if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'fa-moon' ? 'add' : 'remove'](iconTheme)
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/* Smooth scrolling for navigation links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* Active link highlighting */
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id')
        const navLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        if(navLink) {
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
                navLink.classList.add('active-link')
            }else{
                navLink.classList.remove('active-link')
            }
        }
    })
}
window.addEventListener('scroll', scrollActive)

/* Contact form handling */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const project = formData.get('project');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Here you can add your form submission logic
        // For now, we'll just show a success message
        alert(`Thank you, ${name}! Your message has been received. I will get back to you soon at ${email}.`);
        
        // Reset form
        this.reset();
    });
}

/* Initialize dynamic content */
document.addEventListener('DOMContentLoaded', function() {
    // Load GitHub repositories
    loadGitHubRepos();
    
    // Initialize scroll active on page load
    scrollActive();
});

/* Typing animation for home title */
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

/* Add intersection observer for animations */
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
window.addEventListener('load', () => {
    // Add typing animation for home title
    const title = document.querySelector('.home__title');
    if (title) {
        const originalText = title.textContent;
        typeWriter(title, originalText, 100);
    }
    
    // Initialize scroll animations
    const animatedElements = document.querySelectorAll('.section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

/* Lazy loading for images */
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
    document.head.appendChild(script);
}

/* Performance optimization - debounce scroll events */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
window.removeEventListener('scroll', scrollHeader);
window.removeEventListener('scroll', scrollUp);
window.removeEventListener('scroll', scrollActive);

window.addEventListener('scroll', debounce(scrollHeader, 10));
window.addEventListener('scroll', debounce(scrollUp, 10));
window.addEventListener('scroll', debounce(scrollActive, 10));

/* Error handling for external resources */
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'LINK' && e.target.rel === 'stylesheet') {
        console.warn('CSS failed to load:', e.target.href);
    } else if (e.target.tagName === 'SCRIPT') {
        console.warn('Script failed to load:', e.target.src);
    }
});

/* Service Worker for offline functionality (optional) */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}