# Lucas Bonomo

## Local environment setup.

 - Install [Lando](https://docs.lando.dev/getting-started/installation.html).
 - To sync the production database and uploads, run `tools/getProd.sh` from the
   repository root (or use its absolute path from another directory). Downloads
   are cached daily in `tools/db/cache/`; use `tools/getProd.sh --force` to
   refresh them. Cache files older than seven days are removed after a successful
   download and uploads sync. Copy `.env.example` to `.env` and configure the
   production SSH/database values before running the script. `.env` is ignored by
   Git and must not be committed.
 - Download `uploads` folder. 
   `rsync -avr vanguard.com.ar:/var/www/lucasbonomo.com/wordpress/wp-content/uploads/* ./uploads/`

 - Run `lando start` 
 - Build the theme with `cd themes/lb-2019 && npm run build`; Lando mounts
   `themes/lb-2019/dist` as the `lb-2019` WordPress theme, matching production.
 - Run `lando wp --path=/app/wordpress core download`
 - Make `wp-config.php` file
   ```
   lando wp config create \
     --dbname=wordpress \
     --dbuser=wordpress \
     --dbpass=wordpress \
     --dbhost=database \
     --path=wordpress
   ```
 - Download the last database vers
   `rsync -av vanguard.com.ar:/media/backup/mysql/lucasbonomo.* ./tools`

 - Import database. We need the last version of database into the `tools` folder,
   ```bash
   gunzip /app/tools/lucasbonomo.[date].sql.gz
   wp db import /app/tools/lucasbonomo.[date].sql
   ```
 - Search and replace,
   ```bash
   wp --path=/app/wordpress --skip-plugins search-replace lucasbonomo.com lucasbonomo.lndo.site
   ```
 - Create admin use to developer.
  ```bash
    wp --path=/app/wordpress user update admin --user_pass=fauno
    wp plugin install --activate query-monitor
    wp plugin deactivate wp-mail-smtp
    wp config set WP_DEBUG true --raw
    wp config set WP_DEBUG_LOG true --raw
    wp config set WP_DEBUG_DISPLAY true --raw
    wp config set SCRIPT_DEBUG true --raw
  ```
## Test github action localy

- install [`act`](https://github.com/nektos/act#installation)
- run `act -W [work flow file]` Ex: `act -W .github/workflows/deploy-development.yml`
## Deploy
```
rsync -av themes/lb-2019/dst/* vanguard.com.ar:/var/www/lucasbonomo.com/wordpress/wp-content/themes/lb19/
```

## Working with theme
- `npm install`
- `npm run dev` -> to developer
- `npm run build` -> to build for production

## Testing simple-service block

Run these commands from repository root.

1. Install PHP test dependencies:
  - `composer install`
2. Install Playwright dependencies for the plugin test suite:
  - `cd plugins/simple-service && npm install`
3. Prepare deterministic fixtures on local Lando WordPress:
  - `cd plugins/simple-service && npm run fixtures`
4. Run E2E tests against `https://lucasbonomo.lndo.site/service-block-page-test/`:
  - `cd plugins/simple-service && npm run test:e2e`
5. Run integration tests for block rendering:
  - `composer test:simple-service`
