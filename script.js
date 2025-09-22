// DeSantis Landscaping Website JavaScript

// Mobile menu functionality
let mobileMenuOpen = false;

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-menu-overlay');
  
  mobileMenuOpen = !mobileMenuOpen;
  
  if (mobileMenuOpen) {
    mobileMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  } else {
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close mobile menu when clicking overlay
function closeMobileMenu() {
  if (mobileMenuOpen) {
    toggleMobileMenu();
  }
}

// Smooth scroll to contact section
function scrollToContact() {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  } else {
    // Fallback: scroll to bottom
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }
}

// Smooth scroll to any section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Header scroll effect
function handleHeaderScroll() {
  const header = document.querySelector('.flex.items-center.bg-white.p-4.pb-2.justify-between');
  if (header) {
    if (window.scrollY > 100) {
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
      header.classList.add('header-scroll');
    } else {
      header.style.boxShadow = 'none';
      header.classList.remove('header-scroll');
    }
  }
}

// Intersection Observer for animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
      }
    });
  }, observerOptions);

  // Observe service cards
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    observer.observe(card);
  });

  // Observe testimonial cards
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  testimonialCards.forEach(card => {
    observer.observe(card);
  });
}

// Form handling (if contact form is added)
function handleContactForm(event) {
  event.preventDefault();
  
  // Get form data
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  
  // Basic validation
  if (!data.name || !data.email || !data.message) {
    showNotification('Please fill in all required fields.', 'error');
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showNotification('Please enter a valid email address.', 'error');
    return;
  }
  
  // Simulate form submission
  showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
  event.target.reset();
}

// Notification system
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  // Style the notification
  Object.assign(notification.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    color: 'white',
    fontWeight: '500',
    zIndex: '10000',
    transform: 'translateX(100%)',
    transition: 'transform 0.3s ease'
  });
  
  // Set background color based on type
  const colors = {
    success: '#42a112',
    error: '#dc2626',
    info: '#2563eb'
  };
  notification.style.backgroundColor = colors[type] || colors.info;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 5000);
}

// Lazy loading for images
function setupLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('image-loading');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => {
    img.classList.add('image-loading');
    imageObserver.observe(img);
  });
}

// Service card click handling
function handleServiceCardClick(serviceName) {
  // You can add specific functionality for each service
  console.log(`Service clicked: ${serviceName}`);
  
  // Example: Show service details modal or navigate to service page
  showNotification(`Learn more about ${serviceName}`, 'info');
}

// Social media link handling
function handleSocialClick(platform) {
  // You can add specific URLs for each platform
  const socialUrls = {
    facebook: 'https://facebook.com/desantislandscaping',
    twitter: 'https://twitter.com/desantislandscaping',
    instagram: 'https://instagram.com/desantislandscaping'
  };
  
  if (socialUrls[platform]) {
    window.open(socialUrls[platform], '_blank');
  }
}

// Bottom navigation active state
function updateBottomNavActive() {
  const sections = ['home', 'services', 'contact', 'about'];
  const navItems = document.querySelectorAll('.bottom-nav-item');
  
  // Only update on mobile devices
  if (window.innerWidth >= 768) return;
  
  sections.forEach((section, index) => {
    const element = document.getElementById(section);
    if (element) {
      const rect = element.getBoundingClientRect();
      const isVisible = rect.top <= 100 && rect.bottom >= 100;
      
      if (isVisible && navItems[index]) {
        navItems.forEach(item => item.classList.remove('active'));
        navItems[index].classList.add('active');
      }
    }
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Add smooth scrolling to all anchor links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      scrollToSection(targetId);
    });
  });
  
  // Add click handlers to service cards
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('click', function() {
      const serviceName = this.querySelector('h2').textContent;
      handleServiceCardClick(serviceName);
    });
  });
  
  // Add click handlers to social media links
  const socialLinks = document.querySelectorAll('.social-icon');
  socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const platform = this.closest('a').getAttribute('data-platform');
      if (platform) {
        handleSocialClick(platform);
      }
    });
  });
  
  // Setup scroll effects
  window.addEventListener('scroll', handleHeaderScroll);
  window.addEventListener('scroll', updateBottomNavActive);
  
  // Setup animations
  setupScrollAnimations();
  
  // Setup lazy loading
  setupLazyLoading();
  
  // Close mobile menu on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenuOpen) {
      closeMobileMenu();
    }
  });
  
  // Handle form submission if contact form exists
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }
  
  console.log('DeSantis Landscaping website initialized successfully!');
});

// Utility functions
const utils = {
  // Debounce function for performance
  debounce: function(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },
  
  // Format phone number
  formatPhone: function(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phone;
  },
  
  // Validate email
  validateEmail: function(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
};

// Export functions for global access
window.DeSantisLandscaping = {
  toggleMobileMenu,
  closeMobileMenu,
  scrollToContact,
  scrollToSection,
  showNotification,
  handleServiceCardClick,
  handleSocialClick,
  utils
};

