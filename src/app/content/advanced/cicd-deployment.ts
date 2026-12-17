import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'cicd-deployment',
  title: { en: 'CI/CD and Deployment', gu: 'CI/CD અને Deployment' },
  summary: {
    en: 'Take code from your branch to a running server in a repeatable way: Git, pipelines, configuration, hosting and database scripts.',
    gu: 'Code ને તમારા branch થી ચાલતા server સુધી દર વખતે એક જ રીતે પહોંચાડો: Git, pipelines, configuration, hosting અને database scripts.',
  },
  difficulty: 'Medium',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**CI (continuous integration)** builds and tests every change automatically. **CD (continuous delivery or deployment)** takes the tested package to the servers, with or without a manual approval.',
        gu: '**CI (continuous integration)** દરેક ફેરફારને આપમેળે build અને test કરે છે. **CD (continuous delivery કે deployment)** test થયેલું package servers સુધી લઈ જાય છે, manual મંજૂરી સાથે કે વગર.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Copying DLLs by hand fails sooner or later, and nobody can say which version is running. A senior developer makes release boring: one button, the same steps, and a known way back.',
        gu: 'હાથથી DLL copy કરવાની રીત વહેલી મોડી નિષ્ફળ જાય છે, અને કયું version ચાલે છે તે કોઈ કહી શકતું નથી. Senior developer release ને સાદું બનાવે છે: એક button, સરખા પગલાં અને પાછા ફરવાનો જાણીતો રસ્તો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A food factory does not cook each packet by hand. Every batch passes the same line, gets a quality check and a batch number, and can be recalled by that number.',
        gu: 'ખાવાનું બનાવતી factory દરેક packet હાથે નથી રાંધતી. દરેક batch એક જ line માંથી પસાર થાય છે, ગુણવત્તા તપાસ અને batch number મળે છે, અને તે number થી પાછી મંગાવી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'Git and branching', gu: 'Git અને branching' } },
    {
      type: 'table',
      head: [
        { en: 'Style', gu: 'રીત' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે' },
        { en: 'Fits', gu: 'કોને ફાવે' },
      ],
      rows: [
        [{ en: 'Trunk-based / GitHub flow', gu: 'Trunk-based / GitHub flow' }, { en: 'Short branches, merged into `main` in a day or two.', gu: 'ટૂંકા branches, એક બે દિવસમાં `main` માં merge.' }, { en: 'Web apps released often.', gu: 'વારંવાર release થતી web apps.' }],
        [{ en: 'Git flow', gu: 'Git flow' }, { en: '`develop`, `release` and `hotfix` branches.', gu: '`develop`, `release` અને `hotfix` branches.' }, { en: 'Products with several supported versions.', gu: 'એકથી વધુ version support કરવા પડે તેવા products.' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: '**Rebase** moves your commits on top of the latest main, giving a straight history. Do not rebase a branch others are using.', gu: '**Rebase** તમારા commits ને latest main ની ઉપર ગોઠવે છે, એટલે history સીધી રહે છે. બીજા વાપરતા હોય તે branch rebase ન કરો.' },
        { en: '**Revert** makes a new commit that undoes an old one. Safe on shared branches.', gu: '**Revert** જૂના commit ને ઊલટાવતો નવો commit બનાવે છે. સહિયારા branch પર સુરક્ષિત.' },
        { en: '**Cherry-pick** copies one commit to another branch, useful for a hotfix. **Bisect** finds the commit that introduced a bug.', gu: '**Cherry-pick** એક commit બીજા branch પર copy કરે છે, hotfix માટે ઉપયોગી. **Bisect** bug લાવનાર commit શોધે છે.' },
        { en: 'Protect `main`: require a pull request, a review and a green build.', gu: '`main` ને સુરક્ષિત કરો: pull request, review અને સફળ build ફરજિયાત કરો.' },
      ],
    },
    { type: 'h', text: { en: 'The pipeline, step by step', gu: 'Pipeline, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: '1. Restore, build and test on every pull request.', gu: '1. દરેક pull request પર restore, build અને test.' },
        { en: '2. Publish **one** package and give it a version.', gu: '2. **એક** package publish કરો અને તેને version આપો.' },
        { en: '3. Deploy that same package to test, then staging, then production. Only configuration changes between them.', gu: '3. તે જ package test, પછી staging, પછી production પર deploy કરો. તેમની વચ્ચે ફક્ત configuration બદલાય.' },
        { en: '4. Check health after deploy, and roll back if it fails.', gu: '4. Deploy પછી health તપાસો, અને fail થાય તો rollback કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Environment configuration', gu: 'Environment configuration' } },
    {
      type: 'p',
      text: {
        en: '`ASPNETCORE_ENVIRONMENT` chooses `appsettings.{Environment}.json`. Later sources win: `appsettings.json`, then the environment file, then user secrets (in Development), then environment variables, then command line. In variable names `__` means a level, so `Smtp__Host` is `Smtp:Host`.',
        gu: '`ASPNETCORE_ENVIRONMENT` થી `appsettings.{Environment}.json` પસંદ થાય છે. પછીનો source જીતે છે: `appsettings.json`, પછી environment file, પછી user secrets (Development માં), પછી environment variables, પછી command line. Variable ના નામમાં `__` એટલે એક level, તેથી `Smtp__Host` એટલે `Smtp:Host`.',
      },
    },
    { type: 'h', text: { en: 'Hosting: IIS and Nginx', gu: 'Hosting: IIS અને Nginx' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Windows + IIS', gu: 'Windows + IIS' },
        { en: 'Linux + Nginx', gu: 'Linux + Nginx' },
      ],
      rows: [
        [{ en: 'Setup', gu: 'Setup' }, { en: 'Install the .NET Hosting Bundle. Application pool with "No Managed Code".', gu: '.NET Hosting Bundle install કરો. Application pool "No Managed Code".' }, { en: 'Install the ASP.NET Core runtime. Nginx forwards to Kestrel.', gu: 'ASP.NET Core runtime install કરો. Nginx request Kestrel ને મોકલે.' }],
        [{ en: 'Who restarts the app', gu: 'App ને ફરી કોણ ચાલુ કરે' }, { en: 'IIS', gu: 'IIS' }, { en: '`systemd`', gu: '`systemd`' }],
        [{ en: 'Logs', gu: 'Logs' }, { en: 'Event Viewer and your log files', gu: 'Event Viewer અને તમારી log files' }, { en: '`journalctl -u shop`', gu: '`journalctl -u shop`' }],
        [{ en: 'Replacing files', gu: 'Files બદલવી' }, { en: 'Running DLLs are locked. Use `app_offline.htm` or switch folders.', gu: 'ચાલતી DLL lock હોય છે. `app_offline.htm` વાપરો કે folder બદલો.' }, { en: 'Copy to a new folder, move a symlink, restart.', gu: 'નવા folder માં copy કરો, symlink ફેરવો, restart કરો.' }],
      ],
    },
    { type: 'h', text: { en: 'Linux basics you will use', gu: 'કામ લાગતા Linux ના પાયા' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'શું કરે' },
      ],
      rows: [
        [{ en: '`ls -l`, `cd`, `pwd`', gu: '`ls -l`, `cd`, `pwd`' }, { en: 'Look around.', gu: 'ક્યાં છો અને શું છે તે જુઓ.' }],
        [{ en: '`chmod`, `chown`', gu: '`chmod`, `chown`' }, { en: 'Change permissions and owner.', gu: 'Permission અને માલિક બદલો.' }],
        [{ en: '`systemctl status shop`', gu: '`systemctl status shop`' }, { en: 'Is the service running?', gu: 'Service ચાલે છે?' }],
        [{ en: '`journalctl -u shop -f`', gu: '`journalctl -u shop -f`' }, { en: 'Follow the logs.', gu: 'Logs જીવંત જુઓ.' }],
        [{ en: '`ss -ltnp`', gu: '`ss -ltnp`' }, { en: 'Which process listens on which port.', gu: 'કયું process કયા port પર સાંભળે છે.' }],
        [{ en: '`df -h`, `free -h`, `top`', gu: '`df -h`, `free -h`, `top`' }, { en: 'Disk, memory and CPU.', gu: 'Disk, memory અને CPU.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Remember that Linux file names are **case sensitive**. `AppSettings.json` and `appsettings.json` are two different files.',
        gu: 'યાદ રાખો કે Linux માં file ના નામ **case sensitive** છે. `AppSettings.json` અને `appsettings.json` બે અલગ files છે.',
      },
    },
    { type: 'h', text: { en: 'Database deployment', gu: 'Database deployment' } },
    {
      type: 'list',
      items: [
        { en: 'Keep schema changes in Git as scripts or EF Core migrations.', gu: 'Schema ના ફેરફાર scripts કે EF Core migrations તરીકે Git માં રાખો.' },
        { en: 'Produce a reviewable script with `dotnet ef migrations script --idempotent`, or build a migration bundle. Avoid `Database.Migrate()` at app start in production.', gu: '`dotnet ef migrations script --idempotent` થી review કરી શકાય તેવું script બનાવો, કે migration bundle બનાવો. Production માં app શરૂ થતાં `Database.Migrate()` ટાળો.' },
        { en: 'Take a backup, and test the script on a copy with realistic data size.', gu: 'Backup લો, અને સાચા કદ જેવા data વાળી copy પર script ચકાસો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Building again for each environment, so you deploy something you never tested.', gu: 'દરેક environment માટે ફરી build કરવું, એટલે test ન થયેલી વસ્તુ deploy થાય.' },
        { en: 'Secrets written inside the pipeline file. Use the secret store of the CI system.', gu: 'Pipeline file ની અંદર secrets લખવા. CI system નું secret store વાપરો.' },
        { en: 'No rollback plan.', gu: 'Rollback ની કોઈ યોજના નહીં.' },
        { en: 'Changing files directly on the server. The next deploy silently removes the change.', gu: 'Server પર સીધી files બદલવી. આગળનું deploy તે ફેરફાર ચૂપચાપ ભૂંસી નાખે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Rebase a feature branch', gu: 'ઉદાહરણ 1: Feature branch ને rebase કરો' } },
    {
      type: 'p',
      text: {
        en: '`main` moved while you worked. Rebase puts your commit on top of it. These commands create a throwaway practice repository (run them in Git Bash or a Linux shell, in an empty folder).',
        gu: 'તમે કામ કરતા હતા ત્યારે `main` આગળ વધ્યું. Rebase તમારા commit ને તેની ઉપર મૂકે છે. આ commands practice માટે નવો repository બનાવે છે (ખાલી folder માં Git Bash કે Linux shell માં ચલાવો).',
      },
    },
    {
      type: 'code',
      code: `git init -q -b main practice && cd practice
git config user.name "Learner"
git config user.email "learner@example.com"

git commit -q --allow-empty -m "Create project"

git switch -q -c feature/search
git commit -q --allow-empty -m "Add search box"

git switch -q main
git commit -q --allow-empty -m "Fix login bug"

git switch -q feature/search
git rebase -q main

git log --format=%s`,
      output: `Add search box
Fix login bug
Create project`,
    },
    {
      type: 'p',
      text: {
        en: 'After rebasing a branch you already pushed, use `git push --force-with-lease`. It refuses to overwrite commits that you have not seen.',
        gu: 'પહેલેથી push કરેલો branch rebase કર્યા પછી `git push --force-with-lease` વાપરો. તમે ન જોયેલા commits ઉપર લખવાની તે ના પાડે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: How configuration layers win', gu: 'ઉદાહરણ 2: Configuration ના સ્તરમાં કોણ જીતે' } },
    {
      type: 'p',
      text: {
        en: 'We copy the order of a web app using in-memory values: base file, production file, then environment variables.',
        gu: 'Web app નો ક્રમ memory ની values થી ભજવીએ: મૂળ file, production file, પછી environment variables.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web

var config = new ConfigurationBuilder()
    .AddInMemoryCollection(new Dictionary<string, string?>   // appsettings.json
    {
        ["Smtp:Host"] = "localhost",
        ["Smtp:Port"] = "25",
        ["PageSize"] = "20"
    })
    .AddInMemoryCollection(new Dictionary<string, string?>   // appsettings.Production.json
    {
        ["Smtp:Host"] = "mail.example.com"
    })
    .AddInMemoryCollection(new Dictionary<string, string?>   // environment variables
    {
        ["Smtp:Port"] = "587"
    })
    .Build();

Console.WriteLine($"Host: {config["Smtp:Host"]}");
Console.WriteLine($"Port: {config["Smtp:Port"]}");
Console.WriteLine($"PageSize: {config["PageSize"]}");`,
      output: `Host: mail.example.com
Port: 587
PageSize: 20`,
    },
    { type: 'h', text: { en: 'Example 3: A pipeline for GitHub Actions or Gitea', gu: 'ઉદાહરણ 3: GitHub Actions કે Gitea માટે pipeline' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `.github/workflows/ci.yml`. Gitea Actions understands almost the same syntax from `.gitea/workflows/`, but needs a runner you set up yourself.',
        gu: 'તેને `.github/workflows/ci.yml` તરીકે સાચવો. Gitea Actions `.gitea/workflows/` માંથી લગભગ સરખી syntax સમજે છે, પણ runner તમારે જાતે ગોઠવવો પડે.',
      },
    },
    {
      type: 'code',
      code: `name: ci

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5

      - uses: actions/setup-dotnet@v5
        with:
          dotnet-version: '10.0.x'

      - run: dotnet restore
      - run: dotnet build --no-restore -c Release
      - run: dotnet test --no-build -c Release

      - run: dotnet publish src/Shop.Api -c Release -o publish
        if: github.ref == 'refs/heads/main'

      - uses: actions/upload-artifact@v4
        if: github.ref == 'refs/heads/main'
        with:
          name: shop-api-\${{ github.sha }}
          path: publish`,
    },
    {
      type: 'list',
      items: [
        { en: 'The artifact name carries the commit id, so you always know what is running.', gu: 'Artifact ના નામમાં commit id છે, એટલે શું ચાલે છે તે હંમેશા ખબર પડે.' },
        { en: 'Give the workflow the smallest permissions. Pin third-party actions to a commit id.', gu: 'Workflow ને ઓછામાં ઓછી permissions આપો. બીજાના actions ને commit id પર pin કરો.' },
        { en: 'Action versions differ between servers. On Gitea, check which artifact action version your server supports (often `upload-artifact@v3`).', gu: 'Server પ્રમાણે action versions અલગ પડે. Gitea પર તમારું server કયું artifact action version support કરે છે તે તપાસો (ઘણી વાર `upload-artifact@v3`).' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Run the API behind Nginx on Linux', gu: 'ઉદાહરણ 4: Linux પર Nginx પાછળ API ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'Two files: a `systemd` unit that keeps the app alive, and an Nginx site that receives HTTPS traffic and forwards it. The paths and names are examples.',
        gu: 'બે files: app ને ચાલુ રાખતું `systemd` unit, અને HTTPS traffic લઈને આગળ મોકલતી Nginx site. Paths અને નામ ઉદાહરણ છે.',
      },
    },
    {
      type: 'code',
      code: `# /etc/systemd/system/shop.service
[Unit]
Description=Shop API
After=network.target

[Service]
WorkingDirectory=/var/www/shop/current
ExecStart=/usr/bin/dotnet Shop.Api.dll
Restart=always
RestartSec=5
User=www-data
Environment=ASPNETCORE_ENVIRONMENT=Production
Environment=ASPNETCORE_URLS=http://127.0.0.1:5000
EnvironmentFile=/etc/shop/secrets.env

[Install]
WantedBy=multi-user.target

# /etc/nginx/sites-available/shop
server {
    listen 443 ssl;
    server_name shop.example.com;

    ssl_certificate     /etc/ssl/certs/shop.crt;
    ssl_certificate_key /etc/ssl/private/shop.key;

    location / {
        proxy_pass         http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header   Host $host;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Run `sudo systemctl enable --now shop` and `sudo nginx -t` before reloading Nginx.', gu: '`sudo systemctl enable --now shop` ચલાવો અને Nginx reload કરતાં પહેલાં `sudo nginx -t` ચલાવો.' },
        { en: 'In the app call `app.UseForwardedHeaders` with `XForwardedFor` and `XForwardedProto`, so it knows the real client and that the request was HTTPS.', gu: 'App માં `XForwardedFor` અને `XForwardedProto` સાથે `app.UseForwardedHeaders` call કરો, જેથી તેને સાચો client અને request HTTPS હતી તે ખબર પડે.' },
        { en: 'Only the owner (root) should be able to read `secrets.env` (`chmod 600`).', gu: '`secrets.env` ફક્ત માલિક (root) વાંચી શકે તેવું રાખો (`chmod 600`).' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A database script that is safe to run twice', gu: 'ઉદાહરણ 5: બે વાર ચલાવી શકાય તેવું database script' } },
    {
      type: 'p',
      text: {
        en: 'A version table records what was applied. Each change runs inside a transaction, and `XACT_ABORT` rolls everything back on error. We run the same migration two times to prove it.',
        gu: 'Version table માં શું લાગુ થયું તે નોંધાય છે. દરેક ફેરફાર transaction માં ચાલે છે, અને error આવે તો `XACT_ABORT` બધું પાછું વાળે છે. સાબિત કરવા એક જ migration બે વાર ચલાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `SET NOCOUNT ON;
SET XACT_ABORT ON;

CREATE TABLE dbo.SchemaVersion (Version int PRIMARY KEY, AppliedOn datetime2 NOT NULL);
CREATE TABLE dbo.Customers (Id int PRIMARY KEY, Name nvarchar(100) NOT NULL);
GO
CREATE PROCEDURE dbo.ApplyVersion1
AS
BEGIN
    SET XACT_ABORT ON;
    BEGIN TRANSACTION;

    IF NOT EXISTS (SELECT 1 FROM dbo.SchemaVersion WITH (UPDLOCK, HOLDLOCK) WHERE Version = 1)
    BEGIN
        ALTER TABLE dbo.Customers ADD Email nvarchar(200) NULL;
        INSERT INTO dbo.SchemaVersion VALUES (1, SYSUTCDATETIME());
        PRINT 'Version 1 applied';
    END
    ELSE
        PRINT 'Version 1 already applied, nothing to do';

    COMMIT;
END
GO
EXEC dbo.ApplyVersion1;
EXEC dbo.ApplyVersion1;
SELECT COUNT(*) AS Versions FROM dbo.SchemaVersion;`,
      output: `Version 1 applied
Version 1 already applied, nothing to do
Versions
1`,
    },
    {
      type: 'p',
      text: {
        en: 'We wrapped the change in a procedure only to call it twice. A real deployment script has the same `IF NOT EXISTS` block directly in the file.',
        gu: 'બે વાર call કરવા માટે જ ફેરફારને procedure માં મૂક્યો છે. સાચા deployment script માં આ જ `IF NOT EXISTS` block સીધો file માં હોય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'If a step of your release lives only in one person head, it is not part of the pipeline yet.',
        gu: 'Release નું કોઈ પગલું ફક્ત એક વ્યક્તિના મગજમાં હોય, તો તે હજી pipeline નો ભાગ નથી.',
      },
    },
  ],
  questions: [],
};
