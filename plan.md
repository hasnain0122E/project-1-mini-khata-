# plan.md: HOW we will build it

Plain HTML, CSS and JavaScript. Nothing to install, no build step. Files are loaded with normal script tags.

## Files
- `index.html`: the page (forms, customer list, message area, styles). Loads `logic.js`, then `ui.js`.
- `logic.js`: the rules only. Does not touch the page or localStorage.
- `ui.js`: buttons, messages, drawing the list, and saving/loading with localStorage.
- `tests.html`, `test-tool.js`: given, not changed.
- `tests.js`: T1 to T8 are not changed. Our own tests go at the bottom.

## Data
Saved in localStorage as JSON:

```json
{
  "customers": [{ "name": "Ahmed", "phone": "0300-1234567", "limit": 5000 }],
  "entries": [{ "type": "udhaar", "phone": "0300-1234567", "amount": 1500, "date": "2026-12-09" }]
}
```

- `type` is `"udhaar"` or `"payment"`.
- Entries are kept in the order they were added, so the last one is the one to undo.
- The balance is not saved. It is calculated from the entries.

## Functions
All are in `logic.js`. The "add" functions and `undoLast` return `{ ok: true }` or `{ ok: false, error: "clear message" }`.

| Function | What it does | Rules |
|---|---|---|
| `createKhata(savedData)` | Makes a khata, empty or from saved data | R7 |
| `addCustomer({ name, phone, limit })` | Checks fields and duplicate phone, then adds | R1, R6 |
| `addUdhaar(phone, amount, date)` | Checks amount and limit, then adds | R2, R4, R6 |
| `addPayment(phone, amount, date)` | Checks amount and balance, then adds | R2, R5, R6 |
| `getBalance(phone)` | All udhaar minus all payments | R3 |
| `getCustomers()` | List of customers, for the page | R3 |
| `getLastDate(phone)` | Date of the latest added entry, or `""` if none | R9 |
| `undoLast()` | Removes the latest entry | R8, R6 |
| `getData()` | Returns the data to save | R7 |

- Phone numbers are compared after removing spaces and dashes. This applies in every function that takes a phone.
- The future-date check (R2) is in `ui.js`, so `logic.js` does not depend on today's date and the tests give the same result every day.

## How we will test
- Open `tests.html` in the browser. T1 to T8 must pass.
- first complete the test for the rules from R1 to R7 we will aAdd our own tests at the bottom of `tests.js` for phone matching (R1) and undo (R8) later. I will tell you once R1 AND R7 are done
- By hand in `index.html`: refused actions show a message, a future date is refused, and data is still there after a refresh.
