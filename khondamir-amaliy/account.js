function readData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem("worklane-" + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem("worklane-" + key, JSON.stringify(value));
}

function currentAccount() {
  const email = readData("session", "");
  return readData("accounts", []).find(account => account.email === email);
}

function accountRequired(page) {
  if (currentAccount()) return true;
  location.replace("login.html?next=" + encodeURIComponent(page));
  return false;
}

function nextPage() {
  const next = new URLSearchParams(location.search).get("next") || "";
  if (/^(profile|post)\.html$/.test(next) || /^apply\.html\?id=[a-z0-9-]+$/i.test(next)) return next;
  return "profile.html";
}

function updateAccount(changes) {
  const user = currentAccount();
  const accounts = readData("accounts", []);
  const index = accounts.findIndex(account => account.email === user.email);
  accounts[index] = { ...user, ...changes };
  saveData("accounts", accounts);
}

function formValues(form) {
  const values = {};
  for (const [key, value] of new FormData(form)) values[key] = value.trim();
  return values;
}

function showError(message) {
  showResult(false, message);
}

async function passwordHash(password, salt) {
  // Demo hisob uchun parolning o‘zi brauzerga yozilmaydi.
  const bytes = new TextEncoder().encode(salt + ":" + password);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}
