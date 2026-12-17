import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-systemd',
  title: { en: 'systemd and Services', gu: 'systemd અને Services' },
  summary: { en: 'Keep your application running in the background and start it on boot.', gu: 'તમારી application ને background માં ચાલુ રાખો અને boot વખતે શરૂ કરો.' },
  difficulty: 'Medium',
  minutes: 21,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**systemd** is the first program that starts on most Linux systems (PID 1). It starts and watches **services**, which are long-running background programs. Each is described in a **unit file**.',
        gu: '**systemd** મોટાભાગના Linux systems પર શરૂ થતો પહેલો program છે (PID 1). તે **services**, એટલે લાંબો સમય background માં ચાલતા programs, ને શરૂ કરે છે અને તેમના પર નજર રાખે છે. દરેકનું વર્ણન **unit file** માં હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If you start an app with `dotnet Shop.dll` in a terminal, it stops when you log out, and it stays down after a crash or reboot. systemd solves all three and also collects the logs.',
        gu: 'Terminal માં `dotnet Shop.dll` થી app શરૂ કરો તો logout કરતાં તે બંધ થાય છે, અને crash કે reboot પછી બંધ જ રહે છે. systemd ત્રણેય ઉકેલે છે અને logs પણ એકઠા કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'systemd is like a building manager. In the morning he switches everything on in the right order, restarts a pump that stops, and writes it all in a register.',
        gu: 'systemd building manager જેવું છે. તે સવારે બધું યોગ્ય ક્રમમાં ચાલુ કરે છે, અટકેલો pump ફરી શરૂ કરે છે અને બધું register માં નોંધે છે.',
      },
    },
    { type: 'h', text: { en: 'Main commands', gu: 'મુખ્ય commands' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: '`systemctl start shop`', gu: '`systemctl start shop`' }, { en: 'Start now.', gu: 'હમણાં શરૂ કરો.' }],
        [{ en: '`systemctl stop shop`', gu: '`systemctl stop shop`' }, { en: 'Stop now.', gu: 'હમણાં બંધ કરો.' }],
        [{ en: '`systemctl restart shop`', gu: '`systemctl restart shop`' }, { en: 'Stop and start again.', gu: 'બંધ કરી ફરી શરૂ કરો.' }],
        [{ en: '`systemctl enable shop`', gu: '`systemctl enable shop`' }, { en: 'Start on every boot.', gu: 'દરેક boot પર શરૂ કરો.' }],
        [{ en: '`systemctl status shop`', gu: '`systemctl status shop`' }, { en: 'Show state and the last log lines.', gu: 'સ્થિતિ અને છેલ્લી log lines બતાવો.' }],
        [{ en: '`journalctl -u shop`', gu: '`journalctl -u shop`' }, { en: 'Show the logs of the service.', gu: 'Service ના logs બતાવો.' }],
      ],
    },
    { type: 'h', text: { en: 'Parts of a unit file', gu: 'Unit file ના ભાગ' } },
    {
      type: 'list',
      items: [
        { en: '`[Unit]` holds the description and the order, such as `After=network.target`.', gu: '`[Unit]` માં વર્ણન અને ક્રમ હોય છે, જેમ કે `After=network.target`.' },
        { en: '`[Service]` says what to run, as which user, and when to restart.', gu: '`[Service]` શું ચલાવવું, કયા user તરીકે અને ક્યારે restart કરવું તે જણાવે છે.' },
        { en: '`[Install]` says at which stage of boot it starts when enabled.', gu: '`[Install]` enable કરેલી service boot ના કયા તબક્કે શરૂ થાય તે જણાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Editing a unit file and forgetting `sudo systemctl daemon-reload`.', gu: 'Unit file edit કરીને `sudo systemctl daemon-reload` ભૂલવું.' },
        { en: 'Confusing `start` and `enable`. `start` is for now, `enable` is for the next boot.', gu: '`start` અને `enable` માં ગૂંચવાવું. `start` હમણાં માટે, `enable` આગળના boot માટે.' },
        { en: 'Running the app as `root`. Create a separate user with limited rights.', gu: 'App ને `root` તરીકે ચલાવવી. ઓછા અધિકાર વાળો અલગ user બનાવો.' },
        { en: 'A relative path in `ExecStart`, or a missing `WorkingDirectory`, so the app cannot find its settings.', gu: '`ExecStart` માં relative path, અથવા `WorkingDirectory` ન હોવું, એટલે app ને settings ન મળે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Check a service', gu: 'ઉદાહરણ 1: Service તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'These only read information. The output below is a sample.',
        gu: 'આ ફક્ત માહિતી વાંચે છે. નીચેનું output નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `systemctl is-active nginx
systemctl is-enabled nginx
systemctl list-units --type=service --state=failed`,
      output: `active
enabled
  UNIT LOAD ACTIVE SUB DESCRIPTION
0 loaded units listed.`,
    },
    { type: 'h', text: { en: 'Example 2: A unit file for a .NET app', gu: 'ઉદાહરણ 2: .NET app માટે unit file' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `/etc/systemd/system/shop.service`. It assumes the published app is in `/opt/shop` and a user named `shop` exists.',
        gu: 'આને `/etc/systemd/system/shop.service` તરીકે સાચવો. માની લીધું છે કે publish કરેલી app `/opt/shop` માં છે અને `shop` નામનો user છે.',
      },
    },
    {
      type: 'code',
      code: `[Unit]
Description=Shop API
After=network.target

[Service]
User=shop
WorkingDirectory=/opt/shop
ExecStart=/usr/bin/dotnet /opt/shop/Shop.dll
Environment=ASPNETCORE_ENVIRONMENT=Production
Environment=ASPNETCORE_URLS=http://127.0.0.1:8080
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target`,
    },
    { type: 'h', text: { en: 'Example 3: Start it and keep it on', gu: 'ઉદાહરણ 3: શરૂ કરો અને ચાલુ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'Reload so systemd reads the new file, then enable and start in one step.',
        gu: 'systemd નવી file વાંચે તે માટે reload કરો, પછી એક જ પગલામાં enable અને start કરો.',
      },
    },
    {
      type: 'code',
      code: `sudo systemd-analyze verify /etc/systemd/system/shop.service
sudo systemctl daemon-reload
sudo systemctl enable --now shop
systemctl status shop`,
    },
    { type: 'h', text: { en: 'Example 4: Read the logs', gu: 'ઉદાહરણ 4: Logs વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Whatever your app writes to the console goes into the **journal**.',
        gu: 'તમારી app console પર જે લખે તે **journal** માં જાય છે.',
      },
    },
    {
      type: 'code',
      code: `journalctl -u shop -n 50 --no-pager
journalctl -u shop -f
journalctl -u shop --since "1 hour ago"
journalctl -u shop -p err -b`,
    },
    {
      type: 'p',
      text: {
        en: '`-f` follows new lines live, `-p err` shows only errors, and `-b` limits to the current boot.',
        gu: '`-f` નવી lines live બતાવે છે, `-p err` ફક્ત errors બતાવે છે, અને `-b` હાલના boot સુધી મર્યાદિત કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Hardening and a timer', gu: 'ઉદાહરણ 5: સુરક્ષા અને timer' } },
    {
      type: 'p',
      text: {
        en: 'Add limits with an override file (`sudo systemctl edit shop`), so your changes stay separate. A **timer** is the systemd way to schedule a job, similar to cron.',
        gu: 'Override file (`sudo systemctl edit shop`) થી મર્યાદાઓ ઉમેરો, જેથી તમારા ફેરફાર અલગ રહે. **Timer** એ cron જેવું, job schedule કરવાનો systemd નો રસ્તો છે.',
      },
    },
    {
      type: 'code',
      code: `# override for shop.service
[Service]
EnvironmentFile=/etc/shop/shop.env
NoNewPrivileges=true
ProtectSystem=full
PrivateTmp=true
MemoryMax=512M

# /etc/systemd/system/shop-report.timer
[Unit]
Description=Nightly report

[Timer]
OnCalendar=*-*-* 02:30:00
Persistent=true

[Install]
WantedBy=timers.target`,
    },
    {
      type: 'list',
      items: [
        { en: 'A timer starts the service with the same name, here `shop-report.service`.', gu: 'Timer સરખા નામની service શરૂ કરે છે, અહીં `shop-report.service`.' },
        { en: '`Persistent=true` runs a missed job after the machine comes back.', gu: '`Persistent=true` ચૂકાયેલો job machine પાછું ચાલુ થાય ત્યારે ચલાવે છે.' },
        { en: 'Keep secrets in the `EnvironmentFile` and allow only `root` to read it.', gu: 'Secrets `EnvironmentFile` માં રાખો અને ફક્ત `root` વાંચી શકે તેમ રાખો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'When a service will not start, run `systemctl status` and then `journalctl -u`. The real reason is almost always written there.',
        gu: 'Service શરૂ ન થાય તો `systemctl status` અને પછી `journalctl -u` ચલાવો. ખરું કારણ લગભગ હંમેશા ત્યાં લખેલું હોય છે.',
      },
    },
  ],
  questions: [],
};
