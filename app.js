'use strict';

// ── CLIENT DATA ────────────────────────────────────────────────────────────
const clients = [
  {
    id: 'blueline',
    client: 'BlueLine Exteriors',       niche: 'Siding', leads: 103, spend: 2501,  cpl: 24, closed: 7,  revenue: 131000, roas: 52.4,
    since: 'Feb 2026', campaigns: 4, paused: 0,
    syncMins: 3,
    campaigns_data: [
      { name: 'Siding - Homeowners 35-65', type: 'Lead Gen', status: 'active', leads: 48, spend: 1102, cpl: 23, roas: '58.1x' },
      { name: 'Siding - Retargeting',       type: 'Retargeting', status: 'active', leads: 31, spend: 798,  cpl: 26, roas: '47.2x' },
      { name: 'Siding - Lookalike 2%',      type: 'Lookalike',   status: 'active', leads: 18, spend: 421,  cpl: 23, roas: '53.4x' },
      { name: 'Siding - Spring Promo',      type: 'Lead Gen',    status: 'active', leads: 6,  spend: 180,  cpl: 30, roas: '41.0x' },
    ],
    creatives: [
      { name: 'Before/After Video',   emoji: '🎬', ctr: '4.2%', roas: '61.3x', color: '#3B82F6' },
      { name: 'Homeowner Testimonial',emoji: '📸', ctr: '3.8%', roas: '52.4x', color: '#8B5CF6' },
      { name: 'Price Anchor Static',  emoji: '🖼️', ctr: '2.9%', roas: '39.1x', color: '#D97706' },
    ]
  },
  {
    id: 'hardie',
    client: 'Hardie Home Solutions',    niche: 'Siding', leads: 89,  spend: 2841, cpl: 28, closed: 6,  revenue: 112000, roas: 39.4,
    since: 'Jan 2026', campaigns: 3, paused: 0,
    syncMins: 7,
    campaigns_data: [
      { name: 'HardiePlank - Primary',     type: 'Lead Gen',    status: 'active', leads: 52, spend: 1640, cpl: 32, roas: '44.2x' },
      { name: 'HardiePlank - Retargeting', type: 'Retargeting', status: 'active', leads: 27, spend: 820,  cpl: 30, roas: '37.8x' },
      { name: 'HardiePlank - Lookalike',   type: 'Lookalike',   status: 'active', leads: 10, spend: 381,  cpl: 38, roas: '29.4x' },
    ],
    creatives: [
      { name: 'Storm Damage Hook',     emoji: '🎬', ctr: '5.1%', roas: '48.2x', color: '#22C55E' },
      { name: 'Free Estimate Offer',   emoji: '📸', ctr: '3.5%', roas: '36.7x', color: '#3B82F6' },
      { name: 'Neighborhood Social',   emoji: '🖼️', ctr: '2.7%', roas: '28.9x', color: '#D97706' },
    ]
  },
  {
    id: 'summit',
    client: 'Summit Siding Group',      niche: 'Siding', leads: 72,  spend: 2310, cpl: 32, closed: 5,  revenue: 89000,  roas: 38.5,
    since: 'Mar 2026', campaigns: 3, paused: 0,
    syncMins: 12,
    campaigns_data: [
      { name: 'Summit - Homeowners',   type: 'Lead Gen',    status: 'active', leads: 40, spend: 1280, cpl: 32, roas: '42.1x' },
      { name: 'Summit - Retarget',     type: 'Retargeting', status: 'active', leads: 22, spend: 710,  cpl: 32, roas: '36.2x' },
      { name: 'Summit - Lookalike 1%', type: 'Lookalike',   status: 'active', leads: 10, spend: 320,  cpl: 32, roas: '30.8x' },
    ],
    creatives: [
      { name: 'Crew at Work Video',    emoji: '🎬', ctr: '3.9%', roas: '44.3x', color: '#3B82F6' },
      { name: 'Curb Appeal Static',    emoji: '📸', ctr: '3.1%', roas: '37.9x', color: '#8B5CF6' },
      { name: 'Financing Offer',       emoji: '🖼️', ctr: '2.4%', roas: '28.6x', color: '#D97706' },
    ]
  },
  {
    id: 'rivera',
    client: 'Rivera Siding Co',         niche: 'Siding', leads: 31,  spend: 512,  cpl: 44, closed: 1,  revenue: 19000,  roas: 37.1,
    since: 'Mar 2026', campaigns: 2, paused: 1,
    syncMins: 18,
    campaigns_data: [
      { name: 'Rivera - Lead Gen',     type: 'Lead Gen',    status: 'active', leads: 24, spend: 410, cpl: 43, roas: '41.2x' },
      { name: 'Rivera - Retargeting',  type: 'Retargeting', status: 'paused', leads: 7,  spend: 102, cpl: 49, roas: '18.8x' },
    ],
    creatives: [
      { name: 'Family Home Video',     emoji: '🎬', ctr: '2.8%', roas: '39.1x', color: '#3B82F6' },
      { name: 'Estimate CTA Static',   emoji: '🖼️', ctr: '2.1%', roas: '27.4x', color: '#D97706' },
    ]
  },
  {
    id: 'premier',
    client: 'Premier Siding Co',        niche: 'Siding', leads: 67,  spend: 1980, cpl: 30, closed: 4,  revenue: 68000,  roas: 34.3,
    since: 'Feb 2026', campaigns: 3, paused: 0,
    syncMins: 5,
    campaigns_data: [
      { name: 'Premier - Primary',     type: 'Lead Gen',    status: 'active', leads: 38, spend: 1120, cpl: 29, roas: '38.6x' },
      { name: 'Premier - Retarget',    type: 'Retargeting', status: 'active', leads: 20, spend: 610,  cpl: 31, roas: '31.2x' },
      { name: 'Premier - Lookalike',   type: 'Lookalike',   status: 'active', leads: 9,  spend: 250,  cpl: 28, roas: '24.1x' },
    ],
    creatives: [
      { name: 'Installation Timelapse',emoji: '🎬', ctr: '4.4%', roas: '41.2x', color: '#22C55E' },
      { name: 'Review Screenshot',     emoji: '📸', ctr: '3.2%', roas: '33.8x', color: '#3B82F6' },
      { name: 'Price Drop Hook',       emoji: '🖼️', ctr: '2.6%', roas: '24.7x', color: '#D97706' },
    ]
  },
  {
    id: 'exterior',
    client: 'Exterior Edge Contractors',niche: 'Siding', leads: 54,  spend: 1620, cpl: 30, closed: 3,  revenue: 52000,  roas: 32.1,
    since: 'Feb 2026', campaigns: 3, paused: 0,
    syncMins: 22,
    campaigns_data: [
      { name: 'Edge - Lead Gen',       type: 'Lead Gen',    status: 'active', leads: 30, spend: 900, cpl: 30, roas: '36.4x' },
      { name: 'Edge - Retarget',       type: 'Retargeting', status: 'active', leads: 17, spend: 510, cpl: 30, roas: '29.8x' },
      { name: 'Edge - Lookalike',      type: 'Lookalike',   status: 'active', leads: 7,  spend: 210, cpl: 30, roas: '22.6x' },
    ],
    creatives: [
      { name: 'Weather Damage Hook',   emoji: '🎬', ctr: '3.7%', roas: '37.2x', color: '#3B82F6' },
      { name: 'Portfolio Gallery',     emoji: '📸', ctr: '2.9%', roas: '30.1x', color: '#8B5CF6' },
      { name: 'Free Inspection CTA',   emoji: '🖼️', ctr: '2.2%', roas: '23.4x', color: '#D97706' },
    ]
  },
  {
    id: 'truboard',
    client: 'TruBoard Siding',          niche: 'Siding', leads: 43,  spend: 1204, cpl: 38, closed: 2,  revenue: 34000,  roas: 28.2,
    since: 'Mar 2026', campaigns: 2, paused: 0,
    syncMins: 31,
    campaigns_data: [
      { name: 'TruBoard - Primary',    type: 'Lead Gen',    status: 'active', leads: 32, spend: 884, cpl: 28, roas: '32.4x' },
      { name: 'TruBoard - Retarget',   type: 'Retargeting', status: 'active', leads: 11, spend: 320, cpl: 29, roas: '19.2x' },
    ],
    creatives: [
      { name: 'Product Demo Reel',     emoji: '🎬', ctr: '3.1%', roas: '31.8x', color: '#3B82F6' },
      { name: 'Neighborhood Before/After', emoji: '📸', ctr: '2.6%', roas: '26.3x', color: '#8B5CF6' },
    ]
  },
  {
    id: 'blyss',
    client: 'Blyss Constructions',        niche: 'Siding', leads: 61,  spend: 1840, cpl: 30, closed: 5,  revenue: 94000,  roas: 51.1,
    since: 'Mar 2026', campaigns: 3, paused: 0,
    syncMins: 9,
    campaigns_data: [
      { name: 'Blyss - Lead Gen Primary',  type: 'Lead Gen',    status: 'active', leads: 34, spend: 1020, cpl: 30, roas: '55.3x' },
      { name: 'Blyss - Retargeting',       type: 'Retargeting', status: 'active', leads: 19, spend: 570,  cpl: 30, roas: '49.1x' },
      { name: 'Blyss - Lookalike 2%',      type: 'Lookalike',   status: 'active', leads: 8,  spend: 250,  cpl: 31, roas: '38.4x' },
    ],
    creatives: [
      { name: 'Before/After Transformation', emoji: '🎬', ctr: '4.2%', roas: '61.3x', color: '#3B82F6' },
      { name: 'Free Estimate Hook',          emoji: '📸', ctr: '3.4%', roas: '47.8x', color: '#22C55E' },
      { name: 'Neighborhood Social Proof',   emoji: '🖼️', ctr: '2.7%', roas: '32.1x', color: '#D97706' },
    ]
  },
  {
    id: 'procraft',
    client: 'ProCraft Siding Co',        niche: 'Siding', leads: 78,  spend: 2150, cpl: 28, closed: 5,  revenue: 86000,  roas: 40.0,
    since: 'Feb 2026', campaigns: 3, paused: 0,
    syncMins: 14,
    campaigns_data: [
      { name: 'ProCraft - Homeowners',   type: 'Lead Gen',    status: 'active', leads: 44, spend: 1210, cpl: 28, roas: '44.8x' },
      { name: 'ProCraft - Retarget',     type: 'Retargeting', status: 'active', leads: 24, spend: 660,  cpl: 28, roas: '37.2x' },
      { name: 'ProCraft - Lookalike',    type: 'Lookalike',   status: 'active', leads: 10, spend: 280,  cpl: 28, roas: '28.6x' },
    ],
    creatives: [
      { name: 'Job Site Walkthrough',    emoji: '🎬', ctr: '3.8%', roas: '46.1x', color: '#3B82F6' },
      { name: 'Before/After Static',     emoji: '📸', ctr: '3.1%', roas: '38.4x', color: '#22C55E' },
      { name: 'Guarantee Offer',         emoji: '🖼️', ctr: '2.3%', roas: '26.9x', color: '#D97706' },
    ]
  },
  {
    id: 'apex',
    client: 'Apex Home Exteriors',       niche: 'Siding', leads: 44,  spend: 1320, cpl: 30, closed: 3,  revenue: 47000,  roas: 35.6,
    since: 'Apr 2026', campaigns: 2, paused: 0,
    syncMins: 26,
    campaigns_data: [
      { name: 'Apex - Lead Gen',         type: 'Lead Gen',    status: 'active', leads: 30, spend: 900, cpl: 30, roas: '38.9x' },
      { name: 'Apex - Retargeting',      type: 'Retargeting', status: 'active', leads: 14, spend: 420, cpl: 30, roas: '28.1x' },
    ],
    creatives: [
      { name: 'Homeowner Testimonial',   emoji: '🎬', ctr: '3.5%', roas: '40.2x', color: '#3B82F6' },
      { name: 'Spring Promo Static',     emoji: '🖼️', ctr: '2.6%', roas: '29.4x', color: '#8B5CF6' },
    ]
  },
  {
    id: 'crestline',
    client: 'Crestline Exteriors',      niche: 'Siding', leads: 28,  spend: 272,  cpl: 40, closed: 1,  revenue: 18000,  roas: 66.2,
    since: 'Apr 2026', campaigns: 1, paused: 1,
    syncMins: 0,
    campaigns_data: [
      { name: 'Crestline - Lead Gen',  type: 'Lead Gen',    status: 'paused', leads: 28, spend: 272, cpl: 40, roas: '66.2x' },
    ],
    creatives: [
      { name: 'Spring Sale Static',    emoji: '🖼️', ctr: '3.6%', roas: '66.2x', color: '#22C55E' },
    ]
  },
];

