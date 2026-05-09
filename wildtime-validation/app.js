const standings = [
  {
    type: "Rodeo",
    name: "Monte chevaux sans selle",
    source: "Ranch Traversy #1 · à valider",
    rows: [
      { rank: 1, name: "Bryan Rouillier", detail: "Cheneville, QC", rodeos: 1, money: 99000, status: "À valider" },
      { rank: 2, name: "Keven Cyr", detail: "East Angus, QC", rodeos: 1, money: 59400, status: "À valider" },
      { rank: 3, name: "Andy Chalifour", detail: "St-Victoire-de-Sorel, QC", rodeos: 1, money: 39600, status: "À valider" }
    ]
  },
  {
    type: "Rodeo",
    name: "Monte chevaux avec selle",
    source: "Ranch Traversy #1 · à valider",
    rows: [
      { rank: 1, name: "Olivier Perreault", detail: "Lanoraie, QC", rodeos: 1, money: 75600, status: "À valider" },
      { rank: 1, name: "Thomas Christie", detail: "Hérouxville, QC", rodeos: 1, money: 75600, status: "À valider" },
      { rank: 3, name: "Joshua C. Faulkner", detail: "West Burke, VT", rodeos: 1, money: 37800, status: "À valider" }
    ]
  },
  {
    type: "Rodeo",
    name: "Monte de taureaux",
    source: "Ranch Traversy #1 · à valider",
    rows: [
      { rank: 1, name: "Lenz Lefebvre Côté", detail: "Carte C02180", rodeos: 1, money: 210600, status: "À valider" },
      { rank: 2, name: "Patrick McDonald", detail: "Carte à confirmer", rodeos: 1, money: 140400, status: "À valider" }
    ]
  },
  {
    type: "Rodeo",
    name: "Course de barils femmes",
    source: "Cumulatif 2025 · référence de rendu",
    rows: [
      { rank: 1, name: "Josianne Joyal", detail: "JJ Lucky Cheque", rodeos: 7, money: 991512, status: "Historique" },
      { rank: 2, name: "Tania Corbeil", detail: "Aim my choice", rodeos: 5, money: 698022, status: "Historique" },
      { rank: 3, name: "Kelianne Plourde", detail: "CB Dash N Cartel", rodeos: 4, money: 555552, status: "Historique" }
    ]
  },
  {
    type: "Junior",
    name: "Course de barils jeunes",
    source: "Cumulatif 2025 · référence de rendu",
    rows: [
      { rank: 1, name: "Thomas Marcotte", detail: "Dacs Lazer Rock Star", rodeos: 8, money: 248670, status: "Historique" },
      { rank: 2, name: "Jade Malette", detail: "I'm a Shark Too", rodeos: 8, money: 147670, status: "Historique" },
      { rank: 3, name: "Amélia Marcotte", detail: "Lady Barley Forever", rodeos: 6, money: 145080, status: "Historique" }
    ]
  },
  {
    type: "Gymkhana",
    name: "Course de sauvetage",
    source: "Cumulatif 2025 · référence de rendu",
    rows: [
      { rank: 1, name: "Real Wild", detail: "Cheval", rodeos: 5, money: 869787, status: "Historique" },
      { rank: 2, name: "Cruwzin down home", detail: "Cheval", rodeos: 8, money: 830174, status: "Historique" },
      { rank: 3, name: "Chester nez", detail: "Cheval", rodeos: 7, money: 717525, status: "Historique" }
    ]
  },
  {
    type: "Gymkhana",
    name: "Échange de cavaliers",
    source: "Cumulatif 2025 · référence de rendu",
    rows: [
      { rank: 1, name: "Cruwzin down home", detail: "Cheval", rodeos: 9, money: 1176003, status: "Historique" },
      { rank: 2, name: "Cameron dash", detail: "Cheval", rodeos: 6, money: 716806, status: "Historique" },
      { rank: 3, name: "Make Me Bodacious", detail: "Cheval", rodeos: 6, money: 682043, status: "Historique" }
    ]
  },
  {
    type: "Gymkhana",
    name: "Poney Express",
    source: "Cumulatif 2025 · référence de rendu",
    rows: [
      { rank: 1, name: "Buster Bri", detail: "Cheval", rodeos: 4, money: 180068, status: "Historique" },
      { rank: 2, name: "Chiks Dash Special", detail: "Cheval", rodeos: 4, money: 180068, status: "Historique" },
      { rank: 3, name: "Beerman", detail: "Cheval", rodeos: 2, money: 178875, status: "Historique" }
    ]
  },
  {
    type: "All Around",
    name: "All Around Gymkhana",
    source: "Cumulatif 2025 · référence de rendu",
    rows: [
      { rank: 1, name: "Cruwzin down home", detail: "Sauvetage + échange", rodeos: 17, money: 2006177, status: "Historique" },
      { rank: 2, name: "Cameron dash", detail: "Sauvetage + échange", rodeos: 14, money: 1375966, status: "Historique" },
      { rank: 3, name: "Real Wild", detail: "Sauvetage + échange", rodeos: 10, money: 1348632, status: "Historique" }
    ]
  }
];

let activeType = "Tous";

const money = (cents) => (cents / 100).toLocaleString("fr-CA", {
  style: "currency",
  currency: "CAD",
  minimumFractionDigits: 2
});

function totals() {
  const rows = standings.flatMap((category) => category.rows);
  const total = rows.reduce((sum, row) => sum + row.money, 0);
  document.getElementById("categoryCount").textContent = standings.length;
  document.getElementById("competitorCount").textContent = rows.length;
  document.getElementById("totalMoney").textContent = money(total);
}

function renderFilters() {
  const types = ["Tous", ...Array.from(new Set(standings.map((category) => category.type)))];
  document.getElementById("filterRow").innerHTML = types.map((type) => (
    `<button class="filter-button ${type === activeType ? "is-active" : ""}" data-type="${type}">${type}</button>`
  )).join("");

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeType = button.dataset.type;
      render();
    });
  });
}

function matches(category, query) {
  if (activeType !== "Tous" && category.type !== activeType) return false;
  if (!query) return true;
  const haystack = [
    category.type,
    category.name,
    category.source,
    ...category.rows.flatMap((row) => [row.name, row.detail, row.status])
  ].join(" ").toLowerCase();
  return haystack.includes(query);
}

function render() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  renderFilters();
  const visible = standings.filter((category) => matches(category, query));
  const grid = document.getElementById("standingsGrid");

  if (!visible.length) {
    grid.innerHTML = `<div class="empty-state">Aucun classement ne correspond à cette recherche.</div>`;
    return;
  }

  grid.innerHTML = visible.map((category) => `
    <article class="category-card">
      <header class="category-header">
        <div>
          <h3>${category.name}</h3>
          <span class="category-meta">${category.source}</span>
        </div>
        <span class="badge ${category.type === "Rodeo" ? "badge-draft" : "badge-ok"}">${category.type}</span>
      </header>
      <table class="data-table">
        <thead>
          <tr>
            <th>Rang</th>
            <th>Nom</th>
            <th>Rodéos</th>
            <th>Gains</th>
          </tr>
        </thead>
        <tbody>
          ${category.rows.map((row) => `
            <tr>
              <td class="rank">${row.rank}</td>
              <td class="name-cell">
                <strong>${row.name}</strong>
                <span>${row.detail} · ${row.status}</span>
              </td>
              <td>${row.rodeos}</td>
              <td class="money">${money(row.money)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </article>
  `).join("");
}

document.getElementById("searchInput").addEventListener("input", render);
totals();
render();
