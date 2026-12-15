# Campus Workspace

A private notes workspace for university students. Students register with an `ac.bd` institutional email, verify it, and keep personal notes in Cloud Firestore.

**Course:** CSE-2340 Software Development I · Mini Projects 5 and 6

**Live app:** https://campus-workspace-75282.web.app
**GitHub repository:**https://github.com/Kaify-36/SD-mini-project-5-6

## Relation to the Secure Login Portal and Notes practical

This project takes the Secure Login Portal and Notes practical brief (Weeks 13 and 14) as its starting point and extends it into a campus workspace.

| Practical brief | Extended in this project |
|---|---|
| React and Vite SPA with routing | Landing page, private dashboard, My Notes page and not-found page in a shared layout |
| Controlled forms with validation | Institutional email rule, password rules and note length limits |
| Reusable components using props and children | Shared heading, summary card, form field, note form and note item |
| Firebase Authentication | Email verification, resend, password reset and protected routes |
| Firestore data storage | Add, view, edit, delete and search, limited to the owner by Security Rules |

## Features

- Landing page with sign-in and registration links
- Email/password registration restricted to `ac.bd`, including subdomains such as `student@iiuc.ac.bd`
- Google sign-in, accepted only for verified `ac.bd` Google accounts
- Email verification before the workspace opens, with a resend option
- Password reset by email
- Session kept after a browser refresh
- Protected `/dashboard` and `/notes` routes
- Dashboard with a welcome message, total notes, notes from the last 7 days and recent notes
- Add, view, edit, delete and search notes, updated in real time
- Delete confirmation, form validation and clear success and error messages
- Responsive layout with a mobile menu and an active-page indicator

## Tech stack

React, Vite, React Router, Tailwind CSS, shadcn/ui (Radix UI), Firebase Authentication, Cloud Firestore, Firebase Hosting.

shadcn/ui components used: **Button, Card, Input, Textarea, Label, Dialog, Alert**.

## Routes

| Path | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Signed-out users | Sign in |
| `/register` | Signed-out users | Create an account |
| `/dashboard` | Verified `ac.bd` users | Overview of notes |
| `/notes` | Verified `ac.bd` users | Manage notes |
| `*` | Public | Not-found page |

## Project structure

```
src/
  firebase.js          Firebase Web SDK setup (reads .env)
  App.jsx              Route table
  context/             AuthContext: current user and loading state
  hooks/               useAuth, useNotes, useDocumentTitle
  services/            authService (sign-in logic), notesService (CRUD)
  routes/              ProtectedRoute, GuestRoute
  components/layout/   AppLayout, Navbar, NavItem
  components/notes/    NoteForm, NoteItem, NoteDialogs
  components/auth/     AuthCard, PasswordInput
  components/ui/       shadcn/ui components
  components/          PageHeading, SummaryCard, FormField, FeedbackMessage, LoadingScreen
  pages/               Home, Login, Register, Dashboard, Notes, NotFound
  lib/                 validation, error messages, date formatting
firestore.rules        Firestore Security Rules
firebase.json          Hosting and Firestore deployment settings
tests/                 Validation tests
```

## Installation

Requires Node.js 22.12 or newer.

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

| Command | Action |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run validation tests |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Build and deploy to Firebase |

## Environment variables

Copy `.env.example` to `.env` and fill in the values from Firebase (Project settings → Your apps → Web app). `.env` is ignored by Git and must not be committed or zipped.

| Variable | Firebase config key |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

Vite places these values in the browser bundle, as with any Firebase web app. Data is protected by Authentication and the Security Rules, not by hiding the configuration.

## Firebase configuration

1. Create a Firebase project and register a web app.
2. In **Authentication → Sign-in method**, enable **Email/Password** and **Google**. Under **Settings → Authorized domains**, make sure `localhost` is listed for local development.
3. Create a **Cloud Firestore** database in production mode.
4. Publish the rules in `firestore.rules`.

## Data model

One collection: `notes`.

| Field | Type | Notes |
|---|---|---|
| `title` | String | 1 to 100 characters |
| `content` | String | 1 to 5000 characters |
| `userId` | String | Firebase Authentication UID of the owner |
| `createdAt` | Timestamp | Set by the server |

No passwords or tokens are written to Firestore or `localStorage`. The Firebase SDK manages the session in IndexedDB.

## Firestore Security Rules

The full rules are in [`firestore.rules`](./firestore.rules). Every request must satisfy:

- the user is authenticated,
- the email is verified,
- the email belongs to `ac.bd` or one of its subdomains,
- the note's `userId` equals the user's UID.

New notes must contain exactly the four fields above with a server timestamp. Updates may change only `title` and `content`. All other collections are denied.

The domain rule is enforced in the interface (`src/lib/validation.js`), in the sign-in service (`src/services/authService.js`) and in the database rules.

## Deployment

```bash
npx firebase-tools login
npx firebase-tools use --add     # choose your Firebase project
npm run deploy                   # builds, then deploys hosting and rules
```

`firebase.json` rewrites every path to `index.html`, so routes such as `/notes` work when opened directly or refreshed.

## Documentation

See [`AI_LOG.md`](./AI_LOG.md) for the AI-assisted development log.
