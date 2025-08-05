/*---------------------------------------------------------------------
    File Name: custom-components.js
    Description: Custom JavaScript components to replace Bootstrap functionality
---------------------------------------------------------------------*/

// Custom Navbar Toggle Functionality
class CustomNavbar {
    constructor() {
        this.init();
    }

    init() {
        // Find all navbar togglers
        const togglers = document.querySelectorAll('.navbar-toggler');
        
        togglers.forEach(toggler => {
            toggler.addEventListener('click', (e) => {
                e.preventDefault();
                const target = toggler.getAttribute('data-target');
                const targetElement = document.querySelector(target);
                
                if (targetElement) {
                    this.toggleCollapse(targetElement);
                }
            });
        });
    }

    toggleCollapse(element) {
        if (element.classList.contains('show')) {
            element.classList.remove('show');
        } else {
            element.classList.add('show');
        }
    }
}

// Custom Carousel Functionality
class CustomCarousel {
    constructor(element, options = {}) {
        this.element = element;
        this.options = {
            interval: options.interval || 5000,
            pause: options.pause || 'hover',
            wrap: options.wrap !== false,
            keyboard: options.keyboard !== false,
            ...options
        };
        
        this.items = this.element.querySelectorAll('.carousel-item');
        this.indicators = this.element.querySelectorAll('.carousel-indicators li');
        this.currentIndex = 0;
        this.isPlaying = false;
        this.intervalId = null;
        
        this.init();
    }

    init() {
        // Set first item as active
        if (this.items.length > 0) {
            this.items[0].classList.add('active');
            if (this.indicators.length > 0) {
                this.indicators[0].classList.add('active');
            }
        }

        // Add event listeners for indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });

        // Add keyboard navigation
        if (this.options.keyboard) {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    this.prev();
                } else if (e.key === 'ArrowRight') {
                    this.next();
                }
            });
        }

        // Add touch/swipe support
        this.addTouchSupport();

        // Start autoplay if interval is set
        if (this.options.interval && this.options.interval > 0) {
            this.play();
        }

        // Pause on hover
        if (this.options.pause === 'hover') {
            this.element.addEventListener('mouseenter', () => this.pause());
            this.element.addEventListener('mouseleave', () => this.play());
        }
    }

    goToSlide(index) {
        if (index < 0 || index >= this.items.length || index === this.currentIndex) {
            return;
        }

        // Remove active class from current item and indicator
        this.items[this.currentIndex].classList.remove('active');
        if (this.indicators[this.currentIndex]) {
            this.indicators[this.currentIndex].classList.remove('active');
        }

        // Add active class to new item and indicator
        this.currentIndex = index;
        this.items[this.currentIndex].classList.add('active');
        if (this.indicators[this.currentIndex]) {
            this.indicators[this.currentIndex].classList.add('active');
        }
    }

    next() {
        const nextIndex = (this.currentIndex + 1) % this.items.length;
        this.goToSlide(nextIndex);
    }

    prev() {
        const prevIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
        this.goToSlide(prevIndex);
    }

    play() {
        if (this.isPlaying || this.options.interval <= 0) {
            return;
        }

        this.isPlaying = true;
        this.intervalId = setInterval(() => {
            this.next();
        }, this.options.interval);
    }

    pause() {
        if (!this.isPlaying) {
            return;
        }

        this.isPlaying = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    addTouchSupport() {
        let startX = 0;
        let startY = 0;

        this.element.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX;
            startY = e.touches[0].pageY;
        });

        this.element.addEventListener('touchmove', (e) => {
            if (!startX || !startY) {
                return;
            }

            const xDiff = startX - e.touches[0].pageX;
            const yDiff = startY - e.touches[0].pageY;

            if (Math.abs(xDiff) > Math.abs(yDiff)) {
                if (xDiff > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }

            startX = 0;
            startY = 0;
        });
    }
}

// Initialize components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize custom navbar
    new CustomNavbar();

    // Initialize custom carousels
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => {
        const options = {};
        
        // Check for data attributes
        if (carousel.hasAttribute('data-interval')) {
            options.interval = parseInt(carousel.getAttribute('data-interval'));
        }
        if (carousel.hasAttribute('data-pause')) {
            options.pause = carousel.getAttribute('data-pause');
        }
        if (carousel.hasAttribute('data-wrap')) {
            options.wrap = carousel.getAttribute('data-wrap') === 'true';
        }
        if (carousel.hasAttribute('data-keyboard')) {
            options.keyboard = carousel.getAttribute('data-keyboard') === 'true';
        }

        new CustomCarousel(carousel, options);
    });
});

// Global functions for backward compatibility
window.CustomCarousel = CustomCarousel;
window.CustomNavbar = CustomNavbar;
