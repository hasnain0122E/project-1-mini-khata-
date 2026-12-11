// The rules only. This file does not touch the page or localStorage.

function createKhata(savedData) {
  // R7: start from the saved data, if there is any. Copies, so savedData is not changed.
  const customers = savedData ? savedData.customers.map(c => ({ ...c })) : [];
  const entries = savedData ? savedData.entries.map(e => ({ ...e })) : [];

  // "0300-1" and "0300 1" are the same number (R1).
  function cleanPhone(phone) {
    return String(phone || "").replace(/[\s-]/g, "");
  }

  function findCustomer(phone) {
    return customers.find(c => cleanPhone(c.phone) === cleanPhone(phone));
  }

  // R6: a refused action returns a message and changes nothing.
  function refuse(error) {
    return { ok: false, error: error };
  }

  function addCustomer({ name, phone, limit }) {
    const newName = String(name || "").trim();
    const newPhone = String(phone || "").trim();

    if (!newName) return refuse("Please enter the customer's name.");
    if (!cleanPhone(newPhone)) return refuse("Please enter a phone number.");
    if (!Number.isInteger(limit) || limit <= 0) return refuse("The limit must be whole rupees, more than 0.");

    const existing = findCustomer(newPhone);
    if (existing) return refuse("This phone number already belongs to " + existing.name + ".");

    customers.push({ name: newName, phone: newPhone, limit: limit });
    return { ok: true };
  }

  // R3: balance = all udhaar minus all payments, for this customer only.
  function getBalance(phone) {
    return entries
      .filter(e => cleanPhone(e.phone) === cleanPhone(phone))
      .reduce((total, e) => e.type === "udhaar" ? total + e.amount : total - e.amount, 0);
  }

  // R9: the date of this customer's latest added entry, or "" if there is none.
  function getLastDate(phone) {
    const own = entries.filter(e => cleanPhone(e.phone) === cleanPhone(phone));
    return own.length ? own[own.length - 1].date : "";
  }

  function addUdhaar(phone, amount, date) {
    const customer = findCustomer(phone);

    if (!customer) return refuse("No customer has this phone number.");
    if (!Number.isInteger(amount) || amount <= 0) return refuse("The amount must be whole rupees, more than 0.");
    if (!date) return refuse("Please choose a date.");

    // R4: exactly at the limit is allowed.
    const balance = getBalance(phone);
    if (balance + amount > customer.limit) {
      return refuse("This goes above the limit of Rs " + customer.limit + ". " + customer.name + " can take Rs " + (customer.limit - balance) + " more.");
    }

    entries.push({ type: "udhaar", phone: customer.phone, amount: amount, date: date });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    const customer = findCustomer(phone);

    if (!customer) return refuse("No customer has this phone number.");
    if (!Number.isInteger(amount) || amount <= 0) return refuse("The amount must be whole rupees, more than 0.");
    if (!date) return refuse("Please choose a date.");

    // R5: paying the whole balance is allowed, more is not.
    const balance = getBalance(phone);
    if (amount > balance) {
      return refuse("This payment is more than the balance. " + customer.name + " owes Rs " + balance + ".");
    }

    entries.push({ type: "payment", phone: customer.phone, amount: amount, date: date });
    return { ok: true };
  }

  // R8: removes only the latest udhaar or payment. Customers stay.
  function undoLast() {
    if (entries.length === 0) return refuse("There is nothing to undo.");

    entries.pop();
    return { ok: true };
  }

  // Copies, so the page cannot change the khata by accident.
  function getCustomers() {
    return customers.map(c => ({ ...c }));
  }

  // R7: everything that needs to be saved.
  function getData() {
    return {
      customers: getCustomers(),
      entries: entries.map(e => ({ ...e }))
    };
  }

  return { addCustomer, addUdhaar, addPayment, getBalance, getLastDate, getCustomers, undoLast, getData };
}
