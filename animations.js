// Advanced Animation Controller for Agency 44 Landing Page

class AnimationController {
    constructor() {
        this.observers = new Map();
        this.animationQueue = [];
        this.isAnimating = false;
        this.init();
    }

    init() {
        this.setupIntersectionObservers();
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupPageLoadAnimations();
        this.setupPerformanceOptimizations();
    }

    // Intersection Observer for scroll-triggered animations
    setupIntersectionObservers() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };

        this.scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements
        const animatedElements = document.querySelectorAll(`
            .service-card,
            .about-text,
            .about-visual,
            .contact-info,
            .contact-form,
            .section-header,
            .stat,
            .contact-item
        `);

        animatedElements.forEach(el => {
            this.scrollObserver.observe(el);
        });
    }

    // Trigger animation for element
    triggerAnimation(element) {
        const animationType = element.dataset.animation || this.getDefaultAnimation(element);
        
        switch (animationType) {
            case 'fadeInUp':
                this.fadeInUp(element);
                break;
            case 'slideInLeft':
                this.slideInLeft(element);
                break;
            case 'slideInRight':
                this.slideInRight(element);
                break;
            case 'scaleIn':
                this.scaleIn(element);
                break;
            case 'bounceIn':
                this.bounceIn(element);
                break;
            default:
                this.fadeIn(element);
        }
    }

    // Get default animation based on element
    getDefaultAnimation(element) {
        if (element.classList.contains('service-card')) return 'fadeInUp';
        if (element.classList.contains('about-text')) return 'slideInLeft';
        if (element.classList.contains('about-visual')) return 'slideInRight';
        if (element.classList.contains('contact-form')) return 'scaleIn';
        return 'fadeIn';
    }

    // Animation methods
    fadeIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    fadeInUp(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    slideInLeft(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateX(-50px)';
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        });
    }

    slideInRight(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateX(50px)';
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        });
    }

    scaleIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.8)';
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        });
    }

    bounceIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.3)';
        element.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        });
    }

    // Scroll-based animations
    setupScrollAnimations() {
        let ticking = false;

        const updateScrollAnimations = () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-visual, .globe-container');
            
            parallaxElements.forEach(element => {
                const rate = scrolled * -0.3;
                element.style.transform = `translateY(${rate}px)`;
            });

            // Navbar background opacity
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                const opacity = Math.min(scrolled / 100, 1);
                navbar.style.background = `rgba(255, 255, 255, ${0.95 * opacity})`;
            }

            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollAnimations);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick, { passive: true });
    }

    // Hover animations
    setupHoverAnimations() {
        // Service cards hover effect
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateCardHover(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateCardHover(card, false);
            });
        });

        // Button hover effects
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.animateButtonHover(button, true);
            });
            
            button.addEventListener('mouseleave', () => {
                this.animateButtonHover(button, false);
            });
        });

        // Floating cards hover
        const floatingCards = document.querySelectorAll('.card');
        floatingCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateFloatingCard(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateFloatingCard(card, false);
            });
        });
    }

    animateCardHover(card, isHovering) {
        const icon = card.querySelector('.service-icon');
        
        if (isHovering) {
            card.style.transform = 'translateY(-8px) scale(1.02)';
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
            }
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        }
    }

    animateButtonHover(button, isHovering) {
        if (isHovering) {
            button.style.transform = 'translateY(-2px)';
        } else {
            button.style.transform = 'translateY(0)';
        }
    }

    animateFloatingCard(card, isHovering) {
        if (isHovering) {
            card.style.transform = 'translateY(-10px) scale(1.05)';
            card.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)';
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        }
    }

    // Page load animations
    setupPageLoadAnimations() {
        // Hero section animations
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroButtons = document.querySelector('.hero-buttons');
        const heroVisual = document.querySelector('.hero-visual');

        if (heroTitle) {
            setTimeout(() => this.fadeInUp(heroTitle), 300);
        }
        if (heroSubtitle) {
            setTimeout(() => this.fadeInUp(heroSubtitle), 600);
        }
        if (heroButtons) {
            setTimeout(() => this.fadeInUp(heroButtons), 900);
        }
        if (heroVisual) {
            setTimeout(() => this.slideInRight(heroVisual), 500);
        }

        // Stagger service cards animation
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, index) => {
            setTimeout(() => {
                this.fadeInUp(card);
            }, 1000 + (index * 100));
        });
    }

    // Performance optimizations
    setupPerformanceOptimizations() {
        // Throttle scroll events
        this.throttledScroll = this.throttle(this.handleScroll.bind(this), 16);
        window.addEventListener('scroll', this.throttledScroll, { passive: true });

        // Reduce motion for users who prefer it
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.disableAnimations();
        }

        // Listen for reduced motion preference changes
        window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
            if (e.matches) {
                this.disableAnimations();
            } else {
                this.enableAnimations();
            }
        });
    }

    handleScroll() {
        // Additional scroll handling can be added here
    }

    disableAnimations() {
        document.documentElement.style.setProperty('--animation-duration', '0.01ms');
        document.documentElement.style.setProperty('--animation-delay', '0ms');
        
        // Disable specific animations
        const animatedElements = document.querySelectorAll('[style*="transition"], [style*="animation"]');
        animatedElements.forEach(el => {
            el.style.transition = 'none';
            el.style.animation = 'none';
        });
    }

    enableAnimations() {
        document.documentElement.style.removeProperty('--animation-duration');
        document.documentElement.style.removeProperty('--animation-delay');
    }

    // Utility functions
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, wait) {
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

    // Cleanup method
    destroy() {
        if (this.scrollObserver) {
            this.scrollObserver.disconnect();
        }
        window.removeEventListener('scroll', this.throttledScroll);
    }
}

// Initialize animation controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.animationController = new AnimationController();
});

// Additional utility animations
class UtilityAnimations {
    static shake(element) {
        element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }

    static pulse(element) {
        element.style.animation = 'pulse 1s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 1000);
    }

    static highlight(element) {
        element.style.background = 'rgba(255, 215, 0, 0.3)';
        element.style.transition = 'background 0.3s ease';
        setTimeout(() => {
            element.style.background = '';
        }, 2000);
    }
}

// Add shake animation CSS
const shakeStyles = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = shakeStyles;
document.head.appendChild(styleSheet);

// Export for use in other scripts
window.UtilityAnimations = UtilityAnimations;
