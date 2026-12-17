import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-copy-move-remove',
  title: { en: 'cp, mv, rm', gu: 'cp, mv, rm (copy, move, delete)' },
  summary: { en: 'Copy, move, rename and delete files without losing data by mistake.', gu: 'ભૂલથી data ગુમાવ્યા વગર files copy, move, rename અને delete કરો.' },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`cp` **copies** files, `mv` **moves or renames** them, and `rm` **removes** them. All three take a source and work from the command line.',
        gu: '`cp` files ને **copy** કરે છે, `mv` તેમને **move કે rename** કરે છે, અને `rm` તેમને **delete** કરે છે. ત્રણેય command line થી ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Daily server work is full of these: keep a copy of a config file before editing it, rename an old log, or clean up temporary files.',
        gu: 'Server ના રોજના કામમાં આ સતત જોઈએ: config file બદલતાં પહેલાં copy રાખવી, જૂના log નું નામ બદલવું, કે temporary files સાફ કરવી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`cp` is a photocopy of a paper. `mv` is taking the paper to another cupboard or changing its label. `rm` is putting it through a shredder: there is **no recycle bin** to take it back from.',
        gu: '`cp` એટલે કાગળની photocopy. `mv` એટલે કાગળ બીજા કબાટમાં મૂકવો કે તેનું label બદલવું. `rm` એટલે કાગળ shredder માં નાખવો: પાછો મેળવવા કોઈ **recycle bin નથી**.',
      },
    },
    { type: 'h', text: { en: 'Important options', gu: 'મહત્વના options' } },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Works with', gu: 'કોની સાથે' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`-r`', gu: '`-r`' }, { en: 'cp, rm', gu: 'cp, rm' }, { en: 'Include a folder and everything inside it.', gu: 'Folder અને તેની અંદરનું બધું.' }],
        [{ en: '`-i`', gu: '`-i`' }, { en: 'cp, mv, rm', gu: 'cp, mv, rm' }, { en: 'Ask before overwriting or deleting.', gu: 'Overwrite કે delete પહેલાં પૂછે.' }],
        [{ en: '`-n`', gu: '`-n`' }, { en: 'cp, mv', gu: 'cp, mv' }, { en: 'Never overwrite an existing file.', gu: 'હાજર file ને કદી overwrite ન કરે.' }],
        [{ en: '`-v`', gu: '`-v`' }, { en: 'cp, mv, rm', gu: 'cp, mv, rm' }, { en: 'Show what is being done.', gu: 'શું થઈ રહ્યું છે તે બતાવે.' }],
        [{ en: '`-f`', gu: '`-f`' }, { en: 'cp, mv, rm', gu: 'cp, mv, rm' }, { en: 'Force, without asking. Use with great care.', gu: 'પૂછ્યા વગર બળપૂર્વક. ખૂબ સાવધાનીથી વાપરો.' }],
      ],
    },
    { type: 'h', text: { en: 'Safety rules before rm', gu: 'rm પહેલાંના સલામતી નિયમો' } },
    {
      type: 'list',
      items: [
        { en: 'Run `pwd` to confirm where you are.', gu: 'તમે ક્યાં છો તે `pwd` થી ખાતરી કરો.' },
        { en: 'First run `ls` with the same pattern, read the list, then replace `ls` with `rm`.', gu: 'પહેલાં એ જ pattern સાથે `ls` ચલાવો, યાદી વાંચો, પછી `ls` ની જગ્યાએ `rm` લખો.' },
        { en: 'Never run `rm -rf` on `/`, on your home folder, or on a path you have not read carefully.', gu: '`/`, તમારા home folder, કે ધ્યાનથી ન વાંચેલા path પર કદી `rm -rf` ન ચલાવો.' },
        { en: 'Do not add `sudo` to `rm` just because you saw `permission denied`.', gu: '`permission denied` આવ્યું એટલે જ `rm` માં `sudo` ન ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'An extra space: `rm -r old /reports` means two targets, not one path.', gu: 'વધારાનો space: `rm -r old /reports` એટલે બે targets, એક path નહીં.' },
        { en: 'An empty variable: if `$DIR` is empty, `rm -rf "$DIR/"*` points at `/`.', gu: 'ખાલી variable: `$DIR` ખાલી હોય તો `rm -rf "$DIR/"*` સીધું `/` પર જાય છે.' },
        { en: 'Expecting `mv` or `cp` to warn before replacing a file. By default they replace it silently.', gu: 'File બદલતાં પહેલાં `mv` કે `cp` ચેતવશે એમ માનવું. સામાન્ય રીતે તે ચૂપચાપ બદલી નાખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Copy a file', gu: 'ઉદાહરણ 1: File copy કરો' } },
    {
      type: 'p',
      text: {
        en: 'The original stays, and a second file appears with the same content.',
        gu: 'મૂળ file રહે છે, અને એ જ content વાળી બીજી file બને છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/cp1
cd ~/practice/cp1
echo "port=8080" > app.conf

cp app.conf app.conf.bak
ls -1
cat app.conf.bak`,
      output: `app.conf
app.conf.bak
port=8080`,
    },
    { type: 'h', text: { en: 'Example 2: Rename and move', gu: 'ઉદાહરણ 2: Rename અને move' } },
    {
      type: 'p',
      text: {
        en: 'The same `mv` command renames a file and moves it into another folder.',
        gu: 'એ જ `mv` command file નું નામ બદલે છે અને તેને બીજા folder માં પણ ખસેડે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/mv1/archive
cd ~/practice/mv1
touch draft.txt

mv draft.txt report.txt      # rename
ls -1
mv report.txt archive/       # move
ls -1 archive`,
      output: `archive
report.txt
report.txt`,
    },
    { type: 'h', text: { en: 'Example 3: Copy a whole folder', gu: 'ઉદાહરણ 3: આખું folder copy કરો' } },
    {
      type: 'p',
      text: {
        en: 'Without `-r`, `cp` refuses to copy a directory.',
        gu: '`-r` વગર `cp` directory copy કરવાની ના પાડે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/cp2/site/css
cd ~/practice/cp2
touch site/index.html site/css/main.css

cp -r site site-backup
ls -1 site-backup
ls -1 site-backup/css`,
      output: `css
index.html
main.css`,
    },
    {
      type: 'tip',
      text: {
        en: 'If `site-backup` already exists, the same command puts `site` inside it. Check the target first.',
        gu: '`site-backup` પહેલેથી હોય તો એ જ command `site` ને તેની અંદર મૂકે છે. પહેલાં target તપાસો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Delete carefully', gu: 'ઉદાહરણ 4: સાવધાનીથી delete કરો' } },
    {
      type: 'p',
      text: {
        en: 'List first, delete second. Only the `.tmp` files match the pattern, so `keep.txt` is safe.',
        gu: 'પહેલાં list કરો, પછી delete કરો. Pattern સાથે ફક્ત `.tmp` files મળે છે, એટલે `keep.txt` સલામત છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/rm1
cd ~/practice/rm1
touch a.tmp b.tmp keep.txt

ls -1 -- *.tmp        # 1. see what matches
rm -v -- *.tmp        # 2. then delete exactly that
ls -1`,
      output: `a.tmp
b.tmp
removed 'a.tmp'
removed 'b.tmp'
keep.txt`,
    },
    {
      type: 'p',
      text: {
        en: '`--` means "options end here", so a file name starting with `-` is not read as an option. Use `rm -i` when you want to be asked for every file.',
        gu: '`--` એટલે "options અહીં પૂરા થયા", એટલે `-` થી શરૂ થતું file નામ option ન ગણાય. દરેક file માટે પૂછાવવું હોય તો `rm -i` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Safe config change with a backup', gu: 'ઉદાહરણ 5: Backup સાથે સલામત config ફેરફાર' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: save a dated copy, change the file, and go back to the old one if the change is wrong.',
        gu: 'એક વાસ્તવિક કામ: તારીખ વાળી copy સાચવો, file બદલો, અને ફેરફાર ખોટો હોય તો જૂની file પાછી લાવો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/cfg
cd ~/practice/cfg
echo "workers=4" > server.conf

backup="server.conf.$(date +%Y%m%d)"
cp -n server.conf "$backup"

echo "workers=400" > server.conf    # a bad change
cat server.conf

cp "$backup" server.conf            # roll back
cat server.conf`,
      output: `workers=400
workers=4`,
    },
    {
      type: 'tip',
      text: {
        en: 'For anything important, keep a backup first. `rm` gives no second chance.',
        gu: 'કોઈ પણ મહત્વની વસ્તુનું પહેલાં backup રાખો. `rm` બીજી તક આપતું નથી.',
      },
    },
  ],
  questions: [],
};
