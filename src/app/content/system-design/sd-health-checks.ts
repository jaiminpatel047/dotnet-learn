import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-health-checks',
  title: { en: 'Heartbeats and Health Checks', gu: 'Heartbeats અને Health Checks' },
  summary: { en: 'Find out quickly which servers are alive and ready, so traffic goes only to healthy ones.', gu: 'કયા servers જીવંત અને તૈયાર છે તે ઝડપથી જાણો, જેથી traffic ફક્ત સ્વસ્થ servers પર જાય.' },
  difficulty: 'Medium',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **heartbeat** is a small "I am alive" message that a server sends again and again. A **health check** is the opposite direction: someone else asks the server "are you fine?".',
        gu: '**Heartbeat** એ server દ્વારા વારંવાર મોકલાતો "હું જીવંત છું" નો નાનો સંદેશ છે. **Health check** ઊલટી દિશામાં છે: બીજું કોઈ server ને પૂછે છે "તું બરાબર છે?".',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Servers crash, hang and lose their database. Without checks, the load balancer keeps sending users to a broken server and people discover the problem before you do.',
        gu: 'Servers બંધ પડે છે, અટકી જાય છે અને database થી જોડાણ ગુમાવે છે. Check ન હોય તો load balancer ખરાબ server પર users મોકલ્યા કરે છે અને તમારા પહેલાં લોકોને સમસ્યા ખબર પડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A night watchman who must blow his whistle every few minutes sends a heartbeat. A teacher calling the roll and waiting for "present" does a health check.',
        gu: 'દર થોડી minute એ સીટી વગાડતો રાતનો ચોકીદાર heartbeat મોકલે છે. હાજરી પૂરતા શિક્ષક "હાજર" ની રાહ જુએ એ health check છે.',
      },
    },
    { type: 'h', text: { en: 'Two different questions', gu: 'બે અલગ પ્રશ્નો' } },
    {
      type: 'table',
      head: [
        { en: 'Check', gu: 'Check' },
        { en: 'Question', gu: 'પ્રશ્ન' },
        { en: 'If it fails', gu: 'નિષ્ફળ જાય તો' },
      ],
      rows: [
        [{ en: 'Liveness', gu: 'Liveness' }, { en: 'Is the process working at all?', gu: 'Process ચાલે છે કે નહીં?' }, { en: 'Restart it.', gu: 'તેને restart કરો.' }],
        [{ en: 'Readiness', gu: 'Readiness' }, { en: 'Can it serve requests right now?', gu: 'અત્યારે requests સંભાળી શકે છે?' }, { en: 'Stop sending traffic, but do not restart.', gu: 'Traffic મોકલવો બંધ કરો, પણ restart નહીં.' }],
        [{ en: 'Startup', gu: 'Startup' }, { en: 'Has it finished starting?', gu: 'શરૂ થવાનું પૂરું થયું?' }, { en: 'Wait before running the other checks.', gu: 'બીજા checks પહેલાં રાહ જુઓ.' }],
      ],
    },
    { type: 'h', text: { en: 'Choosing the timing', gu: 'સમય કેવી રીતે નક્કી કરવો' } },
    {
      type: 'list',
      items: [
        { en: '**Interval**: how often to check. **Timeout**: how long to wait for one answer.', gu: '**Interval**: કેટલી વારે તપાસવું. **Timeout**: એક જવાબ માટે કેટલી રાહ જોવી.' },
        { en: '**Failure threshold**: how many failures in a row before we act.', gu: '**Failure threshold**: પગલું લેતાં પહેલાં સતત કેટલી નિષ્ફળતા.' },
        { en: 'Short values detect problems fast but raise false alarms. A slow network is not the same as a dead server.', gu: 'ટૂંકી values સમસ્યા ઝડપથી પકડે છે પણ ખોટા alarm વધારે છે. ધીમું network એટલે બંધ server એમ નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Checking the database in **liveness**. When the database is down, every app restarts again and again for nothing.', gu: '**Liveness** માં database તપાસવું. Database બંધ હોય ત્યારે દરેક app કારણ વગર વારંવાર restart થાય છે.' },
        { en: 'A health endpoint that always returns `200`, even when the app cannot do its work.', gu: 'App કામ ન કરી શકે તો પણ હંમેશા `200` આપતો health endpoint.' },
        { en: 'Showing connection strings or error details in a public health response.', gu: 'Public health response માં connection strings કે error ની વિગત બતાવવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A health request', gu: 'ઉદાહરણ 1: Health request' } },
    {
      type: 'p',
      text: {
        en: 'The checker mainly looks at the status code. These are sample replies.',
        gu: 'Checker મુખ્યત્વે status code જુએ છે. આ નમૂનાના જવાબ છે.',
      },
    },
    {
      type: 'code',
      code: `GET /health/ready HTTP/1.1
Host: 10.0.0.21:8080

# healthy server
HTTP/1.1 200 OK
Content-Type: text/plain

Healthy

# same server while its database is unreachable
HTTP/1.1 503 Service Unavailable
Content-Type: text/plain

Unhealthy`,
    },
    { type: 'h', text: { en: 'Example 2: A heartbeat monitor', gu: 'ઉદાહરણ 2: Heartbeat monitor' } },
    {
      type: 'p',
      text: {
        en: 'Workers report every 5 seconds. A worker that is silent for more than 15 seconds is marked as dead. Time is a number here so that the output never changes.',
        gu: 'Workers દર 5 second એ જાણ કરે છે. 15 second થી વધુ શાંત રહે તે worker ને dead ગણીએ છીએ. Output ન બદલાય તે માટે અહીં સમય number છે.',
      },
    },
    {
      type: 'code',
      code: `var lastBeat = new SortedDictionary<string, int>
{
    ["worker-a"] = 0,
    ["worker-b"] = 0,
};

for (int now = 5; now <= 30; now += 5)
{
    lastBeat["worker-a"] = now;
    if (now <= 10)
    {
        lastBeat["worker-b"] = now;
    }

    var dead = lastBeat.Where(w => now - w.Value > 15).Select(w => w.Key).ToList();
    string status = dead.Count == 0 ? "all alive" : $"dead: {string.Join(", ", dead)}";
    Console.WriteLine($"t={now}s {status}");
}`,
      output: `t=5s all alive
t=10s all alive
t=15s all alive
t=20s all alive
t=25s all alive
t=30s dead: worker-b`,
    },
    {
      type: 'p',
      text: {
        en: '`worker-b` stopped after second 10, and it was noticed only at second 30. The timeout decides this delay.',
        gu: '`worker-b` second 10 પછી બંધ થયો, પણ ખબર second 30 પર પડી. આ વિલંબ timeout પરથી નક્કી થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Live and ready in ASP.NET Core', gu: 'ઉદાહરણ 3: ASP.NET Core માં live અને ready' } },
    {
      type: 'p',
      text: {
        en: 'Two endpoints: `/health/live` runs no checks, and `/health/ready` runs only the checks tagged `ready`.',
        gu: 'બે endpoints: `/health/live` કોઈ check ચલાવતું નથી અને `/health/ready` ફક્ત `ready` tag વાળા checks ચલાવે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHealthChecks()
    .AddCheck("storage", () =>
        Directory.Exists("data")
            ? HealthCheckResult.Healthy()
            : HealthCheckResult.Unhealthy("data folder is missing"),
        tags: ["ready"]);

var app = builder.Build();

app.MapHealthChecks("/health/live", new HealthCheckOptions
{
    Predicate = _ => false
});

app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("ready")
});

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 4: Health check in Docker Compose', gu: 'ઉદાહરણ 4: Docker Compose માં health check' } },
    {
      type: 'p',
      text: {
        en: 'The worker starts only after Redis answers `PING`. The test command must exist inside that image.',
        gu: 'Redis `PING` નો જવાબ આપે પછી જ worker શરૂ થાય છે. Test command તે image ની અંદર હોવો જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `services:
  redis:
    image: redis:8
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 3s
      retries: 3
      start_period: 5s

  worker:
    image: example.com/shop/worker:1.0
    depends_on:
      redis:
        condition: service_healthy`,
    },
    { type: 'h', text: { en: 'Example 5: Kubernetes probes', gu: 'ઉદાહરણ 5: Kubernetes probes' } },
    {
      type: 'p',
      text: {
        en: 'Kubernetes uses all three checks. This is a part of a container definition that calls the endpoints from Example 3.',
        gu: 'Kubernetes ત્રણેય checks વાપરે છે. આ container ની વ્યાખ્યાનો ભાગ છે, જે ઉદાહરણ 3 ના endpoints ને call કરે છે.',
      },
    },
    {
      type: 'code',
      code: `containers:
  - name: api
    image: example.com/shop/api:1.0
    startupProbe:
      httpGet: { path: /health/live, port: 8080 }
      periodSeconds: 2
      failureThreshold: 30
    livenessProbe:
      httpGet: { path: /health/live, port: 8080 }
      periodSeconds: 10
      failureThreshold: 3
    readinessProbe:
      httpGet: { path: /health/ready, port: 8080 }
      periodSeconds: 5
      timeoutSeconds: 2`,
    },
    {
      type: 'list',
      items: [
        { en: 'The startup probe allows up to 60 seconds (30 tries, 2 seconds apart) to start.', gu: 'Startup probe શરૂ થવા માટે 60 second સુધી (30 પ્રયાસ, 2 second ના અંતરે) આપે છે.' },
        { en: 'A failed readiness probe removes the pod from the Service, without restarting it.', gu: 'Readiness probe નિષ્ફળ જાય તો pod restart થયા વગર Service માંથી નીકળી જાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Keep liveness simple and cheap. Put dependency checks in readiness.',
        gu: 'Liveness સાદું અને સસ્તું રાખો. Dependency ના checks readiness માં મૂકો.',
      },
    },
  ],
  questions: [],
};