// ── SORT STATE ────────────────────────────────────────────────────────────
let sortCol = 'roas', sortDir = 'desc', searchQuery = '';

// ── HELPERS ────────────────────────────────────────────────────────────────
function roasClass(r) {
  if (r >= 10) return 'roas-green';
  if (r >= 1)  return 'roas-amber';
  return 'roas-red';
}

function fmtCurrency(v) { return '$' + v.toLocaleString(); }
function fmtRoas(v)     { return v.toFixed(1) + 'x'; }

function syncLabel(mins) {
  if (mins === 0) return `<span class="sync-time-live">● Live</span>`;
  if (mins < 60)  return `<span class="sync-time">${mins}m ago</span>`;
  return `<span class="sync-time">${Math.floor(mins/60)}h ago</span>`;
}

// ── TABLE ─────────────────────────────────────────────────────────────────
function renderTable() {
  const tbody = document.getElementById('tableBody');
  if (!tbody) return;

  let data = [...clients];
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    data = data.filter(r => r.client.toLowerCase().includes(q));
  }
  data.sort((a, b) => {
    let av = a[sortCol], bv = b[sortCol];
    if (typeof av === 'string') { av = av.toLowerCase(); bv = bv.toLowerCase(); }
    if (sortDir === 'asc') return av > bv ? 1 : av < bv ? -1 : 0;
    return av < bv ? 1 : av > bv ? -1 : 0;
  });

  tbody.innerHTML = data.map(r => {
    const isActive = r.paused === 0;
    const statusHtml = isActive
      ? `<div class="campaign-status status-active">
           <div class="status-dot"></div>
           <div><span>${r.campaigns} Active</span><div class="campaigns-detail">${r.campaigns} campaigns running</div></div>
         </div>`
      : `<div class="campaign-status status-paused">
           <div class="status-dot"></div>
           <div><span>${r.paused} Paused</span><div class="campaigns-detail">${r.campaigns - r.paused} active, ${r.paused} paused</div></div>
         </div>`;

    return `<tr data-id="${r.id}">
      <td class="client-cell">
        <div class="client-name">${r.client}</div>
        <div class="client-niche">${r.niche}</div>
      </td>
      <td>${statusHtml}</td>
      <td>${r.leads}</td>
      <td>${fmtCurrency(r.spend)}</td>
      <td>${fmtCurrency(r.cpl)}</td>
      <td>${r.closed}</td>
      <td>${fmtCurrency(r.revenue)}</td>
      <td><span class="${roasClass(r.roas)}">${fmtRoas(r.roas)}</span></td>
      <td>${syncLabel(r.syncMins)}</td>
    </tr>`;
  }).join('');

  tbody.querySelectorAll('tr[data-id]').forEach(tr => {
    tr.addEventListener('click', () => {
      const c = clients.find(x => x.id === tr.dataset.id);
      if (c) openClientDetail(c);
    });
  });
}

