# Zelvon Studios — starter website

Bright, image-rich React website starter for Zelvon Studios. It includes standalone public pages, animated transitions, responsive layouts, public impact placeholders, and protected portal entry points.

## 1. Run locally

Install Node.js 20 or newer, then in this folder:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Vite.

## 2. Add Firebase web configuration

In Firebase Console:
1. Open Project settings (gear) → General.
2. Under Your apps, select the Zelvon Studios web app.
3. Copy the Web app config values into `.env.local`.
4. Do not put a Firebase Admin SDK service-account key in this project or commit it to GitHub.

Enable Authentication → Email/Password and make sure Firestore exists.

## 3. Apply Firestore rules

The included `firestore.rules` intentionally denies access by default. It allows public reads only for `publicContent` and `publicMetrics`, and reserves writes for a verified Firebase custom claim `role: "founder"`.

Deploy rules using Firebase CLI from a trusted computer:

```bash
npm install -g firebase-tools
firebase login
firebase use zelvon-studios
firebase deploy --only firestore:rules
```

## 4. Portal security — important

The portal screens are starter UI only until Firebase is configured and a trusted administrator assigns custom claims. A user's email address or a value stored in browser storage must never decide whether they are the founder.

- Founder access requires a Firebase ID token custom claim: `role: "founder"`.
- Staff access requires `role: "staff"`.
- Custom claims must be assigned using Firebase Admin SDK from a trusted, private environment. Never expose service-account credentials in frontend code or GitHub.
- Do not allow public sign-up to create founder/staff roles.
- Staff creation/invitations and permission changes must be performed by a trusted backend after founder authorization.

The current portal login checks the Firebase custom claim and fails closed if no role is assigned.

## 5. Build

```bash
npm run build
```

The output is in `dist/`. The Firebase Hosting config is included, but deploying Hosting may require billing/plan review depending on Firebase's current terms. No billing upgrade is required just to run the site locally.

## 6. Replace the sample content

- Update the company story in `src/data.js`.
- Add verified statistics in Founder Portal only after the secure backend is connected.
- Replace sample image URLs with licensed images you own or are permitted to use.
- Add the verified founding date before publishing it. The starter deliberately does not invent one.

## Current scope

This is Phase 1: visual website + route structure + Firebase-ready security foundation. It does not yet include a live admin content editor, staff invitation backend, AI model endpoint, file uploads, or real analytics collection. Those require secure backend configuration and should be added in later phases.


## December 2026 update
- Added anonymous, path-only public page-view tracking for Founder analytics.
- Added a private Founder revenue and expense ledger.
- Added automatic light/dark text and surface contrast for custom page backgrounds.
- Updated Firestore rules for the new analytics and finance collections.
