const companyDirectory = document.querySelector("#company-directory");
const salaryList = document.querySelector("#salary-list");

if (companyDirectory) setupCompanies(companyDirectory);
if (salaryList) setupSalaries(salaryList);

function setupCompanies(list) {
  const search = document.querySelector("#company-search");
  const count = document.querySelector("#company-count");
  const empty = document.querySelector("#company-empty");
  const template = document.querySelector("#company-template");
  const companies = new Map();

  for (const job of jobs) {
    const company = companies.get(job.logo) ?? { name: job.company, count: 0 };
    company.count++;
    companies.set(job.logo, company);
  }
  const sorted = [...companies].sort(([, a], [, b]) => a.name.localeCompare(b.name, "uz"));

  function render() {
    const query = search.value.trim().toLowerCase();
    const matches = sorted.filter(([, company]) => company.name.toLowerCase().includes(query));

    list.replaceChildren(
      ...matches.map(([id, company]) => {
        const card = template.content.cloneNode(true);
        useCompanyLogo(card.querySelector(".company-logo"), id);
        card.querySelector("h3").textContent = company.name;
        card.querySelector(".company-listing-count").textContent = `${company.count} ta e’lon`;
        const link = card.querySelector(".company-listing-link");
        link.href = `index.html?kompaniya=${encodeURIComponent(id)}#jobs-heading`;
        link.setAttribute("aria-label", `${company.name} kompaniyasining ish e’lonlarini ko‘rish`);
        return card;
      }),
    );
    count.textContent = `${matches.length} ta kompaniya`;
    empty.hidden = matches.length !== 0;
  }

  search.addEventListener("input", render);
  render();
}

function setupSalaries(list) {
  const sort = document.querySelector("#salary-sort");
  const template = document.querySelector("#salary-template");
  document.querySelector("#salary-count").textContent = `${jobs.length} ta`;
  document.querySelector("#salary-min").textContent =
    `$${Math.min(...jobs.map((job) => job.min))} ming`;
  document.querySelector("#salary-max").textContent =
    `$${Math.max(...jobs.map((job) => job.max))} ming`;

  function render() {
    const sorted = [...jobs].sort((a, b) => (sort.value === "low" ? a.min - b.min : b.max - a.max));
    list.replaceChildren(
      ...sorted.map((job) => {
        const row = template.content.cloneNode(true);
        useCompanyLogo(row.querySelector(".company-logo"), job.logo);
        row.querySelector("h3").textContent = job.title;
        row.querySelector(".company-name").textContent = job.company;
        row.querySelector(".salary-value").textContent = salaryText(job);
        return row;
      }),
    );
  }

  sort.addEventListener("change", render);
  render();
}
