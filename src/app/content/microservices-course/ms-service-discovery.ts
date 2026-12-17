import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-service-discovery',
  title: { en: 'Service Discovery', gu: 'Service Discovery' },
  summary: { en: 'Let services find each other by name, even when their addresses keep changing.', gu: 'Addresses બદલાતા રહે તો પણ services એકબીજાને નામથી શોધે.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: '**Service discovery** answers one question: "Where is the service called `catalog` right now?" The caller uses a **name**, and something else turns that name into a real address.', gu: '**Service discovery** એક પ્રશ્નનો જવાબ આપે છે: "`catalog` નામની service અત્યારે ક્યાં છે?" Caller **નામ** વાપરે છે, અને બીજું કોઈ તે નામને સાચા address માં ફેરવે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'Containers restart and get new IP addresses. A service may run as three copies today and ten tomorrow. Addresses written by hand in code or settings quickly become wrong.', gu: 'Containers restart થાય એટલે નવા IP address મળે. આજે service ની ત્રણ copies હોય અને કાલે દસ. કોડ કે settings માં હાથથી લખેલા addresses જલદી ખોટા પડે છે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'You call a friend by name from your phone contacts. You do not remember the number. If the friend changes it, only the contact entry is updated.', gu: 'તમે phone contacts માંથી મિત્રને નામથી call કરો છો. Number યાદ રાખતા નથી. મિત્ર number બદલે તો ફક્ત contact update થાય.' } },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    { type: 'list', items: [
      { en: 'A **service registry** keeps the list of running instances.', gu: '**Service registry** ચાલુ instances ની યાદી રાખે છે.' },
      { en: 'Each instance is added when it starts and removed when it stops or fails a health check.', gu: 'દરેક instance શરૂ થાય ત્યારે ઉમેરાય છે અને બંધ થાય કે health check માં fail થાય ત્યારે દૂર થાય છે.' },
      { en: 'The caller, or a proxy, asks the registry and picks one healthy instance.', gu: 'Caller અથવા proxy registry ને પૂછે છે અને એક તંદુરસ્ત instance પસંદ કરે છે.' },
    ] },
    {
      type: 'table',
      head: [{ en: 'Style', gu: 'રીત' }, { en: 'Who picks the instance', gu: 'Instance કોણ પસંદ કરે' }, { en: 'Examples', gu: 'ઉદાહરણો' }],
      rows: [
        [{ en: 'Client-side', gu: 'Client-side' }, { en: 'The calling service', gu: 'Call કરનાર service' }, { en: 'Consul with a client library', gu: 'Client library સાથે Consul' }],
        [{ en: 'Server-side', gu: 'Server-side' }, { en: 'A load balancer or the platform', gu: 'Load balancer કે platform' }, { en: 'Kubernetes Service', gu: 'Kubernetes Service' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    { type: 'p', text: { en: 'If you run on Kubernetes or Docker Compose, the built-in DNS names are usually enough. Add a separate registry only when your services run in places that the platform does not cover.', gu: 'Kubernetes કે Docker Compose પર ચલાવો તો built-in DNS નામ સામાન્ય રીતે પૂરતાં છે. Platform ની બહાર services ચાલતી હોય ત્યારે જ અલગ registry ઉમેરો.' } },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Writing IP addresses in code.', gu: 'કોડમાં IP address લખવા.' },
      { en: 'Keeping dead instances in the list because there is no health check.', gu: 'Health check ન હોવાથી બંધ instances યાદીમાં રહેવા.' },
      { en: 'Caching a resolved address forever.', gu: 'મળેલું address કાયમ માટે cache કરવું.' },
    ] },
    { type: 'h', text: { en: 'Example 1: Names in configuration', gu: 'ઉદાહરણ 1: Configuration માં નામ' } },
    { type: 'p', text: { en: 'The first step: code asks for `catalog`, and the addresses live in `appsettings.json`. These are private-range sample addresses.', gu: 'પહેલું પગલું: કોડ `catalog` માગે છે, અને addresses `appsettings.json` માં રહે છે. આ private range ના sample addresses છે.' } },
    { type: 'code', code: `{
  "Services": {
    "catalog": {
      "http": [ "10.0.1.11:8080", "10.0.1.12:8080" ]
    }
  }
}` },
    { type: 'h', text: { en: 'Example 2: A tiny registry', gu: 'ઉદાહરણ 2: નાની registry' } },
    { type: 'p', text: { en: 'This program shows the idea: register, resolve in **round robin** order, and remove.', gu: 'આ program વિચાર બતાવે છે: register કરો, **round robin** ક્રમમાં શોધો અને દૂર કરો.' } },
    { type: 'code', code: `var registry = new Registry();
registry.Register("catalog", "10.0.1.11:8080");
registry.Register("catalog", "10.0.1.12:8080");

for (var i = 0; i < 3; i++)
{
    Console.WriteLine(registry.Resolve("catalog"));
}

registry.Remove("catalog", "10.0.1.11:8080");
Console.WriteLine($"After removal: {registry.Resolve("catalog")}");

class Registry
{
    private readonly Dictionary<string, List<string>> services = new();
    private int next;

    public void Register(string name, string address)
    {
        if (!services.ContainsKey(name))
        {
            services[name] = new List<string>();
        }

        services[name].Add(address);
    }

    public void Remove(string name, string address) => services[name].Remove(address);

    public string Resolve(string name)
    {
        var instances = services[name];
        return instances[next++ % instances.Count];
    }
}`, output: `10.0.1.11:8080
10.0.1.12:8080
10.0.1.11:8080
After removal: 10.0.1.12:8080` },
    { type: 'h', text: { en: 'Example 3: .NET service discovery', gu: 'ઉદાહરણ 3: .NET service discovery' } },
    { type: 'p', text: { en: 'With the `Microsoft.Extensions.ServiceDiscovery` package, `HttpClient` understands a service name. It reads the `Services` section from Example 1.', gu: '`Microsoft.Extensions.ServiceDiscovery` package સાથે `HttpClient` service નું નામ સમજે છે. તે Example 1 નો `Services` section વાંચે છે.' } },
    { type: 'code', code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddServiceDiscovery();
builder.Services.AddHttpClient("catalog", client =>
    {
        client.BaseAddress = new Uri("http://catalog");
    })
    .AddServiceDiscovery();

var app = builder.Build();

app.MapGet("/items", async (IHttpClientFactory factory) =>
    await factory.CreateClient("catalog").GetStringAsync("/items"));

app.Run();` },
    { type: 'h', text: { en: 'Example 4: A health check endpoint', gu: 'ઉદાહરણ 4: Health check endpoint' } },
    { type: 'p', text: { en: 'A registry or platform needs to know if an instance is fit to receive traffic. **Live** means the process runs. **Ready** means it can serve requests.', gu: 'Instance traffic લઈ શકે છે કે નહીં તે registry કે platform ને જાણવું પડે. **Live** એટલે process ચાલે છે. **Ready** એટલે requests સંભાળી શકે છે.' } },
    { type: 'code', code: `using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHealthChecks()
    .AddCheck("stock-file", () =>
        File.Exists("stock.json")
            ? HealthCheckResult.Healthy()
            : HealthCheckResult.Unhealthy("stock.json is missing"),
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

app.Run();` },
    { type: 'h', text: { en: 'Example 5: Discovery in Kubernetes', gu: 'ઉદાહરણ 5: Kubernetes માં discovery' } },
    { type: 'p', text: { en: 'A **Service** gives a stable name to all pods with the label `app: catalog`. Callers simply use `http://catalog`.', gu: '**Service** `app: catalog` label વાળા બધા pods ને એક સ્થિર નામ આપે છે. Callers ફક્ત `http://catalog` વાપરે છે.' } },
    { type: 'code', code: `apiVersion: v1
kind: Service
metadata:
  name: catalog
spec:
  selector:
    app: catalog
  ports:
    - port: 80
      targetPort: 8080` },
    { type: 'p', text: { en: 'Only pods that pass their **readiness probe** receive traffic from this name.', gu: '**Readiness probe** પાસ કરનાર pods ને જ આ નામ પરથી traffic મળે છે.' } },
    { type: 'tip', text: { en: 'Keep the name in code and the address in configuration or the platform. Then the same code runs on your laptop and in production.', gu: 'કોડમાં નામ રાખો અને address configuration કે platform માં. પછી એ જ કોડ તમારા laptop અને production બંનેમાં ચાલે.' } },
  ],
  questions: [],
};