function initTableSort() {
  const table = document.getElementById('perfTable');
  if (!table) return;
  table.querySelectorAll('th[data-col]').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.col;
      if (sortCol === col) sortDir = sortDir === 'desc' ? 'asc' : 'desc';
      else { sortCol = col; sortDir = 'desc'; }
      table.querySelectorAll('th').forEach(t => t.classList.remove('active-sort'));
      th.classList.add('active-sort');
      renderTable();
    });
  });
}

function initSearch() {
  const input = document.getElementById('clientSearch');
  if (!input) return;
  input.addEventListener('input', e => { searchQuery = e.target.value; renderTable(); });
}

// ── CLIENT DETAIL ─────────────────────────────────────────────────────────
let detailChartInstance = null;

function openClientDetail(c, origin = 'dashboard') {
  showPage('client-detail');
  document.getElementById('pageTitle').textContent = c.client;
  const backBtn = document.getElementById('backBtn');
  if (backBtn) backBtn.dataset.origin = origin;

  const isActive = c.paused === 0;
  const initials = c.client.split(' ').map(w => w[0]).join('').slice(0,2);

  const campaignRows = c.campaigns_data.map(camp => {
    const statusDot = camp.status === 'active'
      ? `<div class="campaign-status status-active"><div class="status-dot"></div><span>Active</span></div>`
      : `<div class="campaign-status status-paused"><div class="status-dot"></div><span>Paused</span></div>`;
    return `<tr>
      <td><div class="camp-name">${camp.name}</div><div class="camp-type">${camp.type}</div></td>
      <td>${statusDot}</td>
      <td>${camp.leads}</td>
      <td>${fmtCurrency(camp.spend)}</td>
      <td>${fmtCurrency(camp.cpl)}</td>
      <td><span class="${roasClass(parseFloat(camp.roas))}">${camp.roas}</span></td>
    </tr>`;
  }).join('');

  const creativeItems = c.creatives.map(cr => `
    <div class="creative-item">
      <div class="creative-thumb" style="background:${cr.color}22">${cr.emoji}</div>
      <div class="creative-info">
        <div class="creative-name">${cr.name}</div>
        <div class="creative-meta">CTR ${cr.ctr}</div>
      </div>
      <div class="creative-roas ${roasClass(parseFloat(cr.roas))}">${cr.roas}</div>
    </div>`).join('');

  document.getElementById('clientDetailContent').innerHTML = `
    <div class="detail-header">
      <div class="detail-client-info">
        <div class="detail-avatar">${initials}</div>
        <div>
          <div class="detail-client-name">${c.client}</div>
          <div class="detail-client-meta">
            <span class="detail-niche-tag">${c.niche}</span>
            <span class="detail-since">Client since ${c.since}</span>
          </div>
        </div>
      </div>
      <div class="detail-badges">
        <div class="detail-status-badge">
          <div class="detail-status-dot"></div>
          ${isActive ? 'All Campaigns Active' : c.paused + ' Campaign Paused'}
        </div>
      </div>
    </div>

    <div class="detail-metrics">
      <div class="detail-metric">
        <div class="detail-metric-label">Leads This Month</div>
        <div class="detail-metric-value">${c.leads}</div>
      </div>
      <div class="detail-metric">
        <div class="detail-metric-label">Ad Spend</div>
        <div class="detail-metric-value">${fmtCurrency(c.spend)}</div>
      </div>
      <div class="detail-metric">
        <div class="detail-metric-label">Cost Per Lead</div>
        <div class="detail-metric-value">${fmtCurrency(c.cpl)}</div>
      </div>
      <div class="detail-metric">
        <div class="detail-metric-label">Revenue</div>
        <div class="detail-metric-value">${fmtCurrency(c.revenue)}</div>
      </div>
      <div class="detail-metric">
        <div class="detail-metric-label">ROAS</div>
        <div class="detail-metric-value ${roasClass(c.roas)}">${fmtRoas(c.roas)}</div>
      </div>
    </div>

    <div class="detail-grid">
      <div>
        <div class="campaigns-card" style="margin-bottom:18px">
          <div class="section-header">
            <div><h2 class="section-title">Campaigns</h2><p class="section-sub">${c.campaigns} total · ${c.campaigns - c.paused} active</p></div>
          </div>
          <div class="table-wrapper">
            <table class="campaigns-table">
              <thead><tr><th>CAMPAIGN</th><th>STATUS</th><th>LEADS</th><th>SPEND</th><th>CPL</th><th>ROAS</th></tr></thead>
              <tbody>${campaignRows}</tbody>
            </table>
          </div>
        </div>
        <div class="detail-chart-card">
          <div class="section-header">
            <div><h2 class="section-title">Lead Trend</h2><p class="section-sub">Daily leads — last 30 days</p></div>
          </div>
          <div class="detail-chart-container">
            <canvas id="detailChart"></canvas>
          </div>
        </div>
      </div>
      <div class="campaigns-card">
        <div class="section-header">
          <div><h2 class="section-title">Creative Performance</h2><p class="section-sub">By ROAS this month</p></div>
        </div>
        <div class="creative-list">${creativeItems}</div>
      </div>
    </div>
  `;

  setTimeout(() => initDetailChart(c), 50);
}

