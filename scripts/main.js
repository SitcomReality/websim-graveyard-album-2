document.addEventListener('DOMContentLoaded', () => {
  const app = new GraveyardAlbum();
  app.init();
});

class GraveyardAlbum {
  constructor() {
    this.tracks = tracks;
    this.weatherSystem = new WeatherSystem();
    this.currentGap = 0;
  }

  init() {
    this.renderTombstones();
    window.addEventListener('resize', () => this.adjustLayout());
  }

  smartTombstoneLayout() {
    const container = document.getElementById('tombstones-container');
    const width = container ? container.offsetWidth : window.innerWidth;

    if (width < 480) {
      return { perRow: 1, offsetStylingActive: false, tombstoneWidth: 260 };
    }
    if (width < 768) {
      return { perRow: 2, offsetStylingActive: false, tombstoneWidth: 240 };
    }
    if (width < 1024) {
      return { perRow: 3, offsetStylingActive: true, tombstoneWidth: 220 };
    }
    if (width < 1440) {
      return { perRow: 4, offsetStylingActive: true, tombstoneWidth: 200 };
    }
    return { perRow: 5, offsetStylingActive: true, tombstoneWidth: 190 };
  }

  updateTombstoneDimensions() {
    const container = document.getElementById('tombstones-container');
    if (!container) return;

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
      }
    }
    this.currentGap = gapValue;
  }

  getTombstonesThatFit(rowIndex, maxColumns, containerWidth, gapValue, fixedTombstoneWidth, offsetStylingActive) {
    let rowSpecificOffset = 0;
    if (offsetStylingActive && rowIndex % 2 !== 0 && maxColumns > 1) {
      rowSpecificOffset = 0.5 * fixedTombstoneWidth + 0.5 * gapValue;
    }

    let fit = maxColumns;
    while (fit > 0) {
      const totalGaps = Math.max(0, fit - 1);
      const currentOffset = (fit === 1 && rowSpecificOffset > 0) ? 0 : rowSpecificOffset;
      
      const widthNeeded = currentOffset + (fit * fixedTombstoneWidth) + (totalGaps * gapValue);
      
      if (widthNeeded <= containerWidth + 1) { 
        return { count: fit, offset: currentOffset };
      }
      fit--;
      if (fit === 1) rowSpecificOffset = 0; 
    }
    return { count: 1, offset: 0 }; 
  }

  renderTombstones() {
    const container = document.getElementById('tombstones-container');
    container.innerHTML = '';

    const { perRow, offsetStylingActive, tombstoneWidth: fixedTombstoneWidth } = this.smartTombstoneLayout();
    this.updateTombstoneDimensions(); 

    let i = 0;
    let rowIndex = 0;
    const tracksLen = this.tracks.length;
    const containerWidth = container.offsetWidth;
    const gapValue = this.currentGap;

    while (i < tracksLen) {
      const { count, offset: actualRowOffset } = this.getTombstonesThatFit(
        rowIndex,
        perRow, 
        containerWidth,
        gapValue,
        fixedTombstoneWidth,
        offsetStylingActive 
      );

      const rowElement = document.createElement('div');
      rowElement.className = 'tombstone-row';
      rowElement.style.justifyContent = 'center';
      if (actualRowOffset > 0 && count > 0) { 
        rowElement.style.paddingLeft = `${actualRowOffset}px`;
      } else {
        rowElement.style.paddingLeft = '';
      }

      for (let j = 0; j < count && i < tracksLen; j++, i++) {
        const track = this.tracks[i];
        const wrapper = document.createElement('div');
        wrapper.className = 'tombstone-wrapper';
        wrapper.style.width = `${fixedTombstoneWidth}px`; 
        wrapper.style.flexBasis = `${fixedTombstoneWidth}px`; 
        wrapper.style.minWidth = '0'; 

        const tombstone = document.createElement('div');
        tombstone.className = 'tombstone';
        tombstone.dataset.trackId = track.id;

        tombstone.innerHTML = `
          <div class="tombstone-header">
            <div class="track-number">${track.id}</div>
            <h3 class="track-title">${track.title}</h3>
          </div>
          <div class="tombstone-body"></div>
          <div class="tombstone-footer">
            <button class="tombstone-btn btn-listen">Listen</button>
            <button class="tombstone-btn btn-lyrics">Lyrics</button>
            <button class="tombstone-btn btn-share">Share</button>
            <button class="tombstone-btn btn-download">Download</button>
          </div>
        `;

        wrapper.appendChild(tombstone);
        rowElement.appendChild(wrapper);
      }
      container.appendChild(rowElement);
      rowIndex++;
    }

    this.setupTombstoneInteractions();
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