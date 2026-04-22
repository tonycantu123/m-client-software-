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

function openClientDetail(c) {
  showPage('client-detail');
  document.getElementById('pageTitle').textContent = c.client;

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
    showPage('dashboard');
    document.getElementById('pageTitle').textContent = 'Dashboard';
    document.querySelector('.nav-item[data-page="dashboard"]')?.classList.add('active');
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
    { pct: 55,  msg: 'Pulling campaign data for 8 clients...' },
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
});
