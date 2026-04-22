// ── DATA ──────────────────────────────────────────────────────────────────
const clients = [
  { client: "BlueLine Exteriors",       niche: "Siding", leads: 103, spend: 2501,  cpl: 24, closed: 7, revenue: 131000, roas: 52.4 },
  { client: "Hardie Home Solutions",    niche: "Siding", leads: 89,  spend: 2841,  cpl: 28, closed: 6, revenue: 112000, roas: 39.4 },
  { client: "Summit Siding Group",      niche: "Siding", leads: 72,  spend: 2310,  cpl: 32, closed: 5, revenue: 89000,  roas: 38.5 },
  { client: "Rivera Siding Co",         niche: "Siding", leads: 31,  spend: 512,   cpl: 44, closed: 1, revenue: 19000,  roas: 37.1 },
  { client: "Premier Siding Co",        niche: "Siding", leads: 67,  spend: 1980,  cpl: 30, closed: 4, revenue: 68000,  roas: 34.3 },
  { client: "Exterior Edge Contractors",niche: "Siding", leads: 54,  spend: 1620,  cpl: 30, closed: 3, revenue: 52000,  roas: 32.1 },
  { client: "TruBoard Siding",          niche: "Siding", leads: 43,  spend: 1204,  cpl: 38, closed: 2, revenue: 34000,  roas: 28.2 },
  { client: "Crestline Exteriors",      niche: "Siding", leads: 28,  spend: 272,   cpl: 40, closed: 1, revenue: 18000,  roas: 66.2 },
];

let sortCol = "roas";
let sortDir = "desc";
let searchQuery = "";

// ── ROAS COLOR ────────────────────────────────────────────────────────────
function roasClass(roas) {
  if (roas === 0) return "roas-red";
  if (roas >= 10) return "roas-green";
  if (roas >= 1) return "roas-amber";
  return "roas-muted";
}

function fmt(val, type) {
  if (type === "currency") return "$" + val.toLocaleString();
  if (type === "roas") return val.toFixed(1) + "x";
  return val;
}

// ── RENDER TABLE ──────────────────────────────────────────────────────────
function renderTable() {
  const tbody = document.getElementById("tableBody");
  if (!tbody) return;

  let data = [...clients];

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    data = data.filter(r => r.client.toLowerCase().includes(q) || r.niche.toLowerCase().includes(q));
  }

  data.sort((a, b) => {
    let av = a[sortCol], bv = b[sortCol];
    if (typeof av === "string") av = av.toLowerCase(), bv = bv.toLowerCase();
    if (sortDir === "asc") return av > bv ? 1 : av < bv ? -1 : 0;
    return av < bv ? 1 : av > bv ? -1 : 0;
  });

  tbody.innerHTML = data.map(r => `
    <tr>
      <td class="client-cell">
        <div class="client-name">${r.client}</div>
      </td>
      <td><span class="client-niche">${r.niche}</span></td>
      <td>${r.leads}</td>
      <td class="spend-cell">${fmt(r.spend, "currency")}</td>
      <td class="cpl-cell">${fmt(r.cpl, "currency")}</td>
      <td>${r.closed}</td>
      <td class="revenue-cell">${fmt(r.revenue, "currency")}</td>
      <td><span class="${roasClass(r.roas)}">${fmt(r.roas, "roas")}</span></td>
    </tr>
  `).join("");
}

// ── TABLE SORT ────────────────────────────────────────────────────────────
function initTableSort() {
  const table = document.getElementById("perfTable");
  if (!table) return;
  table.querySelectorAll("th[data-col]").forEach(th => {
    th.addEventListener("click", () => {
      const col = th.dataset.col;
      if (sortCol === col) {
        sortDir = sortDir === "desc" ? "asc" : "desc";
      } else {
        sortCol = col;
        sortDir = "desc";
      }
      table.querySelectorAll("th").forEach(t => {
        t.classList.remove("active-sort");
        const sv = t.querySelector("svg");
        if (sv) sv.classList.remove("sort-asc");
      });
      th.classList.add("active-sort");
      const sv = th.querySelector("svg");
      if (sv) {
        if (sortDir === "asc") sv.classList.add("sort-asc");
        else sv.classList.remove("sort-asc");
      }
      renderTable();
    });
  });
}

// ── SEARCH ────────────────────────────────────────────────────────────────
function initSearch() {
  const input = document.getElementById("clientSearch");
  if (!input) return;
  input.addEventListener("input", e => {
    searchQuery = e.target.value;
    renderTable();
  });
}

// ── SYNC BUTTON ───────────────────────────────────────────────────────────
function initSync() {
  const btn = document.getElementById("syncBtn");
  const icon = document.getElementById("syncIcon");
  const text = document.getElementById("syncText");
  if (!btn) return;

  btn.addEventListener("click", () => {
    if (btn.classList.contains("syncing")) return;
    btn.classList.add("syncing");
    btn.disabled = true;
    text.textContent = "Syncing...";
    setTimeout(() => {
      btn.classList.remove("syncing");
      btn.disabled = false;
      text.textContent = "Last sync: just now";
      setTimeout(() => { text.textContent = "Sync All Clients"; }, 5000);
    }, 1800);
  });
}

// ── SIDEBAR TOGGLE ────────────────────────────────────────────────────────
function initSidebar() {
  const btn = document.getElementById("sidebarToggle");
  const sidebar = document.querySelector(".sidebar");
  if (!btn || !sidebar) return;
  btn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    const icon = btn.querySelector("svg");
    if (icon) {
      icon.style.transform = sidebar.classList.contains("collapsed") ? "rotate(180deg)" : "";
    }
  });
}

// ── NAV ───────────────────────────────────────────────────────────────────
function initNav() {
  document.querySelectorAll(".nav-item[data-page]").forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      const page = item.dataset.page;

      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");

      document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
      const target = document.getElementById("page-" + page);
      if (target) target.classList.add("active");

      const titleMap = { dashboard: "Dashboard", clients: "Clients", messages: "Messages", sales: "Sales" };
      const titleEl = document.querySelector(".page-title");
      if (titleEl) titleEl.textContent = titleMap[page] || page;
    });
  });
}

// ── INIT ──────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderTable();
  initTableSort();
  initSearch();
  initSync();
  initSidebar();
  initNav();
});
