
let __mx = 0, __my = 0, __dirScale = 1;

function applyParallax(mx, my) {
  const bgEl = document.querySelector('.background');
  if (bgEl) {
    const dist = Math.hypot(mx, my);
    const baseScale = 1 + Math.min(dist * 0.3, 0.15);
    const scale = baseScale * __dirScale;
    bgEl.style.transform = `translate(${mx * 10}px, ${my * 5}px) scale(${scale})`;
  }
  const c1 = document.querySelector('.clouds');
  const c2 = document.querySelector('.clouds2');
  if (c1) c1.style.transform = `translate(${mx * 30}px, ${my * 10}px)`;
  if (c2) c2.style.transform = `translate(${mx * 60}px, ${my * 20}px)`;
  const img = document.querySelector('.main-image');
  if (img) img.style.transform = `perspective(600px) rotateY(${mx * 30}deg) rotateX(${-(my * 30)}deg)`;
}

// Removed mouse-based movement; parallax only responds to scroll

document.addEventListener('scroll', () => {
  const current = window.scrollY || 0;
  if (!document.__lastSY && document.__lastSY !== 0) document.__lastSY = current;
  const dirDown = current > document.__lastSY;
  __dirScale = dirDown ? 0.985 : 1.015;
  // use neutral mx,my so scroll alone affects scale (no mouse parallax)
  applyParallax(0, 0);
  clearTimeout(document.__dirScaleT);
  document.__dirScaleT = setTimeout(() => {
    __dirScale = 1;
    applyParallax(0, 0);
  }, 140);
  document.__lastSY = current;
}, { passive: true });

document.addEventListener('DOMContentLoaded', () => {
  // Wire-like sound trigger for wind audio
  const wire = document.querySelector('.wire-audio');
  const wind = document.getElementById('wind-audio');
  
  // Initialize audio settings
  if (wind) {
    wind.volume = 0.6;
    wind.preload = 'auto';
    wind.loop = true;
    // Ensure audio is ready to play
    wind.load();
    
    // Handle audio loading
    wind.addEventListener('canplaythrough', () => {
      console.log('Audio is ready to play');
    });
    
    wind.addEventListener('error', (e) => {
      console.error('Audio loading error:', e);
    });
  }
  
  if (wire && wind) {
    console.log('Wire button and wind audio found');
    console.log('Wire button position:', wire.getBoundingClientRect());
    console.log('Wire button z-index:', window.getComputedStyle(wire).zIndex);
    
    wire.addEventListener('click', async (e) => {
      e.preventDefault();
      console.log('Wire button clicked!');
      
      try {
        if (wind.paused) {
          console.log('Attempting to play audio...');
          // Try to play the audio
          await wind.play();
          wire.setAttribute('aria-pressed', 'true');
          console.log('Wind sound started successfully');
        } else {
          console.log('Pausing audio...');
          wind.pause();
          wire.setAttribute('aria-pressed', 'false');
          console.log('Wind sound paused');
        }
      } catch (error) {
        console.error('Audio play failed:', error);
        // If autoplay is blocked, show user interaction needed
        if (error.name === 'NotAllowedError') {
          alert('Please click the sound button to enable audio.');
        } else {
          alert('Audio error: ' + error.message);
        }
      }
    });

    // Add visual feedback on click
    wire.addEventListener('mousedown', () => {
      wire.style.transform = 'scale(0.95)';
    });
    
    wire.addEventListener('mouseup', () => {
      wire.style.transform = 'scale(1)';
    });
    
    wire.addEventListener('mouseleave', () => {
      wire.style.transform = 'scale(1)';
    });
  }

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Contact form handling
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const name = contactForm.querySelector('input[type="text"]').value;
      const email = contactForm.querySelector('input[type="email"]').value;
      const phone = contactForm.querySelector('input[type="tel"]').value;
      const message = contactForm.querySelector('textarea').value;
      
      // Simple validation
      if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
      }
      
      // Simulate form submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        alert('Thank you for your message! We\'ll get back to you soon.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 2000);
    });
  }

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  const animatedElements = document.querySelectorAll('.feature-card, .gallery-item, .about-text, .contact-info');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Navbar background on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(0,0,0,0.8)';
      navbar.style.backdropFilter = 'blur(10px)';
    } else {
      navbar.style.background = 'rgba(0,0,0,0.35)';
      navbar.style.backdropFilter = 'none';
    }
  });

  // Counter animation for hero stats
  const stats = document.querySelectorAll('.stat h3');
  const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current) + (target >= 100 ? '+' : 'm');
    }, 20);
  };

  // Trigger counter animation when hero section is visible
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        stats.forEach(stat => {
          const text = stat.textContent;
          const number = parseInt(text.replace(/\D/g, ''));
          if (number) {
            animateCounter(stat, number);
          }
        });
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroObserver.observe(heroSection);
  }
});