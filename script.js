/**
 * Portfolio Script
 * Gère les interactions et animations du portfolio
 */

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
  initAnimations();
  initCTAButton();
  initTechPills();
});

/**
 * Initialise les animations au chargement de la page
 */
function initAnimations() {
  // Les animations CSS sont déjà gérées par les classes
  // On peut ajouter des animations supplémentaires si nécessaire
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
      }
    });
  }, {
    threshold: 0.1
  });

  // Observer les éléments animés
  const animatedElements = document.querySelectorAll('.animate-fade-up');
  animatedElements.forEach(el => observer.observe(el));
}

/**
 * Initialise le bouton CTA
 */
function initCTAButton() {
  const ctaButton = document.getElementById('cta-button');
  
  if (ctaButton) {
    ctaButton.addEventListener('click', function() {
      // Ajouter votre logique ici (scroll vers une section, ouverture d'un modal, etc.)
      console.log('Bouton CTA cliqué');
      
      // Exemple : scroll vers une section projets (si elle existe)
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      } else {
        // Sinon, afficher un message ou rediriger
        alert('Section projets à venir !');
      }
    });

    // Animation au survol
    ctaButton.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
    });

    ctaButton.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  }
}

/**
 * Initialise les interactions des tech pills
 */
function initTechPills() {
  const techPills = document.querySelectorAll('.tech-pill');
  
  techPills.forEach(pill => {
    pill.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
    });

    pill.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });

    // Optionnel : ajouter un effet de clic
    pill.addEventListener('click', function() {
      const tech = this.textContent;
      console.log(`Technologie sélectionnée : ${tech}`);
      // Vous pouvez ajouter une logique ici (filtrage, affichage de détails, etc.)
    });
  });
}

/**
 * Gère le scroll smooth pour les ancres
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

/**
 * Ajoute un effet de parallaxe léger sur les blobs de fond
 */
function initParallax() {
  const blobs = document.querySelectorAll('.bg-blob');
  
  window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    blobs.forEach((blob, index) => {
      const speed = (index + 1) * 0.5;
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;
      
      blob.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

// Initialiser le parallaxe si l'utilisateur n'a pas désactivé les animations
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  initParallax();
}