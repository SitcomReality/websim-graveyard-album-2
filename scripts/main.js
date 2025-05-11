document.addEventListener('DOMContentLoaded', () => {
  const app = new GraveyardAlbum();
  app.init();
});

class GraveyardAlbum {
  constructor() {
    this.tracks = tracks;
    this.weatherSystem = new WeatherSystem();
  }

  init() {
    this.renderTombstones();
    
    // Calculate and set dynamic styles based on viewport
    this.adjustLayout();
    window.addEventListener('resize', () => this.adjustLayout());
  }

  renderTombstones() {
    const container = document.getElementById('tombstones-container');
    container.innerHTML = ''; // Clear existing tombstones
    
    // Calculate how many tombstones to show per row based on viewport width
    const tombstonesPerRow = this.calculateTombstonesPerRow();
    
    // Group tracks into rows
    const rows = [];
    for (let i = 0; i < this.tracks.length; i += tombstonesPerRow) {
      rows.push(this.tracks.slice(i, i + tombstonesPerRow));
    }
    
    // Create rows of tombstones
    rows.forEach((row, rowIndex) => {
      const rowElement = document.createElement('div');
      rowElement.className = 'tombstone-row';
      
      // Create tombstones in this row
      row.forEach(track => {
        const wrapper = document.createElement('div');
        wrapper.className = 'tombstone-wrapper';
        
        const tombstone = document.createElement('div');
        tombstone.className = 'tombstone';
        tombstone.dataset.trackId = track.id;
        
        tombstone.innerHTML = `
          <div class="tombstone-header">
            <div class="track-number">${track.id}</div>
            <h3 class="track-title">${track.title}</h3>
          </div>
          <div class="tombstone-body">
            <!-- Space for future content like duration -->
          </div>
          <div class="tombstone-footer">
            <button class="tombstone-btn btn-listen">Listen</button>
            <button class="tombstone-btn btn-lyrics">Lyrics</button>
            <button class="tombstone-btn btn-share">Share</button>
            <button class="tombstone-btn btn-download">Download</button>
          </div>
        `;
        
        wrapper.appendChild(tombstone);
        rowElement.appendChild(wrapper);
      });
      
      container.appendChild(rowElement);
    });
    
    // Setup event listeners for buttons
    this.setupTombstoneInteractions();
  }

  calculateTombstonesPerRow() {
    const width = window.innerWidth;
    
    if (width < 480) return 1;
    if (width < 768) return 2;
    if (width < 1024) return 3;
    if (width < 1440) return 4;
    return 5;
  }

  adjustLayout() {
    const tombstonesPerRow = this.calculateTombstonesPerRow();
    const container = document.getElementById('tombstones-container');
    
    // If the layout needs to change significantly (like from multi-column to single)
    // we might need to re-render the entire grid
    const currentRowsHaveMultiple = container.querySelector('.tombstone-row')?.children.length > 1;
    
    if ((tombstonesPerRow === 1 && currentRowsHaveMultiple) ||
        (tombstonesPerRow > 1 && !currentRowsHaveMultiple)) {
      this.renderTombstones();
    }
  }

  setupTombstoneInteractions() {
    // Listen button
    document.querySelectorAll('.btn-listen').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Playing track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
    
    // Lyrics button
    document.querySelectorAll('.btn-lyrics').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Showing lyrics for track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
    
    // Share button
    document.querySelectorAll('.btn-share').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Sharing track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
    
    // Download button
    document.querySelectorAll('.btn-download').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Downloading track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
  }
}