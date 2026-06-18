/* ==========================================================================
   STACKLY - DATA CENTER & CLOUD SERVICES INTERACTIVE CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isActive = menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.classList.toggle('menu-open', isActive);
    });

    // Close menu when clicking a nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });
  }

  // ==========================================
  // 2. NAVBAR SCROLL EFFECT
  // ==========================================
  const navbarWrapper = document.getElementById('navbar-wrapper');

  const checkScroll = () => {
    if (navbarWrapper) {
      if (window.scrollY > 20) {
        navbarWrapper.classList.add('scrolled');
      } else {
        navbarWrapper.classList.remove('scrolled');
      }
    }
  };

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial check

  // ==========================================
  // 3. REVEAL-ON-SCROLL ANIMATION (IntersectionObserver)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  }

  // ==========================================
  // 4. FAQ ACCORDION SYSTEM
  // ==========================================
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const isActive = parent.classList.contains('active');

      // Close all FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Open clicked one if it was not active
      if (!isActive) {
        parent.classList.add('active');
      }
    });
  });

  // ==========================================
  // 5. LIVE STATS COUNTER SIMULATION
  // ==========================================
  const counters = document.querySelectorAll('.stat-counter');

  if (counters.length > 0) {
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const speed = 200; // time duration
      const updateCount = () => {
        const count = parseFloat(counter.innerText);
        const inc = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 15);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  }

  // ==========================================
  // 6. PRICING TOGGLE SYSTEM (index.html)
  // ==========================================
  const pricingToggle = document.getElementById('pricing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  const priceValues = document.querySelectorAll('.price-val');

  if (pricingToggle) {
    pricingToggle.addEventListener('change', () => {
      const isYearly = pricingToggle.checked;

      if (isYearly) {
        labelYearly.classList.add('active');
        labelMonthly.classList.remove('active');
      } else {
        labelMonthly.classList.add('active');
        labelYearly.classList.remove('active');
      }

      priceValues.forEach(price => {
        const monthlyPrice = parseFloat(price.getAttribute('data-monthly'));
        const yearlyPrice = parseFloat(price.getAttribute('data-yearly'));

        // Smooth fade and replace
        price.style.opacity = 0;
        setTimeout(() => {
          price.innerText = isYearly ? yearlyPrice : monthlyPrice;
          price.style.opacity = 1;
        }, 150);
      });
    });
  }

  // ==========================================
  // 7. ROUTING: HOME PAGE GENERAL REDIRECT
  // ==========================================
  // If user is on the home page, clicking any button/link in the page content (except header nav & auth buttons) redirects to 404.html
  const isHomepage = document.getElementById('home-root-indicator');
  if (isHomepage) {
    document.addEventListener('click', (e) => {
      const targetLink = e.target.closest('a, button, .btn');
      if (!targetLink) return;

      // Allow default behavior for navigation in navbar, header login, get started
      if (targetLink.closest('.navbar-wrapper') || targetLink.closest('.nav-menu')) {
        return; 
      }

      // Check if it's a social link in the footer or quick links in the footer that go to nav pages
      const href = targetLink.getAttribute('href');
      if (targetLink.closest('footer') && href && (href.endsWith('.html') || href.startsWith('#'))) {
        return; 
      }

      // Intercept and load 404.html
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  // ==========================================
  // 8. ROUTING: DASHBOARD GENERAL REDIRECT
  // ==========================================
  // If user is in dashboards, clicking any button except Logout redirects to 404.html
  const isUserDashboard = document.getElementById('user-dashboard-root');
  const isAdminDashboard = document.getElementById('admin-dashboard-root');

  if (isUserDashboard || isAdminDashboard) {
    // Simulate active metrics (latency, CPU, memory fluctuations)
    setInterval(() => {
      const cpuVal = document.getElementById('live-cpu-val');
      const memVal = document.getElementById('live-mem-val');
      const latencyVal = document.getElementById('live-latency-val');

      if (cpuVal) {
        const current = parseInt(cpuVal.innerText);
        const change = Math.floor(Math.random() * 7) - 3; // -3 to +3
        cpuVal.innerText = Math.max(10, Math.min(95, current + change)) + '%';
      }
      if (memVal) {
        const current = parseInt(memVal.innerText);
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        memVal.innerText = Math.max(20, Math.min(90, current + change)) + '%';
      }
      if (latencyVal) {
        const current = parseInt(latencyVal.innerText);
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        latencyVal.innerText = Math.max(5, Math.min(45, current + change)) + 'ms';
      }
    }, 3000);

    // Global listener for dashboard clicks
    // Global listener for dashboard clicks
document.addEventListener('click', (e) => {
  const targetLink = e.target.closest('a, button, .btn');
  if (!targetLink) return;

  // Allow Stackly logo to go to Home Page
  if (targetLink.closest('.dashboard-logo')) {
    return;
  }

  // Allow logout button
  if (targetLink.classList.contains('logout-btn') || targetLink.closest('.logout-btn')) {
    e.preventDefault();
    window.location.href = 'index.html';
    return;
  }

  // Check if it's the sidebar active button itself
  if (targetLink.classList.contains('active') && targetLink.closest('.dashboard-sidebar')) {
    e.preventDefault();
    return;
  }

  // Redirect everything else to 404.html
  e.preventDefault();
  window.location.href = '404.html';
});
  }

});
