# Browser tests

Playwright checks of what people actually do: the marketing site and its contact form and inbox, the web app's search and listing (desktop and phone width), and Klyr Admin's leads.

```sh
pnpm build                                  # the tests run the built apps
pnpm db:migrate && pnpm db:seed             # a migrated, seeded database (DATABASE_URL)
pnpm --filter @klyr/e2e exec playwright install chromium   # once, if no Chromium is installed
pnpm --filter @klyr/e2e e2e
```

The suite starts the API (port 4400), web (4401), Admin (4402) and site (4403) itself. It reads email codes from the API's log in `.out/`. Admin sign-in sets up a new authenticator for the seeded compliance officer, so on a reused database clear it first:

```sh
psql "$DATABASE_URL" -c "delete from totp_credentials where user_id = (select id from users where email = 'priya.nair@klyr.example'); delete from email_codes where email = 'priya.nair@klyr.example'"
```

Set `CHROMIUM_PATH` to use a Chromium that's already installed.
