class ParticleSystem {
  constructor() {
    this.particles = [];
    this.isActive = false;
    this.rainContainer = null;
    this.maxParticles = 200;
    
    // Create container for rain
    this.createRainContainer();
  }

  createRainContainer() {
    this.rainContainer = document.createElement('div');
    this.rainContainer.className = 'rain-container';
    document.body.appendChild(this.rainContainer);
  }

  startRain() {
    if (this.isActive) return;
    this.isActive = true;
    this.rainInterval = setInterval(() => this.createRaindrop(), 50);
    this.splashInterval = setInterval(() => this.createSplash(), 200);
    
    // Add rainy class to sky and horizon
    document.querySelector('.sky').classList.add('rainy');
    document.querySelector('.horizon').classList.add('rainy');
  }

  stopRain() {
    if (!this.isActive) return;
    this.isActive = false;
    clearInterval(this.rainInterval);
    clearInterval(this.splashInterval);
    
    // Remove all raindrops and splashes from the rain container
    while (this.rainContainer.firstChild) {
      this.rainContainer.removeChild(this.rainContainer.firstChild);
    }
    
    // Remove rainy class
    document.querySelector('.sky').classList.remove('rainy');
    document.querySelector('.horizon').classList.remove('rainy');
  }

  createRaindrop() {
    if (this.rainContainer.childElementCount > this.maxParticles) {
      // Remove oldest raindrop
      this.rainContainer.removeChild(this.rainContainer.firstChild);
    }
    
    const raindrop = document.createElement('div');
    raindrop.className = 'raindrop';
    
    // Random position
    const x = Math.random() * window.innerWidth;
    raindrop.style.left = `${x}px`;
    
    // Random animation duration (speed variation)
    const duration = 0.8 + Math.random() * 0.4;
    raindrop.style.animationDuration = `${duration}s`;
    
    this.rainContainer.appendChild(raindrop);
    
    // Remove after animation completes
    setTimeout(() => {
      if (raindrop.parentNode === this.rainContainer) {
        this.rainContainer.removeChild(raindrop);
      }
    }, duration * 1000);
  }

  createSplash() {
    if (!this.isActive) return;
    
    // Get all tombstones
    const tombstones = document.querySelectorAll('.tombstone');
    if (tombstones.length === 0) return;
    
    // Select a random tombstone
    const randomTombstone = tombstones[Math.floor(Math.random() * tombstones.length)];
    const tombstoneRect = randomTombstone.getBoundingClientRect();
    
    // Check if tombstone is reasonably visible before creating splash
    // (e.g. its top is above the bottom of the viewport and its bottom is below the top of the viewport)
    if (tombstoneRect.top > window.innerHeight || tombstoneRect.bottom < 0) {
        return; // Don't create splash for off-screen tombstones
    }

    // Create splash at the top edge of the tombstone
    const splash = document.createElement('div');
    splash.className = 'splash';
    
    // Random position along the top edge
    const x = tombstoneRect.left + Math.random() * tombstoneRect.width;
    const y = tombstoneRect.top; // This is viewport-relative
    
    splash.style.left = `${x}px`;
    splash.style.top = `${y}px`;
    
    // Random direction for splash particles
    const angle = Math.random() * Math.PI * 2;
    const distance = 10 + Math.random() * 10;
    splash.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    splash.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    
    this.rainContainer.appendChild(splash); // Append to rainContainer
    
    // Create multiple splash particles
    for (let i = 0; i < 5; i++) {
      const particle = document.createElement('div');
      particle.className = 'splash';
      
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      
      const particleAngle = Math.random() * Math.PI * 2;
      const particleDistance = 5 + Math.random() * 15;
      particle.style.setProperty('--dx', `${Math.cos(particleAngle) * particleDistance}px`);
      particle.style.setProperty('--dy', `${Math.sin(particleAngle) * particleDistance}px`);
      
      this.rainContainer.appendChild(particle); // Append to rainContainer
      
      // Remove after animation
      setTimeout(() => {
        if (particle.parentNode === this.rainContainer) { // Check parentNode
          this.rainContainer.removeChild(particle);
        }
      }, 500);
    }
    
    // Remove main splash after animation
    setTimeout(() => {
      if (splash.parentNode === this.rainContainer) { // Check parentNode
        this.rainContainer.removeChild(splash);
      }
    }, 500);
  }
}