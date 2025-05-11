document.addEventListener('DOMContentLoaded', () => {
  const app = new GraveyardAlbum();
  app.init();
});

class GraveyardAlbum {
  constructor() {
    this.tracks = tracks;
    this.weatherSystem = new WeatherSystem();
    this.currentTombstoneBaseWidth = 0;
    this.currentGap = 0;
  }

  init() {
    this.renderTombstones(); 
    window.addEventListener('resize', () => this.adjustLayout());
  }

  updateTombstoneDimensions(tombstonesPerRowMax) {
    const container = document.getElementById('tombstones-container');
    if (!container) return;

    const containerWidth = container.offsetWidth;

    let gapValue = 0;
    const tempRow = document.createElement('div');
    tempRow.className = 'tombstone-row';
    tempRow.style.visibility = 'hidden';
    tempRow.style.position = 'absolute'; 
    container.appendChild(tempRow);
    const gapStyle = window.getComputedStyle(tempRow).gap;
    container.removeChild(tempRow);

    if (gapStyle && gapStyle !== 'normal' && !gapStyle.startsWith('0')) {
        if (gapStyle.endsWith('px')) {
            gapValue = parseFloat(gapStyle);
        } else if (gapStyle.endsWith('rem')) {
            gapValue = parseFloat(gapStyle) * parseFloat(getComputedStyle(document.documentElement).fontSize);
        } else {
            console.warn("Could not parse gap style:", gapStyle, "Falling back to 0px for calculations.");
            gapValue = 0;
        }
    }
    this.currentGap = gapValue;

    const totalGapWidth = (tombstonesPerRowMax > 1) ? (tombstonesPerRowMax - 1) * this.currentGap : 0;
    let availableWidthForTombstones = containerWidth - totalGapWidth;
    
    if (availableWidthForTombstones < 0) availableWidthForTombstones = 0;

    this.currentTombstoneBaseWidth = tombstonesPerRowMax > 0 ? availableWidthForTombstones / tombstonesPerRowMax : containerWidth;

    if (this.currentTombstoneBaseWidth < 0) { 
        this.currentTombstoneBaseWidth = tombstonesPerRowMax === 1 ? containerWidth : 10; 
    }
  }

  renderTombstones() {
    const container = document.getElementById('tombstones-container');
    container.innerHTML = ''; 

    const tombstonesPerRowMax = this.calculateTombstonesPerRow();
    this.updateTombstoneDimensions(tombstonesPerRowMax); 

    const rowsOfTracks = [];
    for (let i = 0; i < this.tracks.length; i += tombstonesPerRowMax) {
      rowsOfTracks.push(this.tracks.slice(i, i + tombstonesPerRowMax));
    }

    rowsOfTracks.forEach((rowTracks, rowIndex) => {
      const rowElement = document.createElement('div');
      rowElement.className = 'tombstone-row';

      const isStaggeredRow = rowIndex % 2 !== 0 && tombstonesPerRowMax > 1;
      if (isStaggeredRow) {
        const offset = (this.currentTombstoneBaseWidth / 2) + (this.currentGap / 2);
        rowElement.style.paddingLeft = `${offset}px`;
      }

      rowTracks.forEach(track => {
        const wrapper = document.createElement('div');
        wrapper.className = 'tombstone-wrapper';
        wrapper.style.width = `${this.currentTombstoneBaseWidth}px`;
        wrapper.style.flexBasis = `${this.currentTombstoneBaseWidth}px`;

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

    this.setupTombstoneInteractions();
  }

  calculateTombstonesPerRow() {
    const container = document.getElementById('tombstones-container');
    const width = container ? container.offsetWidth : window.innerWidth;

    if (width < 480) return 1;
    if (width < 768) return 2;
    if (width < 1024) return 3;
    if (width < 1440) return 4;
    return 5;
  }

  adjustLayout() {
    this.renderTombstones();
  }

  setupTombstoneInteractions() {
    document.querySelectorAll('.btn-listen').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Playing track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
    
    document.querySelectorAll('.btn-lyrics').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Showing lyrics for track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
    
    document.querySelectorAll('.btn-share').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Sharing track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
    
    document.querySelectorAll('.btn-download').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tombstone = e.target.closest('.tombstone');
        const trackId = tombstone.dataset.trackId;
        alert(`Downloading track ${trackId}: ${this.tracks.find(t => t.id == trackId).title}`);
      });
    });
  }
}