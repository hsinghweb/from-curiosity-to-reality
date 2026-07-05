/* ============================================
   CHARTS — Pure Canvas-based charts (no library)
   ============================================ */

const Charts = {

  colors: {
    blue: '#4FC3F7',
    amber: '#FFB74D',
    violet: '#CE93D8',
    emerald: '#81C784',
    coral: '#FF8A80',
    cyan: '#4DD0E1',
    yellow: '#FFF176',
    text: '#9FA8DA',
    textMuted: '#5C6BC0',
    gridLine: 'rgba(79, 195, 247, 0.08)',
    bg: '#1a2140'
  },

  init() {
    // Charts are drawn when they scroll into view via Intersection Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.drawn) {
          entry.target.dataset.drawn = 'true';
          const canvasId = entry.target.querySelector('canvas')?.id;
          if (canvasId) this.drawChart(canvasId);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.chart-container').forEach(el => observer.observe(el));
  },

  drawChart(canvasId) {
    switch (canvasId) {
      case 'chartMessages': this.drawMessagesChart(); break;
      case 'chartContributors': this.drawContributorsChart(); break;
      case 'chartResources': this.drawResourcesChart(); break;
      case 'chartEvolution': this.drawEvolutionChart(); break;
    }
  },

  getCtx(id) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = 350 * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '350px';
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, w: rect.width, h: 350 };
  },

  // ── Bar Chart: Messages per Month ──
  drawMessagesChart() {
    const result = this.getCtx('chartMessages');
    if (!result) return;
    const { ctx, w, h } = result;
    const data = MUSEUM_DATA.statistics.messagesByMonth;
    const maxVal = Math.max(...data.map(d => d.count));

    const padding = { top: 20, right: 20, bottom: 60, left: 50 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;
    const barWidth = Math.max((chartW / data.length) - 4, 8);

    // Grid lines
    ctx.strokeStyle = this.colors.gridLine;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();

      // Y-axis labels
      ctx.fillStyle = this.colors.textMuted;
      ctx.font = '11px Inter';
      ctx.textAlign = 'right';
      ctx.fillText(Math.round(maxVal - (maxVal / 4) * i), padding.left - 8, y + 4);
    }

    // Bars with animation
    const gradient = ctx.createLinearGradient(0, padding.top, 0, h - padding.bottom);
    gradient.addColorStop(0, this.colors.blue);
    gradient.addColorStop(1, 'rgba(79, 195, 247, 0.2)');

    data.forEach((d, i) => {
      const x = padding.left + (chartW / data.length) * i + (chartW / data.length - barWidth) / 2;
      const barH = (d.count / maxVal) * chartH;
      const y = padding.top + chartH - barH;

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barH, [4, 4, 0, 0]);
      ctx.fill();

      // X-axis labels (every other for readability)
      if (i % 2 === 0 || data.length <= 12) {
        ctx.save();
        ctx.translate(x + barWidth / 2, h - padding.bottom + 12);
        ctx.rotate(-0.5);
        ctx.fillStyle = this.colors.textMuted;
        ctx.font = '10px Inter';
        ctx.textAlign = 'right';
        const label = d.month.length > 8 ? d.month.substring(0, 8) : d.month;
        ctx.fillText(label, 0, 0);
        ctx.restore();
      }
    });
  },

  // ── Horizontal Bar: Top Contributors ──
  drawContributorsChart() {
    const result = this.getCtx('chartContributors');
    if (!result) return;
    const { ctx, w, h } = result;
    const data = MUSEUM_DATA.statistics.topContributors.slice(0, 8);
    const maxVal = Math.max(...data.map(d => d.messages));

    const padding = { top: 10, right: 60, bottom: 10, left: 130 };
    const chartW = w - padding.left - padding.right;
    const barHeight = Math.min(30, (h - 20) / data.length - 8);
    const gap = 8;

    const barColors = [this.colors.blue, this.colors.amber, this.colors.violet, this.colors.emerald, this.colors.coral, this.colors.cyan, this.colors.yellow, '#A5D6A7'];

    data.forEach((d, i) => {
      const y = padding.top + i * (barHeight + gap);
      const barW = (d.messages / maxVal) * chartW;

      // Name label
      ctx.fillStyle = this.colors.text;
      ctx.font = '12px Inter';
      ctx.textAlign = 'right';
      ctx.fillText(d.name, padding.left - 10, y + barHeight / 2 + 4);

      // Bar
      const gradient = ctx.createLinearGradient(padding.left, 0, padding.left + barW, 0);
      gradient.addColorStop(0, barColors[i % barColors.length]);
      gradient.addColorStop(1, barColors[i % barColors.length] + '60');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(padding.left, y, barW, barHeight, [0, 6, 6, 0]);
      ctx.fill();

      // Value label
      ctx.fillStyle = this.colors.text;
      ctx.font = '11px JetBrains Mono';
      ctx.textAlign = 'left';
      ctx.fillText(d.messages, padding.left + barW + 8, y + barHeight / 2 + 4);
    });
  },

  // ── Donut Chart: Resource Categories ──
  drawResourcesChart() {
    const result = this.getCtx('chartResources');
    if (!result) return;
    const { ctx, w, h } = result;
    const data = MUSEUM_DATA.statistics.resourceCategories;
    const total = data.reduce((sum, d) => sum + d.count, 0);

    const centerX = w * 0.35;
    const centerY = h / 2;
    const radius = Math.min(w * 0.25, h * 0.38);
    const innerRadius = radius * 0.55;

    const sliceColors = [this.colors.blue, this.colors.amber, this.colors.violet, this.colors.emerald, this.colors.coral, this.colors.cyan, this.colors.yellow];

    let startAngle = -Math.PI / 2;

    data.forEach((d, i) => {
      const sliceAngle = (d.count / total) * 2 * Math.PI;
      const endAngle = startAngle + sliceAngle;

      // Slice
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = sliceColors[i % sliceColors.length];
      ctx.fill();

      startAngle = endAngle;
    });

    // Center text
    ctx.fillStyle = this.colors.text;
    ctx.font = 'bold 28px Outfit';
    ctx.textAlign = 'center';
    ctx.fillText(total, centerX, centerY + 4);
    ctx.font = '11px Inter';
    ctx.fillStyle = this.colors.textMuted;
    ctx.fillText('Total', centerX, centerY + 22);

    // Legend
    const legendX = w * 0.65;
    let legendY = h * 0.15;
    data.forEach((d, i) => {
      // Color dot
      ctx.beginPath();
      ctx.arc(legendX, legendY, 5, 0, Math.PI * 2);
      ctx.fillStyle = sliceColors[i % sliceColors.length];
      ctx.fill();

      // Label
      ctx.fillStyle = this.colors.text;
      ctx.font = '12px Inter';
      ctx.textAlign = 'left';
      ctx.fillText(`${d.category} (${d.count})`, legendX + 14, legendY + 4);

      legendY += 28;
    });
  },

  // ── Activity Heatmap / Evolution Chart ──
  drawEvolutionChart() {
    const result = this.getCtx('chartEvolution');
    if (!result) return;
    const { ctx, w, h } = result;
    const data = MUSEUM_DATA.statistics.messagesByMonth;
    const maxVal = Math.max(...data.map(d => d.count));

    const padding = { top: 30, right: 20, bottom: 50, left: 50 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    // Area chart
    const gradient = ctx.createLinearGradient(0, padding.top, 0, h - padding.bottom);
    gradient.addColorStop(0, 'rgba(79, 195, 247, 0.3)');
    gradient.addColorStop(1, 'rgba(79, 195, 247, 0.02)');

    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top + chartH);

    data.forEach((d, i) => {
      const x = padding.left + (i / (data.length - 1)) * chartW;
      const y = padding.top + chartH - (d.count / maxVal) * chartH;
      if (i === 0) ctx.lineTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.lineTo(padding.left + chartW, padding.top + chartH);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    data.forEach((d, i) => {
      const x = padding.left + (i / (data.length - 1)) * chartW;
      const y = padding.top + chartH - (d.count / maxVal) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = this.colors.blue;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Data points
    data.forEach((d, i) => {
      const x = padding.left + (i / (data.length - 1)) * chartW;
      const y = padding.top + chartH - (d.count / maxVal) * chartH;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = this.colors.blue;
      ctx.fill();
    });

    // Annotations for key events
    const annotations = [
      { index: 0, label: "Group Created", color: this.colors.emerald },
      { index: 6, label: "DeepSeek Shock", color: this.colors.coral },
      { index: 3, label: "ERA V3 Start", color: this.colors.amber }
    ];

    annotations.forEach(a => {
      if (a.index < data.length) {
        const x = padding.left + (a.index / (data.length - 1)) * chartW;
        const y = padding.top + chartH - (data[a.index].count / maxVal) * chartH;

        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.moveTo(x, y);
        ctx.lineTo(x, padding.top);
        ctx.strokeStyle = a.color + '40';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = a.color;
        ctx.font = '10px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(a.label, x, padding.top - 6);
      }
    });

    // X-axis
    ctx.fillStyle = this.colors.textMuted;
    ctx.font = '10px Inter';
    ctx.textAlign = 'center';
    [0, Math.floor(data.length / 4), Math.floor(data.length / 2), Math.floor(3 * data.length / 4), data.length - 1].forEach(i => {
      if (i < data.length) {
        const x = padding.left + (i / (data.length - 1)) * chartW;
        ctx.fillText(data[i].month, x, h - padding.bottom + 18);
      }
    });
  }
};
