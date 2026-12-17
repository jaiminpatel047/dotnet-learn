import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-packages',
  title: { en: 'Package Managers', gu: 'Package Managers' },
  summary: { en: 'Install, update and remove software safely with one tool.', gu: 'એક જ tool થી software સુરક્ષિત રીતે install, update અને remove કરો.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **package** is a bundle holding a program, its files and a list of other packages it needs (its **dependencies**). A **package manager** downloads packages from trusted servers called **repositories** and installs them for you.',
        gu: '**Package** એ એક bundle છે જેમાં program, તેની files અને તેને જોઈતા બીજા packages (**dependencies**) ની યાદી હોય છે. **Package manager** વિશ્વાસપાત્ર servers, જેને **repositories** કહે છે, ત્યાંથી packages download કરીને install કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without it you would hunt for installers on websites, find each dependency yourself and never know what needs a security update. The package manager keeps a record of everything.',
        gu: 'તેના વગર websites પર installers શોધવા પડે, દરેક dependency જાતે શોધવી પડે અને કોને security update જોઈએ છે તે ખબર ન પડે. Package manager દરેક વસ્તુની નોંધ રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like the app store on your phone. You search a name, tap install, and updates come from the same trusted place. In .NET, NuGet does the same job for libraries.',
        gu: 'આ તમારા phone ના app store જેવું છે. નામ શોધો, install દબાવો, અને updates એ જ વિશ્વાસપાત્ર જગ્યાએથી આવે. .NET માં libraries માટે NuGet આ જ કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Which tool on which Linux', gu: 'કયા Linux પર કયું tool' } },
    {
      type: 'table',
      head: [
        { en: 'Family', gu: 'Family' },
        { en: 'Tool', gu: 'Tool' },
        { en: 'Package file', gu: 'Package file' },
      ],
      rows: [
        [{ en: 'Ubuntu, Debian', gu: 'Ubuntu, Debian' }, { en: '`apt`', gu: '`apt`' }, { en: '`.deb`', gu: '`.deb`' }],
        [{ en: 'Fedora, RHEL', gu: 'Fedora, RHEL' }, { en: '`dnf`', gu: '`dnf`' }, { en: '`.rpm`', gu: '`.rpm`' }],
        [{ en: 'Alpine', gu: 'Alpine' }, { en: '`apk`', gu: '`apk`' }, { en: '`.apk`', gu: '`.apk`' }],
        [{ en: 'Arch', gu: 'Arch' }, { en: '`pacman`', gu: '`pacman`' }, { en: '`.pkg.tar.zst`', gu: '`.pkg.tar.zst`' }],
      ],
    },
    { type: 'h', text: { en: 'update is not upgrade', gu: 'update અને upgrade અલગ છે' } },
    {
      type: 'list',
      items: [
        { en: '`apt update` downloads the **list** of available versions. It changes no program.', gu: '`apt update` ઉપલબ્ધ versions ની **યાદી** download કરે છે. કોઈ program બદલતું નથી.' },
        { en: '`apt upgrade` installs the newer versions of what you already have.', gu: '`apt upgrade` તમારી પાસે જે છે તેના નવા versions install કરે છે.' },
        { en: 'Installing and removing change the system, so they need `sudo`.', gu: 'Install અને remove system બદલે છે, એટલે `sudo` જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Installing without `apt update` first, then getting "Unable to locate package" or an old version.', gu: 'પહેલાં `apt update` કર્યા વગર install કરવું, પછી "Unable to locate package" કે જૂનું version મળવું.' },
        { en: 'Adding unknown third-party repositories. Their packages run with full power on your machine.', gu: 'અજાણ્યા third-party repositories ઉમેરવા. તેમના packages તમારા machine પર પૂરી સત્તા સાથે ચાલે છે.' },
        { en: 'Piping a script from the internet straight into `sudo bash`. You run code that you never read.', gu: 'Internet ની script સીધી `sudo bash` માં pipe કરવી. તમે વાંચ્યા વગરનો કોડ ચલાવો છો.' },
        { en: 'Upgrading a production server without testing, and without reading what will be removed.', gu: 'Test કર્યા વગર અને શું remove થશે તે વાંચ્યા વગર production server upgrade કરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Search and inspect', gu: 'ઉદાહરણ 1: શોધો અને વિગત જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Looking is safe and needs no `sudo`. Read the details before you install.',
        gu: 'ફક્ત જોવું સુરક્ષિત છે અને `sudo` જોઈતું નથી. Install કરતાં પહેલાં વિગત વાંચો.',
      },
    },
    {
      type: 'code',
      code: `apt search nginx
apt show nginx
apt list --installed | grep -i openssl`,
    },
    { type: 'h', text: { en: 'Example 2: Install and remove', gu: 'ઉદાહરણ 2: Install અને remove' } },
    {
      type: 'p',
      text: {
        en: 'The `apt` commands for the normal life of a package.',
        gu: 'Package ના સામાન્ય જીવનચક્ર માટેના `apt` commands.',
      },
    },
    {
      type: 'code',
      code: `sudo apt update
sudo apt install nginx
sudo apt remove nginx      # keeps the config files
sudo apt purge nginx       # also deletes the config files
sudo apt autoremove        # removes dependencies no longer needed`,
    },
    { type: 'h', text: { en: 'Example 3: The same job on other systems', gu: 'ઉદાહરણ 3: બીજા systems પર એ જ કામ' } },
    {
      type: 'p',
      text: {
        en: 'The words differ a little, but the idea is the same.',
        gu: 'શબ્દો થોડા અલગ છે, પણ વિચાર એક જ છે.',
      },
    },
    {
      type: 'code',
      code: `# Fedora / RHEL
sudo dnf install git
sudo dnf upgrade

# Alpine
apk update
apk add git

# Arch
sudo pacman -Syu git`,
    },
    { type: 'h', text: { en: 'Example 4: Small and clean in a Dockerfile', gu: 'ઉદાહરણ 4: Dockerfile માં નાનું અને સાફ' } },
    {
      type: 'p',
      text: {
        en: 'In containers, run `update` and `install` in **one** `RUN` line, then delete the package lists to keep the image small.',
        gu: 'Containers માં `update` અને `install` **એક જ** `RUN` line માં ચલાવો, પછી image નાની રાખવા package ની યાદીઓ કાઢી નાખો.',
      },
    },
    {
      type: 'code',
      code: `FROM mcr.microsoft.com/dotnet/aspnet:8.0

RUN apt-get update \\
 && apt-get install -y --no-install-recommends curl \\
 && rm -rf /var/lib/apt/lists/*`,
    },
    {
      type: 'p',
      text: {
        en: 'Scripts use `apt-get` because its behaviour stays stable. `-y` answers yes, since nobody is there to type.',
        gu: 'Scripts માં `apt-get` વપરાય છે કારણ કે તેનું વર્તન સ્થિર રહે છે. ત્યાં type કરનાર કોઈ નથી, એટલે `-y` હા નો જવાબ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A careful server update', gu: 'ઉદાહરણ 5: Server ને કાળજીથી update કરો' } },
    {
      type: 'p',
      text: {
        en: 'First see what would change, then apply it, then check whether a restart is needed.',
        gu: 'પહેલાં શું બદલાશે તે જુઓ, પછી લાગુ કરો, પછી restart ની જરૂર છે કે નહીં તે તપાસો.',
      },
    },
    {
      type: 'code',
      code: `sudo apt update
apt list --upgradable
apt-get -s upgrade              # -s means simulate, nothing changes
sudo apt upgrade
apt-cache policy openssl        # which version and from where
if [ -f /var/run/reboot-required ]; then echo "restart needed"; fi
sudo apt-mark hold postgresql   # do not upgrade this one by accident`,
    },
    {
      type: 'tip',
      text: {
        en: 'Read the summary before you press `Y`. If it says it will **remove** something important, stop and find out why.',
        gu: '`Y` દબાવતાં પહેલાં સારાંશ વાંચો. જો તે કંઈ મહત્વનું **remove** કરવાનું કહે, તો અટકો અને કારણ શોધો.',
      },
    },
  ],
  questions: [],
};
