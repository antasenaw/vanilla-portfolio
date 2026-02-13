// ===== DOM ELEMENTS =====
const navbar = document.querySelector('.navbar');
const mobileNavbar = document.querySelector('.mobile-navbar');
const menuToggle = document.getElementById('menuToggle');
const mobileNavItems = document.getElementById('mobileNavItems');
const mainContent = document.querySelector('.main-content');
const projectsList = document.getElementById('projectsList');
const techList = document.getElementById('techList');
const contactList = document.getElementById('contactList');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  showDesktopNavbar();
  renderProjects();
  renderTechList();
  renderContactList();
  setupEventListeners();
  setupScrollListeners();
  setupSmoothScroll();
});

// ===== FUNCTIONS =====

/**
 * Show/hide desktop navbar based on screen size
 */
function showDesktopNavbar() {
  if (window.innerWidth >= 1024) {
    navbar.classList.add('show');
    mobileNavbar.classList.remove('show');
  } else {
    navbar.classList.remove('show');
    mobileNavbar.classList.add('show');
  }
}

/**
 * Render projects to the DOM
 */
function renderProjects() {
  projectsList.innerHTML = '';
  
  // Only show first 2 projects on home page
  const homProjects = PROJECT_LIST.slice(0, 2);
  
  homProjects.forEach((project) => {
    const projectCard = createProjectCard(project);
    projectsList.appendChild(projectCard);
  });
}

/**
 * Create a project card element with proper structure
 */
function createProjectCard(project) {
  const li = document.createElement('li');
  li.className = 'general-style frutiger-2 p-2';
  li.style.cursor = 'pointer';
  li.style.transition = 'all 0.2s ease-in-out';
  li.addEventListener('mouseenter', () => {
    li.style.transform = 'scale(1.02)';
  });
  li.addEventListener('mouseleave', () => {
    li.style.transform = 'scale(1)';
  });
  li.addEventListener('mousedown', () => {
    li.style.transform = 'scale(0.98)';
  });
  li.addEventListener('mouseup', () => {
    li.style.transform = 'scale(1)';
  });
  
  const linkWrapper = document.createElement('div');
  linkWrapper.className = 'flex-col justify-center general-style-no-shade';
  linkWrapper.style.display = 'flex';
  linkWrapper.style.flexDirection = 'column';
  linkWrapper.style.justifyContent = 'center';
  linkWrapper.style.borderRadius = '1rem';
  linkWrapper.style.border = 'solid 1px rgba(255, 255, 255, 0.1)';
  linkWrapper.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
  
  const img = document.createElement('img');
  img.src = project.imageData;
  img.alt = `${project.name} project preview`;
  img.className = 'project-image';
  img.style.borderRadius = '1rem 1rem 0 0';
  img.style.width = '100%';
  img.style.height = '200px';
  img.style.objectFit = 'cover';
  img.onerror = () => img.style.opacity = '0';
  
  const info = document.createElement('div');
  info.style.padding = '1rem';
  info.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
  info.style.borderRadius = '0 0 1rem 1rem';
  info.style.border = 'solid 1px rgba(255, 255, 255, 0.1)';
  info.style.borderTop = 'none';
  
  const name = document.createElement('h3');
  name.className = 'project-name';
  name.textContent = project.name;
  name.style.fontWeight = 'bold';
  name.style.fontSize = '1.25rem';
  name.style.marginBottom = '0.5rem';
  
  const desc = document.createElement('p');
  desc.className = 'project-description';
  desc.textContent = project.description;
  desc.style.fontSize = '0.9rem';
  desc.style.lineHeight = '1.5';
  desc.style.display = '-webkit-box';
  desc.style.webkitLineClamp = '2';
  desc.style.webkitBoxOrient = 'vertical';
  desc.style.overflow = 'hidden';
  
  info.appendChild(name);
  info.appendChild(desc);
  
  linkWrapper.appendChild(img);
  linkWrapper.appendChild(info);
  
  li.appendChild(linkWrapper);
  
  // Add click handler to open project details
  li.addEventListener('click', () => {
    openProjectDetails(project);
  });
  
  return li;
}

/**
 * Open project details modal (or navigate to project page)
 */
function openProjectDetails(project) {
  // You can either:
  // 1. Open a modal with project details
  // 2. Navigate to a project detail page
  // For now, we'll log it and show an alert
  console.log('Project clicked:', project);
  
  // Option: Create and show a modal
  showProjectModal(project);
}

/**
 * Show project modal with details
 */
