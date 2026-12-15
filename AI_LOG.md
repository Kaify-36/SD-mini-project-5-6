# AI-Assisted Development Log

## Task understanding

Build a React single page application called Campus Workspace where students sign in with a verified `ac.bd` email and manage private notes stored in one Firestore collection, `notes`. MP5 covers routing, components, shadcn/ui, responsiveness and deployment. MP6 covers authentication, access control, Firestore CRUD, security rules and release.

## AI assistance used

Claude was used to analyse the project brief and to generate the application code, Firestore Security Rules, tests and documentation. It also ran the automated checks listed below. Firebase project setup, deployment and live testing are the student's part.

## Implementation decisions

| Decision | Reason |
|---|---|
| Separate `services/` for Firebase calls | Pages stay focused on the interface |
| `AuthContext` exposes only verified `ac.bd` users | One definition of "signed in" for the whole app |
| Google sign-in re-checks domain and verification | Same rule for every sign-in method |
| Sign out right after registration | An unverified account never holds a session |
| IndexedDB session persistence | Survives refresh without using `localStorage` |
| Query filtered by `userId`, sorted in the browser | Matches the security rules and needs no composite index |
| `onSnapshot` listener | The list updates immediately after add, edit and delete |
| One `NoteForm` for add and edit | Same validation in both places |
| Firebase Hosting with rewrites | Deployed routes do not return 404 on refresh |

## Testing performed during development

- `npm test`: validation of accepted and rejected email domains, passwords and note fields.
- `npm run build`: production build completed.
- Automated browser run using an in-memory stand-in for Firebase: public and protected routes, registration, unverified login, verification, refresh, note add/view/edit/delete/search, sign-out, a second user, and a 360 px screen width.

The stand-in does not execute Firestore Security Rules or send real email. Those are checked on the live project.

## Live-site checks

- [x] Registration and verification email
- [x] Unverified account cannot sign in
- [x] Verified login, then refresh
- [x] Add, view, edit and delete a note
- [x] A second account cannot see the first account's notes
- [x] Sign-out blocks `/dashboard` and `/notes`
- [x] Every route opens directly and after refresh

## Error investigated and fixed

**Problem:** if saving an edited note failed (for example, permission denied), the edit dialog closed and the typed changes were lost.

**Cause:** `handleUpdate` in `src/pages/Notes.jsx` called `setEditing(null)` whether or not the Firestore write succeeded.

**Fix:** the dialog now closes only when the write succeeds (`if (saved) setEditing(null)`), and `NoteForm` shows an error inside the dialog with the text preserved.

**Verification:** a forced write failure in the browser run kept the dialog open; saving again after removing the failure updated the note.

## Personal reflection
I needed to crate an notes keeping app for student to boost study productivity and keep reminded.A frontend was developed with that in mind.Then the app needed to be secure with firebase app and storage with firestore.The signup can only be done by registered univarsity email like ac.bs .A verification mail would go to the email trying to register if the eamail is valid.After signing up and logging in the users can access the app.The users can also log in with continue with google but if the email is not sc.bd they still cant log in.Getiing the api key,authID,ProjectID after creating a project in Firebase and implementing them in .env along with applying my rules in firestore I built a secure login page as the mini-project's recuirement.With help from ai in the front end and understanding them step by step.One problem i faced was I deployed the app before setting the rules in firestore which led to a permission error.But later i fixed it and the app runs well.
