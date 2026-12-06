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
git clone https://github.com/<Yusra-asif>/freshcart-portal.git
cd freshcart-portal

## Task 2: Request Form & Database
### Database Record Fields
- **id**: Auto-incrementing primary key
- **reference**: String (e.g., FC-2026-X8B9)
- **type**: String (Delivery, Refund, etc.)
- **description**: Text
- **name**: String
- **email**: String
- **phone**: String
- **photo**: String (filename of the uploaded image)
- **status**: String (defaults to "Pending")
- **created_at**: Timestamp

### Validation Rules
- **Type**: Required, must be one of the allowed options.
- **Description**: Required, between 10 and 500 characters.
- **Name**: Required, min 2 characters.
- **Email**: Required, must be a valid email format.
- **Phone**: Required, must be numeric.
- **Photo**: Required, must be JPEG/PNG, max 5MB.

### Database Setup
This project uses SQLite (local file database). No external database server is required. The database file `database.db` is created automatically on first run.