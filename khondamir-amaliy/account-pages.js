const pageName = location.pathname.split("/").pop();

// Brauzer aniqlagan xatoda ham natija oynasini ko‘rsatamiz.
for (const form of document.querySelectorAll(".work-form")) {
  form.addEventListener("invalid", event => {
    event.preventDefault();
    if (panel.open) return;
    const input = event.target;
    showResult(false, input.validationMessage, () => input.focus());
  }, true);
}

if (pageName === "login.html" || pageName === "register.html") setupAuth();
if (pageName === "profile.html" && accountRequired("profile.html")) setupProfile();
if (pageName === "post.html" && accountRequired("post.html")) setupPost();
if (pageName === "apply.html" && accountRequired("apply.html" + location.search)) setupApplication();

function setupAuth() {
  const registering = pageName === "register.html";
  const destination = nextPage();
  if (currentAccount()) {
    location.replace(destination);
    return;
  }
  const form = document.querySelector("#account-form");
  document.querySelector("#auth-switch").href += "?next=" + encodeURIComponent(destination);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const data = formValues(form);
    const email = data.email.toLowerCase();
    const accounts = readData("accounts", []);
    const account = accounts.find(user => user.email === email);
    if (registering && !data.name) return showError("Ismingizni kiriting.");
    if (registering && account) return showError("Bu email ro‘yxatdan o‘tgan. Kirish sahifasidan foydalaning.");
    if (!registering && !account) return showError("Email yoki parol noto‘g‘ri.");
    const submit = form.querySelector("button");
    submit.disabled = true;
    try {
      if (registering) {
        const salt = crypto.randomUUID();
        const hash = await passwordHash(form.elements.password.value, salt);
        accounts.push({ name: data.name, email, salt, hash });
        saveData("accounts", accounts);
      } else {
        const hash = await passwordHash(form.elements.password.value, account.salt);
        if (hash !== account.hash) return showError("Email yoki parol noto‘g‘ri.");
      }
      saveData("session", email);
      const message = registering ? "Hisob yaratildi." : "Hisobingizga kirdingiz.";
      showResult(true, message, () => location.replace(destination));
    } catch {
      showError("Hisobni ochib bo‘lmadi. Saytni localhost orqali ochib ko‘ring.");
    } finally {
      submit.disabled = false;
    }
  });
}

function setupProfile() {
  const user = currentAccount();
  const form = document.querySelector("#profile-form");
  document.querySelector("#profile-email").textContent = user.email;
  for (const input of form.elements) {
    if (input.name) input.value = user[input.name] ?? "";
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const values = formValues(form);
    if (!values.name) return showError("Ismingizni kiriting.");
    try {
      updateAccount(values);
      showResult(true, "Profil ma’lumotlari saqlandi.");
    } catch {
      showError("Profilni saqlab bo‘lmadi. Qayta urinib ko‘ring.");
    }
  });
  document.querySelector("#logout").addEventListener("click", () => {
    try {
      saveData("session", "");
      showResult(true, "Hisobdan chiqdingiz.", () => location.replace("index.html"));
    } catch {
      showError("Hisobdan chiqib bo‘lmadi. Qayta urinib ko‘ring.");
    }
  });
  const applications = readData("applications", []).filter(record => record.user === user.email);
  const listings = readData("listings", []).filter(job => job.owner === user.email);
  renderRecords("#application-list", applications, "Hozircha ariza topshirmagansiz.");
  renderRecords("#posted-list", listings, "Hozircha e’lon joylamagansiz.");
}

function renderRecords(selector, records, emptyText) {
  const list = document.querySelector(selector);
  if (!records.length) list.append(element("li", emptyText));
  for (const record of [...records].reverse()) {
    const item = element("li");
    item.append(element("strong", record.title));
    item.append(element("p", record.company + " · " + new Date(record.date).toLocaleDateString("uz-UZ")));
    if (record.letter) {
      const details = element("details");
      details.append(element("summary", "Arizani ko‘rish"), element("p", record.letter));
      if (record.resume) details.append(element("p", "Rezyume: " + record.resume));
      item.append(details);
    }
    list.append(item);
  }
}

function setupApplication() {
  const id = new URLSearchParams(location.search).get("id");
  const job = jobs.find(item => item.id === id);
  const title = document.querySelector("#role-title");
  if (!job) {
    title.textContent = "Vakansiya topilmadi.";
    return;
  }
  title.textContent = job.title;
  document.querySelector("#role-meta").textContent = job.company + " · " + job.location;
  const user = currentAccount();
  const form = document.querySelector("#apply-form");
  const profileLink = document.querySelector("#application-back");
  const applied = records => records.some(record => record.user === user.email && record.jobId === id);
  if (applied(readData("applications", []))) {
    profileLink.hidden = false;
    return;
  }
  form.hidden = false;
  form.elements.name.value = user.name;
  form.elements.email.value = user.email;
  form.elements.phone.value = user.phone || "";
  form.elements.resume.value = user.portfolio || "";
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = formValues(form);
    if (!data.name || !data.letter) return showError("Ismingiz va ariza matnini kiriting.");
    const records = readData("applications", []);
    if (!applied(records)) {
      records.push({ ...data, user: user.email, jobId: id, title: job.title,
        company: job.company, date: new Date().toISOString() });
      try {
        saveData("applications", records);
      } catch {
        return showError("Arizani saqlab bo‘lmadi. Qayta urinib ko‘ring.");
      }
    }
    form.hidden = true;
    profileLink.hidden = false;
    showResult(true, "Demo ariza profilingizda saqlandi.", () => {
      location.replace("profile.html#application-list");
    });
  });
}

function setupPost() {
  const form = document.querySelector("#post-form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = formValues(form);
    if (!data.title || !data.company || !data.location || !data.summary) {
      return showError("Lavozim, kompaniya, joylashuv va ish tavsifini kiriting.");
    }
    const min = Number(data.min);
    const max = Number(data.max);
    if (min > max) return showError("Eng yuqori maosh eng kam maoshdan kichik bo‘la olmaydi.");
    const listings = readData("listings", []);
    const id = crypto.randomUUID();
    listings.push({ ...data, id, min, max, days: 0, keywords: data.summary,
      logo: id, owner: currentAccount().email, date: new Date().toISOString() });
    try {
      saveData("listings", listings);
      form.querySelector('button[type="submit"]').disabled = true;
      showResult(true, "E’lon katalogga qo‘shildi.", () => location.replace("index.html#jobs"));
    } catch {
      showError("E’lonni saqlab bo‘lmadi. Qayta urinib ko‘ring.");
    }
  });
}