function showProjectModal(project) {
  // Create modal if it doesn't exist
  let modal = document.getElementById('projectModal');
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'projectModal';
    modal.className = 'project-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close">&times;</button>
        <img class="modal-image" alt="">
        <div class="modal-body">
          <h2 class="modal-title"></h2>
          <p class="modal-description"></p>
          <div class="modal-links"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Close button handler
    modal.querySelector('.modal-close').addEventListener('click', () => {
      modal.classList.remove('show');
    });
    
    // Click outside to close
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('show');
      }
    });
  }
  
  // Populate modal
  modal.querySelector('.modal-image').src = project.imageData;
  modal.querySelector('.modal-image').alt = project.name;
  modal.querySelector('.modal-title').textContent = project.name;
  modal.querySelector('.modal-description').textContent = project.description;
  
  const linksContainer = modal.querySelector('.modal-links');
  linksContainer.innerHTML = '';
  
  if (project.live) {
    const liveLink = document.createElement('a');
    liveLink.href = project.live;
    liveLink.target = '_blank';
    liveLink.className = 'modal-link modal-link-primary';
    liveLink.textContent = 'View Live';
    linksContainer.appendChild(liveLink);
  }
  
  // Show modal
  modal.classList.add('show');
}

/**
 * Render technology list
 */
function renderTechList() {
  techList.innerHTML = '';
  
  TECH_LIST.forEach((tech) => {
    const li = document.createElement('li');
    li.className = 'tech-item';
    
    const displayName = tech.name.charAt(0) + tech.name.slice(1).replace('js', '.js');
    
    li.innerHTML = `
      <div class="tech-item-inner">
        <img src="${tech.logo}" alt="${displayName} logo" class="tech-logo">
        <span>${displayName}</span>
      </div>
    `;
    
    techList.appendChild(li);
  });
}

/**
 * Render contact list
 */
function renderContactList() {
  contactList.innerHTML = '';
  
  CONTACT_LIST.forEach((contact) => {
    const a = document.createElement('a');
    a.href = contact.link;
    a.target = '_blank';
    a.className = 'contact-link';
    a.rel = 'noopener noreferrer';
    
    a.innerHTML = `
      <div class="contact-link-inner">
        <img src="${contact.logo}" alt="${contact.name} logo" class="contact-logo">
        <span>${contact.name}</span>
      </div>
    `;
    
    contactList.appendChild(a);
  });
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  // Menu toggle
  menuToggle.addEventListener('click', () => {
    mobileNavItems.classList.toggle('show');
  });
  
  // Close mobile menu when link is clicked
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavItems.classList.remove('show');
    });
  });
  
  // Window resize handler
  window.addEventListener('resize', () => {
    showDesktopNavbar();
  });
}

/**
 * Setup scroll listeners for active nav links
 */
function setupScrollListeners() {
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 300) {
        current = section.getAttribute('id');
      }
    });
    
    // Update active nav links
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
    
    mobileNavLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * Setup smooth scroll behavior
 */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ===== MODAL STYLES (Added dynamically) =====
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .project-modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(5px);
    z-index: 2000;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }

  .project-modal.show {
    display: flex;
  }

  .modal-content {
    background-color: rgba(255, 255, 255, 0.05);
    padding: .5rem;
    gap: .5rem;
    display: flex;
    flex-direction: column;
  }

  .modal-body, .modal-image {
    background-color: rgba(255, 255, 255, 0.05);
    border-radius: 1rem;
  }

  .modal-content {
    background-color: rgba(10, 10, 10, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 1rem;
    max-width: 600px;
    width: 100%;
    max-height: 80vh;
    overflow-y: auto;
    position: relative;
  }

  .modal-close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.75);
    font-size: 2rem;
    cursor: pointer;
    z-index: 10;
  }

  .modal-image {
    width: 100%;
    height: 300px;
    object-fit: cover;
    border-radius: 1rem 1rem 0 0;
  }

  .modal-body {
    padding: 2rem;
  }

  .modal-title {
    font-size: 1.75rem;
    font-weight: bold;
    margin-bottom: 1rem;
    color: rgba(255, 255, 255, 1);
  }

  .modal-description {
    color: rgba(255, 255, 255, 0.75);
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  .modal-links {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .modal-link {
    padding: 0.75rem 1.5rem;
    background-color: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 1rem;
    color: rgba(255, 255, 255, 0.75);
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
  }

  .modal-link:hover {
    background-color: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
  }

  .modal-link-primary {
    background-color: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.75);
    border-radius: 1rem;
  }

  .modal-link-primary:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }
`;

document.head.appendChild(styleSheet);
