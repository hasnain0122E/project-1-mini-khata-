// The page: buttons, messages and the customer list. The rules are in logic.js.

const STORAGE_KEY = "mini-khata";
const byId = id => document.getElementById(id);

// True if the saved data has the shape that getData() returns.
function looksRight(data) {
  return Boolean(data) && Array.isArray(data.customers) && Array.isArray(data.entries) &&
    data.customers.every(c => c && typeof c.name === "string" && typeof c.phone === "string" && Number.isInteger(c.limit)) &&
    data.entries.every(e => e && (e.type === "udhaar" || e.type === "payment") && typeof e.phone === "string" && Number.isInteger(e.amount));
}

// R7: load the saved khata. If it is damaged, start empty and leave it where it is.
let loadError = "";
function load() {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    if (text === null) return createKhata();
    const data = JSON.parse(text);
    if (looksRight(data)) return createKhata(data);
  } catch (e) {
    // Handled below.
  }
  loadError = "Your saved data could not be read, so the khata is empty. The old data is kept until you add something new.";
  return createKhata();
}
const khata = load();

// Called only after a change is accepted. Returns false if the browser could not save.
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
    return true;
  } catch (e) {
    return false;
  }
}

// Save, redraw the list and say what happened.
function changed(text) {
  const saved = save();
  showCustomers();
  showMessage(saved ? text : text + " But it could not be saved and will be lost if you refresh.", saved);
}

// Today as "2026-12-09", using the shopkeeper's own clock.
function today() {
  const d = new Date();
  const two = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate());
}

function showMessage(text, ok) {
  byId("message").textContent = text;
  byId("message").className = ok ? "ok" : "error";
}

function showCustomers() {
  const customers = khata.getCustomers();
  const list = byId("list");
  const select = byId("customer");
  const chosen = select.value;

  list.replaceChildren();
  select.replaceChildren(new Option(customers.length ? "Choose a customer" : "Add a customer first", ""));

  for (const c of customers) {
    const row = list.insertRow();
    for (const value of [c.name, c.phone, c.limit, khata.getBalance(c.phone), khata.getLastDate(c.phone) || "-"]) {
      row.insertCell().textContent = value.toLocaleString("en-PK");
    }
    select.add(new Option(c.name + " (" + c.phone + ")", c.phone));
  }

  if (!customers.length) {
    const cell = list.insertRow().insertCell();
    cell.colSpan = 5;
    cell.textContent = "No customers yet.";
  }

  select.value = chosen;
}

byId("customer-form").addEventListener("submit", event => {
  event.preventDefault();
  const result = khata.addCustomer({
    name: byId("name").value,
    phone: byId("phone").value,
    limit: Number(byId("limit").value)
  });
  if (!result.ok) return showMessage(result.error, false);

  event.target.reset();
  changed("Customer added.");
});

byId("entry-form").addEventListener("submit", event => {
  event.preventDefault();
  const isPayment = event.submitter && event.submitter.value === "payment";
  const phone = byId("customer").value;
  const amount = Number(byId("amount").value);
  const date = byId("date").value;

  if (!phone) return showMessage("Please choose a customer.", false);
  // R2: no future dates.
  if (date > today()) return showMessage("The date cannot be in the future.", false);

  const result = isPayment ? khata.addPayment(phone, amount, date) : khata.addUdhaar(phone, amount, date);
  if (!result.ok) return showMessage(result.error, false);

  byId("amount").value = "";
  changed(isPayment ? "Payment received." : "Udhaar added.");
});

byId("undo").addEventListener("click", () => {
  const result = khata.undoLast();
  if (!result.ok) return showMessage(result.error, false);

  changed("Last entry undone.");
});

byId("date").value = today();
byId("date").max = today();
showCustomers();
if (loadError) showMessage(loadError, false);
