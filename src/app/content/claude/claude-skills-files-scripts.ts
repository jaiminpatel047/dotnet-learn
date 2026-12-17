import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-skills-files-scripts',
  title: { en: 'Supporting files and scripts', gu: 'Supporting files અને scripts' },
  summary: {
    en: 'Grow a skill into a folder with reference documents, templates and a C# script.',
    gu: 'Skill ને reference documents, templates અને C# script વાળા folder માં વિકસાવો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A skill folder can hold more than `SKILL.md`. **Reference files** hold detailed knowledge, **templates** show the wanted shape of a result, and **scripts** are small programs Claude can run.',
        gu: 'Skill folder માં `SKILL.md` સિવાય પણ ઘણું રાખી શકાય. **Reference files** માં વિગતવાર જ્ઞાન, **templates** માં પરિણામનો જોઈતો આકાર, અને **scripts** એટલે Claude ચલાવી શકે તેવા નાના programs.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: '`SKILL.md` stays short. A 300 line rule book is read only when it is needed.', gu: '`SKILL.md` ટૂંકી રહે છે. 300 lines ની નિયમપોથી જરૂર પડે ત્યારે જ વંચાય.' },
        { en: 'A script gives the **same answer every time**. Counting files by reading them one by one is slow and can miss one.', gu: 'Script **દર વખતે સરખો જવાબ** આપે છે. Files એક પછી એક વાંચીને ગણવું ધીમું છે અને કોઈ છૂટી શકે.' },
        { en: 'When a script runs, its code does not fill the context. Only the output does.', gu: 'Script ચાલે ત્યારે તેનો code context ભરતો નથી. ફક્ત output ભરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A doctor has a short checklist on the desk, thick reference books on the shelf, and a thermometer. They do not read every book for every patient, and they do not guess a temperature when a tool can measure it.',
        gu: 'Doctor ના table પર ટૂંકી checklist, છાજલી પર જાડાં reference પુસ્તકો, અને thermometer હોય છે. દરેક દર્દી માટે બધાં પુસ્તકો વાંચતા નથી, અને સાધન માપી શકતું હોય ત્યાં તાવનો અંદાજ લગાવતા નથી.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Claude does what', gu: 'Claude શું કરે' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: '`SKILL.md`', gu: '`SKILL.md`' }, { en: 'Reads it when the skill is used.', gu: 'Skill વપરાય ત્યારે વાંચે.' }, { en: 'Steps and a map of the other files.', gu: 'પગલાં અને બીજી files નો નકશો.' }],
        [{ en: 'Reference file', gu: 'Reference file' }, { en: 'Reads it only if the step needs it.', gu: 'પગલાંને જરૂર હોય તો જ વાંચે.' }, { en: 'Rules, schemas, long examples.', gu: 'નિયમો, schemas, લાંબાં ઉદાહરણો.' }],
        [{ en: 'Template', gu: 'Template' }, { en: 'Reads it and fills it in.', gu: 'વાંચીને તેમાં વિગત ભરે.' }, { en: 'Reports with a fixed shape.', gu: 'નક્કી આકાર વાળા reports.' }],
        [{ en: 'Script', gu: 'Script' }, { en: 'Runs it and reads the output.', gu: 'ચલાવીને output વાંચે.' }, { en: 'Exact checks and repeated work.', gu: 'ચોક્કસ તપાસ અને વારંવારનું કામ.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Claude only knows a file exists if you **mention it** in `SKILL.md` and say when to use it. In Claude Code, `${CLAUDE_SKILL_DIR}` is replaced by the folder of the skill, so a script is found no matter where you started.',
        gu: '`SKILL.md` માં file નો **ઉલ્લેખ** કરો અને ક્યારે વાપરવી તે કહો તો જ Claude ને તેની ખબર પડે. Claude Code માં `${CLAUDE_SKILL_DIR}` ની જગ્યાએ skill નું folder આવે છે, એટલે તમે ક્યાંથી શરૂ કર્યું હોય તો પણ script મળી જાય છે.',
      },
    },
    { type: 'h', text: { en: 'When to use a script', gu: 'Script ક્યારે વાપરવી' } },
    {
      type: 'p',
      text: {
        en: 'Use a script when the answer must be exact: finding, counting, validating, converting. Use written instructions when judgement is needed, such as whether a design is clear.',
        gu: 'જવાબ ચોક્કસ જોઈએ ત્યારે script વાપરો: શોધવું, ગણવું, ચકાસવું, રૂપાંતર કરવું. Design સ્પષ્ટ છે કે નહીં જેવો વિવેક જોઈએ ત્યાં લખેલી સૂચનાઓ વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Adding files but never mentioning them in `SKILL.md`.', gu: 'Files ઉમેરવી પણ `SKILL.md` માં ઉલ્લેખ ન કરવો.' },
        { en: 'A file that points to another file that points to a third. Link everything directly from `SKILL.md`.', gu: 'એક file બીજી તરફ અને બીજી ત્રીજી તરફ મોકલે. બધી files સીધી `SKILL.md` માંથી જોડો.' },
        { en: 'Windows backslashes in paths. Forward slashes work on every system.', gu: 'Path માં Windows backslashes. Forward slashes દરેક system પર ચાલે છે.' },
        { en: 'A script that fails with a confusing error. Print what went wrong and what to do.', gu: 'ગૂંચવતી error સાથે fail થતી script. શું ખોટું થયું અને શું કરવું તે print કરો.' },
        { en: 'Writing passwords or keys inside skill files.', gu: 'Skill files માં passwords કે keys લખવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Plan the folder', gu: 'ઉદાહરણ 1: Folder ની યોજના' } },
    {
      type: 'p',
      text: {
        en: 'We build a project skill that reviews Web API controllers. Run these in the root of your .NET project.',
        gu: 'આપણે Web API controllers તપાસતી project skill બનાવીએ છીએ. આ તમારા .NET project ના root માં ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p .claude/skills/api-endpoint-check/reference
mkdir -p .claude/skills/api-endpoint-check/templates
mkdir -p .claude/skills/api-endpoint-check/scripts

# Final layout
# api-endpoint-check/
# ├── SKILL.md
# ├── reference/rules.md
# ├── templates/report.md
# └── scripts/CheckAuth.cs`,
    },
    { type: 'h', text: { en: 'Example 2: Keep the rules in a reference file', gu: 'ઉદાહરણ 2: નિયમો reference file માં રાખો' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `reference/rules.md`. It can grow to hundreds of lines without making `SKILL.md` longer.',
        gu: 'આને `reference/rules.md` તરીકે save કરો. `SKILL.md` લાંબી કર્યા વગર તે સેંકડો lines સુધી વધી શકે.',
      },
    },
    {
      type: 'code',
      code: `# API rules for this project

## Security
- Every controller has [Authorize] or [AllowAnonymous].
- Never return an entity that has a password hash.

## Shape
- Controllers stay thin. Business logic goes in a service.
- Return DTOs, not entity classes.
- Lists are paged. Maximum page size is 100.

## Errors
- A missing record returns 404, not 200 with null.`,
    },
    { type: 'h', text: { en: 'Example 3: Give the report a fixed shape', gu: 'ઉદાહરણ 3: Report ને નક્કી આકાર આપો' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `templates/report.md`. Every review then looks the same, so two reviews are easy to compare.',
        gu: 'આને `templates/report.md` તરીકે save કરો. દરેક review સરખો દેખાય છે, એટલે બે reviews સરખાવવા સહેલા બને.',
      },
    },
    {
      type: 'code',
      code: `# Endpoint review: [controller name]

## Must fix
- [file:line] [problem] -> [suggested change]

## Should fix
- [file:line] [problem]

## Checked and fine
- [rule that passed]`,
    },
    { type: 'h', text: { en: 'Example 4: Write the check as a C# script', gu: 'ઉદાહરણ 4: તપાસ C# script તરીકે લખો' } },
    {
      type: 'p',
      text: {
        en: 'From .NET 10 you can run a single `.cs` file without a project. Save this as `scripts/CheckAuth.cs`. The output shown is for a `Controllers` folder where `OrdersController.cs` has neither attribute and `ProductsController.cs` has one.',
        gu: '.NET 10 થી project વગર એકલી `.cs` file ચલાવી શકાય. આને `scripts/CheckAuth.cs` તરીકે save કરો. બતાવેલું output એવા `Controllers` folder માટે છે જેમાં `OrdersController.cs` માં એક પણ attribute નથી અને `ProductsController.cs` માં છે.',
      },
    },
    {
      type: 'code',
      code: `var folder = args.Length > 0 ? args[0] : "Controllers";

if (!Directory.Exists(folder))
{
    Console.WriteLine($"ERROR: folder '{folder}' not found. Pass the Controllers folder path.");
    return 1;
}

var problems = 0;
var files = Directory.GetFiles(folder, "*Controller.cs", SearchOption.AllDirectories);

foreach (var file in files.Order())
{
    var code = File.ReadAllText(file);
    var hasRule = code.Contains("[Authorize") || code.Contains("[AllowAnonymous");

    if (!hasRule)
    {
        Console.WriteLine($"MISSING: {Path.GetFileName(file)} has no [Authorize] or [AllowAnonymous]");
        problems++;
    }
}

Console.WriteLine($"Checked {files.Length} controllers, {problems} with problems.");
return 0;`,
      output: `MISSING: OrdersController.cs has no [Authorize] or [AllowAnonymous]
Checked 2 controllers, 1 with problems.`,
    },
    {
      type: 'p',
      text: {
        en: 'This is a simple text search. It cannot tell a commented-out attribute from a real one, and it does not see a global authorization policy. That is why the skill also asks Claude to read the files.',
        gu: 'આ સાદી text search છે. તે comment કરેલા attribute અને સાચા attribute વચ્ચે ફરક કરી શકતી નથી, અને global authorization policy તેને દેખાતી નથી. એટલે જ skill Claude ને files વાંચવા પણ કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Join everything in SKILL.md', gu: 'ઉદાહરણ 5: SKILL.md માં બધું જોડો' } },
    {
      type: 'p',
      text: {
        en: 'The main file is only a short plan that points to the other files. Then run it with `/api-endpoint-check Controllers`.',
        gu: 'મુખ્ય file ફક્ત બીજી files તરફ દોરતી ટૂંકી યોજના છે. પછી `/api-endpoint-check Controllers` થી ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `---
name: api-endpoint-check
description: Reviews ASP.NET Core controllers for security and design rules. Use when the user adds or changes a controller or asks for an API review.
argument-hint: "[Controllers folder]"
allowed-tools: Bash(dotnet run --file "\${CLAUDE_SKILL_DIR}/scripts/CheckAuth.cs" *)
---

Review the controllers in: $ARGUMENTS
If no folder was given, use Controllers.

1. Run the authorization check and read its output:
   dotnet run --file "\${CLAUDE_SKILL_DIR}/scripts/CheckAuth.cs" -- [folder]
2. Read [reference/rules.md](reference/rules.md).
3. Open each changed controller and compare it with the rules.
   Confirm every MISSING line yourself before you report it.
4. Write the result using [templates/report.md](templates/report.md).

Do not edit code unless the user asks.`,
    },
    {
      type: 'list',
      items: [
        { en: '`--file` tells `dotnet run` to run this file, even when the current folder has a project.', gu: '`--file` `dotnet run` ને કહે છે કે આ file જ ચલાવો, ભલે હાલના folder માં project હોય.' },
        { en: 'The `Bash(...)` rule covers the Bash tool. If your setup runs PowerShell instead, you may be asked for permission.', gu: '`Bash(...)` rule Bash tool માટે છે. તમારા setup માં PowerShell ચાલતું હોય તો permission પૂછાઈ શકે.' },
        { en: 'Commit the whole folder, so your team gets the script and the rules together.', gu: 'આખું folder commit કરો, જેથી team ને script અને નિયમો સાથે મળે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Run the script yourself first, without Claude. A broken script is much easier to fix that way.',
        gu: 'પહેલાં Claude વગર script જાતે ચલાવો. તૂટેલી script એ રીતે સુધારવી ઘણી સહેલી છે.',
      },
    },
  ],
  questions: [],
};