// ── CHARTS ────────────────────────────────────────────────────────────────
const chartDefaults = {
  borderColor: '#3B82F6',
  backgroundColor: (ctx) => {
    const canvas = ctx.chart.ctx;
    const gradient = canvas.createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, 'rgba(59,130,246,0.25)');
    gradient.addColorStop(1, 'rgba(59,130,246,0)');
    return gradient;
  },
  tension: 0.4, fill: true, pointRadius: 3,
  pointBackgroundColor: '#3B82F6', pointBorderColor: '#0D1117', pointBorderWidth: 2,
  pointHoverRadius: 5,
};

function genLeadData(days, base, variance) {
  const labels = [];
  const data   = [];
  const now = new Date('2026-04-21');
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    const trend = (days - i) / days;
    data.push(Math.max(0, Math.round(base * trend + (Math.random() - 0.3) * variance)));
  }
  return { labels, data };
}

function initMainChart() {
  const canvas = document.getElementById('leadChart');
  if (!canvas) return;
  const { labels, data } = genLeadData(30, 22, 12);

  new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Leads',
        data,
        ...chartDefaults,
        backgroundColor: (ctx) => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 210);
          g.addColorStop(0, 'rgba(59,130,246,0.22)');
          g.addColorStop(1, 'rgba(59,130,246,0)');
          return g;
        },
      }]
    },
    options: chartOptions('Leads per day')
  });
}

function initDetailChart(c) {
  const canvas = document.getElementById('detailChart');
  if (!canvas) return;
  if (detailChartInstance) { detailChartInstance.destroy(); detailChartInstance = null; }
  const base = Math.round(c.leads / 30);
  const { labels, data } = genLeadData(30, base, Math.max(2, base * 0.6));
  detailChartInstance = new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Leads',
        data,
        ...chartDefaults,
        backgroundColor: (ctx) => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 180);
          g.addColorStop(0, 'rgba(59,130,246,0.2)');
          g.addColorStop(1, 'rgba(59,130,246,0)');
          return g;
        },
      }]
    },
    options: chartOptions('Daily leads')
  });
}

