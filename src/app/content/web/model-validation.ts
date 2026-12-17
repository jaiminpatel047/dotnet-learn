import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'model-validation',
  title: { en: 'Model validation', gu: 'Model validation' },
  summary: {
    en: 'Check the data before you trust it.',
    gu: 'Data પર ભરોસો કરતા પહેલાં તેને ચકાસો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**Validation** means checking that the incoming data is correct. Never trust data that comes from outside.',
        gu: '**Validation** એટલે આવેલો data સાચો છે કે નહીં તે ચકાસવું. બહારથી આવતા data પર ક્યારેય આંધળો ભરોસો ન કરો.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'People make typing mistakes, apps have bugs, and some people send bad data on purpose. Without checks you get empty names, an age of 500, or an error deep inside the database. Checking at the door gives a clear message and keeps the data clean.',
        gu: 'લોકો લખવામાં ભૂલ કરે, app માં bug હોય અને કેટલાક જાણીજોઈને ખરાબ data મોકલે. ચકાસણી વગર ખાલી નામ, 500 વર્ષની ઉંમર અથવા database ની અંદર ઊંડે error આવે. દરવાજે જ ચકાસવાથી સ્પષ્ટ message મળે અને data ચોખ્ખો રહે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'When you fill an exam form, the clerk checks that your name is written and your age is sensible before accepting it.',
        gu: 'પરીક્ષાનું form ભરો ત્યારે clerk સ્વીકારતા પહેલાં જુએ છે કે નામ લખ્યું છે અને ઉંમર બરાબર છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'કેવી રીતે કામ કરે, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'Write a request class and put rules on its properties with **attributes**.', gu: 'Request class લખો અને તેની properties પર **attributes** વડે નિયમ મૂકો.' },
        { en: 'The request JSON is turned into an object of that class.', gu: 'Request નું JSON તે class ના object માં ફેરવાય છે.' },
        { en: 'The rules are checked.', gu: 'નિયમ ચકાસાય છે.' },
        { en: 'If any rule fails, the API answers `400` with a list of errors. Otherwise your code runs.', gu: 'કોઈ નિયમ તૂટે તો API errors ની list સાથે `400` આપે. નહીંતર તમારો કોડ ચાલે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Attribute', gu: 'Attribute' },
        { en: 'Rule', gu: 'નિયમ' },
      ],
      rows: [
        [{ en: '[Required]', gu: '[Required]' }, { en: 'Must not be missing or empty', gu: 'ખૂટવું કે ખાલી ન હોવું જોઈએ' }],
        [{ en: '[StringLength]', gu: '[StringLength]' }, { en: 'Minimum and maximum number of letters', gu: 'અક્ષરોની ઓછામાં ઓછી અને વધુમાં વધુ સંખ્યા' }],
        [{ en: '[Range]', gu: '[Range]' }, { en: 'A number between two limits', gu: 'બે હદ વચ્ચેની સંખ્યા' }],
        [{ en: '[EmailAddress]', gu: '[EmailAddress]' }, { en: 'Looks like an email', gu: 'Email જેવું દેખાય' }],
        [{ en: '[RegularExpression]', gu: '[RegularExpression]' }, { en: 'Matches a text pattern', gu: 'લખાણની pattern સાથે મળે' }],
        [{ en: '[Compare]', gu: '[Compare]' }, { en: 'Same as another property', gu: 'બીજી property જેવું જ હોય' }],
      ],
    },
    { type: 'h', text: { en: 'Where validation runs', gu: 'Validation ક્યાં ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'In a controller with `[ApiController]`, wrong data gets a **400** response automatically. Your action does not even run. From .NET 10, Minimal APIs can also check these attributes. You only switch it on with `builder.Services.AddValidation()`.',
        gu: '`[ApiController]` વાળા controller માં ખોટા data ને આપમેળે **400** response મળે છે. તમારી action ચાલતી પણ નથી. .NET 10 થી Minimal API પણ આ attributes ચકાસી શકે છે. તમારે ફક્ત `builder.Services.AddValidation()` થી તેને ચાલુ કરવાનું છે.',
      },
    },
    { type: 'h', text: { en: 'Which kind of check goes where?', gu: 'કઈ ચકાસણી ક્યાં?' } },
    {
      type: 'p',
      text: {
        en: 'Use attributes for the **shape** of the data: required, length, range. Use `IValidatableObject` or your own attribute for rules across fields. Rules that need the database, such as "this email is already used", belong in a **service**.',
        gu: 'Data ના **આકાર** માટે attributes વાપરો: required, length, range. એકથી વધુ fields ના નિયમ માટે `IValidatableObject` અથવા પોતાનું attribute વાપરો. "આ email પહેલેથી વપરાયેલું છે" જેવા database વાળા નિયમ **service** માં રાખો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'For many complex rules, teams often use the **FluentValidation** library. Checking on the screen is good for the user, but the server must always check again.',
        gu: 'ઘણા અટપટા નિયમ હોય ત્યારે **FluentValidation** library ઘણી વપરાય છે. Screen પર ચકાસવું user માટે સારું, પણ server એ હંમેશા ફરી ચકાસવું જ પડે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '`[Required]` on a plain `int` does nothing useful, because a missing number becomes `0`. Use `int?` or `[Range]`.', gu: 'સાદા `int` પર `[Required]` ખાસ કામનું નથી, કારણ કે ખૂટતી સંખ્યા `0` બને છે. `int?` અથવા `[Range]` વાપરો.' },
        { en: 'Calling `Validator.TryValidateObject` without the last argument `true`. Then only `[Required]` is checked.', gu: '`Validator.TryValidateObject` માં છેલ્લો argument `true` ન આપવો. તો ફક્ત `[Required]` જ ચકાસાય.' },
        { en: 'Using the database entity as the request class. A user could set fields that must stay hidden.', gu: 'Database entity ને જ request class બનાવવી. User છુપા રહેવા જોઈએ એવા fields set કરી શકે.' },
        { en: 'Error messages that do not say what to fix.', gu: 'શું સુધારવું તે ન કહેતા error messages.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The first three examples run the rules directly in a console program, so you can see them clearly. The last two use them in an API.',
        gu: 'પહેલાં ત્રણ ઉદાહરણ નિયમોને સીધા console program માં ચલાવે છે, જેથી સ્પષ્ટ દેખાય. છેલ્લાં બે તેમને API માં વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: One required field', gu: 'ઉદાહરણ 1: એક ફરજિયાત field' } },
    {
      type: 'p',
      text: {
        en: 'An empty name breaks the `[Required]` rule.',
        gu: 'ખાલી નામ `[Required]` નિયમ તોડે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.ComponentModel.DataAnnotations;

var student = new Student { Name = "" };
var errors = new List<ValidationResult>();

bool valid = Validator.TryValidateObject(student, new ValidationContext(student), errors, true);

Console.WriteLine($"Valid: {valid}");

foreach (var error in errors)
{
    Console.WriteLine(error.ErrorMessage);
}

public class Student
{
    [Required]
    public string Name { get; set; } = "";
}`,
      output: `Valid: False
The Name field is required.`,
    },
    {
      type: 'p',
      text: {
        en: '`Validator` reads the attributes and fills the `errors` list. ASP.NET Core does the same kind of check for you.',
        gu: '`Validator` attributes વાંચીને `errors` list ભરે છે. ASP.NET Core તમારા માટે આવી જ ચકાસણી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Several rules and your messages', gu: 'ઉદાહરણ 2: ઘણા નિયમ અને તમારા messages' } },
    {
      type: 'p',
      text: {
        en: 'All broken rules are reported together, so the user can fix everything in one go.',
        gu: 'તૂટેલા બધા નિયમ એકસાથે કહેવાય છે, જેથી user એક જ વારમાં બધું સુધારી શકે.',
      },
    },
    {
      type: 'code',
      code: `using System.ComponentModel.DataAnnotations;

var student = new Student { Name = "A", Age = 40, ParentEmail = "wrong" };
var errors = new List<ValidationResult>();

Validator.TryValidateObject(student, new ValidationContext(student), errors, true);

foreach (var error in errors)
{
    Console.WriteLine($"{error.MemberNames.First()}: {error.ErrorMessage}");
}

public class Student
{
    [Required]
    [StringLength(50, MinimumLength = 2, ErrorMessage = "Name needs 2 to 50 letters")]
    public string Name { get; set; } = "";

    [Range(5, 20, ErrorMessage = "Age must be between 5 and 20")]
    public int Age { get; set; }

    [EmailAddress(ErrorMessage = "Email is not correct")]
    public string? ParentEmail { get; set; }
}`,
      output: `Name: Name needs 2 to 50 letters
Age: Age must be between 5 and 20
ParentEmail: Email is not correct`,
    },
    {
      type: 'p',
      text: {
        en: '`ParentEmail` is optional because it has no `[Required]`. It is checked only when a value is given.',
        gu: '`ParentEmail` વૈકલ્પિક છે, કારણ કે તેના પર `[Required]` નથી. Value આપી હોય ત્યારે જ તે ચકાસાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A rule across two fields', gu: 'ઉદાહરણ 3: બે fields વચ્ચેનો નિયમ' } },
    {
      type: 'p',
      text: {
        en: 'A leave cannot end before it starts. One attribute on one property cannot see both dates, so the class checks itself.',
        gu: 'રજા શરૂ થતા પહેલાં પૂરી ન થઈ શકે. એક property પરનું attribute બંને તારીખ જોઈ શકતું નથી, એટલે class પોતે ચકાસે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.ComponentModel.DataAnnotations;

var leave = new LeaveRequest
{
    From = new DateOnly(2026, 5, 10),
    To = new DateOnly(2026, 5, 8)
};

var errors = new List<ValidationResult>();
Validator.TryValidateObject(leave, new ValidationContext(leave), errors, true);

Console.WriteLine(errors.Count);
Console.WriteLine(errors[0].ErrorMessage);

public class LeaveRequest : IValidatableObject
{
    public DateOnly From { get; set; }
    public DateOnly To { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext context)
    {
        if (To < From)
        {
            yield return new ValidationResult("To date cannot be before From date", [nameof(To)]);
        }
    }
}`,
      output: `1
To date cannot be before From date`,
    },
    {
      type: 'p',
      text: {
        en: '`Validate` runs only after the attribute rules of the class have passed.',
        gu: 'Class ના attribute વાળા નિયમ પાસ થાય પછી જ `Validate` ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Validation in a Minimal API', gu: 'ઉદાહરણ 4: Minimal API માં validation' } },
    {
      type: 'p',
      text: {
        en: 'One line, `AddValidation`, makes the endpoint check the rules before your code runs.',
        gu: 'એક line, `AddValidation`, થી તમારો કોડ ચાલતા પહેલાં endpoint નિયમ ચકાસે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using System.ComponentModel.DataAnnotations;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddValidation();

var app = builder.Build();

app.MapPost("/students", (CreateStudentRequest request) => Results.Ok(request));

app.Run();

public class CreateStudentRequest
{
    [Required]
    public string Name { get; set; } = "";

    [Range(5, 20, ErrorMessage = "Age must be between 5 and 20")]
    public int Age { get; set; }
}`,
      output: `POST /students {"name":"Asha","age":12}
200 OK
{"name":"Asha","age":12}

POST /students {"name":"Asha","age":40}
400 Bad Request
{"title":"One or more validation errors occurred.","errors":{"Age":["Age must be between 5 and 20"]}}`,
    },
    {
      type: 'p',
      text: {
        en: 'The request class must be `public`. The answer lists each wrong field with its messages.',
        gu: 'Request class `public` હોવી જોઈએ. જવાબમાં દરેક ખોટું field તેના messages સાથે આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Admission form with a controller', gu: 'ઉદાહરણ 5: Controller વાળું admission form' } },
    {
      type: 'p',
      text: {
        en: 'A realistic request: normal attributes, your own `[NoDigits]` attribute, and no code in the action for checking.',
        gu: 'વાસ્તવિક request: સામાન્ય attributes, તમારું પોતાનું `[NoDigits]` attribute અને action માં ચકાસણીનો કોઈ કોડ નહીં.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

var app = builder.Build();
app.MapControllers();
app.Run();

public class NoDigitsAttribute : ValidationAttribute
{
    public override bool IsValid(object? value)
    {
        return value is not string text || !text.Any(char.IsDigit);
    }
}

public class AdmissionRequest
{
    [Required]
    [NoDigits(ErrorMessage = "Name cannot contain digits")]
    public string Name { get; set; } = "";

    [Range(5, 20, ErrorMessage = "Age must be between 5 and 20")]
    public int Age { get; set; }
}

[ApiController]
[Route("api/admissions")]
public class AdmissionsController : ControllerBase
{
    [HttpPost]
    public IActionResult Create(AdmissionRequest request)
    {
        return Ok($"{request.Name} is admitted");
    }
}`,
      output: `POST /api/admissions {"name":"Ravi","age":10}
200 OK
Ravi is admitted

POST /api/admissions {"name":"Ravi2","age":3}
400 Bad Request
{"type":"https://tools.ietf.org/html/rfc9110#section-15.5.1","title":"One or more validation errors occurred.","status":400,"errors":{"Age":["Age must be between 5 and 20"],"Name":["Name cannot contain digits"]}}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Your attribute inherits from `ValidationAttribute` and returns `true` when the value is fine.', gu: 'તમારું attribute `ValidationAttribute` માંથી બને છે અને value બરાબર હોય તો `true` આપે છે.' },
        { en: 'It treats a missing value as fine. Checking for missing values is the job of `[Required]`.', gu: 'ખૂટતી value ને તે બરાબર ગણે છે. ખૂટે છે કે નહીં તે જોવું `[Required]` નું કામ છે.' },
        { en: 'A real response also has a `traceId` field, which helps to find the request in logs.', gu: 'ખરા response માં `traceId` field પણ હોય છે, જે log માં request શોધવામાં મદદ કરે છે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'Why validate on the server if the client already validates?', gu: 'Client validate કરે છે તો પણ server પર કેમ કરવું?' },
      a: {
        en: 'Anyone can call the API directly with a tool and skip the screen checks. Only server checks can be trusted.',
        gu: 'કોઈ પણ tool વાપરીને સીધી API call કરી શકે અને screen ની ચકાસણી ટાળી શકે. ભરોસો ફક્ત server ની ચકાસણી પર થાય.',
      },
    },
    {
      q: { en: 'Why use a separate request class (DTO) instead of the database entity?', gu: 'Database entity ને બદલે અલગ request class (DTO) કેમ વાપરવી?' },
      a: {
        en: 'It stops users from setting fields they should not, such as `IsAdmin`, and keeps the API separate from the database design.',
        gu: 'User ન બદલવાના fields (જેમ કે `IsAdmin`) set ન કરી શકે, અને API database design થી અલગ રહે.',
      },
    },
  ],
};
