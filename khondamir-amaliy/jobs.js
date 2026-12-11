const searchForm = document.querySelector("#job-search");
const filterForm = document.querySelector("#job-filters");
const keywordInput = searchForm.elements.namedItem("keyword");
const locationInput = searchForm.elements.namedItem("location");
const sortInput = document.querySelector("#job-sort");
const popularButtons = [...document.querySelectorAll("[data-popular]")];
const list = document.querySelector("#job-list");
const template = document.querySelector("#job-template");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
const filterToggle = document.querySelector("#filter-toggle");
const companyId = new URLSearchParams(window.location.search).get("kompaniya");
let company = jobs.find((job) => job.logo === companyId);
let query = { keyword: "", location: "" };

const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/['’‘ʼʻ`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const includesWords = (text, query) => query.split(" ").every((word) => text.includes(word));
const salaryFilters = {
  "under-80": (job) => job.min < 80,
  "80-120": (job) => job.min <= 120 && job.max >= 80,
  "120-plus": (job) => job.max >= 120,
};

function createJobCard(job) {
  const card = template.content.cloneNode(true);
  useCompanyLogo(card.querySelector(".company-logo"), job.logo);
  const details = card.querySelector(".job-details-button");
  details.textContent = job.title;
  details.addEventListener("click", () => showJob(job));
  card.querySelector(".company-name").textContent = job.company;
  card.querySelector(".job-time span").textContent = `${job.days} kun oldin`;
  card.querySelector(".job-location span").textContent = job.location;
  card
    .querySelector(".job-location")
    .classList.toggle("is-remote", job.location === remoteLocation);
  card.querySelector(".job-type").textContent = jobTypes[job.type];
  card.querySelector(".job-salary span").textContent = salaryText(job);
  const apply = card.querySelector(".apply-button");
  apply.setAttribute("aria-label", `Ariza topshirish: ${job.company} — ${job.title}`);
  apply.addEventListener("click", () => openApplication(job));
  return card;
}

function render() {
  const filters = new FormData(filterForm);
  const types = filters.getAll("type");
  const levels = filters.getAll("level");
  const salaries = filters.getAll("salary");
  const matches = [];
  // Har bir e’lonni navbat bilan tekshiramiz.
  for (const job of jobs) {
    const text = normalize(job.title + " " + job.company + " " + job.keywords);
    if (company && job.logo !== company.logo) continue;
    if (!company && !includesWords(text, query.keyword)) continue;
    if (!includesWords(normalize(job.location), query.location)) continue;
    if (types.length && !types.includes(job.type)) continue;
    if (levels.length && !levels.includes(job.level)) continue;
    if (salaries.length && !salaries.some(salary => salaryFilters[salary](job))) continue;
    matches.push(job);
  }
  matches.sort((a, b) => (sortInput.value === "salary" ? b.max - a.max : 0) || a.days - b.days);
  list.replaceChildren(...matches.map(createJobCard));
  count.textContent = `${matches.length} ta e’lon topildi`;
  empty.hidden = matches.length !== 0;
  for (const button of popularButtons) {
    button.setAttribute(
      "aria-pressed",
      String(query[button.dataset.field] === normalize(button.dataset.popular)),
    );
  }
}

function submitSearch() {
  query = { keyword: normalize(keywordInput.value), location: normalize(locationInput.value) };
  if (company && query.keyword !== normalize(company.company)) company = undefined;
  render();
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitSearch();
});
filterForm.addEventListener("change", render);
sortInput.addEventListener("change", render);
document.querySelector("#clear-filters").addEventListener("click", () => {
  filterForm.reset();
  render();
});
document.querySelector("#reset-search").addEventListener("click", () => {
  searchForm.reset();
  filterForm.reset();
  sortInput.value = "recent";
  submitSearch();
  document.querySelector("#jobs-heading").focus();
});
filterToggle.addEventListener("click", () => {
  const expanded = filterForm.classList.toggle("is-expanded");
  filterToggle.setAttribute("aria-expanded", String(expanded));
});
for (const button of popularButtons) {
  button.addEventListener("click", () => {
    const input = searchForm.elements.namedItem(button.dataset.field);
    input.value = button.getAttribute("aria-pressed") === "true" ? "" : button.dataset.popular;
    submitSearch();
  });
}

function showJob(job) {
  const apply = element("button", "Ariza topshirish", "button button-primary");
  apply.type = "button";
  apply.addEventListener("click", () => openApplication(job));
  const link = element("a", "Kompaniya sayti", "button button-outline");
  if (job.website) link.href = job.website;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  const actions = element("div", "", "panel-actions");
  actions.append(apply);
  if (job.website) actions.append(link);
  showPanel(
    job.company,
    job.title,
    element(
      "p",
      `${job.location} · ${jobTypes[job.type]} · ${experienceLevels[job.level]} · ${salaryText(job)}`,
    ),
    element("p", job.summary),
    element(
      "p",
      job.owner ? "Bu e’lon shu brauzerda joylangan." : "Bu namunaviy e’lon.",
      "panel-note",
    ),
    actions,
  );
}

function openApplication(job) {
  const page = "apply.html?id=" + encodeURIComponent(job.id);
  if (accountRequired(page)) location.href = page;
}

if (company) keywordInput.value = company.company;
submitSearch();
