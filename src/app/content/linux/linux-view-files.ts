import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-view-files',
  title: { en: 'cat, less, head, tail', gu: 'cat, less, head, tail (files વાંચવી)' },
  summary: { en: 'Read a whole file, one page of it, or only its first and last lines.', gu: 'આખી file, તેનું એક page, અથવા ફક્ત પહેલી અને છેલ્લી lines વાંચો.' },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'These commands show the text inside a file without opening an editor. `cat` prints everything, `less` shows one screen at a time, `head` shows the start and `tail` shows the end.',
        gu: 'આ commands editor ખોલ્યા વગર file નું લખાણ બતાવે છે. `cat` બધું છાપે છે, `less` એક સમયે એક screen બતાવે છે, `head` શરૂઆત અને `tail` અંત બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A log file can have millions of lines. You usually need only the latest ones. These commands are read only, so they cannot damage the file.',
        gu: 'Log file માં લાખો lines હોઈ શકે. સામાન્ય રીતે ફક્ત છેલ્લી lines જ જોઈએ. આ commands ફક્ત વાંચે છે, એટલે file બગડતી નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'For a thick register, `cat` is reading it all aloud, `less` is turning page by page, `head` is looking at the first page and `tail` is looking at the latest entries at the back.',
        gu: 'જાડા register માટે, `cat` એટલે આખું મોટેથી વાંચવું, `less` એટલે page પછી page ફેરવવું, `head` એટલે પહેલું page જોવું અને `tail` એટલે પાછળની તાજી entries જોવી.',
      },
    },
    { type: 'h', text: { en: 'Which one to use', gu: 'કયું વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'Use it when', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: '`cat file`', gu: '`cat file`' }, { en: 'The file is short.', gu: 'File નાની હોય.' }],
        [{ en: '`less file`', gu: '`less file`' }, { en: 'The file is long and you want to scroll and search.', gu: 'File લાંબી હોય અને scroll તથા search કરવું હોય.' }],
        [{ en: '`head -n 20 file`', gu: '`head -n 20 file`' }, { en: 'You want the first lines, for example column names.', gu: 'પહેલી lines જોઈએ, જેમ કે column નાં નામ.' }],
        [{ en: '`tail -n 20 file`', gu: '`tail -n 20 file`' }, { en: 'You want the last lines, for example new errors.', gu: 'છેલ્લી lines જોઈએ, જેમ કે નવી errors.' }],
        [{ en: '`tail -f file`', gu: '`tail -f file`' }, { en: 'You want to watch new lines as they arrive.', gu: 'નવી lines આવે તેમ જોવી હોય.' }],
      ],
    },
    { type: 'h', text: { en: 'Keys inside less', gu: 'less ની અંદરની keys' } },
    {
      type: 'list',
      items: [
        { en: '`Space` goes one page down and `b` goes one page up.', gu: '`Space` એક page નીચે અને `b` એક page ઉપર લઈ જાય છે.' },
        { en: '`/word` searches forward and `n` jumps to the next match.', gu: '`/word` આગળ search કરે છે અને `n` પછીના match પર જાય છે.' },
        { en: '`G` goes to the end, `g` goes to the start and `q` quits.', gu: '`G` અંતમાં, `g` શરૂઆતમાં લઈ જાય છે અને `q` બહાર નીકળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `cat` on a huge file or a binary file. The screen fills with text or strange symbols.', gu: 'ખૂબ મોટી કે binary file પર `cat` ચલાવવું. Screen લખાણ કે વિચિત્ર ચિહ્નોથી ભરાઈ જાય છે.' },
        { en: 'Forgetting that `q` quits `less`.', gu: '`less` માંથી `q` થી બહાર નીકળાય તે ભૂલી જવું.' },
        { en: 'Writing `cat file > file`. The shell empties the file before reading it.', gu: '`cat file > file` લખવું. Shell વાંચતાં પહેલાં જ file ખાલી કરી નાખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Print a short file', gu: 'ઉદાહરણ 1: નાની file છાપો' } },
    {
      type: 'p',
      text: {
        en: '`printf` writes three lines into a file. `cat -n` adds line numbers.',
        gu: '`printf` file માં ત્રણ lines લખે છે. `cat -n` line નંબર ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/view1
cd ~/practice/view1
printf 'Asha\\nRavi\\nMeera\\n' > names.txt

cat names.txt
cat -n names.txt`,
      output: `Asha
Ravi
Meera
     1	Asha
     2	Ravi
     3	Meera`,
    },
    { type: 'h', text: { en: 'Example 2: First and last lines', gu: 'ઉદાહરણ 2: પહેલી અને છેલ્લી lines' } },
    {
      type: 'p',
      text: {
        en: '`seq 1 100` makes a file with the numbers 1 to 100, so it is easy to see which part is shown.',
        gu: '`seq 1 100` 1 થી 100 સંખ્યા વાળી file બનાવે છે, એટલે કયો ભાગ દેખાય છે તે સહેલાઈથી સમજાય.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/view2
cd ~/practice/view2
seq 1 100 > numbers.txt

head -n 3 numbers.txt
echo "..."
tail -n 3 numbers.txt`,
      output: `1
2
3
...
98
99
100`,
    },
    { type: 'h', text: { en: 'Example 3: Skip a header line', gu: 'ઉદાહરણ 3: Header line છોડો' } },
    {
      type: 'p',
      text: {
        en: '`tail -n +2` means start from line 2. Joining `head` and `tail` with a pipe `|` picks a line from the middle.',
        gu: '`tail -n +2` એટલે line 2 થી શરૂ કરો. `head` અને `tail` ને pipe `|` થી જોડીને વચ્ચેની line લઈ શકાય.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/view3
cd ~/practice/view3
printf 'name,marks\\nAsha,78\\nRavi,30\\nMeera,91\\n' > marks.csv

tail -n +2 marks.csv
echo "--- line 3 only ---"
head -n 3 marks.csv | tail -n 1`,
      output: `Asha,78
Ravi,30
Meera,91
--- line 3 only ---
Ravi,30`,
    },
    { type: 'h', text: { en: 'Example 4: Browse a long file with less', gu: 'ઉદાહરણ 4: less થી લાંબી file ફેરવો' } },
    {
      type: 'p',
      text: {
        en: '`less` is interactive, so there is no fixed output. Try these commands and use the keys from the list above.',
        gu: '`less` interactive છે, એટલે કોઈ નક્કી output નથી. આ commands અજમાવો અને ઉપરની યાદીની keys વાપરો.',
      },
    },
    {
      type: 'code',
      code: `seq 1 5000 > big.txt

less big.txt          # Space = next page, q = quit
less -N big.txt       # show line numbers
less +G big.txt       # open at the end

# inside less, type:  /4200   then Enter to search`,
    },
    { type: 'h', text: { en: 'Example 5: Watch a log while the app runs', gu: 'ઉદાહરણ 5: App ચાલે ત્યારે log જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: first read the recent lines and count the errors, then follow the file live. The last command keeps running until you press `Ctrl + C`.',
        gu: 'એક વાસ્તવિક કામ: પહેલાં તાજી lines વાંચો અને errors ગણો, પછી file ને live જુઓ. છેલ્લું command `Ctrl + C` દબાવો ત્યાં સુધી ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/view5
cd ~/practice/view5
printf '%s\\n' "INFO started" "INFO user login" "ERROR db timeout" \\
  "INFO retry" "ERROR db timeout" > app.log

tail -n 2 app.log
tail -n 100 app.log | grep -c ERROR

# tail -f app.log     # watch new lines live, stop with Ctrl + C`,
      output: `INFO retry
ERROR db timeout
2`,
    },
    {
      type: 'tip',
      text: {
        en: 'Use `tail -F` for logs that get rotated. It opens the new file when the old one is replaced.',
        gu: 'Rotate થતા logs માટે `tail -F` વાપરો. જૂની file બદલાય ત્યારે તે નવી file ખોલે છે.',
      },
    },
  ],
  questions: [],
};
