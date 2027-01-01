# Login and UI update (v3)

## What changed
- Added a dedicated Postmark sign-in screen with a dark navy / champagne-gold design.
- Added Clerk, Inspector and Judge demo desk selection.
- Added sign-out in the application top bar.
- Added client-side role gating for hearing actions: Clerk opens/delivers, Inspector seals, Judge publishes.
- Added responsive login layout and focus states.

## Local demo credentials
- Clerk: `clerk123`
- Inspector: `inspect123`
- Judge: `judge123`

## Important security boundary
This is a browser-only demonstration login. Credentials and role checks live in the frontend, and the NestJS API is not protected by authentication guards. Do not claim this is production authentication or that it satisfies the exam's full session, renewal, replica sign-out and role-claim security requirements. Those remain implementation work.

## Verification
- Existing Node interpreter suite: 8 tests passed on 2027-01-01.
- Frontend production build could not be run in the authoring environment because Vite dependencies were not installed and npm installation timed out. Run `npm.cmd install` and `npm.cmd run build` on the Windows machine before relying on the UI change.
