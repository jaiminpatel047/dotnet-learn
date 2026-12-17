import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-ssh',
  title: { en: 'SSH', gu: 'SSH' },
  summary: { en: 'Log in to another computer over an encrypted connection.', gu: 'Encrypted connection થી બીજા computer માં login કરો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**SSH** (Secure Shell) lets you run commands on a remote computer. Everything sent is encrypted. It normally uses port 22.',
        gu: '**SSH** (Secure Shell) થી દૂરના computer પર commands ચલાવી શકાય છે. મોકલાતું બધું encrypted હોય છે. તે સામાન્ય રીતે port 22 વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Servers sit in data centres and have no screen. SSH is the usual way to manage them, copy files and reach services that are not open to the internet.',
        gu: 'Servers data centre માં હોય છે અને તેમને screen નથી. તેમને સંભાળવા, files copy કરવા અને internet પર ખુલ્લી ન હોય તેવી services સુધી પહોંચવા SSH સામાન્ય રસ્તો છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A key pair is like a lock and its key. You can fit your lock (the **public key**) on any door you are allowed to use. The key (the **private key**) stays only with you.',
        gu: 'Key pair તાળું અને ચાવી જેવું છે. જે દરવાજો વાપરવાની છૂટ હોય ત્યાં તમારું તાળું (**public key**) લગાવી શકાય. ચાવી (**private key**) ફક્ત તમારી પાસે રહે છે.',
      },
    },
    { type: 'h', text: { en: 'How a login works', gu: 'Login કેવી રીતે થાય છે' } },
    {
      type: 'list',
      items: [
        { en: '**Step 1**: your laptop connects and both sides set up encryption.', gu: '**પગલું 1**: તમારું laptop જોડાય છે અને બંને બાજુ encryption ગોઠવે છે.' },
        { en: '**Step 2**: the server proves its identity with its host key.', gu: '**પગલું 2**: server પોતાની host key થી ઓળખ સાબિત કરે છે.' },
        { en: '**Step 3**: you prove that you hold the private key, or give a password. The private key is never sent.', gu: '**પગલું 3**: તમે સાબિત કરો છો કે private key તમારી પાસે છે, અથવા password આપો છો. Private key કદી મોકલાતી નથી.' },
        { en: '**Step 4**: a shell opens on the server.', gu: '**પગલું 4**: server પર shell ખૂલે છે.' },
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'On the first visit SSH shows the **fingerprint** of the server. Compare it with the one from your provider before typing `yes`.', gu: 'પહેલી વાર SSH server નું **fingerprint** બતાવે છે. `yes` લખતાં પહેલાં તેને provider પાસેથી મળેલા fingerprint સાથે સરખાવો.' },
        { en: 'It is saved in `~/.ssh/known_hosts`. A later change triggers a loud warning.', gu: 'તે `~/.ssh/known_hosts` માં સચવાય છે. પછી બદલાય તો મોટી warning આવે છે.' },
        { en: 'The server keeps allowed public keys in `~/.ssh/authorized_keys`.', gu: 'Server માન્ય public keys `~/.ssh/authorized_keys` માં રાખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Sharing or committing the private key. Only the `.pub` file may be shared.', gu: 'Private key share કે commit કરવી. ફક્ત `.pub` file જ share કરાય.' },
        { en: 'Ignoring the "host identification has changed" warning. Find out the reason first.', gu: '"host identification has changed" warning અવગણવી. પહેલાં કારણ શોધો.' },
        { en: 'Loose file permissions. SSH refuses a private key that others can read. Use `chmod 600`.', gu: 'ઢીલી file permissions. બીજા વાંચી શકે તેવી private key SSH નકારે છે. `chmod 600` વાપરો.' },
        { en: 'Turning off password login before testing that the key works. You can lock yourself out.', gu: 'Key ચાલે છે તે test કર્યા પહેલાં password login બંધ કરવું. તમે પોતે બહાર રહી જઈ શકો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Connect to a server', gu: 'ઉદાહરણ 1: Server સાથે જોડાઓ' } },
    {
      type: 'p',
      text: {
        en: 'The form is `user@host`. `203.0.113.10` is an address reserved for examples.',
        gu: 'રૂપ `user@host` છે. `203.0.113.10` ઉદાહરણો માટે અનામત રાખેલું સરનામું છે.',
      },
    },
    {
      type: 'code',
      code: `ssh deploy@203.0.113.10
ssh -p 2222 deploy@server.example.com
ssh deploy@server.example.com "uptime; df -h /"
exit`,
    },
    {
      type: 'p',
      text: {
        en: 'The third line runs commands on the server and returns at once, without opening a shell.',
        gu: 'ત્રીજી line server પર commands ચલાવે છે અને shell ખોલ્યા વગર તરત પાછી આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Create a key and install it', gu: 'ઉદાહરણ 2: Key બનાવો અને ગોઠવો' } },
    {
      type: 'p',
      text: {
        en: '`ed25519` is a modern, short and strong key type. Give a **passphrase** when asked. It protects the key if the file is stolen.',
        gu: '`ed25519` આધુનિક, ટૂંકો અને મજબૂત key પ્રકાર છે. પૂછે ત્યારે **passphrase** આપો. File ચોરાય તો તે key ને બચાવે છે.',
      },
    },
    {
      type: 'code',
      code: `ssh-keygen -t ed25519 -C "laptop key"
ssh-copy-id deploy@server.example.com
ssh deploy@server.example.com

# keep the passphrase in memory for this session
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519`,
    },
    { type: 'h', text: { en: 'Example 3: Short names with a config file', gu: 'ઉદાહરણ 3: Config file થી ટૂંકા નામ' } },
    {
      type: 'p',
      text: {
        en: 'Write this in `~/.ssh/config`. After that `ssh shop` is enough.',
        gu: 'આ `~/.ssh/config` માં લખો. પછી `ssh shop` પૂરતું છે.',
      },
    },
    {
      type: 'code',
      code: `Host shop
    HostName server.example.com
    User deploy
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
    ServerAliveInterval 60`,
    },
    {
      type: 'p',
      text: {
        en: '`ssh -G shop` prints the settings SSH will really use, without connecting.',
        gu: '`ssh -G shop` જોડાયા વગર SSH ખરેખર કઈ settings વાપરશે તે print કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Copy files', gu: 'ઉદાહરણ 4: Files copy કરો' } },
    {
      type: 'p',
      text: {
        en: '`scp` copies files over SSH. `rsync` sends only the parts that changed, so it is faster for repeated deployments.',
        gu: '`scp` SSH પર files copy કરે છે. `rsync` ફક્ત બદલાયેલા ભાગ મોકલે છે, એટલે વારંવાર deploy કરવામાં તે ઝડપી છે.',
      },
    },
    {
      type: 'code',
      code: `scp appsettings.Staging.json shop:/opt/shop/
scp shop:/var/log/shop/app.log .
rsync -avz --dry-run ./publish/ shop:/opt/shop/app/
rsync -avz ./publish/ shop:/opt/shop/app/`,
    },
    {
      type: 'p',
      text: {
        en: '`--dry-run` only shows what would be copied. The `/` after `publish` means "the contents of this folder".',
        gu: '`--dry-run` ફક્ત શું copy થશે તે બતાવે છે. `publish` પછીના `/` નો અર્થ "આ folder ની અંદરની વસ્તુઓ" છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Tunnel and hardening', gu: 'ઉદાહરણ 5: Tunnel અને સુરક્ષા' } },
    {
      type: 'p',
      text: {
        en: 'A **local port forward** lets you reach a private database through SSH, without opening it to the internet.',
        gu: '**Local port forward** થી private database ને internet પર ખોલ્યા વગર SSH મારફતે પહોંચી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `ssh -N -L 15432:localhost:5432 shop
# now your database tool connects to localhost:15432

# /etc/ssh/sshd_config on the server
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes

# check the file, then reload (the unit is sshd on some systems)
sudo sshd -t
sudo systemctl reload ssh`,
    },
    {
      type: 'tip',
      text: {
        en: 'Keep your current session open while you test a new SSH setting from a second terminal. If it fails, you can still undo it.',
        gu: 'બીજા terminal માંથી નવી SSH setting test કરતી વખતે ચાલુ session ખુલ્લું રાખો. નિષ્ફળ જાય તો પણ પાછું ફેરવી શકશો.',
      },
    },
  ],
  questions: [],
};
