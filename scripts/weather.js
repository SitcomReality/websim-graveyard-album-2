class WeatherSystem {
  constructor() {
    this.isRaining = false;
    this.particles = new ParticleSystem();
    this.setupEventListeners();
  }

  setupEventListeners() {
    const weatherToggle = document.getElementById('toggle-weather');
    weatherToggle.addEventListener('click', () => this.toggleRain());
  }

  toggleRain() {
    if (this.isRaining) {
      this.stopRain();
    } else {
      this.startRain();
    }
  }

  startRain() {
    this.isRaining = true;
    this.particles.startRain();
    
    // Update button text
    const weatherToggle = document.getElementById('toggle-weather');
    weatherToggle.textContent = 'Stop Rain';
  }

  stopRain() {
    this.isRaining = false;
    this.particles.stopRain();
    
    // Update button text
    const weatherToggle = document.getElementById('toggle-weather');
    weatherToggle.textContent = 'Start Rain';
  }

  // Placeholder for future day/night cycle
  setTimeOfDay(timeOfDay) {
    // This will be implemented in the future
    console.log(`Time of day set to: ${timeOfDay}`);
  }
}

