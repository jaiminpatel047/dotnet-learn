import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-rate-limiting',
  title: { en: 'Rate Limiting', gu: 'Rate Limiting (વિનંતીની મર્યાદા)' },
  summary: { en: 'Control how many requests one caller can send in a given time, and choose the right algorithm for it.', gu: 'એક caller અમુક સમયમાં કેટલી requests મોકલી શકે તે નિયંત્રિત કરો અને તેના માટે યોગ્ય algorithm પસંદ કરો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Rate limiting** means allowing a caller only a fixed number of requests in a period of time, for example 100 requests per minute. Extra requests are rejected or made to wait.',
        gu: '**Rate limiting** એટલે caller ને અમુક સમયમાં નક્કી કરેલી સંખ્યામાં જ requests કરવા દેવી, જેમ કે એક minute માં 100. વધારાની requests નકારવામાં આવે છે અથવા રાહ જોવડાવવામાં આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'One buggy or greedy client cannot use all the server capacity.', gu: 'એક ખામીવાળો કે વધુ પડતો વાપરનાર client server ની બધી ક્ષમતા રોકી શકતો નથી.' },
        { en: 'Login and OTP pages are protected from password guessing.', gu: 'Login અને OTP pages password અનુમાન કરવાના પ્રયાસોથી બચે છે.' },
        { en: 'Cost stays under control when each request calls a paid service.', gu: 'દરેક request કોઈ paid service ને call કરતી હોય ત્યારે ખર્ચ કાબૂમાં રહે છે.' },
        { en: 'Paid plans can be sold, for example free users get less than premium users.', gu: 'Paid plans વેચી શકાય, જેમ કે free users ને premium users કરતાં ઓછી મર્યાદા.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A temple with a huge crowd lets only a few people in at a time. Nobody is banned, but everyone gets a turn and the place inside does not collapse.',
        gu: 'મોટી ભીડવાળા મંદિરમાં એક વખતે થોડા લોકોને જ અંદર જવા દે છે. કોઈ પર પ્રતિબંધ નથી, પણ દરેકનો વારો આવે છે અને અંદર અફરાતફરી થતી નથી.',
      },
    },
    { type: 'h', text: { en: 'The main algorithms', gu: 'મુખ્ય algorithms' } },
    {
      type: 'table',
      head: [
        { en: 'Algorithm', gu: 'Algorithm' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે છે' },
        { en: 'Trade-off', gu: 'ફાયદો-નુકસાન' },
      ],
      rows: [
        [{ en: 'Fixed window', gu: 'Fixed window' }, { en: 'One counter per time block.', gu: 'દરેક time block માટે એક counter.' }, { en: 'Very cheap, but allows double traffic at the block edge.', gu: 'બહુ સસ્તું, પણ block ની કિનારે બમણો traffic પસાર થાય છે.' }],
        [{ en: 'Sliding window log', gu: 'Sliding window log' }, { en: 'Store the time of every request.', gu: 'દરેક request નો સમય સાચવો.' }, { en: 'Exact, but uses more memory.', gu: 'ચોક્કસ, પણ વધુ memory વાપરે છે.' }],
        [{ en: 'Token bucket', gu: 'Token bucket' }, { en: 'Tokens refill steadily; each request takes one.', gu: 'Tokens સતત ભરાય છે; દરેક request એક token લે છે.' }, { en: 'Allows short bursts, very common.', gu: 'ટૂંકા ઉછાળા (burst) ચાલવા દે છે, બહુ પ્રચલિત.' }],
        [{ en: 'Leaky bucket', gu: 'Leaky bucket' }, { en: 'Requests queue and leave at a fixed speed.', gu: 'Requests queue માં રહે છે અને સરખી ઝડપે બહાર નીકળે છે.' }, { en: 'Smooth output, but adds waiting time.', gu: 'Output સરખું રહે છે, પણ રાહ જોવી પડે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Design questions to answer', gu: 'Design વખતે પૂછવાના પ્રશ્નો' } },
    {
      type: 'list',
      items: [
        { en: '**Who is limited?** A user id, an API key or an IP address. Many users can share one IP address.', gu: '**મર્યાદા કોની?** User id, API key કે IP address. ઘણા users એક જ IP address વાપરતા હોઈ શકે.' },
        { en: '**Where is it checked?** At the API gateway for general limits, inside the service for business limits.', gu: '**ક્યાં ચકાસવું?** સામાન્ય મર્યાદા API gateway પર, business મર્યાદા service ની અંદર.' },
        { en: '**Where is the counter kept?** With many servers it must be in a shared store such as Redis.', gu: '**Counter ક્યાં રાખવું?** ઘણા servers હોય તો Redis જેવા સહિયારા store માં રાખવું પડે.' },
        { en: '**What if the store is down?** Decide in advance: allow all requests or block them.', gu: '**Store બંધ હોય તો?** પહેલેથી નક્કી કરો: બધી requests જવા દેવી કે રોકવી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Keeping the counter in the memory of each server. With 4 servers the real limit becomes 4 times bigger.', gu: 'દરેક server ની memory માં counter રાખવું. 4 servers હોય તો અસલ મર્યાદા 4 ગણી થઈ જાય છે.' },
        { en: 'Returning `500` for a limited request. The correct status is `429 Too Many Requests`.', gu: 'મર્યાદા વટાવેલી request ને `500` આપવું. સાચો status `429 Too Many Requests` છે.' },
        { en: 'Not telling the client when to try again, so it retries at once and makes things worse.', gu: 'Client ને ફરી ક્યારે પ્રયાસ કરવો તે ન કહેવું, એટલે તે તરત ફરી મોકલે છે અને હાલત બગડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Fixed window counter', gu: 'ઉદાહરણ 1: Fixed window counter' } },
    {
      type: 'p',
      text: {
        en: 'The limit is 3 requests in each 10 second block. Time is passed as a number so the result is always the same.',
        gu: 'દરેક 10 second ના block માં 3 requests ની મર્યાદા છે. પરિણામ હંમેશા સરખું રહે તે માટે સમય number તરીકે આપ્યો છે.',
      },
    },
    {
      type: 'code',
      code: `int limit = 3;
int windowSeconds = 10;
int currentWindow = -1;
int count = 0;

foreach (int second in new[] { 1, 2, 8, 9, 10, 11, 12, 13 })
{
    int window = second / windowSeconds;
    if (window != currentWindow)
    {
        currentWindow = window;
        count = 0;
    }

    count++;
    string result = count <= limit ? "allowed" : "blocked";
    Console.WriteLine($"t={second}s window={window} {result}");
}`,
      output: `t=1s window=0 allowed
t=2s window=0 allowed
t=8s window=0 allowed
t=9s window=0 blocked
t=10s window=1 allowed
t=11s window=1 allowed
t=12s window=1 allowed
t=13s window=1 blocked`,
    },
    {
      type: 'p',
      text: {
        en: 'Look at seconds 8 to 12: four requests passed in only 4 seconds, although the limit is 3 per 10 seconds. This is the edge problem of a fixed window.',
        gu: 'Second 8 થી 12 જુઓ: મર્યાદા 10 second માં 3 ની છે, છતાં ફક્ત 4 second માં ચાર requests પસાર થઈ. આ fixed window ની કિનારીની સમસ્યા છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Sliding window log', gu: 'ઉદાહરણ 2: Sliding window log' } },
    {
      type: 'p',
      text: {
        en: 'We remember the time of each allowed request and always look back exactly 10 seconds.',
        gu: 'દરેક allowed request નો સમય યાદ રાખીએ છીએ અને હંમેશા બરાબર પાછલા 10 second જોઈએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `var log = new Queue<int>();
int limit = 3;

foreach (int second in new[] { 1, 2, 8, 9, 10, 11, 12, 13 })
{
    while (log.Count > 0 && second - log.Peek() >= 10)
    {
        log.Dequeue();
    }

    bool allowed = log.Count < limit;
    if (allowed)
    {
        log.Enqueue(second);
    }

    Console.WriteLine($"t={second}s {(allowed ? "allowed" : "blocked")}");
}`,
      output: `t=1s allowed
t=2s allowed
t=8s allowed
t=9s blocked
t=10s blocked
t=11s allowed
t=12s allowed
t=13s blocked`,
    },
    {
      type: 'p',
      text: {
        en: 'The edge problem is gone. The price is that we keep one entry per request, which is heavy when limits are large.',
        gu: 'કિનારીની સમસ્યા દૂર થઈ. કિંમત એ છે કે દરેક request માટે એક entry રાખવી પડે છે, જે મોટી મર્યાદામાં ભારે પડે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Token bucket', gu: 'ઉદાહરણ 3: Token bucket' } },
    {
      type: 'p',
      text: {
        en: 'The bucket holds 5 tokens and gets 1 new token every second. A quiet client saves tokens and can spend them in one burst.',
        gu: 'Bucket માં 5 tokens સમાય છે અને દર second 1 નવો token ઉમેરાય છે. શાંત client ના tokens ભેગા થાય છે અને તે એકસાથે વાપરી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `var bucket = new TokenBucket(capacity: 5, refillPerSecond: 1);

Send(second: 0, requests: 7);
Send(second: 3, requests: 4);
Send(second: 20, requests: 6);

void Send(int second, int requests)
{
    int allowed = 0;
    for (int i = 0; i < requests; i++)
    {
        if (bucket.TryTake(second))
        {
            allowed++;
        }
    }
    Console.WriteLine($"t={second}s sent={requests} allowed={allowed}");
}

class TokenBucket(int capacity, int refillPerSecond)
{
    private readonly int max = capacity;
    private int tokens = capacity;
    private int lastSecond = 0;

    public bool TryTake(int now)
    {
        tokens = Math.Min(max, tokens + (now - lastSecond) * refillPerSecond);
        lastSecond = now;

        if (tokens == 0)
        {
            return false;
        }

        tokens--;
        return true;
    }
}`,
      output: `t=0s sent=7 allowed=5
t=3s sent=4 allowed=3
t=20s sent=6 allowed=5`,
    },
    {
      type: 'p',
      text: {
        en: 'At second 20 the client was quiet for a long time, but it still got only 5. The capacity is the biggest possible burst, and the refill speed is the long-term rate.',
        gu: 'Second 20 પર client ઘણી વાર શાંત રહ્યો હતો, છતાં તેને ફક્ત 5 મળ્યા. Capacity એ સૌથી મોટો burst છે અને refill ની ઝડપ એ લાંબા ગાળાનો rate છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: What the client receives', gu: 'ઉદાહરણ 4: Client ને શું મળે છે' } },
    {
      type: 'p',
      text: {
        en: 'A good API says clearly that the limit was reached and when to come back. This is a sample exchange.',
        gu: 'સારી API સ્પષ્ટ કહે છે કે મર્યાદા પૂરી થઈ અને ક્યારે પાછા આવવું. આ નમૂનાનો સંવાદ છે.',
      },
    },
    {
      type: 'code',
      code: `GET /api/reports HTTP/1.1
Host: api.example.com
Authorization: Bearer <access-token>


HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/problem+json

{
  "title": "Too Many Requests",
  "status": 429,
  "detail": "Limit is 100 requests per minute. Try again in 30 seconds."
}`,
    },
    {
      type: 'list',
      items: [
        { en: '`Retry-After` gives the waiting time in seconds.', gu: '`Retry-After` રાહ જોવાનો સમય second માં આપે છે.' },
        { en: 'A good client waits and adds a small random delay, so that all clients do not return at the same moment.', gu: 'સારો client રાહ જુએ છે અને થોડો random વિલંબ ઉમેરે છે, જેથી બધા clients એક જ ક્ષણે પાછા ન આવે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: One shared counter in Redis', gu: 'ઉદાહરણ 5: Redis માં એક સહિયારું counter' } },
    {
      type: 'p',
      text: {
        en: 'When many app servers run, all of them increase the same key in Redis. The key holds the user and the current minute. These are sample commands and replies for the first request of a minute.',
        gu: 'ઘણા app servers ચાલતા હોય ત્યારે બધા Redis ની એક જ key વધારે છે. Key માં user અને ચાલુ minute હોય છે. આ minute ની પહેલી request ના નમૂનાના commands અને જવાબ છે.',
      },
    },
    {
      type: 'code',
      code: `> MULTI
OK
> INCR rate:user42:202612151030
QUEUED
> EXPIRE rate:user42:202612151030 60 NX
QUEUED
> EXEC
1) (integer) 1
2) (integer) 1

# App rule: if the INCR result is greater than 100, answer 429`,
    },
    {
      type: 'list',
      items: [
        { en: '`INCR` is atomic, so two servers can never read the same old number.', gu: '`INCR` atomic છે, એટલે બે servers કદી એક જ જૂનો આંકડો વાંચી શકતા નથી.' },
        { en: '`EXPIRE ... NX` (Redis 7 and later) sets the lifetime only once, so old keys clean themselves up.', gu: '`EXPIRE ... NX` (Redis 7 અને પછી) આયુષ્ય એક જ વાર set કરે છે, એટલે જૂની keys આપોઆપ સાફ થાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In an interview, start with token bucket, then say what you would key it on, where the state lives and what happens when that store fails.',
        gu: 'Interview માં token bucket થી શરૂ કરો, પછી કહો કે મર્યાદા કોના આધારે હશે, state ક્યાં રહેશે અને તે store બંધ પડે તો શું થશે.',
      },
    },
  ],
  questions: [],
};
