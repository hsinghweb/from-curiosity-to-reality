/* ============================================
   TIMELINE — Renders interactive timelines
   ============================================ */

const Timeline = {

  init() {
    this.renderBeginningTimeline();
    this.renderDualTimeline();
  },

  // ── Hall 2: The Beginning Timeline ──
  renderBeginningTimeline() {
    const container = document.getElementById('beginningTimeline');
    if (!container) return;

    const beginningEvents = MUSEUM_DATA.timeline
      .filter(e => e.side === 'group')
      .slice(0, 10);

    beginningEvents.forEach(event => {
      const item = document.createElement('div');
      item.className = 'timeline__item';

      const dateObj = new Date(event.date);
      const formattedDate = dateObj.toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      });

      item.innerHTML = `
        <div class="timeline__dot"></div>
        <div class="timeline__date">${formattedDate}</div>
        <h4 class="timeline__title">${event.title}</h4>
        <p class="timeline__desc">${event.desc}</p>
      `;

      container.appendChild(item);
    });
  },

  // ── Hall 4: Dual Timeline (Group vs Industry) ──
  renderDualTimeline() {
    const leftCol = document.getElementById('dualTimelineGroup');
    const rightCol = document.getElementById('dualTimelineIndustry');
    if (!leftCol || !rightCol) return;

    const groupEvents = MUSEUM_DATA.timeline.filter(e => e.side === 'group');
    const industryEvents = MUSEUM_DATA.timeline.filter(e => e.side === 'industry');

    // Interleave events by date for visual alignment
    const allEvents = [
      ...groupEvents.map(e => ({ ...e, column: 'group' })),
      ...industryEvents.map(e => ({ ...e, column: 'industry' }))
    ].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Take key events (not all to avoid clutter)
    const keyGroupEvents = groupEvents.slice(0, 12);
    const keyIndustryEvents = industryEvents.slice(0, 12);

    keyGroupEvents.forEach(event => {
      const card = this.createDualTimelineCard(event, 'var(--color-accent-blue)');
      leftCol.appendChild(card);
    });

    keyIndustryEvents.forEach(event => {
      const card = this.createDualTimelineCard(event, 'var(--color-accent-amber)');
      rightCol.appendChild(card);
    });
  },

  createDualTimelineCard(event, accentColor) {
    const card = document.createElement('div');
    card.className = 'dual-timeline__event animate-on-scroll';

    const dateObj = new Date(event.date);
    const formattedDate = dateObj.toLocaleDateString('en-IN', {
      month: 'short', year: 'numeric'
    });

    card.innerHTML = `
      <div class="dual-timeline__event-date" style="color: ${accentColor}">${formattedDate}</div>
      <div class="dual-timeline__event-title">${event.title}</div>
      <div class="dual-timeline__event-desc">${event.desc}</div>
    `;

    return card;
  }
};
