 
const themeToggle = document.getElementById('themeToggle');
const mobileThemeToggle = document.getElementById('mobileThemeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');
const mobileThemeIcon = mobileThemeToggle.querySelector('i');

 
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
    mobileThemeIcon.classList.remove('fa-moon');
    mobileThemeIcon.classList.add('fa-sun');
}

function toggleTheme() {
    body.classList.toggle('light-mode');
    
    if (body.classList.contains('light-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        mobileThemeIcon.classList.remove('fa-moon');
        mobileThemeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        mobileThemeIcon.classList.remove('fa-sun');
        mobileThemeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    }
}

themeToggle.addEventListener('click', toggleTheme);
mobileThemeToggle.addEventListener('click', toggleTheme);

 
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

 
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});

 
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

 
const contactForm = document.getElementById('contactForm');

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_2hcufh1';
const EMAILJS_TEMPLATE_ID = 'template_h3yjfcj';
const EMAILJS_PUBLIC_KEY = '9cZcJ4Rchkv5UH32L';

// Initialize EmailJS (SDK is included in index.html)
if (typeof emailjs !== 'undefined' && emailjs.init) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const projectTypeEl = contactForm.querySelector('select');
    const projectType = projectTypeEl ? projectTypeEl.value : '';
    const message = contactForm.querySelector('textarea').value.trim();

    const templateParams = {
        from_name: name,
        reply_to: email,
        project_type: projectType,
        message: message
    };

    // If TEMPLATE ID has not been set yet, don't attempt to call EmailJS.
    if (!EMAILJS_TEMPLATE_ID) {
        alert('Thanks — your message has been recorded, but the mailer is not configured yet. Please set the TEMPLATE_ID in script.js once your EmailJS template exists.');
        console.warn('EMAILJS_TEMPLATE_ID is blank — templateParams:', templateParams);
        contactForm.reset();
        return;
    }

    // Disable the submit button while sending
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
    }

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(() => {
            alert('Message sent — thank you! I will get back to you soon.');
            contactForm.reset();
        }, (error) => {
            // Show more actionable information to the user and log full error details for debugging
            console.error('EmailJS error:', error);

            // EmailJS errors sometimes contain lowercase / uppercase messages, check both
            const errMessage = (error && (error.text || error.message)) ? (error.text || error.message) : '';
            if (/invalid grant/i.test(errMessage)) {
                alert('Failed to send: Invalid grant detected with connected Gmail account. Please reconnect your Gmail in the EmailJS dashboard (Services → reconnect Gmail) and try again. If the problem persists, check that your Google account still permits the EmailJS connection and re-authorize it.');
            } else {
                alert('Sorry, something went wrong sending your message. Please try again later.');
            }
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            }
        });
});

 
document.addEventListener('DOMContentLoaded', () => {
    const resumeLinks = document.querySelectorAll('.download-btn[href$=".pdf"]');
    resumeLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

            
            
            const url = link.href;

            
            fetch(url)
                .then(res => {
                    if (!res.ok) throw new Error('Network response was not ok');
                    return res.blob();
                })
                .then(blob => {
                    const objectUrl = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = objectUrl;

                    
                    const filename = (url.split('/').pop()) || 'resume.pdf';
                    a.download = filename;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();

                    
                    setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
                })
                .catch(() => {
                    
                });

            
        });
    });
});

 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

 
document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
    observer.observe(el);
});

 
const modal = document.getElementById('videoModal');
const modalFrame = document.getElementById('modalFrame');

window.openModal = function(url, title, el) {
    modalFrame.src = url;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    
    const modalContent = document.querySelector('.modal-content');
    if (window.innerWidth <= 768) {
        modal.classList.add('mobile');
        if (modalContent) modalContent.classList.add('mobile');
        if (window.innerWidth <= 420) {
            modal.classList.add('fullscreen');
            if (modalContent) modalContent.classList.add('fullscreen');
        } else {
            modal.classList.remove('fullscreen');
            if (modalContent) modalContent.classList.remove('fullscreen');
        }
    } else {
        modal.classList.remove('mobile');
        if (modalContent) modalContent.classList.remove('mobile');
    }

    
    const wrapper = document.querySelector('.iframe-wrapper');
    if (wrapper) {
        if (el && el.dataset && el.dataset.aspect === 'portrait') {
            wrapper.classList.add('portrait');
        } else {
            wrapper.classList.remove('portrait');
        }
    }
}

window.closeModal = function() {
    modal.classList.remove('show');
    modalFrame.src = '';
    document.body.style.overflow = 'auto';
    modal.classList.remove('mobile');
    modal.classList.remove('fullscreen');
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) modalContent.classList.remove('mobile');
    const wrapper = document.querySelector('.iframe-wrapper');
    if (wrapper) wrapper.classList.remove('portrait');
}

 
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

 
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

 
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        
        btn.classList.add('active');
        
        
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(`${tabId}-tab`).classList.add('active');
    });
});

 
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        
        const parentContainer = btn.closest('.tab-content');
        
        
        parentContainer.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active');
        });
        
        
        btn.classList.add('active');
        
        
        const filterValue = btn.getAttribute('data-filter');
        
        
        const portfolioItems = parentContainer.querySelectorAll('.portfolio-item, .graphic-item');
        
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all') {
                item.style.display = 'block';
            } else {
                if (item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            }
        });
    });
});

 
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

 
const typewriterText = document.getElementById('typewriterText');
const professions = ['Graphic Designer', 'Video Editor', 'Motion Designer', 'Creative Director'];
let currentIndex = 0;
let isDeleting = false;
let currentText = '';
let typingSpeed = 100;

function typeWriter() {
    const currentProfession = professions[currentIndex];
    
    if (isDeleting) {
        
        currentText = currentProfession.substring(0, currentText.length - 1);
    } else {
        
        currentText = currentProfession.substring(0, currentText.length + 1);
    }
    
    typewriterText.textContent = currentText;
    
    
    let typeSpeed = typingSpeed;
    
    if (isDeleting) {
        typeSpeed /= 2;
    }
    
    
    if (!isDeleting && currentText === currentProfession) {
        
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && currentText === '') {
        
        isDeleting = false;
        currentIndex = (currentIndex + 1) % professions.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeWriter, typeSpeed);
}

 
setTimeout(typeWriter, 1000);