// Main JavaScript for SafeHaven website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize animations
    initAnimations();
});

// Initialize the application
function initApp() {
    console.log('SafeHaven app initialized');
    
    // Set current year in footer (if needed)
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2025', currentYear);
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Quick Exit Button
    const quickExitBtn = document.getElementById('quickExit');
    if (quickExitBtn) {
        quickExitBtn.addEventListener('click', quickExit);
    }
    
    // Clear History Button
    const clearHistoryBtn = document.getElementById('clearHistory');
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', clearBrowserHistory);
    }
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinksItems = document.querySelectorAll('.nav-link');
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Resource buttons
    const resourceButtons = document.querySelectorAll('.resource-btn');
    resourceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cardTitle = this.closest('.resource-card').querySelector('h3').textContent;
            showResourceModal(cardTitle);
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip for login link
            if (href === '#') return;
            
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Active navigation link on scroll
    window.addEventListener('scroll', setActiveNavLink);
}

// Initialize animations
function initAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    const elementsToAnimate = document.querySelectorAll('.resource-card, .role-card, .health-card');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

// Quick Exit function - important safety feature
function quickExit() {
    // Show confirmation dialog
    if (confirm('Are you sure you want to exit quickly? This will redirect you to a neutral website.')) {
        // Redirect to a neutral website (Google in this case)
        window.location.href = 'https://www.google.com';
        
        // Clear the current page from browser history
        window.location.replace('about:blank');
        
        // Additional safety measures
        setTimeout(() => {
            window.close();
        }, 100);
    }
}

// Show resource modal
function showResourceModal(title) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-content">
                    <p>This feature would connect you to ${title.toLowerCase()} resources. In a full implementation, this would include:</p>
                    <ul>
                        <li>Direct contact information</li>
                        <li>Location-based services</li>
                        <li>Appointment scheduling</li>
                        <li>Secure messaging</li>
                    </ul>
                    <p>For your safety, please ensure you're in a secure location when accessing these resources.</p>
                </div>
                <div class="modal-footer">
                    <button class="btn-primary">Get Help Now</button>
                    <button class="btn-secondary modal-close-btn">Close</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to the page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add modal styles if not already present
    if (!document.querySelector('#modal-styles')) {
        const modalStyles = document.createElement('style');
        modalStyles.id = 'modal-styles';
        modalStyles.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.7);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
            }
            
            .modal {
                background-color: white;
                border-radius: var(--border-radius);
                width: 90%;
                max-width: 500px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: var(--shadow-lg);
                animation: slideUp 0.3s ease;
            }
            
            @keyframes slideUp {
                from { transform: translateY(50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: var(--spacing-md);
                border-bottom: 1px solid var(--light-gray);
            }
            
            .modal-header h3 {
                margin-bottom: 0;
                color: var(--primary-color);
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--gray-color);
                line-height: 1;
                transition: var(--transition-fast);
            }
            
            .modal-close:hover {
                color: var(--dark-color);
            }
            
            .modal-content {
                padding: var(--spacing-md);
            }
            
            .modal-content ul {
                margin-left: var(--spacing-md);
                margin-bottom: var(--spacing-md);
            }
            
            .modal-footer {
                padding: var(--spacing-md);
                border-top: 1px solid var(--light-gray);
                display: flex;
                gap: var(--spacing-sm);
                justify-content: flex-end;
            }
            
            .modal-close-btn {
                background-color: transparent;
                color: var(--gray-color);
                border: 1px solid var(--gray-color);
            }
        `;
        document.head.appendChild(modalStyles);
    }
    
    // Add event listeners to modal buttons
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    document.querySelector('.modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Close modal function
function closeModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.remove();
    }
}

// Clear browser history (simulated)
function clearBrowserHistory() {
    if (confirm('This will clear your recent browsing history. Are you sure?')) {
        alert('For your safety, please manually clear your browser history through your browser settings.\n\nIn most browsers, you can press Ctrl+Shift+Delete (Windows) or Command+Shift+Delete (Mac) to open the clear browsing data dialog.');
    }
}

// Set active navigation link based on scroll position
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSectionId = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active');
        }
    });
}

// Add a simple typewriter effect for hero title (optional)
function initTypewriter() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typewriter effect when hero section is in view
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            typeWriter();
            observer.unobserve(heroTitle);
        }
    }, { threshold: 0.5 });
    
    observer.observe(heroTitle);
}

// Call typewriter effect initialization
initTypewriter();