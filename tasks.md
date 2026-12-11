# tasks.md: small steps in order

Do one task at a time and stop after each one.

- [x] Task 1 (R1, R6): `createKhata` and `addCustomer` in `logic.js`. Check: T3 passes; a new test shows "0300 1" is refused when "0300-1" exists.
- [x] Task 2 (R2, R3, R4, R6): `addUdhaar` and `getBalance`. Check: T1, T4, T5, T6 and T8 pass.
- [x] Task 3 (R2, R5, R6): `addPayment`. Check: T2 and T7 pass, so all of T1 to T8 pass.
- [x] Task 4 (R8, R6): `undoLast`. Check: new tests show undo restores the old balance, and is refused when there are no entries
- [x] Task 5 (R2, R3, R6, R8): `index.html` and `ui.js` with the forms, customer list, undo button and messages. Check: in the browser, add a customer, udhaar and a payment; the balance is right; a future date and an over-limit udhaar show a message and change nothing.
- [x] Task 6 (R7): `getData`, loading saved data in `createKhata`, and localStorage in `ui.js`. Check: refresh the page and the data is still there; damaged saved data shows a message and the page still works.
- [x] Task 7 (R9): `getLastDate` and a "Last entry" column in "Who owes you". Check: the date shows after udhaar and payment, goes back after undo, and is "-" for a customer with no entries.
