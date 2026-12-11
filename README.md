# Hayat Musema — Developer Portfolio

A responsive Next.js App Router portfolio styled to match the supplied desktop and mobile references. The contact form stores submissions in MongoDB through a Next.js route handler.

## Run locally

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Configure these server-only values in `.env.local`:

- `MONGODB_URI` — a reachable MongoDB connection string.
- `RESEND_API_KEY` — your Resend API key.
- `CONTACT_EMAIL` — the inbox that receives contact notifications.
- `CONTACT_FROM_EMAIL` — a sender address verified with Resend.

The contact API validates and saves the message first, then sends a Resend notification with the visitor's address as `Reply-To`. If email is unavailable or fails, the saved message is still acknowledged to the visitor; the API response includes `notificationStatus`, and the server logs a sanitized failure status.

For production, set all four values in your hosting provider's environment configuration. A local MongoDB URI is not reachable from a deployed server unless MongoDB is running there; use a hosted connection string and allow the deployed app to connect.

## Project structure

- `src/app/page.js` — portfolio content and section composition.
- `src/app/globals.css` — dark theme, responsive layout, and component styling.
- `src/components/` — responsive navigation, project cards, and contact form.
- `src/app/api/contact/route.js` — contact request validation and persistence endpoint.
- `src/lib/mongodb.js` — cached MongoDB connection.
- `src/models/Contact.js` — validated contact-message schema.
- `.env.example` — safe local MongoDB URI example.

## Available checks

```bash
npm run lint
npm run build
```

## Personal assets and links

Put a CV at `public/resume.pdf` to enable the download actions. Replace the clearly labeled project-preview placeholders with real screenshots when supplied. Repository/demo URLs, an email address, and GitHub/LinkedIn profile URLs were not present in the workspace; add verified links in `src/app/page.js` when available. The Marvel Photo Studio stack is intentionally left unspecified until verified project details are supplied.
