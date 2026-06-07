/* ==========================================================================
   CAVIRO WEBPAGE INTERACTION CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  
  // Safe execution depending on page DOM structure
  if (document.getElementById('project-request-form')) {
    initProjectRequestForm();
  }
  
  if (document.getElementById('project-modal')) {
    initPortfolio();
  }
});

/* ==========================================================================
   NAVIGATION & SCROLL EFFECTS
   ========================================================================== */
function initNavbar() {
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  const navLinksList = document.querySelectorAll('.nav-link');
  
  if (!header) return;

  // Navigation scroll state
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu on nav link click
    navLinksList.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Highlight active page link dynamically based on location.pathname
  const currentPath = window.location.pathname;
  navLinksList.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    const isHomePath = currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '';
    const isHomeLink = href === 'index.html' || href === '/' || href === './';

    if (isHomePath && isHomeLink) {
      link.classList.add('active');
    } else if (href !== 'index.html' && href !== '/' && href !== './' && currentPath.endsWith(href)) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   PROJECT REQUEST DISCOVERY FORM CONTROLLER
   ========================================================================== */
function initProjectRequestForm() {
  const form = document.getElementById('project-request-form');
  const formTitle = document.querySelector('#form-container > .inquiry-form-title');
  const successScreen = document.getElementById('form-success-screen');
  const restartBtn = document.getElementById('btn-form-restart');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate inputs
    const name = document.getElementById('req-name').value.trim();
    const email = document.getElementById('req-email').value.trim();
    const category = document.getElementById('req-category').value;
    const budget = document.getElementById('req-budget').value;
    const description = document.getElementById('req-description').value.trim();
    
    if (!name || !email || !category || !budget || !description) {
      alert('Please fill out all required parameters.');
      return;
    }
    
    // Hide form elements
    form.style.display = 'none';
    if (formTitle) formTitle.style.display = 'none';
    
    // Show success screen
    successScreen.style.display = 'block';
  });
  
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      // Reset fields
      form.reset();
      
      // Show form elements
      form.style.display = 'block';
      if (formTitle) formTitle.style.display = 'block';
      
      // Hide success screen
      successScreen.style.display = 'none';
    });
  }
}

/* ==========================================================================
   PORTFOLIO PROJECTS FILTERING & MODAL CONTAINER
   ========================================================================== */
const projectData = {
  aetheria: {
    title: 'Aetheria Real Estate Platform',
    category: 'Web Application',
    client: 'Aetheria Luxury Holdings',
    timeline: '6 Weeks',
    description: 'Aetheria is a bespoke high-end real estate presentation system designed for ultra-luxury developments. Built from the ground up to showcase architectural spaces with glassmorphism overlays and real-time interactive mapping. The site utilizes a customized web player for immersive tours, lightning-fast media compression algorithms, and serverless inquiries routing to broker dashboards.',
    features: [
      'Interactive 3D villa modeling modules',
      'Glassmorphic detail inspection modal grids',
      'Ultra-optimized high definition image rendering loads',
      'Serverless lead pipeline integrated with Zoho CRM',
      'Global multi-region performance optimization'
    ],
    image: '/src/assets/project_aetheria.png'
  },
  apex: {
    title: 'Apex Financial Analytics Dashboard',
    category: 'SaaS Platform',
    client: 'Apex Capital Partners',
    timeline: '8 Weeks',
    description: 'Apex Analytics is a premium data tracking cockpit engineered for equity funds and crypto-asset portfolios. Features micro-animations and glowing metrics indicators to provide a clean reading experience of high-frequency data streams. Built with canvas charts, dark-themed responsive layouts, custom transaction audits, and robust auth mechanisms.',
    features: [
      'Interactive canvas rendering charts',
      'Responsive data tables with fast column filters',
      'Multi-currency balance conversions API',
      'Dark neon visual widgets with hover indicator glows',
      'Two-factor authentication and token safety logs'
    ],
    image: '/src/assets/project_apex_analytics.png'
  },
  novus: {
    title: 'Novus Headless Luxury Fashion E-Shop',
    category: 'E-Commerce Website',
    client: 'Novus Haute Couture',
    timeline: '5 Weeks',
    description: 'Novus E-Commerce is a minimalist storefront constructed using a headless integration framework. The storefront communicates directly with Shopify APIs to load catalog listings in under 0.4 seconds. Features high-end layout presentation cards, sliding product configurators, and Stripe payment modules ensuring secure transactions.',
    features: [
      'Headless API setup with Shopify store backend',
      'Blazing-fast catalog indexing with client caching',
      'Sliding product sizing checkout panels',
      'Stripe Card and Apple Pay integration modules',
      'Dynamic inventory sync notifications'
    ],
    image: '/src/assets/project_novus_fashion.png'
  }
};

function initPortfolio() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBody = document.getElementById('modal-body-content');

  if (!modal || !modalBody) return;

  // 1. FILTERING FUNCTIONALITY
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active classes
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });

  // 2. MODAL OVERLAY LOGIC
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectKey = card.getAttribute('data-project');
      const data = projectData[projectKey];
      
      if (!data) return;
      
      // Populate modal content
      modalBody.innerHTML = `
        <img class="modal-hero-img" src="${data.image}" alt="${data.title} main screenshot">
        <div class="modal-info-box">
          <h3 class="modal-title">${data.title}</h3>
          
          <div class="modal-meta">
            <span>Category: <strong>${data.category}</strong></span>
            <span>Client: <strong>${data.client}</strong></span>
            <span>Timeline: <strong>${data.timeline}</strong></span>
          </div>
          
          <div class="modal-description">
            <p>${data.description}</p>
          </div>
          
          <h4 style="font-family:var(--font-heading); margin-bottom:15px; font-weight:700; color:var(--text-primary);">Delivered Integrations</h4>
          <div class="modal-features-list">
            ${data.features.map(feat => `
              <div class="modal-feature-item">
                <svg class="feature-check" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>${feat}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
      // Show modal
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    });
  });

  // Close modal function
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Resume background scrolling
  }

  if (modalClose && modalBackdrop) {
    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
  }
  
  // Close on Escape key press
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}