function chartOptions(label) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1C2330', borderColor: '#30363D', borderWidth: 1,
        titleColor: '#7D8590', bodyColor: '#E6EDF3',
        titleFont: { size: 11 }, bodyFont: { size: 13, weight: '600' },
        padding: 10, callbacks: {
          title: (items) => items[0].label,
          label: (item) => `  ${label}: ${item.raw}`,
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(33,38,45,0.8)', drawBorder: false },
        ticks: {
          color: '#4D5566', font: { size: 10 }, maxTicksLimit: 8,
          maxRotation: 0,
        }
      },
      y: {
        grid: { color: 'rgba(33,38,45,0.8)', drawBorder: false },
        ticks: { color: '#4D5566', font: { size: 10 }, padding: 6 },
        beginAtZero: true,
      }
    }
  };
}

// chart tab switching
function initChartTabs() {
  document.querySelectorAll('.chart-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// ── SYNC BUTTON ───────────────────────────────────────────────────────────
function initSync() {
  const btn  = document.getElementById('syncBtn');
  const text = document.getElementById('syncText');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (btn.classList.contains('syncing')) return;
    btn.classList.add('syncing');
    btn.disabled = true;
    text.textContent = 'Syncing...';
    setTimeout(() => {
      btn.classList.remove('syncing');
      btn.disabled = false;
      text.textContent = 'Last sync: just now';
      // update all sync times to 0
      clients.forEach(c => c.syncMins = 0);
      renderTable();
      setTimeout(() => { text.textContent = 'Sync All Clients'; }, 6000);
    }, 1800);
  });
}

// ── NAV + PAGE SWITCHING ──────────────────────────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) target.classList.add('active');
}

function initNav() {
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const page = item.dataset.page;
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      showPage(page);
      const titles = { dashboard: 'Dashboard', clients: 'Clients', messages: 'Messages', sales: 'Sales' };
      document.getElementById('pageTitle').textContent = titles[page] || page;
    });
  });

  document.getElementById('backBtn')?.addEventListener('click', () => {
    // return to whichever page opened the detail
    const origin = document.getElementById('backBtn').dataset.origin || 'dashboard';
    showPage(origin);
    document.getElementById('pageTitle').textContent = origin === 'clients' ? 'Clients' : 'Dashboard';
    document.querySelector(`.nav-item[data-page="${origin}"]`)?.classList.add('active');
  });
}

// ── SIDEBAR TOGGLE ────────────────────────────────────────────────────────
function initSidebar() {
  const btn     = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (!btn || !sidebar) return;
  btn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    const svg = btn.querySelector('svg');
    if (svg) svg.style.transform = sidebar.classList.contains('collapsed') ? 'rotate(180deg)' : '';
  });
}

// ── PAGE LOADER ───────────────────────────────────────────────────────────
function runLoader() {
  const loader   = document.getElementById('pageLoader');
  const fill     = loader.querySelector('.loader-fill');
  const status   = document.getElementById('loaderStatus');
  const app      = document.getElementById('app');

  const steps = [
    { pct: 30,  msg: 'Authenticating with Meta Business Manager...' },
    { pct: 55,  msg: 'Pulling campaign data for 11 clients...' },
    { pct: 78,  msg: 'Calculating ROAS and CPL metrics...' },
    { pct: 95,  msg: 'Syncing lead counts and spend...' },
    { pct: 100, msg: 'All systems connected ✓' },
  ];

  let i = 0;
  function next() {
    if (i >= steps.length) {
      setTimeout(() => {
        loader.classList.add('hidden');
        app.style.opacity = '1';
        setTimeout(() => loader.remove(), 500);
      }, 300);
      return;
    }
    const step = steps[i++];
    fill.style.width = step.pct + '%';
    status.textContent = step.msg;
    setTimeout(next, i === steps.length ? 500 : 320);
  }

  setTimeout(next, 200);
}

// ── VIDEO AD PLAYER ───────────────────────────────────────────────────────
function initAdVideos() {
  document.querySelectorAll('.ad-media-video').forEach(media => {
    const video   = media.querySelector('video');
    const overlay = media.querySelector('.ad-play-overlay');
    if (!video || !overlay) return;

    media.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        overlay.classList.add('playing');
      } else {
        video.pause();
        overlay.classList.remove('playing');
      }
    });

    video.addEventListener('ended', () => overlay.classList.remove('playing'));
  });
}

// ── CLIENT CARD COLORS ────────────────────────────────────────────────────
const clientColors = {
  blueline:  'linear-gradient(135deg,#3B82F6,#2563EB)',
  hardie:    'linear-gradient(135deg,#16A34A,#15803D)',
  summit:    'linear-gradient(135deg,#8B5CF6,#7C3AED)',
  rivera:    'linear-gradient(135deg,#D97706,#B45309)',
  premier:   'linear-gradient(135deg,#0EA5E9,#0284C7)',
  exterior:  'linear-gradient(135deg,#EC4899,#DB2777)',
  truboard:  'linear-gradient(135deg,#14B8A6,#0D9488)',
  blyss:     'linear-gradient(135deg,#F59E0B,#D97706)',
  procraft:  'linear-gradient(135deg,#6366F1,#4F46E5)',
  apex:      'linear-gradient(135deg,#22C55E,#16A34A)',
  crestline: 'linear-gradient(135deg,#DC2626,#B91C1C)',
};

