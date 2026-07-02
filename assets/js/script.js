document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const themeButton = document.getElementById('theme-button');
    const backToTopButton = document.getElementById('back-to-top');
    const progressBar = document.getElementById('progressBar');
    const loader = document.querySelector('.loader');

    // --- Preloader ---
    window.addEventListener('load', () => {
        loader.classList.add('hidden');
    });

    // --- Sticky Header ---
    const stickyHeader = () => {
        if (window.scrollY >= 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', stickyHeader);

    // --- Responsive Navigation ---
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }
    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('show-menu')) {
                navMenu.classList.remove('show-menu');
            }
        });
    });

    // --- Dark/Light Theme ---
    const darkTheme = 'dark-theme';
    const selectedTheme = localStorage.getItem('selected-theme');

    const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';

    if (selectedTheme) {
        document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
    }

    themeButton.addEventListener('click', () => {
        document.body.classList.toggle(darkTheme);
        localStorage.setItem('selected-theme', getCurrentTheme());
    });

    // --- Scroll Progress Indicator ---
    const scrollProgress = () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    };
    window.addEventListener('scroll', scrollProgress);

    // --- Back to Top Button ---
    const toggleBackToTop = () => {
        if (window.scrollY >= 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    };
    window.addEventListener('scroll', toggleBackToTop);

    // --- Animated Counters on Scroll ---
    const animateCounters = () => {
        const counters = document.querySelectorAll('.impact__number');
        const speed = 200; // Lower is faster

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    const target = +entry.target.getAttribute('data-target');
                    let count = 0;

                    const updateCount = () => {
                        const increment = target / speed;
                        count += increment;

                        if (count < target) {
                            entry.target.innerText = Math.ceil(count).toLocaleString();
                            requestAnimationFrame(updateCount);
                        } else {
                            entry.target.innerText = target.toLocaleString();
                        }
                    };
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            observer.observe(counter);
        });
    };
    animateCounters();

    // --- Scroll Reveal Animation ---
    const revealElements = () => {
        const reveals = document.querySelectorAll('[data-reveal]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        reveals.forEach(element => {
            observer.observe(element);
        });
    };
    revealElements();

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const activeNavOnScroll = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 58; // 58px offset for header
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active-link');
                } else {
                    navLink.classList.remove('active-link');
                }
            }
        });
    };
    window.addEventListener('scroll', activeNavOnScroll);

    // --- Contact Form Validation (Example) ---
    const contactForm = document.getElementById('contactForm'); // Assuming a form with this ID exists on contact.html
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === '' || email === '' || subject === '' || message === '') {
                alert('Please fill in all fields.');
                return;
            }
            
            // Placeholder for submission logic
            alert('Thank you for your message! (This is a demo)');
            contactForm.reset(); // Clear form after submission
        });
    }

    // --- Gallery Filter and Lightbox ---
    const filterContainer = document.querySelector('.gallery__filter');
    const galleryItems = document.querySelectorAll('.gallery__item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox__image');
    const lightboxCaption = document.querySelector('.lightbox__caption');
    const lightboxClose = document.querySelector('.lightbox__close');

    if (filterContainer) {
        filterContainer.addEventListener('click', e => {
            if (e.target.classList.contains('gallery__filter-btn')) {
                filterContainer.querySelector('.active').classList.remove('active');
                e.target.classList.add('active');
                const filterValue = e.target.getAttribute('data-filter');
                galleryItems.forEach(item => {
                    if (item.dataset.category === filterValue || filterValue === 'all') {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            }
        });
    }

    if (lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                lightbox.style.display = 'flex';
                lightboxImg.src = item.querySelector('img').src;
                lightboxCaption.textContent = item.querySelector('span').textContent;
            });
        });
        lightboxClose.addEventListener('click', () => lightbox.style.display = 'none');
        lightbox.addEventListener('click', e => e.target === lightbox ? lightbox.style.display = 'none' : false);
    }
});

// --- FAQ Accordion ---
const faqItems = document.querySelectorAll('.faq__item');
faqItems.forEach(item => {
    const header = item.querySelector('.faq__header');
    header.addEventListener('click', () => {
        const openItem = document.querySelector('.faq-open');
        toggleItem(item);
        if (openItem && openItem !== item) {
            toggleItem(openItem);
        }
    });
});

const toggleItem = item => {
    const content = item.querySelector('.faq__content');
    item.classList.toggle('faq-open');
    content.style.maxHeight = item.classList.contains('faq-open') ? content.scrollHeight + 'px' : '0';
};

// --- Hero Slider ---
const heroSlider = document.querySelector('.hero__slider');
if (heroSlider) {
    const slides = document.querySelectorAll('.hero__slide');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    let currentSlide = 0;
    const slideCount = slides.length;

    const showSlide = (n) => {
        heroSlider.style.transform = `translateX(-${n * 100}%)`;
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slideCount;
        showSlide(currentSlide);
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        showSlide(currentSlide);
    };

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Auto-play
    setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

// --- Language Switcher ---
const langSwitcherButton = document.querySelector('.lang-switcher__button');
const langSwitcherDropdown = document.querySelector('.lang-switcher__dropdown');

if (langSwitcherButton) {
    langSwitcherButton.addEventListener('click', (e) => {
        e.stopPropagation();
        langSwitcherDropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (langSwitcherDropdown.classList.contains('show') && !langSwitcherButton.contains(e.target)) {
            langSwitcherDropdown.classList.remove('show');
        }
    });
}