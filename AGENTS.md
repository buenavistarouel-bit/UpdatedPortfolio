# portfolio-template

Personal portfolio for Rouel Buenavista. Vite + React + TypeScript, three.js/GSAP visuals.

## Commands
- `npm run dev` - local dev server on http://localhost:5173
- `npm run lint` - ESLint (must have 0 errors)
- `npm run build` - typecheck + Vite build to `dist/` (prebuild checks the `.nvmrc` Node pin, postbuild writes `dist/version.json`)

Tests: none - static portfolio with no test suite yet; CI runs lint + build only.

## Deploy
- Target: Vercel, auto-deploys on push to `main`. A push to `main` IS a production deploy - needs an explicit "deploy" for that change.
- Live URL: https://updatedportfolio-pearl-six.vercel.app
- Repo: https://github.com/buenavistarouel-bit/UpdatedPortfolio
- Build: `npm run build`, output `dist/`. Node: `.nvmrc` (24.22.3) - Vercel project Node setting must be 24.x [CONFIRM in Vercel settings].
- Preflight: `node scripts/preflight-deploy.mjs --live <live URL> --require CI` (`--first-deploy` if nothing live has a version.json yet)
- Rollback: Vercel Instant Rollback on the previous production deployment (Hobby: previous one only). After a rollback, promote a deployment so new pushes go live again.
- After dependency changes: `gh workflow run relock.yml`, `git pull`, `gh workflow run ci.yml`.
