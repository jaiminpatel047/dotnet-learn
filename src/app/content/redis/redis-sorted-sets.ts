import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-sorted-sets',
  title: { en: 'Sorted sets', gu: 'Sorted sets' },
  summary: { en: 'Unique members kept in order of a score: perfect for leaderboards.', gu: 'Score ના ક્રમમાં રહેતા અનોખા members: leaderboard માટે ઉત્તમ.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **sorted set** (also called ZSET) holds unique members, and every member has a number called a **score**. Redis always keeps the members ordered by score, from low to high.',
        gu: '**Sorted set** (ZSET પણ કહે છે) માં અનોખા members હોય છે, અને દરેક member ની એક સંખ્યા હોય છે જેને **score** કહે છે. Redis members ને હંમેશા score પ્રમાણે નાનાથી મોટા ક્રમમાં રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Sorting a million players in a database every time someone opens the leaderboard is heavy. A sorted set is already sorted, so the top 10 or one player rank comes at once.',
        gu: 'કોઈ leaderboard ખોલે ત્યારે દર વખતે database માં દસ લાખ players ને sort કરવા ભારે પડે. Sorted set પહેલેથી sorted જ છે, એટલે top 10 કે એક player નો rank તરત મળે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is a cricket points table that rearranges itself the moment a team gets new points.',
        gu: 'આ cricket ના points table જેવું છે, જે કોઈ team ને નવા points મળતાં જ જાતે ફરી ગોઠવાઈ જાય છે.',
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
        [{ en: '`ZADD`', gu: '`ZADD`' }, { en: 'Add a member with a score, or update its score.', gu: 'Score સાથે member ઉમેરો અથવા score બદલો.' }],
        [{ en: '`ZINCRBY`', gu: '`ZINCRBY`' }, { en: 'Add to a score.', gu: 'Score માં ઉમેરો.' }],
        [{ en: '`ZSCORE` / `ZRANK` / `ZREVRANK`', gu: '`ZSCORE` / `ZRANK` / `ZREVRANK`' }, { en: 'Score, position from the lowest, position from the highest.', gu: 'Score, નીચેથી સ્થાન, ઉપરથી સ્થાન.' }],
        [{ en: '`ZRANGE`', gu: '`ZRANGE`' }, { en: 'Read a range by position or by score.', gu: 'સ્થાન કે score પ્રમાણે ભાગ વાંચો.' }],
        [{ en: '`ZCARD` / `ZCOUNT`', gu: '`ZCARD` / `ZCOUNT`' }, { en: 'Count all, or count inside a score range.', gu: 'બધા ગણો, અથવા score ના ગાળામાં ગણો.' }],
        [{ en: '`ZREM` / `ZREMRANGEBYSCORE`', gu: '`ZREM` / `ZREMRANGEBYSCORE`' }, { en: 'Remove members, or a whole score range.', gu: 'Members કાઢો, અથવા score નો આખો ગાળો.' }],
        [{ en: '`ZPOPMIN` / `ZPOPMAX`', gu: '`ZPOPMIN` / `ZPOPMAX`' }, { en: 'Take out the lowest / highest.', gu: 'સૌથી નાનો / મોટો બહાર કાઢો.' }],
      ],
    },
    { type: 'h', text: { en: 'How ZRANGE works', gu: 'ZRANGE કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`ZRANGE key 0 2` reads positions 0 to 2, lowest scores first. Add `WITHSCORES` to see scores.', gu: '`ZRANGE key 0 2` સ્થાન 0 થી 2 વાંચે છે, નાના score પહેલાં. Score જોવા `WITHSCORES` ઉમેરો.' },
        { en: '`REV` turns the order around: highest first.', gu: '`REV` ક્રમ ઉલટાવે છે: મોટા પહેલાં.' },
        { en: '`BYSCORE` reads by score instead of position. `(50` means "more than 50", `+inf` and `-inf` mean no limit.', gu: '`BYSCORE` સ્થાનને બદલે score પ્રમાણે વાંચે છે. `(50` એટલે "50 થી વધુ", `+inf` અને `-inf` એટલે કોઈ સીમા નહીં.' },
        { en: 'With `BYSCORE REV`, write the **bigger** score first.', gu: '`BYSCORE REV` માં **મોટો** score પહેલાં લખો.' },
        { en: 'Members with the same score are ordered alphabetically (byte by byte).', gu: 'સરખા score વાળા members મૂળાક્ષર (byte) ક્રમમાં ગોઠવાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Old commands such as `ZREVRANGE` and `ZRANGEBYSCORE` are deprecated. Use `ZRANGE` with `REV` and `BYSCORE`.',
        gu: '`ZREVRANGE` અને `ZRANGEBYSCORE` જેવા જૂના commands deprecated છે. `REV` અને `BYSCORE` સાથે `ZRANGE` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Leaderboards, top products, priority queues.', gu: 'Leaderboards, top products, priority queues.' },
        { en: 'Time-ordered things, using the Unix time as the score.', gu: 'સમય પ્રમાણેની વસ્તુઓ, Unix time ને score બનાવીને.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing the member before the score. The order is `ZADD key score member`.', gu: 'Score પહેલાં member લખવો. સાચો ક્રમ `ZADD key score member` છે.' },
        { en: 'Expecting ranks to start at 1. They start at 0.', gu: 'Rank 1 થી શરૂ થશે એમ માનવું. તે 0 થી શરૂ થાય છે.' },
        { en: 'Using `ZADD` when you meant to add points. `ZADD` **replaces** the score, `ZINCRBY` adds.', gu: 'Points ઉમેરવા હોય ત્યારે `ZADD` વાપરવો. `ZADD` score **બદલે** છે, `ZINCRBY` ઉમેરે છે.' },
        { en: 'Never trimming a time-based set, so it grows forever.', gu: 'સમય આધારિત set ને કદી ન કાપવો, એટલે તે કાયમ વધતો રહે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: First leaderboard', gu: 'ઉદાહરણ 1: પહેલું leaderboard' } },
    {
      type: 'p',
      text: {
        en: 'Add three players and read them from lowest to highest.',
        gu: 'ત્રણ players ઉમેરો અને તેમને નાના score થી મોટા ક્રમમાં વાંચો.',
      },
    },
    {
      type: 'code',
      code: `ZADD game 50 "Asha" 80 "Ravi" 65 "Meera"
ZCARD game
ZRANGE game 0 -1 WITHSCORES`,
      output: `(integer) 3
(integer) 3
1) "Asha"
2) "50"
3) "Meera"
4) "65"
5) "Ravi"
6) "80"`,
    },
    { type: 'h', text: { en: 'Example 2: Top players and one rank', gu: 'ઉદાહરણ 2: Top players અને એક rank' } },
    {
      type: 'p',
      text: {
        en: 'Asha wins a round. Then we ask for the top 2 and for her place counted from the top.',
        gu: 'Asha એક round જીતે છે. પછી top 2 અને ઉપરથી ગણતાં તેનું સ્થાન પૂછીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `ZADD quiz 50 "Asha" 80 "Ravi" 65 "Meera"
ZINCRBY quiz 20 "Asha"
ZRANGE quiz 0 1 REV WITHSCORES
ZREVRANK quiz "Asha"
ZSCORE quiz "Meera"`,
      output: `(integer) 3
"70"
1) "Ravi"
2) "80"
3) "Asha"
4) "70"
(integer) 1
"65"`,
    },
    {
      type: 'p',
      text: {
        en: 'Rank `1` means second place, so show `rank + 1` to people.',
        gu: 'Rank `1` એટલે બીજું સ્થાન, તેથી લોકોને `rank + 1` બતાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Ranges by score', gu: 'ઉદાહરણ 3: Score પ્રમાણે ગાળો' } },
    {
      type: 'p',
      text: {
        en: 'Find products in a price range. The price is the score.',
        gu: 'અમુક ભાવના ગાળાની products શોધો. ભાવ જ score છે.',
      },
    },
    {
      type: 'code',
      code: `ZADD prices 10 "pen" 45 "book" 120 "lamp" 300 "bag"
