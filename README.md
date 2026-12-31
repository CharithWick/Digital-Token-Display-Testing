# Supreme Court Digital Token Display

A small Cloudflare Pages + Pages Functions + D1 application. The TV page displays two independently updated numbers. Each operator page controls only its own category.

## Files
- `public/index.html` – public TV display
- `public/new-case.html` – New Case operator panel
- `public/motion.html` – Motion operator panel
- `functions/api/tokens.js` – API endpoint
- `schema.sql` – D1 database schema
- `wrangler.toml` – Cloudflare configuration

## Cloudflare deployment

1. Create a new GitHub repository, e.g. `SC-Digital-Token-Display`, and upload this project.
2. In Cloudflare Dashboard, create a D1 database named `sc-digital-token-display`.
3. In the D1 console, execute the contents of `schema.sql`.
4. Copy the D1 database ID into `wrangler.toml`, replacing `REPLACE_WITH_D1_DATABASE_ID`.
5. Create a Cloudflare Pages project connected to the new GitHub repository.
   - Framework preset: None
   - Build command: leave blank
   - Build output directory: `public`
6. In Pages project → Settings → Functions → D1 database bindings, add:
   - Variable name: `TOKENS`
   - D1 database: `sc-digital-token-display`
7. In Pages project → Settings → Variables and Secrets, add these secrets:
   - `NEW_CASE_PIN` – a strong PIN for the New Case operator
   - `MOTION_PIN` – a different strong PIN for the Motion operator
8. Redeploy after adding bindings/secrets.

## URLs
- TV: `https://YOUR-PROJECT.pages.dev/`
- New Case operator: `https://YOUR-PROJECT.pages.dev/new-case.html`
- Motion operator: `https://YOUR-PROJECT.pages.dev/motion.html`

## Important operational/security notes
- The public TV endpoint is read-only. Updates require the category-specific PIN.
- This starter uses PIN comparison in the Pages Function. Use long, unique secrets and keep them private.
- The public display and API require internet access. Confirm Supreme Court network policy permits access to the deployed Pages domain.
- Use HTTPS only. Restrict access to operator URLs at the network level or add Cloudflare Access if required by SC IT security policy.
- This prototype stores only the current two token numbers; it is not connected to the appointment booking platform and has no booking history or audit log.
- Test with dummy values before operational use.
