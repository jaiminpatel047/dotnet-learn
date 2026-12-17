import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-sets',
  title: { en: 'Sets', gu: 'Sets' },
  summary: { en: 'Unique items, quick membership checks and comparing groups.', gu: 'અનોખી items, ઝડપી સભ્યપદ તપાસ અને groups ની સરખામણી.' },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **set** is a collection of strings with two rules: every member is **unique**, and there is **no order** you can rely on.',
        gu: '**Set** એટલે strings નો સમૂહ, જેના બે નિયમ છે: દરેક member **અનોખો** હોય છે, અને ભરોસો રાખી શકાય તેવો કોઈ **ક્રમ નથી**.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Questions like "has this user already voted?" or "which friends do we both have?" are slow with lists. A set answers a membership check at once, however big it is.',
        gu: '"આ user એ vote આપી દીધો છે?" કે "આપણા બંનેના common મિત્રો કોણ?" જેવા સવાલ list થી ધીમા પડે છે. Set ગમે તેટલો મોટો હોય, સભ્ય છે કે નહીં તે તરત કહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A set is the attendance register of a picnic: a name is written once, and the order does not matter. Comparing two registers tells who came to both picnics.',
        gu: 'Set પિકનિકના હાજરીપત્રક જેવો છે: નામ એક જ વાર લખાય અને ક્રમનું મહત્વ નથી. બે પત્રક સરખાવો તો ખબર પડે કે બંને પિકનિકમાં કોણ આવ્યું.',
      },
    },
    { type: 'h', text: { en: 'Main commands', gu: 'મુખ્ય commands' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`SADD` / `SREM`', gu: '`SADD` / `SREM`' }, { en: 'Add / remove members.', gu: 'Members ઉમેરો / કાઢો.' }],
        [{ en: '`SISMEMBER` / `SMISMEMBER`', gu: '`SISMEMBER` / `SMISMEMBER`' }, { en: 'Is it a member? One / several.', gu: 'Member છે? એક / અનેક.' }],
        [{ en: '`SCARD`', gu: '`SCARD`' }, { en: 'Number of members.', gu: 'Members ની સંખ્યા.' }],
        [{ en: '`SMEMBERS` / `SSCAN`', gu: '`SMEMBERS` / `SSCAN`' }, { en: 'All members at once / in batches.', gu: 'બધા members એક સાથે / ટુકડામાં.' }],
        [{ en: '`SINTER`', gu: '`SINTER`' }, { en: 'In **all** the sets.', gu: '**બધા** sets માં હોય તે.' }],
        [{ en: '`SUNION`', gu: '`SUNION`' }, { en: 'In **any** of the sets.', gu: '**કોઈ પણ** set માં હોય તે.' }],
        [{ en: '`SDIFF`', gu: '`SDIFF`' }, { en: 'In the first set but not in the others.', gu: 'પહેલા set માં હોય પણ બીજામાં ન હોય તે.' }],
        [{ en: '`SPOP` / `SRANDMEMBER`', gu: '`SPOP` / `SRANDMEMBER`' }, { en: 'A random member, removed / not removed.', gu: 'Random member, કાઢીને / કાઢ્યા વગર.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: '`SINTERSTORE`, `SUNIONSTORE` and `SDIFFSTORE` save the result into a new key. `SINTERCARD` only counts the common members.',
        gu: '`SINTERSTORE`, `SUNIONSTORE` અને `SDIFFSTORE` પરિણામ નવી key માં સાચવે છે. `SINTERCARD` ફક્ત common members ગણે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Tags, followers, unique visitors, "already done" checks.', gu: 'Tags, followers, અનોખા visitors, "થઈ ગયું છે?" ની તપાસ.' },
        { en: 'If you need an order or a score, use a **sorted set**.', gu: 'ક્રમ કે score જોઈએ તો **sorted set** વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Depending on the order that `SMEMBERS` happens to show.', gu: '`SMEMBERS` જે ક્રમ બતાવે તેના પર આધાર રાખવો.' },
        { en: 'Running `SMEMBERS` or a big `SUNION` on millions of members. It holds up the server.', gu: 'લાખો members પર `SMEMBERS` કે મોટું `SUNION` ચલાવવું. તે server ને અટકાવે છે.' },
        { en: 'Swapping the keys in `SDIFF`: `SDIFF a b` is not the same as `SDIFF b a`.', gu: '`SDIFF` માં keys નો ક્રમ ઉલટાવવો: `SDIFF a b` અને `SDIFF b a` સરખા નથી.' },
        { en: 'In Redis Cluster, set operations need all keys in the same slot. Use a **hash tag** such as `{class}:a`.', gu: 'Redis Cluster માં set operations માટે બધી keys એક જ slot માં જોઈએ. `{class}:a` જેવો **hash tag** વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Only unique members', gu: 'ઉદાહરણ 1: ફક્ત અનોખા members' } },
    {
      type: 'p',
      text: {
        en: 'Adding "cricket" twice does not create a second copy.',
        gu: '"cricket" બે વાર ઉમેરવાથી બીજી નકલ બનતી નથી.',
      },
    },
    {
      type: 'code',
      code: `SADD hobbies "cricket" "music"
SADD hobbies "cricket"
SCARD hobbies
SISMEMBER hobbies "music"
SISMEMBER hobbies "chess"`,
      output: `(integer) 2
(integer) 0
(integer) 2
(integer) 1
(integer) 0`,
    },
    { type: 'h', text: { en: 'Example 2: One vote per person', gu: 'ઉદાહરણ 2: એક વ્યક્તિ, એક vote' } },
    {
      type: 'p',
      text: {
        en: 'The reply of `SADD` itself tells you whether the vote is new: `1` yes, `0` already voted.',
        gu: '`SADD` નો જવાબ જ કહી દે છે કે vote નવો છે કે નહીં: `1` હા, `0` પહેલેથી આપેલો.',
      },
    },
    {
      type: 'code',
      code: `SADD poll:1:voters "asha"
SADD poll:1:voters "ravi"
SADD poll:1:voters "asha"
SMISMEMBER poll:1:voters "asha" "meera" "ravi"
SREM poll:1:voters "ravi"
SCARD poll:1:voters`,
      output: `(integer) 1
(integer) 1
(integer) 0
1) (integer) 1
2) (integer) 0
3) (integer) 1
(integer) 1
(integer) 1`,
    },
    { type: 'h', text: { en: 'Example 3: Compare two classes', gu: 'ઉદાહરણ 3: બે classes ની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Roll numbers of students in the music class and the dance class. Small sets of whole numbers happen to print in sorted order, but your code should not depend on it.',
        gu: 'Music class અને dance class ના વિદ્યાર્થીઓના roll numbers. પૂર્ણ સંખ્યાના નાના sets ક્રમમાં છપાય છે, પણ તમારા code એ તેના પર આધાર ન રાખવો.',
      },
    },
    {
      type: 'code',
      code: `SADD class:music 1 2 3 4
SADD class:dance 3 4 5
SINTER class:music class:dance
SUNION class:music class:dance
SDIFF class:music class:dance
SDIFF class:dance class:music`,
      output: `(integer) 4
(integer) 3
1) "3"
2) "4"
1) "1"
2) "2"
3) "3"
4) "4"
5) "5"
1) "1"
2) "2"
1) "5"`,
    },
    { type: 'h', text: { en: 'Example 4: Count and store results', gu: 'ઉદાહરણ 4: ગણો અને પરિણામ સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'Find mutual friends. `SINTERCARD` needs the number of keys first. The stored result gets a short lifetime because it can be built again.',
        gu: 'Common મિત્રો શોધો. `SINTERCARD` માં પહેલાં keys ની સંખ્યા લખવી પડે. સાચવેલું પરિણામ ફરી બનાવી શકાય, એટલે તેને ટૂંકું આયુષ્ય આપો.',
      },
    },
    {
      type: 'code',
      code: `SADD friends:1 10 11 12
SADD friends:2 11 12 13
SINTERCARD 2 friends:1 friends:2
SINTERSTORE mutual:1:2 friends:1 friends:2
EXPIRE mutual:1:2 60
SMEMBERS mutual:1:2`,
      output: `(integer) 3
(integer) 3
(integer) 2
(integer) 2
(integer) 1
1) "11"
2) "12"`,
    },
    { type: 'h', text: { en: 'Example 5: Daily visitors and a lucky draw', gu: 'ઉદાહરણ 5: રોજના visitors અને lucky draw' } },
    {
      type: 'p',
      text: {
        en: 'Keep one set of visitors per day. Users who came on both days are returning users. `SPOP` then picks a random winner and removes them, so nobody wins twice. The winner is random, so no output is shown for this block.',
        gu: 'દરેક દિવસના visitors નો અલગ set રાખો. બંને દિવસે આવેલા users પાછા ફરેલા users છે. પછી `SPOP` random winner પસંદ કરીને તેને કાઢે છે, જેથી કોઈ બે વાર ન જીતે. Winner random હોવાથી આ block નું output બતાવ્યું નથી.',
      },
    },
    {
      type: 'code',
      code: `SADD visitors:2026-01-01 101 102 103
SADD visitors:2026-01-02 102 103 104
EXPIRE visitors:2026-01-01 604800
EXPIRE visitors:2026-01-02 604800

SINTERCARD 2 visitors:2026-01-01 visitors:2026-01-02
SUNIONSTORE draw visitors:2026-01-01 visitors:2026-01-02
SPOP draw
SCARD draw`,
    },
    {
      type: 'tip',
      text: {
        en: 'For counting millions of unique visitors where a tiny error is fine, Redis has **HyperLogLog** (`PFADD`, `PFCOUNT`), which uses very little memory.',
        gu: 'લાખો અનોખા visitors ગણવા હોય અને થોડી ભૂલ ચાલે, તો Redis માં **HyperLogLog** (`PFADD`, `PFCOUNT`) છે, જે બહુ ઓછી memory વાપરે છે.',
      },
    },
  ],
  questions: [],
};