ZRANGE prices 40 150 BYSCORE
ZRANGE prices (45 +inf BYSCORE
ZRANGE prices +inf -inf BYSCORE REV LIMIT 0 2
ZCOUNT prices 0 100`,
      output: `(integer) 4
1) "book"
2) "lamp"
1) "lamp"
2) "bag"
1) "bag"
2) "lamp"
(integer) 2`,
    },
    { type: 'h', text: { en: 'Example 4: Update only a better score', gu: 'ઉદાહરણ 4: સારો score હોય તો જ બદલો' } },
    {
      type: 'p',
      text: {
        en: 'For a high-score table, `GT` accepts a new score only if it is bigger. `CH` makes the reply count changed members as well as new ones.',
        gu: 'High score table માં `GT` નવો score મોટો હોય તો જ સ્વીકારે છે. `CH` થી જવાબમાં નવા ઉપરાંત બદલાયેલા members પણ ગણાય છે.',
      },
    },
    {
      type: 'code',
      code: `ZADD highscore 500 "ravi"
ZADD highscore GT CH 300 "ravi"
ZADD highscore GT CH 900 "ravi"
ZSCORE highscore "ravi"
ZADD highscore NX 100 "ravi"
ZSCORE highscore "ravi"`,
      output: `(integer) 1
(integer) 0
(integer) 1
"900"
(integer) 0
"900"`,
    },
    { type: 'h', text: { en: 'Example 5: Who was active recently?', gu: 'ઉદાહરણ 5: તાજેતરમાં કોણ active હતું?' } },
    {
      type: 'p',
      text: {
        en: 'Store the Unix time of the last action as the score. Remove everyone older than the limit, then count who is left. The times here are small made-up numbers to keep it readable.',
        gu: 'છેલ્લી પ્રવૃત્તિનો Unix time score રૂપે સાચવો. Limit થી જૂના બધાને કાઢો, પછી બાકી રહેલા ગણો. સમજવામાં સરળતા માટે અહીં સમય નાની કાલ્પનિક સંખ્યા છે.',
      },
    },
    {
      type: 'code',
      code: `ZADD active 1000 "user:1" 1200 "user:2" 1500 "user:3"
ZADD active 1600 "user:1"
ZREMRANGEBYSCORE active -inf 1300
ZCARD active
ZRANGE active 0 -1 REV WITHSCORES`,
      output: `(integer) 3
(integer) 0
(integer) 1
(integer) 2
1) "user:1"
2) "1600"
3) "user:3"
4) "1500"`,
    },
    {
      type: 'list',
      items: [
        { en: 'The second `ZADD` returns `0` because `user:1` already existed; only its time changed.', gu: 'બીજો `ZADD` `0` આપે છે કારણ કે `user:1` પહેલેથી હતો; ફક્ત તેનો સમય બદલાયો.' },
        { en: 'In a real app the score is the current Unix time, and the limit is "now minus 300" for the last 5 minutes.', gu: 'સાચી app માં score હાલનો Unix time હોય છે, અને છેલ્લી 5 મિનિટ માટે limit "હમણાં ઓછા 300" હોય છે.' },
      ],
    },
  ],
  questions: [],
};
