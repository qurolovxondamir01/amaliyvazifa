const panel = document.querySelector("#info-panel");
const panelLabel = document.querySelector("#panel-label");
const panelTitle = document.querySelector("#panel-title");
const panelContent = document.querySelector("#panel-content");

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function showPanel(label, title, ...content) {
  panelLabel.textContent = label;
  panelTitle.textContent = title;
  panelContent.replaceChildren(...content);
  if (!panel.open) panel.showModal();
  panelTitle.focus();
}

function closePanel() {
  panel.close();
}

// Amal tugagach, modal yopilishini kutamiz.
function showResult(success, message, next) {
  const button = element("button", "Tushunarli", "button button-primary");
  button.type = "button";
  button.addEventListener("click", closePanel);

  const result = element("p", message);
  showPanel("Amal natijasi", success ? "Bajarildi" : "Bajarilmadi", result, button);
  if (next) panel.addEventListener("close", next, { once: true });
}

const panels = {
  post: () => { if (accountRequired("post.html")) location.href = "post.html"; },
  about: () =>
    showPanel(
      "Worklane",
      "Biz haqimizda",
      element(
        "p",
        "Worklane’da ish e’lonlarini joylashuv, tajriba va maosh bo‘yicha qidirish mumkin. Bu sinov versiyasida haqiqiy bo‘sh ish o‘rinlari emas, namunaviy e’lonlar keltirilgan.",
      ),
    ),
  privacy: () =>
    showPanel(
      "Worklane",
      "Maxfiylik",
      element(
        "p",
        "Demo hisob, arizalar va e’lonlar shu brauzerda saqlanadi. Demo arizalar ish beruvchiga yuborilmaydi.",
      ),
    ),
};

for (const button of document.querySelectorAll("[data-panel]")) {
  button.addEventListener("click", panels[button.dataset.panel]);
}

const profileLink = document.querySelector(".profile-link");
if (!currentAccount() && profileLink) profileLink.href = "login.html?next=profile.html";
