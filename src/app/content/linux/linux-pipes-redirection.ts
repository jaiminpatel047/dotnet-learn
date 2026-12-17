import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-pipes-redirection',
  title: { en: 'Pipes and Redirection', gu: 'Pipes અને Redirection' },
  summary: { en: 'Send the output of a command to a file or into another command.', gu: 'એક command નું output file માં અથવા બીજા command માં મોકલો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Redirection** sends the output of a command to a file, or reads its input from a file. A **pipe**, written as `|`, sends the output of one command straight into the next command.',
        gu: '**Redirection** command નું output file માં મોકલે છે, અથવા તેનું input file માંથી વાંચે છે. **Pipe**, જે `|` થી લખાય છે, એક command નું output સીધું બીજા command ને આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Linux commands are small and each does one job well. Pipes let you join them to answer bigger questions, such as "which error appears most often in this log?", without writing a program.',
        gu: 'Linux ના commands નાના હોય છે અને દરેક એક કામ સારી રીતે કરે છે. Pipes થી તેમને જોડીને મોટા સવાલોના જવાબ મળે છે, જેમ કે "આ log માં કઈ error સૌથી વધુ આવે છે?", અને તે પણ program લખ્યા વગર.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a water filter with several stages. Water goes through one stage and flows directly into the next. You do not collect it in a bucket between stages. A pipe works the same way with text.',
        gu: 'ઘણા તબક્કા વાળા water filter ને વિચારો. પાણી એક તબક્કામાંથી સીધું બીજામાં જાય છે. વચ્ચે ડોલમાં ભરવું પડતું નથી. Pipe text સાથે આ જ રીતે કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'The three streams', gu: 'ત્રણ streams' } },
    {
      type: 'p',
      text: {
        en: 'Every program starts with three **streams**. Each has a number.',
        gu: 'દરેક program ત્રણ **streams** સાથે શરૂ થાય છે. દરેકને એક નંબર હોય છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Stream', gu: 'Stream' },
        { en: 'Number', gu: 'નંબર' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'stdin', gu: 'stdin' }, { en: '0', gu: '0' }, { en: 'Input, normally the keyboard.', gu: 'Input, સામાન્ય રીતે keyboard.' }],
        [{ en: 'stdout', gu: 'stdout' }, { en: '1', gu: '1' }, { en: 'Normal output, normally the screen.', gu: 'સામાન્ય output, સામાન્ય રીતે screen.' }],
        [{ en: 'stderr', gu: 'stderr' }, { en: '2', gu: '2' }, { en: 'Error messages, also the screen.', gu: 'Error messages, તે પણ screen પર.' }],
      ],
    },
    { type: 'h', text: { en: 'The operators', gu: 'Operators' } },
    {
      type: 'table',
      head: [
        { en: 'Operator', gu: 'Operator' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: '`>`', gu: '`>`' }, { en: 'Write stdout to a file. Old content is erased.', gu: 'stdout ને file માં લખો. જૂનું લખાણ ભૂંસાઈ જાય છે.' }],
        [{ en: '`>>`', gu: '`>>`' }, { en: 'Add stdout to the end of a file.', gu: 'stdout ને file ના અંતે ઉમેરો.' }],
        [{ en: '`<`', gu: '`<`' }, { en: 'Read stdin from a file.', gu: 'stdin ને file માંથી વાંચો.' }],
        [{ en: '`2>`', gu: '`2>`' }, { en: 'Write only errors to a file.', gu: 'ફક્ત errors ને file માં લખો.' }],
        [{ en: '`2>&1`', gu: '`2>&1`' }, { en: 'Send errors to the same place as stdout.', gu: 'Errors ને stdout જ્યાં જાય છે ત્યાં મોકલો.' }],
        [{ en: '`|`', gu: '`|`' }, { en: 'Give stdout of the left command to the right command.', gu: 'ડાબા command નું stdout જમણા command ને આપો.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `>` when you meant `>>`. The old file content is gone, and there is no undo.', gu: '`>>` ની જગ્યાએ `>` વાપરવું. File નું જૂનું લખાણ જતું રહે છે અને undo નથી.' },
        { en: 'Reading and writing the same file, such as `sort names.txt > names.txt`. The shell empties the file before `sort` reads it.', gu: 'એક જ file વાંચવી અને લખવી, જેમ કે `sort names.txt > names.txt`. `sort` વાંચે તે પહેલાં જ shell file ખાલી કરી દે છે.' },
        { en: 'Writing `2>&1 > file.log`. The order matters. Write `> file.log 2>&1`.', gu: '`2>&1 > file.log` લખવું. ક્રમ મહત્વનો છે. `> file.log 2>&1` લખો.' },
        { en: 'Expecting a pipe to carry errors. A plain `|` passes only stdout.', gu: 'Pipe errors પણ લઈ જશે એમ માનવું. સાદો `|` ફક્ત stdout આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Save output to a file', gu: 'ઉદાહરણ 1: Output ને file માં સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'The first line creates the file. The second line adds to it.',
        gu: 'પહેલી line file બનાવે છે. બીજી line તેમાં ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `echo "Buy milk" > todo.txt
echo "Pay the light bill" >> todo.txt
cat todo.txt`,
      output: `Buy milk
Pay the light bill`,
    },
    { type: 'h', text: { en: 'Example 2: Count and sort with a pipe', gu: 'ઉદાહરણ 2: Pipe થી ગણો અને ક્રમમાં ગોઠવો' } },
    {
      type: 'p',
      text: {
        en: '`printf` prints one fruit per line. `sort` brings equal lines together, `uniq -c` counts them, and `sort -rn` puts the biggest count first.',
        gu: '`printf` દરેક line માં એક fruit print કરે છે. `sort` સરખી lines ને સાથે લાવે છે, `uniq -c` તેમને ગણે છે, અને `sort -rn` સૌથી મોટી ગણતરી પહેલાં મૂકે છે.',
      },
    },
    {
      type: 'code',
      code: `printf 'mango\\nbanana\\nmango\\napple\\nmango\\nbanana\\n' | sort | uniq -c | sort -rn`,
      output: `      3 mango
      2 banana
      1 apple`,
    },
    {
      type: 'p',
      text: {
        en: '`uniq` only compares neighbouring lines, so always `sort` before it.',
        gu: '`uniq` ફક્ત બાજુ બાજુની lines સરખાવે છે, એટલે તેની પહેલાં હંમેશા `sort` કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Separate errors from output', gu: 'ઉદાહરણ 3: Errors ને output થી અલગ કરો' } },
    {
      type: 'p',
      text: {
        en: 'One file exists and one does not. Normal output goes to `out.txt` and the error goes to `err.txt`.',
        gu: 'એક file છે અને એક નથી. સામાન્ય output `out.txt` માં જાય છે અને error `err.txt` માં.',
      },
    },
    {
      type: 'code',
      code: `echo "hello" > real.txt
ls real.txt missing.txt > out.txt 2> err.txt
echo "--- output ---"
cat out.txt
echo "--- errors ---"
cat err.txt`,
      output: `--- output ---
real.txt
--- errors ---
ls: cannot access 'missing.txt': No such file or directory`,
    },
    {
      type: 'p',
      text: {
        en: 'To throw errors away, send them to the empty device: `2> /dev/null`.',
        gu: 'Errors ફેંકી દેવા હોય તો તેમને ખાલી device માં મોકલો: `2> /dev/null`.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Find the most common error in a log', gu: 'ઉદાહરણ 4: Log માં સૌથી વધુ આવતી error શોધો' } },
    {
      type: 'p',
      text: {
        en: 'We first make a small log file with a **here-document** (`<<`), then filter it step by step.',
        gu: 'પહેલાં **here-document** (`<<`) થી નાની log file બનાવીએ, પછી તેને પગલે પગલે filter કરીએ.',
      },
    },
    {
      type: 'code',
      code: `cat > app.log <<'EOF'
INFO start
ERROR database timeout
INFO request
ERROR disk full
ERROR database timeout
EOF

grep '^ERROR' app.log | cut -d' ' -f2- | sort | uniq -c | sort -rn`,
      output: `      2 database timeout
      1 disk full`,
    },
    {
      type: 'list',
      items: [
        { en: '`grep` keeps only lines starting with `ERROR`.', gu: '`grep` ફક્ત `ERROR` થી શરૂ થતી lines રાખે છે.' },
        { en: '`cut` removes the first word and keeps the rest.', gu: '`cut` પહેલો શબ્દ કાઢીને બાકીનું રાખે છે.' },
        { en: 'The last three commands count and rank the messages.', gu: 'છેલ્લા ત્રણ commands messages ગણીને ક્રમ આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: See the output and save it too', gu: 'ઉદાહરણ 5: Output જુઓ અને સાથે સાચવો' } },
    {
      type: 'p',
      text: {
        en: '`tee` writes what it receives into a file and also passes it on. It is handy for build and deploy logs.',
        gu: '`tee` જે મળે તે file માં લખે છે અને આગળ પણ મોકલે છે. Build અને deploy ના logs માટે તે ઉપયોગી છે.',
      },
    },
    {
      type: 'code',
      code: `printf 'compile ok\\ntests ok\\n' | tee build.log | wc -l
cat build.log`,
      output: `2
compile ok
tests ok`,
    },
    {
      type: 'tip',
      text: {
        en: 'Build a long pipeline one command at a time. Run it, check the output, then add the next `|`.',
        gu: 'લાંબી pipeline એક એક command ઉમેરીને બનાવો. ચલાવો, output તપાસો, પછી આગળનો `|` ઉમેરો.',
      },
    },
  ],
  questions: [],
};
