# spec.md: WHAT we are building

## Goal
A shopkeeper in Karachi writes udhaar in a paper khata and makes mistakes. Mini Khata is a simple page that shows who owes them how much.

## Features
- Add a customer (name, phone, udhaar limit)
- Add udhaar
- Receive a payment
- Show every customer with their name, phone, limit, balance and last entry date
- Undo the last udhaar or payment

## Rules
(Same numbers as client-brief.md. R8 and R9 are added.)
- R1: A customer needs a name, a phone number and an udhaar limit (whole rupees, above 0). Two customers cannot have the same phone number. Spaces and dashes are ignored when comparing, so "0300-1234567" and "0300 1234567" are the same number.
- R2: Udhaar and payment amounts are whole rupees, more than 0. The date is pre-filled with today and can be changed. A future date is refused.
- R3: Balance = all udhaar minus all payments. Each customer has a separate balance.
- R4: New udhaar cannot take the balance above the limit. Exactly at the limit is allowed.
- R5: A payment cannot be more than the balance.
- R6: If something is refused, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.
- R8: "Undo last entry" removes only the most recent udhaar or payment. If there is none, it is refused with a message. Adding a customer cannot be undone.
- R9: The customer list shows the date of each customer's most recently added udhaar or payment (the date chosen in the form). It updates after every udhaar, payment and undo. A customer with no entries shows "-".

## Edge cases
(In every refused case, nothing changes and a clear message is shown.)
- Name or phone is empty or only spaces: refuse.
- Limit or amount is empty, text, a decimal, 0 or negative: refuse.
- Phone number already used, even if typed with different spaces or dashes: refuse.
- Udhaar or payment for a phone number that has no customer: refuse.
- Udhaar that goes above the limit: refuse.
- Payment bigger than the balance: refuse.
- Date is empty or in the future: refuse.
- Undo when there are no entries: refuse.
- Saved data is damaged or cannot be read: start with an empty khata and show a message. Do not overwrite the saved data until the shopkeeper adds something.

## Not included
- Login, online payment, SMS
- A history view of past entries
- Editing or deleting customers or entries (only undo of the last entry)

## Change log
- Version 1: first version
- Added R9: last entry date in the customer list
