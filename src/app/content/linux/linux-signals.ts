import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-signals',
  title: { en: 'kill and Signals', gu: 'kill અને Signals' },
  summary: { en: 'Send short messages to processes to stop, pause or reload them.', gu: 'Processes ને બંધ કરવા, થોભાવવા કે reload કરવા ટૂંકા સંદેશા મોકલો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **signal** is a small message that the system delivers to a process. The `kill` command sends signals. Despite its name, not every signal kills.',
        gu: '**Signal** એ system દ્વારા process ને પહોંચાડાતો નાનો સંદેશ છે. `kill` command signals મોકલે છે. નામ ભલે એવું હોય, દરેક signal process ને મારતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Programs must be stopped during deployment or when they hang. A polite signal lets an app finish current requests and save data. A forced one cannot be handled and may leave work half done.',
        gu: 'Deployment વખતે કે program અટકી જાય ત્યારે તેને બંધ કરવો પડે છે. વિનમ્ર signal થી app ચાલુ requests પૂરી કરી data સાચવી શકે છે. જબરદસ્તીવાળો signal સંભાળી શકાતો નથી અને કામ અધૂરું રહી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`SIGTERM` is telling a shopkeeper "we are closing, finish your last customer". `SIGKILL` is switching off the main power. It always works, but nothing gets packed away.',
        gu: '`SIGTERM` એટલે દુકાનદારને કહેવું "બંધ કરવાનો સમય છે, છેલ્લા ગ્રાહકને પતાવી દો". `SIGKILL` એટલે main power બંધ કરી દેવો. તે હંમેશા કામ કરે છે, પણ કંઈ સમેટાતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Signals you should know', gu: 'જાણવા જેવા signals' } },
    {
      type: 'table',
      head: [
        { en: 'Signal', gu: 'Signal' },
        { en: 'Number', gu: 'નંબર' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'SIGHUP', gu: 'SIGHUP' }, { en: '1', gu: '1' }, { en: 'Terminal closed. Many services reload their settings.', gu: 'Terminal બંધ થયું. ઘણી services settings ફરી વાંચે છે.' }],
        [{ en: 'SIGINT', gu: 'SIGINT' }, { en: '2', gu: '2' }, { en: 'Sent by `Ctrl + C`.', gu: '`Ctrl + C` થી મોકલાય છે.' }],
        [{ en: 'SIGKILL', gu: 'SIGKILL' }, { en: '9', gu: '9' }, { en: 'Stop at once. Cannot be caught or ignored.', gu: 'તરત બંધ. પકડી કે અવગણી શકાતો નથી.' }],
        [{ en: 'SIGTERM', gu: 'SIGTERM' }, { en: '15', gu: '15' }, { en: 'Please stop. This is the default of `kill`.', gu: 'કૃપા કરીને બંધ થાઓ. `kill` નો default આ છે.' }],
        [{ en: 'SIGSTOP', gu: 'SIGSTOP' }, { en: '19', gu: '19' }, { en: 'Pause. Cannot be caught.', gu: 'થોભાવો. પકડી શકાતો નથી.' }],
        [{ en: 'SIGCONT', gu: 'SIGCONT' }, { en: '18', gu: '18' }, { en: 'Continue a paused process.', gu: 'થોભેલો process ફરી ચલાવો.' }],
      ],
    },
    { type: 'h', text: { en: 'The polite order', gu: 'યોગ્ય ક્રમ' } },
    {
      type: 'list',
      items: [
        { en: 'Send `SIGTERM` with `kill <pid>`.', gu: '`kill <pid>` થી `SIGTERM` મોકલો.' },
        { en: 'Wait some seconds and check if it is gone.', gu: 'થોડી seconds રાહ જોઈને તપાસો કે ગયો કે નહીં.' },
        { en: 'Only if it is still stuck, use `kill -9 <pid>`.', gu: 'હજી અટકેલો હોય તો જ `kill -9 <pid>` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Starting with `kill -9`. The app cannot close files or database connections cleanly.', gu: 'શરૂઆત જ `kill -9` થી કરવી. App files કે database connections વ્યવસ્થિત બંધ કરી શકતી નથી.' },
        { en: 'Using `killall` or `pkill` with a short name that matches other programs too. Run `pgrep -af` first to see the matches.', gu: '`killall` કે `pkill` માં એવું ટૂંકું નામ આપવું જે બીજા programs ને પણ લાગુ પડે. પહેલાં `pgrep -af` ચલાવી matches જુઓ.' },
        { en: 'Running `kill` with `sudo` on a PID you did not verify.', gu: 'ચકાસ્યા વગરના PID પર `sudo` સાથે `kill` ચલાવવું.' },
        { en: 'Killing a service that is managed by systemd. It may start again. Use `systemctl stop`.', gu: 'systemd સંભાળતી service ને kill કરવી. તે ફરી શરૂ થઈ શકે છે. `systemctl stop` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See the signal names', gu: 'ઉદાહરણ 1: Signals ના નામ જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`kill -l` turns a number into a name.',
        gu: '`kill -l` નંબરને નામમાં ફેરવે છે.',
      },
    },
    {
      type: 'code',
      code: `kill -l 2
kill -l 9
kill -l 15`,
      output: `INT
KILL
TERM`,
    },
    { type: 'h', text: { en: 'Example 2: Stop a background job', gu: 'ઉદાહરણ 2: Background job બંધ કરો' } },
    {
      type: 'p',
      text: {
        en: 'We start a harmless `sleep` in the background. `$!` holds its PID. `kill -0` sends nothing; it only checks that the process exists.',
        gu: 'આપણે background માં નિર્દોષ `sleep` શરૂ કરીએ છીએ. `$!` માં તેનો PID હોય છે. `kill -0` કંઈ મોકલતું નથી; ફક્ત process છે કે નહીં તે તપાસે છે.',
      },
    },
    {
      type: 'code',
      code: `sleep 60 &
pid=$!
sleep 1
kill -0 "$pid" && echo "running"
kill "$pid"
wait "$pid"
echo "exit code: $?"`,
      output: `running
exit code: 143`,
    },
    {
      type: 'p',
      text: {
        en: '143 is 128 + 15. An exit code above 128 usually means the process was ended by a signal. 137 means `SIGKILL`, often seen when a container runs out of memory.',
        gu: '143 એટલે 128 + 15. 128 થી મોટો exit code સામાન્ય રીતે બતાવે છે કે process signal થી બંધ થયો. 137 એટલે `SIGKILL`, container ની memory ખૂટે ત્યારે ઘણી વાર દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Pause and continue', gu: 'ઉદાહરણ 3: થોભાવો અને ફરી ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'You can freeze a heavy job for a while and resume it later. Nothing is lost.',
        gu: 'ભારે job ને થોડી વાર થંભાવી પછી ફરી ચલાવી શકાય. કશું ગુમ થતું નથી.',
      },
    },
    {
      type: 'code',
      code: `pgrep -af backup.sh
kill -STOP 4321
ps -o pid,stat,comm -p 4321
kill -CONT 4321`,
    },
    {
      type: 'p',
      text: {
        en: 'Here `4321` stands for the PID that `pgrep` printed. While paused, the `STAT` column shows `T`.',
        gu: 'અહીં `4321` એટલે `pgrep` એ બતાવેલો PID. થોભેલી સ્થિતિમાં `STAT` column માં `T` દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Catch a signal in a script', gu: 'ઉદાહરણ 4: Script માં signal પકડો' } },
    {
      type: 'p',
      text: {
        en: '`trap` runs your own code when a signal arrives. Here the script sends `SIGTERM` to itself (`$$` is its PID), cleans up and exits.',
        gu: 'Signal આવે ત્યારે `trap` તમારો કોડ ચલાવે છે. અહીં script પોતાને જ `SIGTERM` મોકલે છે (`$$` તેનો PID છે), સફાઈ કરે છે અને બહાર નીકળે છે.',
      },
    },
    {
      type: 'code',
      code: `cat > worker.sh <<'EOF'
trap 'echo "got TERM, cleaning up"; rm -f worker.lock; exit 0' TERM
touch worker.lock
echo "working"
kill -TERM $$
echo "this line never runs"
EOF

bash worker.sh
ls worker.lock 2>/dev/null || echo "lock removed"`,
      output: `working
got TERM, cleaning up
lock removed`,
    },
    { type: 'h', text: { en: 'Example 5: A safe stop script', gu: 'ઉદાહરણ 5: સુરક્ષિત stop script' } },
    {
      type: 'p',
      text: {
        en: 'This follows the polite order: ask, wait up to 10 seconds, then force. It takes the PID as its first argument.',
        gu: 'આ યોગ્ય ક્રમ પાળે છે: પહેલાં વિનંતી, 10 seconds સુધી રાહ, પછી જબરદસ્તી. તે PID ને પહેલા argument તરીકે લે છે.',
      },
    },
    {
      type: 'code',
      code: `#!/usr/bin/env bash
pid="$1"

kill "$pid" || exit 1

for i in {1..10}; do
  if ! kill -0 "$pid" 2>/dev/null; then
    echo "stopped cleanly"
    exit 0
  fi
  sleep 1
done

echo "still running, forcing"
kill -9 "$pid"`,
    },
    {
      type: 'tip',
      text: {
        en: 'In .NET, `SIGTERM` starts a graceful shutdown of the host. Your background services get a cancelled `CancellationToken`, so always respect it.',
        gu: '.NET માં `SIGTERM` થી host નું graceful shutdown શરૂ થાય છે. તમારી background services ને cancel થયેલો `CancellationToken` મળે છે, એટલે તેને હંમેશા માન આપો.',
      },
    },
  ],
  questions: [],
};
