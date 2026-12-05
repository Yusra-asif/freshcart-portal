# FreshCart Portal

A customer self-service portal for **FreshCart Grocers**, an organic grocery store.
Built by an Ezitech intern using generated sample data — nothing in this repo connects
to a real store, customer, or live production system.

## The problem
FreshCart's support team receives order, delivery, and refund requests over the phone
and WhatsApp. Requests get lost in chat threads, and customers repeatedly call to ask
for updates.

## What this project does (this task)
Gives customers a public home page where they can:

1. Understand the self-service workflow (describe the issue → get a reference → track it).
2. Find the contact channels that are still available.
3. (Later tasks) Submit a request with a photo and check its status by reference number.

## What's inside right now
| File | Purpose |
|------|---------|
| `index.html` | Public home page — header, hero, how-it-works, contact, footer |
| `style.css`  | Mobile-first CSS with a tablet (≥768px) and desktop (≥1100px) breakpoint |
| `script.js`  | Accessible mobile menu toggle (open / close / escape / outside click) |
| `README.md`  | This file |

## Not yet built (future tasks)
- Validated request form with photo upload
- Database storage for requests and images
- Status lookup page by reference number
- Live deployment URL and demo video

## Run it locally
No build tools needed.

```bash
git clone https://github.com/<your-username>/freshcart portal.git
cd freshcart portal