// ── CLIENTS PAGE ──────────────────────────────────────────────────────────
function renderClientsGrid() {
  const grid = document.getElementById('clientsGrid');
  if (!grid) return;

  grid.innerHTML = clients.map(c => {
    const initials = c.client.split(' ').map(w => w[0]).join('').slice(0, 2);
    const bg = clientColors[c.id] || 'linear-gradient(135deg,#3B82F6,#2563EB)';
    const isActive = c.paused === 0;
    const statusHtml = isActive
      ? `<div class="campaign-status status-active"><div class="status-dot"></div><span>Active</span></div>`
      : `<div class="campaign-status status-paused"><div class="status-dot"></div><span>${c.paused} Paused</span></div>`;

    return `
      <div class="client-card" data-id="${c.id}">
        <div class="client-card-top">
          <div class="client-card-avatar" style="background:${bg}">${initials}</div>
          <div>
            <div class="client-card-name">${c.client}</div>
            <div class="client-card-niche">${c.niche} · Since ${c.since}</div>
          </div>
          <div class="client-card-status">${statusHtml}</div>
        </div>
        <div class="client-card-stats">
          <div>
            <div class="client-card-stat-label">Leads</div>
            <div class="client-card-stat-value">${c.leads}</div>
          </div>
          <div>
            <div class="client-card-stat-label">CPL</div>
            <div class="client-card-stat-value">${fmtCurrency(c.cpl)}</div>
          </div>
          <div>
            <div class="client-card-stat-label">ROAS</div>
            <div class="client-card-stat-value ${roasClass(c.roas)}">${fmtRoas(c.roas)}</div>
          </div>
        </div>
        <div class="client-card-footer">
          <span class="client-card-since">Revenue: <strong>${fmtCurrency(c.revenue)}</strong></span>
          <button class="client-card-cta">View Report →</button>
        </div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.client-card').forEach(card => {
    card.addEventListener('click', () => {
      const c = clients.find(x => x.id === card.dataset.id);
      if (c) {
        // mark clients nav as inactive, open detail
        openClientDetail(c, 'clients');
      }
    });
  });
}

// ── CONVERSATIONS DATA ────────────────────────────────────────────────────
const conversations = [
  {
    id: 'mike',
    name: 'Mike Hardie',
    company: 'Hardie Home Solutions',
    initials: 'MH',
    color: 'linear-gradient(135deg,#16A34A,#15803D)',
    preview: 'Dude just closed another $22k job 🔥',
    time: '9:41 AM',
    unread: true,
    messages: [
      { from: 'client', text: "Tony!! Just closed another $22k job from one of your leads 🔥", time: '9:38 AM' },
      { from: 'agency', text: "LET'S GOOO Mike! That's massive. Which lead was it?", time: '9:39 AM' },
      { from: 'client', text: "The guy from Elmwood Drive — called him same day, booked the appointment, he signed on the spot. Didn't even shop around", time: '9:40 AM' },
      { from: 'agency', text: "That's exactly how it should go. Fast follow-up + good leads = easy closes. Your sales process is dialed in.", time: '9:40 AM' },
      { from: 'client', text: "Seriously the leads have been fire this week. What's our CPL sitting at right now?", time: '9:41 AM' },
      { from: 'agency', text: "Just pulled it — $28 CPL, 39.4x ROAS for the month. You're the top performer across all my clients right now 💪", time: '9:41 AM' },
      { from: 'client', text: "Bro. Can we scale the budget? I want to push hard before summer hits", time: '9:42 AM' },
      { from: 'agency', text: "100% — I'd suggest bumping from $140/day to $200/day. The algorithm is trained well, it won't reset. I'll make the adjustment today if you're good with it", time: '9:43 AM' },
      { from: 'client', text: "Do it. Let's ride this wave 🚀", time: '9:43 AM' },
      { from: 'agency', text: "Done. Budget updated. You'll start seeing the volume increase by tomorrow morning. I'll keep an eye on CPL to make sure it stays efficient", time: '9:45 AM' },
      { from: 'client', text: "You're the man. This has been the best marketing decision I've ever made no cap", time: '9:46 AM' },
    ]
  },
  {
    id: 'derek',
    name: 'Derek Blyss',
    company: 'Blyss Constructions',
    initials: 'DB',
    color: 'linear-gradient(135deg,#F59E0B,#D97706)',
    preview: 'How does Facebook actually know who to show the ads to?',
    time: 'Yesterday',
    unread: true,
    messages: [
      { from: 'client', text: "Hey Tony, quick question — how does Facebook actually know who to show the ads to? Like are we just picking random people or what lol", time: 'Yesterday 2:11 PM', divider: 'Yesterday' },
      { from: 'agency', text: "Great question Derek — it's actually way smarter than random. Meta's algorithm looks at hundreds of signals: age, homeownership, income level, zip code, people who've looked at similar services... We also tell it to target homeowners 35-65 in your service area specifically", time: 'Yesterday 2:13 PM' },
      { from: 'client', text: "Oh okay that makes sense. But like, what makes OUR ad different from another siding company running ads? Why would someone click ours over theirs?", time: 'Yesterday 2:15 PM' },
      { from: 'agency', text: "That's where the creative and the offer do the heavy lifting. Your before/after video stops the scroll because it's visual proof — people can see the transformation. Most siding ads are just a logo and a phone number. Ours leads with results", time: 'Yesterday 2:16 PM' },
      { from: 'client', text: "Got it. And what's a pixel? My nephew mentioned that and I had no idea what he was talking about 😅", time: 'Yesterday 2:18 PM' },
      { from: 'agency', text: "Ha! The pixel is a small piece of code we put on your website. Every time someone visits your site, it fires back to Meta and says 'this person was here.' So when we retarget — meaning we show ads to people who already visited your site — it's the pixel doing that tracking. That's why our retargeting campaign gets the best CPL", time: 'Yesterday 2:20 PM' },
      { from: 'client', text: "Bro this is way smarter than I thought. I literally just thought Facebook was showing random stuff to random people", time: 'Yesterday 2:21 PM' },
      { from: 'agency', text: "Most people think that haha. That's the edge — when you understand how the system works, you can use it better than competitors who are just guessing", time: 'Yesterday 2:22 PM' },
      { from: 'client', text: "Makes total sense. Appreciate you breaking it down man. I feel way more confident in what we're doing now", time: 'Yesterday 2:24 PM' },
      { from: 'agency', text: "That's the goal. You should always know exactly where your money is going and why. Any other questions, never hesitate to ask 🤝", time: 'Yesterday 2:24 PM' },
    ]
  },
  {
    id: 'carlos',
    name: 'Carlos Rivera',
    company: 'Rivera Siding Co',
    initials: 'CR',
    color: 'linear-gradient(135deg,#D97706,#B45309)',
    preview: 'Just booked my first appointment from one of the leads!!',
    time: 'Apr 18',
    unread: false,
    messages: [
      { from: 'client', text: "Hey Tony… it's been about 2 weeks and I've only gotten like 3 leads. Starting to get a little nervous man", time: 'Apr 14 10:02 AM', divider: 'April 14' },
      { from: 'agency', text: "I hear you Carlos, and I appreciate you being straight up with me. 2 weeks in is always the learning phase — Meta's algorithm takes 7-14 days of data before it really optimizes. What we're seeing right now is actually normal, not a red flag", time: 'Apr 14 10:05 AM' },
      { from: 'client', text: "Okay but I'm still spending like $50/day and I just want to make sure this isn't going to be a waste. I've been burned before by marketing people", time: 'Apr 14 10:07 AM' },
      { from: 'agency', text: "That's fair, and I don't take that lightly. Here's what I'm seeing in the data right now: your cost per click is actually strong at $1.80, which tells me the traffic quality is there. The leads will come as the algorithm finds the right people. I'm also making a creative adjustment today that should help", time: 'Apr 14 10:09 AM' },
      { from: 'client', text: "Alright. I trust you. Just keeping it real with you", time: 'Apr 14 10:10 AM' },
      { from: 'agency', text: "I want you to keep it real. That's how we fix things fast. Give me until end of week and let's see where we land 💪", time: 'Apr 14 10:10 AM' },
      { from: 'client', text: "UPDATE — just booked my first real appointment from one of the leads!! Guy called me back same day, sounds serious 🙌", time: 'Apr 18 3:44 PM', divider: 'April 18' },
      { from: 'agency', text: "YES CARLOS!! That's what we've been building toward. How'd the call go?", time: 'Apr 18 3:46 PM' },
      { from: 'client', text: "He's coming out Tuesday for a quote. Seems like a solid job too, he said his whole house needs new siding. This might actually work 😅", time: 'Apr 18 3:47 PM' },
      { from: 'agency', text: "It's working. This is just the beginning — the algorithm is trained now, the next 30 days are going to be a different story. Close that Tuesday appointment and let me know how it goes!", time: 'Apr 18 3:48 PM' },
      { from: 'client', text: "Will do man. Thanks for not giving up on me when I was stressing lol", time: 'Apr 18 3:50 PM' },
      { from: 'agency', text: "Never. That's what I'm here for 🤝", time: 'Apr 18 3:50 PM' },
    ]
  },
  {
    id: 'james',
    name: 'James Premier',
    company: 'Premier Siding Co',
    initials: 'JP',
    color: 'linear-gradient(135deg,#0EA5E9,#0284C7)',
    preview: 'Morning! Any update on the campaigns this week?',
    time: 'Apr 17',
    unread: false,
    messages: [
      { from: 'client', text: "Morning Tony! Any update on where the campaigns are sitting this week?", time: 'Apr 17 8:12 AM', divider: 'April 17' },
      { from: 'agency', text: "Morning James! Strong week — 18 leads so far with a $30 CPL. Retargeting campaign is performing especially well, pulling leads at $26", time: 'Apr 17 8:15 AM' },
      { from: 'client', text: "Nice. My sales guy texted me this morning saying he loves the quality of these leads. Says they're actually serious people, not tire kickers", time: 'Apr 17 8:17 AM' },
      { from: 'agency', text: "That's the best signal I can get honestly. When your closer says the quality is good, that tells me our targeting is dialed in. We're reaching actual homeowners who have a real need", time: 'Apr 17 8:18 AM' },
      { from: 'client', text: "Yeah he closed two last week. Both were siding replacements, not just repairs. Solid ticket sizes", time: 'Apr 17 8:20 AM' },
      { from: 'agency', text: "That's exactly what we want. Higher job value = better ROAS. You're at 34.3x right now which is well above the benchmark. I'm going to test a new creative angle next week — a 'free inspection' hook — want to see if we can push leads up to 80+ for the month", time: 'Apr 17 8:22 AM' },
      { from: 'client', text: "Go for it. I trust your judgment. Just keep me posted", time: 'Apr 17 8:23 AM' },
      { from: 'agency', text: "Will do. I'll have it live by Monday and send you a quick update once it's running 👍", time: 'Apr 17 8:23 AM' },
    ]
  },
  {
    id: 'alex',
    name: 'Alex Blueline',
    company: 'BlueLine Exteriors',
    initials: 'AB',
    color: 'linear-gradient(135deg,#3B82F6,#2563EB)',
    preview: 'We just crossed 100 leads this month 🚀',
    time: 'Apr 16',
    unread: false,
    messages: [
      { from: 'client', text: "Dude. We just crossed 100 leads this month. 100!! 🚀", time: 'Apr 16 5:02 PM', divider: 'April 16' },
      { from: 'agency', text: "103 leads at $24 CPL — that is genuinely elite. I pulled the numbers and you're running at 52.4x ROAS. That's the best account I'm managing right now", time: 'Apr 16 5:04 PM' },
      { from: 'client', text: "The before/after video is an absolute weapon. Every time I check Facebook I see it everywhere", time: 'Apr 16 5:05 PM' },
      { from: 'agency', text: "It's the best performing creative across ALL my clients, not just yours. That video is why your CPL is $24 while the industry average is closer to $50-60. The transformation hook is too real to scroll past", time: 'Apr 16 5:07 PM' },
      { from: 'client', text: "What do we do from here? I want to keep this momentum", time: 'Apr 16 5:08 PM' },
      { from: 'agency', text: "Two things: 1) Let's get 2-3 new creatives shot so we have fresh ads rotating before frequency gets too high. 2) I want to test a new audience — homeowners in the neighboring counties. Your current CPL has room to scale without dropping efficiency", time: 'Apr 16 5:10 PM' },
      { from: 'client', text: "Let's do it. I can get footage next week when we start a new job", time: 'Apr 16 5:11 PM' },
      { from: 'agency', text: "Perfect. Film the before, the process, and the after — even just on your phone. I'll turn it into a winning ad. That's literally all it takes", time: 'Apr 16 5:12 PM' },
      { from: 'client', text: "On it. Appreciate everything Tony, this has been unreal", time: 'Apr 16 5:13 PM' },
      { from: 'agency', text: "You put in the work, man. I just point the ads at the right people. 🤝", time: 'Apr 16 5:13 PM' },
    ]
  },
];

let activeConvoId = null;

// ── RENDER INBOX ──────────────────────────────────────────────────────────
function renderInbox(filter = '') {
  const list = document.getElementById('conversationList');
  const total = document.getElementById('inboxTotal');
  if (!list) return;

  const filtered = filter
    ? conversations.filter(c => c.name.toLowerCase().includes(filter) || c.company.toLowerCase().includes(filter))
    : conversations;

  if (total) total.textContent = `${conversations.filter(c => c.unread).length} unread`;

  list.innerHTML = filtered.map(c => `
    <div class="convo-item ${c.id === activeConvoId ? 'active' : ''}" data-id="${c.id}">
      <div class="convo-avatar" style="background:${c.color}">${c.initials}</div>
      <div class="convo-body">
        <div class="convo-top">
          <span class="convo-name">${c.name}</span>
          <span class="convo-time">${c.time}</span>
        </div>
        <div class="convo-preview">${c.preview}</div>
      </div>
      ${c.unread ? '<div class="convo-unread"></div>' : ''}
    </div>`).join('');

  list.querySelectorAll('.convo-item').forEach(item => {
    item.addEventListener('click', () => {
      const convo = conversations.find(c => c.id === item.dataset.id);
      if (convo) openChat(convo);
    });
  });
}

function openChat(convo) {
  activeConvoId = convo.id;
  convo.unread = false;
  renderInbox();

  const win = document.getElementById('chatWindow');
  if (!win) return;

  let lastDivider = '';
  const messagesHtml = convo.messages.map(m => {
    let dividerHtml = '';
    if (m.divider && m.divider !== lastDivider) {
      lastDivider = m.divider;
      dividerHtml = `<div class="chat-date-divider">${m.divider}</div>`;
    }
    const isAgency = m.from === 'agency';
    const avatarBg = isAgency
      ? 'linear-gradient(135deg,#3B82F6,#8B5CF6)'
      : convo.color;
    const avatarText = isAgency ? 'TC' : convo.initials;

    return `${dividerHtml}
      <div class="msg-row from-${m.from}">
        <div class="msg-bubble-avatar" style="background:${avatarBg}">${avatarText}</div>
        <div class="msg-content">
          <div class="msg-bubble">${m.text}</div>
          <div class="msg-time">${m.time}</div>
        </div>
      </div>`;
  }).join('');

  win.innerHTML = `
    <div class="chat-topbar">
      <div class="chat-topbar-avatar" style="background:${convo.color}">${convo.initials}</div>
      <div>
        <div class="chat-topbar-name">${convo.name}</div>
        <div class="chat-topbar-meta">${convo.company}</div>
      </div>
      <div class="chat-online"><div class="chat-online-dot"></div> Active now</div>
    </div>
    <div class="chat-messages" id="chatMessages">${messagesHtml}</div>
    <div class="chat-input-bar">
      <input class="chat-input" type="text" placeholder="Reply to ${convo.name}..." />
      <button class="chat-send-btn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </button>
    </div>`;

  // scroll to bottom
  const msgEl = document.getElementById('chatMessages');
  if (msgEl) setTimeout(() => { msgEl.scrollTop = msgEl.scrollHeight; }, 50);

  // send message handler
  const input = win.querySelector('.chat-input');
  const sendBtn = win.querySelector('.chat-send-btn');
  const doSend = () => {
    const text = input.value.trim();
    if (!text) return;
    const now = new Date();
    const t = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    convo.messages.push({ from: 'agency', text, time: t });
    input.value = '';
    openChat(convo);
  };
  sendBtn.addEventListener('click', doSend);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSend(); });
}

function initMessages() {
  renderInbox();
  const search = document.getElementById('inboxSearch');
  if (search) search.addEventListener('input', e => renderInbox(e.target.value));
}

// ── INIT ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  runLoader();
  renderTable();
  initTableSort();
  initSearch();
  initSync();
  initNav();
  initSidebar();
  initChartTabs();
  setTimeout(initMainChart, 100);
  initAdVideos();
  renderClientsGrid();
  initMessages();
});
