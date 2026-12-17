import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-transactions-lua',
  title: { en: 'Pipelining, Transactions and Lua', gu: 'Pipelining, Transactions અને Lua' },
  summary: { en: 'Send many commands fast, and run several steps safely as one.', gu: 'ઘણા command ઝડપથી મોકલો, અને અનેક પગલાં એક તરીકે સલામત રીતે ચલાવો.' },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Pipelining** sends many commands together without waiting for each reply. A **transaction** (`MULTI` / `EXEC`) runs a group of commands with nobody else in between. A **Lua script** or **function** is a small program that runs inside Redis and can make decisions.',
        gu: '**Pipelining** દરેક જવાબની રાહ જોયા વગર ઘણા command સાથે મોકલે છે. **Transaction** (`MULTI` / `EXEC`) command નો સમૂહ વચ્ચે બીજા કોઈને આવવા દીધા વગર ચલાવે છે. **Lua script** કે **function** Redis ની અંદર ચાલતો નાનો program છે જે નિર્ણય લઈ શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Two people buy the last ticket at the same moment. Both programs read "1 left", both sell it. This is a **race condition**. We need the check and the change to happen together. We also want to avoid a network trip for every single command.',
        gu: 'બે લોકો એક જ ક્ષણે છેલ્લી ticket ખરીદે છે. બંને program "1 બાકી" વાંચે છે અને બંને વેચી દે છે. આ **race condition** છે. તપાસ અને ફેરફાર સાથે થવા જોઈએ. વળી દરેક command માટે અલગ network ફેરો પણ ટાળવો છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Pipelining is carrying all your shopping bags in one trip. A transaction is a bank counter that finishes all your forms before calling the next person. A script is giving the clerk written instructions: "if there is money, transfer it, else say no".',
        gu: 'Pipelining એટલે બધી થેલી એક ફેરામાં લાવવી. Transaction એટલે bank counter જે બીજાને બોલાવતા પહેલાં તમારા બધા form પૂરા કરે. Script એટલે clerk ને લખેલી સૂચના: "પૈસા હોય તો transfer કરો, નહીં તો ના કહો".',
      },
    },
    { type: 'h', text: { en: 'Which one to use', gu: 'કયું વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'Tool' },
        { en: 'Saves network trips', gu: 'Network ફેરા બચાવે' },
        { en: 'Runs without interruption', gu: 'વચ્ચે ખલેલ વગર' },
        { en: 'Can decide using data', gu: 'Data જોઈ નિર્ણય' },
      ],
      rows: [
        [{ en: 'Pipeline', gu: 'Pipeline' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }],
        [{ en: '`MULTI` / `EXEC`', gu: '`MULTI` / `EXEC`' }, { en: 'If pipelined', gu: 'Pipeline કરો તો' }, { en: 'Yes', gu: 'હા' }, { en: 'Only with `WATCH`', gu: 'ફક્ત `WATCH` સાથે' }],
        [{ en: 'Lua script or function', gu: 'Lua script કે function' }, { en: 'Yes', gu: 'હા' }, { en: 'Yes', gu: 'હા' }, { en: 'Yes', gu: 'હા' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Redis runs commands one at a time. That is why one command, one `EXEC` block or one script cannot be interrupted by other clients.', gu: 'Redis command એક પછી એક ચલાવે છે. એટલે એક command, એક `EXEC` block કે એક script ને બીજા client વચ્ચે રોકી શકતા નથી.' },
        { en: 'After `MULTI`, commands are only **queued**. They run at `EXEC`. `DISCARD` throws them away.', gu: '`MULTI` પછી command ફક્ત **queue** થાય છે. `EXEC` પર ચાલે છે. `DISCARD` તેમને ફેંકી દે છે.' },
        { en: '`WATCH key` before `MULTI` means: cancel my `EXEC` if someone changes this key. This is called **optimistic locking**.', gu: '`MULTI` પહેલાં `WATCH key` એટલે: કોઈ આ key બદલે તો મારું `EXEC` રદ કરો. આને **optimistic locking** કહે છે.' },
        { en: 'In scripts, key names go in `KEYS` and other values go in `ARGV`.', gu: 'Script માં key ના નામ `KEYS` માં અને બીજી value `ARGV` માં આપો.' },
        { en: '**Functions** (Redis 7+) are scripts saved inside the database under a name. They are persisted and replicated.', gu: '**Functions** (Redis 7+) database ની અંદર નામથી સાચવેલી script છે. તે persist અને replicate થાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A Redis transaction has **no rollback**. If one command fails while running, the others still take effect.',
        gu: 'Redis transaction માં **rollback નથી**. ચાલતી વખતે એક command નિષ્ફળ જાય તો પણ બાકીના લાગુ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing a slow script with a big loop. Every other client waits until it ends.', gu: 'મોટી loop વાળી ધીમી script લખવી. તે પૂરી થાય ત્યાં સુધી બધા client રાહ જુએ છે.' },
        { en: 'Building the script text with values glued into it. Pass values through `ARGV` so the script is cached once and stays safe.', gu: 'Value જોડીને script નું લખાણ બનાવવું. Value `ARGV` થી આપો જેથી script એક વાર cache થાય અને સલામત રહે.' },
        { en: 'Using a key inside a script without listing it in `KEYS`. It breaks in Redis Cluster.', gu: '`KEYS` માં લખ્યા વગર script માં key વાપરવી. Redis Cluster માં તે તૂટે છે.' },
        { en: 'Sending millions of commands in one pipeline. Send them in batches of a few thousand.', gu: 'એક pipeline માં લાખો command મોકલવા. થોડા હજારના batch માં મોકલો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Bulk load with a pipeline', gu: 'ઉદાહરણ 1: Pipeline થી bulk load' } },
    {
      type: 'p',
      text: {
        en: 'Put commands in a text file, one per line, and feed the file to `redis-cli --pipe`.',
        gu: 'Command એક text file માં, દરેક line પર એક, લખો અને file `redis-cli --pipe` ને આપો.',
      },
    },
    {
      type: 'code',
      code: `# commands.txt contains:
#   SET student:1 Asha
#   SET student:2 Ravi
#   SET student:3 Meera

redis-cli --pipe < commands.txt`,
      output: `All data transferred. Waiting for the last reply...
Last reply received from server.
errors: 0, replies: 3`,
    },
    {
      type: 'p',
      text: {
        en: 'The commands travel together, so loading is far faster than one trip per command. This is run in the terminal, not inside the `redis-cli` prompt.',
        gu: 'Command સાથે જાય છે, એટલે દરેક command માટે અલગ ફેરા કરતાં load ઘણું ઝડપી થાય છે. આ terminal માં ચલાવવાનું છે, `redis-cli` prompt ની અંદર નહીં.',
      },
    },
    { type: 'h', text: { en: 'Example 2: MULTI and EXEC', gu: 'ઉદાહરણ 2: MULTI અને EXEC' } },
    {
      type: 'p',
      text: {
        en: 'Move 10 points from one player to another. Both changes happen together.',
        gu: 'એક ખેલાડીના 10 point બીજાને આપો. બંને ફેરફાર સાથે થાય છે.',
      },
    },
    {
      type: 'code',
      code: `SET points:asha 50
SET points:ravi 20
MULTI
DECRBY points:asha 10
INCRBY points:ravi 10
EXEC`,
      output: `OK
OK
OK
QUEUED
QUEUED
1) (integer) 40
2) (integer) 30`,
    },
    {
      type: 'p',
      text: {
        en: '`QUEUED` means "noted, not run yet". `EXEC` returns one reply for each queued command.',
        gu: '`QUEUED` એટલે "નોંધ્યું, હજી ચલાવ્યું નથી". `EXEC` queue ના દરેક command નો એક જવાબ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: WATCH stops a double sale', gu: 'ઉદાહરણ 3: WATCH બે વાર વેચાણ રોકે છે' } },
    {
      type: 'p',
      text: {
        en: 'Client A watches the seat count. Before A runs `EXEC`, client B changes it. So the work of A is cancelled.',
        gu: 'Client A seat ની સંખ્યા પર નજર રાખે છે. A `EXEC` ચલાવે તે પહેલાં client B તે બદલે છે. એટલે A નું કામ રદ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `# client A
SET seats 1
WATCH seats
GET seats
MULTI
DECR seats

# client B (now)
DECR seats

# client A
EXEC`,
      output: `# client A
OK
OK
"1"
OK
QUEUED

# client B
(integer) 0

# client A
(nil)`,
    },
    {
      type: 'p',
      text: {
        en: 'The `(nil)` reply means nothing was run. Your program should read the value again and retry, or tell the user the seat is gone.',
        gu: '`(nil)` જવાબ એટલે કંઈ ચાલ્યું નથી. તમારા program એ value ફરી વાંચીને ફરી પ્રયત્ન કરવો, અથવા user ને કહેવું કે seat ગઈ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Check and sell with a Lua script', gu: 'ઉદાહરણ 4: Lua script થી તપાસીને વેચો' } },
    {
      type: 'p',
      text: {
        en: 'The script sells only if enough stock is left. It returns the new stock, or `-1` for "not enough". The `1` after the script is the number of keys.',
        gu: 'પૂરતો stock હોય તો જ script વેચે છે. તે નવો stock આપે છે, અથવા "પૂરતું નથી" માટે `-1`. Script પછીનો `1` key ની સંખ્યા છે.',
      },
    },
    {
      type: 'code',
      code: `SET stock:pen 5
EVAL "local s = tonumber(redis.call('GET', KEYS[1]) or '0') if s >= tonumber(ARGV[1]) then return redis.call('DECRBY', KEYS[1], ARGV[1]) end return -1" 1 stock:pen 3
EVAL "local s = tonumber(redis.call('GET', KEYS[1]) or '0') if s >= tonumber(ARGV[1]) then return redis.call('DECRBY', KEYS[1], ARGV[1]) end return -1" 1 stock:pen 3
GET stock:pen`,
      output: `OK
(integer) 2
(integer) -1
"2"`,
    },
    {
      type: 'p',
      text: {
        en: 'No `WATCH` and no retry is needed. To avoid sending the full text each time, use `SCRIPT LOAD` once and then `EVALSHA` with the returned hash. Client libraries usually do this for you.',
        gu: '`WATCH` કે retry ની જરૂર નથી. દર વખતે આખું લખાણ ન મોકલવા `SCRIPT LOAD` એક વાર કરો અને પછી મળેલા hash સાથે `EVALSHA` વાપરો. Client library સામાન્ય રીતે આ તમારા માટે કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A named function for the shop', gu: 'ઉદાહરણ 5: Shop માટે નામવાળું function' } },
    {
      type: 'p',
      text: {
        en: 'In a real shop we want the logic stored once on the server. It reduces stock and records the sale together. Save the file, load it, then call it by name.',
        gu: 'સાચી shop માં logic server પર એક વાર સાચવવું જોઈએ. તે stock ઘટાડે છે અને વેચાણ સાથે નોંધે છે. File સાચવો, load કરો, પછી નામથી call કરો.',
      },
    },
    {
      type: 'code',
      code: `# shop.lua
#!lua name=shop

redis.register_function('sell', function(keys, args)
  local stock = tonumber(redis.call('GET', keys[1]) or '0')
  local qty = tonumber(args[1])
  if stock < qty then
    return redis.error_reply('OUTOFSTOCK not enough items')
  end
  redis.call('RPUSH', keys[2], args[2] .. ':' .. qty)
  return redis.call('DECRBY', keys[1], qty)
end)

# in the terminal
cat shop.lua | redis-cli -x FUNCTION LOAD REPLACE
redis-cli SET "{pen}:stock" 5
redis-cli FCALL sell 2 "{pen}:stock" "{pen}:sales" 2 asha
redis-cli FCALL sell 2 "{pen}:stock" "{pen}:sales" 9 ravi`,
      output: `"shop"
OK
(integer) 3
(error) OUTOFSTOCK not enough items`,
    },
    {
      type: 'list',
      items: [
        { en: 'The `#!lua name=shop` line must be the first line of the file you load. The `# shop.lua` and `# in the terminal` lines are only labels here.', gu: 'Load થતી file ની પહેલી line `#!lua name=shop` હોવી જોઈએ. `# shop.lua` અને `# in the terminal` અહીં ફક્ત label છે.' },
        { en: '`{pen}` in both key names keeps them in the same slot in Redis Cluster.', gu: 'બંને key ના નામમાં `{pen}` તેમને Redis Cluster માં એક જ slot માં રાખે છે.' },
        { en: 'The replies shown are as printed at the `redis-cli` prompt. When output goes to another program, the format is plainer.', gu: 'બતાવેલા જવાબ `redis-cli` prompt પર દેખાય તેવા છે. Output બીજા program ને જાય ત્યારે format સાદું હોય છે.' },
      ],
    },
  ],
  questions: [],
};
