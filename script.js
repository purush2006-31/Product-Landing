/**
 * Lamborghini Revuelto Product Landing Page
 * Core JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. LOADING SCREEN
       ========================================== */
    const loadingScreen = document.getElementById('loading-screen');
    
    // Smooth loader fadeout once window fully loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
        }, 600); // Small delay to guarantee visual render
    });

    // Fallback: If load event fires too early or takes too long, hide after 4 seconds
    setTimeout(() => {
        if (!loadingScreen.classList.contains('fade-out')) {
            loadingScreen.classList.add('fade-out');
        }
    }, 4000);


    /* ==========================================
       2. STICKY NAVIGATION BAR & ACTIVE NAVIGATION LINK
       ========================================== */
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Toggle sticky state background
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Update active nav links based on viewport scroll position
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', handleScroll);


    /* ==========================================
       3. RESPONSIVE NAVIGATION (HAMBURGER MENU)
       ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navLinksWrapper = document.querySelector('.nav-links-wrapper');

    const toggleMobileMenu = () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        hamburger.classList.toggle('active');
        navLinksWrapper.classList.toggle('active');
        
        // Prevent body scrolling when mobile menu is active
        document.body.style.overflow = !isExpanded ? 'hidden' : '';
    };

    const closeMobileMenu = () => {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.classList.remove('active');
        navLinksWrapper.classList.remove('active');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', toggleMobileMenu);

    // Close menu when links are clicked
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });


    /* ==========================================
       4. SMOOTH SCROLLING FOR NAVIGATION LINKS
       ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight + 5;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* ==========================================
       5. HERO SECTION PARALLAX BACKGROUND EFFECT
       ========================================== */
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        window.addEventListener('scroll', () => {
            const scrollOffset = window.scrollY;
            // Shift translation slightly slower than scroll speed
            parallaxBg.style.transform = `translateY(${scrollOffset * 0.3}px)`;
        });
    }


    /* ==========================================
       6. DARK MODE TOGGLE & PERSISTENCE
       ========================================== */
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const htmlElement = document.documentElement;

    // Load visual theme preference
    const currentTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', currentTheme);

    darkModeToggle.addEventListener('click', () => {
        const theme = htmlElement.getAttribute('data-theme');
        let newTheme = 'dark';
        
        if (theme === 'dark') {
            newTheme = 'light';
        }
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    /* ==========================================
       7. INTERSECTION OBSERVER FOR SCROLL REVEAL ANIMATIONS
       ========================================== */
    const revealElements = document.querySelectorAll(
        '.reveal-fade-up, .reveal-fade-left, .reveal-zoom-in, .reveal-rotate'
    );

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after showing so it stays loaded
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserverOption = {
        root: null, // Viewport
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: '0px 0px -40px 0px' // Adjust scroll trigger line
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealObserverOption);
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==========================================
       8. INTERSECTION OBSERVER FOR STATISTICS COUNTERS
       ========================================== */
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 2000; // Animation duration in ms
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease-out cubic calculation
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(easeProgress * target);
            
            element.textContent = currentValue.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };

        requestAnimationFrame(updateCounter);
    };

    const statsCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target); // Animate once
            }
        });
    };

    const statsObserver = new IntersectionObserver(statsCallback, { threshold: 0.5 });
    statNumbers.forEach(number => {
        statsObserver.observe(number);
    });


    /* ==========================================
       9. PRODUCT GALLERY LIGHTBOX
       ========================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentGalleryIndex = 0;

    const openLightbox = (index) => {
        currentGalleryIndex = index;
        const item = galleryItems[index];
        const img = item.querySelector('.gallery-img');
        const title = item.getAttribute('data-title');

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = title;

        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Stop background scroll
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const navigateLightbox = (direction) => {
        let newIndex = currentGalleryIndex + direction;
        if (newIndex >= galleryItems.length) newIndex = 0;
        if (newIndex < 0) newIndex = galleryItems.length - 1;
        openLightbox(newIndex);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));

    // Close lightbox on overlay click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard support for Lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') navigateLightbox(1);
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
    });


    /* ==========================================
       10. IMAGE SLIDER (CAROUSEL)
       ========================================== */
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const indicators = document.querySelectorAll('.indicator');
    
    let currentSlideIndex = 0;
    let sliderTimer = null;

    const changeSlide = (index) => {
        // Deactivate active items
        slides[currentSlideIndex].classList.remove('active');
        indicators[currentSlideIndex].classList.remove('active');

        currentSlideIndex = index;
        if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
        if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;

        // Activate new items
        slides[currentSlideIndex].classList.add('active');
        indicators[currentSlideIndex].classList.add('active');
    };

    const startAutoplay = () => {
        sliderTimer = setInterval(() => {
            changeSlide(currentSlideIndex + 1);
        }, 3000);
    };

    const stopAutoplay = () => {
        if (sliderTimer) {
            clearInterval(sliderTimer);
            sliderTimer = null;
        }
    };

    // Controls listeners
    prevBtn.addEventListener('click', () => {
        stopAutoplay();
        changeSlide(currentSlideIndex - 1);
        startAutoplay();
    });

    nextBtn.addEventListener('click', () => {
        stopAutoplay();
        changeSlide(currentSlideIndex + 1);
        startAutoplay();
    });

    // Indicators click listeners
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoplay();
            changeSlide(index);
            startAutoplay();
        });
    });

    // Start auto slider on initialize
    startAutoplay();

    // Pause on hover
    const sliderWrapper = document.querySelector('.slider-wrapper');
    if (sliderWrapper) {
        sliderWrapper.addEventListener('mouseenter', stopAutoplay);
        sliderWrapper.addEventListener('mouseleave', startAutoplay);
    }


    /* ==========================================
       11. PRICING PLAN SELECTION & TOAST TRIGGER
       ========================================== */
    const planButtons = document.querySelectorAll('.btn-plan');

    planButtons.forEach(button => {
        button.addEventListener('click', () => {
            const planName = button.getAttribute('data-plan');
            localStorage.setItem('selectedPlan', planName);
            showToast('✔ Plan Selected Successfully');
        });
    });


    /* ==========================================
       12. FAQ ACCORDION
       ========================================== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const collapseElement = accordionItem.querySelector('.accordion-collapse');
            const isActive = accordionItem.classList.contains('active');

            // Close all other open accordion sections
            accordionHeaders.forEach(otherHeader => {
                const otherItem = otherHeader.parentElement;
                if (otherItem !== accordionItem && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherHeader.setAttribute('aria-expanded', 'false');
                    otherItem.querySelector('.accordion-collapse').style.maxHeight = '0px';
                }
            });

            // Toggle active state for current item
            if (isActive) {
                accordionItem.classList.remove('active');
                header.setAttribute('aria-expanded', 'false');
                collapseElement.style.maxHeight = '0px';
            } else {
                accordionItem.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
                // Dynamically assign scrollHeight for clean animated expansion
                collapseElement.style.maxHeight = `${collapseElement.scrollHeight}px`;
            }
        });
    });


    /* ==========================================
       13. NEWSLETTER REGISTRATION VALIDATION & STORAGE
       ========================================== */
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterError = document.getElementById('newsletter-email-error');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailValue = newsletterEmail.value.trim();

        if (!emailValue) {
            newsletterError.textContent = 'Email address is required.';
            newsletterEmail.style.borderColor = '#ff3333';
        } else if (!emailRegex.test(emailValue)) {
            newsletterError.textContent = 'Please enter a valid email address.';
            newsletterEmail.style.borderColor = '#ff3333';
        } else {
            // Success
            newsletterError.textContent = '';
            newsletterEmail.style.borderColor = '';
            
            // Store newsletter email in Local Storage
            localStorage.setItem('subscribedEmail', emailValue);
            
            showToast('✔ Subscription Successful');
            newsletterForm.reset();
        }
    });

    newsletterEmail.addEventListener('input', () => {
        if (newsletterEmail.value.trim() && emailRegex.test(newsletterEmail.value.trim())) {
            newsletterError.textContent = '';
            newsletterEmail.style.borderColor = '';
        }
    });


    /* ==========================================
       14. CONTACT FORM VALIDATIONS & DIALOG MODAL
       ========================================== */
    const contactForm = document.getElementById('contact-form');
    const contactName = document.getElementById('contact-name');
    const contactEmail = document.getElementById('contact-email');
    const contactPhone = document.getElementById('contact-phone');
    const contactMessage = document.getElementById('contact-message');

    const nameError = document.getElementById('contact-name-error');
    const emailError = document.getElementById('contact-email-error');
    const phoneError = document.getElementById('contact-phone-error');
    const messageError = document.getElementById('contact-message-error');

    const successDialog = document.getElementById('success-dialog');
    const closeDialogBtn = document.getElementById('close-success-dialog');

    const phoneRegex = /^[0-9]{10}$/;

    const validateContactForm = () => {
        let isValid = true;

        // Name Validation
        if (!contactName.value.trim()) {
            nameError.textContent = 'Full Name is required.';
            contactName.style.borderColor = '#ff3333';
            isValid = false;
        } else {
            nameError.textContent = '';
            contactName.style.borderColor = '';
        }

        // Email Validation
        if (!contactEmail.value.trim()) {
            emailError.textContent = 'Email Address is required.';
            contactEmail.style.borderColor = '#ff3333';
            isValid = false;
        } else if (!emailRegex.test(contactEmail.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            contactEmail.style.borderColor = '#ff3333';
            isValid = false;
        } else {
            emailError.textContent = '';
            contactEmail.style.borderColor = '';
        }

        // Phone Validation (10 digits)
        const cleanPhone = contactPhone.value.trim().replace(/[-\s()]/g, '');
        if (!cleanPhone) {
            phoneError.textContent = 'Phone Number is required.';
            contactPhone.style.borderColor = '#ff3333';
            isValid = false;
        } else if (!phoneRegex.test(cleanPhone)) {
            phoneError.textContent = 'Please enter a valid 10-digit phone number.';
            contactPhone.style.borderColor = '#ff3333';
            isValid = false;
        } else {
            phoneError.textContent = '';
            contactPhone.style.borderColor = '';
        }

        // Message Validation
        if (!contactMessage.value.trim()) {
            messageError.textContent = 'Message description is required.';
            contactMessage.style.borderColor = '#ff3333';
            isValid = false;
        } else {
            messageError.textContent = '';
            contactMessage.style.borderColor = '';
        }

        return isValid;
    };

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateContactForm()) {
            // Save lead in localStorage
            const leadData = {
                name: contactName.value.trim(),
                email: contactEmail.value.trim(),
                phone: contactPhone.value.trim(),
                message: contactMessage.value.trim(),
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('lastRevueltoLead', JSON.stringify(leadData));
            
            // Show Success Modal Dialog
            successDialog.classList.add('active');
            successDialog.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            
            showToast('✔ Message Sent Successfully');
            contactForm.reset();
        }
    });

    // Close Dialog Listeners
    const closeDialog = () => {
        successDialog.classList.remove('active');
        successDialog.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    closeDialogBtn.addEventListener('click', closeDialog);
    successDialog.addEventListener('click', (e) => {
        if (e.target === successDialog) {
            closeDialog();
        }
    });

    // Input Listeners to instantly clear field validation red highlights
    const fields = [
        { input: contactName, error: nameError },
        { input: contactEmail, error: emailError, regex: emailRegex },
        { input: contactPhone, error: phoneError, regex: phoneRegex },
        { input: contactMessage, error: messageError }
    ];

    fields.forEach(({ input, error, regex }) => {
        input.addEventListener('input', () => {
            const val = input.value.trim();
            if (val) {
                if (!regex || regex.test(val)) {
                    error.textContent = '';
                    input.style.borderColor = '';
                }
            }
        });
    });


    /* ==========================================
       15. BACK TO TOP BUTTON
       ========================================== */
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================
       16. NOTIFICATION TOAST NOTIFIER SYSTEM
       ========================================== */
    const toastContainer = document.getElementById('toast-container');

    const showToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        // Structure: Icon + Message text
        toast.innerHTML = `
            <i class="fa-solid fa-circle-check toast-icon"></i>
            <span class="toast-message">${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        // Remove toast automatically after 3.5s
        setTimeout(() => {
            toast.classList.add('fade-out');
            // Clean up node after transition completes
            toast.addEventListener('transitionend', () => {
                toast.remove();
            });
        }, 3500);
    };

    // Expose showToast globally if needed by console tests
    window.showToast = showToast;

});