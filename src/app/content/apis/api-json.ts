import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-json',
  title: { en: 'JSON', gu: 'JSON' },
  summary: { en: 'The simple text format most APIs use to send data.', gu: 'મોટાભાગનાં API data મોકલવા વાપરે છે તે સાદો text format.' },
  difficulty: 'Easy',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**JSON** (JavaScript Object Notation) is text that describes data. It came from JavaScript but every major language can read and write it.',
        gu: '**JSON** (JavaScript Object Notation) એ data નું વર્ણન કરતું text છે. તે JavaScript માંથી આવ્યું છે, પણ દરેક મુખ્ય language તેને વાંચી અને લખી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A C# server and a JavaScript website keep objects differently in memory. They need a shared format to exchange. JSON is short and easy for people to read.',
        gu: 'C# server અને JavaScript website memory માં object અલગ રીતે રાખે છે. આપ-લે માટે સહિયારો format જોઈએ. JSON ટૂંકું છે અને માણસ સહેલાઈથી વાંચી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A printed form with labels such as "Name" and "Age" can be understood by any office. JSON is that form: every value has a label.',
        gu: '"નામ" અને "ઉંમર" જેવા label વાળું form કોઈ પણ office સમજી શકે. JSON એ form છે: દરેક value ને label હોય છે.',
      },
    },
    { type: 'h', text: { en: 'The building blocks', gu: 'બંધારણના ભાગો' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Object', gu: 'Object' }, { en: '`{ "id": 1 }`', gu: '`{ "id": 1 }`' }],
        [{ en: 'Array', gu: 'Array' }, { en: '`[1, 2, 3]`', gu: '`[1, 2, 3]`' }],
        [{ en: 'String', gu: 'String' }, { en: '`"Asha"` (double quotes only)', gu: '`"Asha"` (ફક્ત double quotes)' }],
        [{ en: 'Number', gu: 'Number' }, { en: '`42` or `3.5`', gu: '`42` કે `3.5`' }],
        [{ en: 'Boolean', gu: 'Boolean' }, { en: '`true` or `false`', gu: '`true` કે `false`' }],
        [{ en: 'Null', gu: 'Null' }, { en: '`null` means no value', gu: '`null` એટલે કોઈ value નથી' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'JSON has no date type. Dates are usually sent as strings in ISO 8601 form, such as `"2026-12-15T10:30:00Z"`.',
        gu: 'JSON માં date type નથી. Date સામાન્ય રીતે ISO 8601 રૂપે string તરીકે મોકલાય છે, જેમ કે `"2026-12-15T10:30:00Z"`.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A trailing comma after the last item, or using single quotes. Both are invalid.', gu: 'છેલ્લી item પછી comma, કે single quotes વાપરવા. બંને અમાન્ય છે.' },
        { en: 'Adding comments. Standard JSON does not allow them.', gu: 'Comment ઉમેરવી. Standard JSON તેની છૂટ આપતું નથી.' },
        { en: 'Name mismatch: `Name` in C# and `name` in JSON. Check the naming policy.', gu: 'નામ ન મળવાં: C# માં `Name` અને JSON માં `name`. Naming policy તપાસો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A JSON document', gu: 'ઉદાહરણ 1: JSON document' } },
    {
      type: 'p',
      text: {
        en: 'One order with a nested object and an array.',
        gu: 'અંદર object અને array વાળો એક order.',
      },
    },
    {
      type: 'code',
      code: `{
  "id": 101,
  "paid": false,
  "coupon": null,
  "customer": { "name": "Asha", "city": "Surat" },
  "items": [
    { "title": "Pen", "quantity": 3, "price": 10 },
    { "title": "Notebook", "quantity": 1, "price": 45.5 }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 2: C# object to JSON', gu: 'ઉદાહરણ 2: C# object થી JSON' } },
    {
      type: 'p',
      text: {
        en: 'This is called **serialization**. `JsonSerializerOptions.Web` uses camelCase names, as web APIs usually do.',
        gu: 'આને **serialization** કહે છે. `JsonSerializerOptions.Web` camelCase નામ વાપરે છે, જેમ web API સામાન્ય રીતે કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

var student = new Student("Asha", 20, new[] { "Maths", "Physics" });

Console.WriteLine(JsonSerializer.Serialize(student));
Console.WriteLine(JsonSerializer.Serialize(student, JsonSerializerOptions.Web));

record Student(string Name, int Age, string[] Subjects);`,
      output: `{"Name":"Asha","Age":20,"Subjects":["Maths","Physics"]}
{"name":"Asha","age":20,"subjects":["Maths","Physics"]}`,
    },
    { type: 'h', text: { en: 'Example 3: JSON to C# object', gu: 'ઉદાહરણ 3: JSON થી C# object' } },
    {
      type: 'p',
      text: {
        en: 'This is **deserialization**. Bad text throws `JsonException`, so handle it.',
        gu: 'આ **deserialization** છે. ખોટું text `JsonException` આપે છે, એટલે તેને સંભાળો.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

string good = """{"name":"Ravi","age":22}""";
string bad = """{"name":"Ravi",""";

var student = JsonSerializer.Deserialize<Student>(good, JsonSerializerOptions.Web);
Console.WriteLine($"{student!.Name} is {student.Age}");

try
{
    JsonSerializer.Deserialize<Student>(bad, JsonSerializerOptions.Web);
}
catch (JsonException)
{
    Console.WriteLine("Invalid JSON");
}

record Student(string Name, int Age);`,
      output: `Ravi is 22
Invalid JSON`,
    },
    { type: 'h', text: { en: 'Example 4: Read without a class', gu: 'ઉદાહરણ 4: Class વગર વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`JsonDocument` lets you walk the data when you need only a few fields.',
        gu: 'થોડાં જ fields જોઈતાં હોય ત્યારે `JsonDocument` થી data માં ફરી શકાય.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

string json = """
    {"id":101,"items":[{"title":"Pen","quantity":3,"price":10},
                       {"title":"Notebook","quantity":1,"price":45}]}
    """;

using var document = JsonDocument.Parse(json);
int total = 0;

foreach (var item in document.RootElement.GetProperty("items").EnumerateArray())
{
    int quantity = item.GetProperty("quantity").GetInt32();
    int price = item.GetProperty("price").GetInt32();

    Console.WriteLine($"{item.GetProperty("title").GetString()}: {quantity * price}");
    total += quantity * price;
}

Console.WriteLine($"Total: {total}");`,
      output: `Pen: 30
Notebook: 45
Total: 75`,
    },
    { type: 'h', text: { en: 'Example 5: JSON settings in ASP.NET Core', gu: 'ઉદાહરણ 5: ASP.NET Core માં JSON settings' } },
    {
      type: 'p',
      text: {
        en: 'Set the rules once for the whole API: hide null fields and write enum values as words.',
        gu: 'આખા API માટે નિયમ એક જ વાર મૂકો: null fields છુપાવો અને enum ની value શબ્દમાં લખો.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull;
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

var app = builder.Build();

app.MapGet("/orders/{id:int}", (int id) => new Order(id, OrderStatus.Paid, null));

app.Run();

enum OrderStatus { Pending, Paid }

record Order(int Id, OrderStatus Status, string? Coupon);`,
    },
    {
      type: 'p',
      text: {
        en: 'With these settings the response for order 5 has `id` and `status` (as `"Paid"`), and no `coupon`. These options are for minimal APIs; controllers use `AddControllers().AddJsonOptions(...)`.',
        gu: 'આ settings સાથે order 5 ના response માં `id` અને `status` (`"Paid"` તરીકે) હોય છે, અને `coupon` નથી હોતું. આ options minimal API માટે છે; controllers માં `AddControllers().AddJsonOptions(...)` વપરાય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'For money, use `decimal` in C#, not `double`.',
        gu: 'પૈસા માટે C# માં `double` નહીં, `decimal` વાપરો.',
      },
    },
  ],
  questions: [],
};
