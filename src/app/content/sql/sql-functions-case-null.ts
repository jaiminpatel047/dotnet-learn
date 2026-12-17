import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-functions-case-null',
  title: { en: 'Functions, CASE and NULL', gu: 'Functions, CASE અને NULL' },
  summary: {
    en: 'Clean, calculate and format values with string, number and date functions, convert types, decide with CASE and handle NULL.',
    gu: 'String, number અને date functions થી values સાફ કરો, ગણો અને ગોઠવો, types બદલો, CASE થી નિર્ણય લો અને NULL સંભાળો.',
  },
  difficulty: 'Easy',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **function** is a ready-made tool built into SQL Server. You give it a value and it gives back a new value. `UPPER` turns text into capital letters, `ROUND` rounds a number and `DATEADD` adds days to a date.',
        gu: '**Function** એટલે SQL Server માં તૈયાર મળતું સાધન. તમે તેને value આપો અને તે નવી value પાછી આપે. `UPPER` text ને capital અક્ષરોમાં ફેરવે, `ROUND` number ને round કરે અને `DATEADD` તારીખમાં દિવસો ઉમેરે.',
      },
    },
    {
      type: 'p',
      text: {
        en: '`CASE` is the "if, else" of SQL. **NULL** means "value not known". It is not zero and not an empty text.',
        gu: '`CASE` એ SQL નું "if, else" છે. **NULL** નો અર્થ છે "value ખબર નથી". તે zero પણ નથી અને ખાલી text પણ નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Stored data is rarely in the exact shape a report needs. Names have extra spaces, marks must become grades, a phone number is missing. Functions fix these in the query without changing the saved data.',
        gu: 'સાચવેલો data report ને જોઈએ તેવા રૂપમાં ભાગ્યે જ હોય છે. નામમાં વધારાની spaces હોય, marks ને grade માં ફેરવવા પડે, phone number ખૂટતો હોય. Functions સાચવેલો data બદલ્યા વગર query માં જ આ સુધારે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of kitchen tools: a peeler, a grater, a mixer. The vegetables in the fridge stay the same; you only prepare them for the plate. `CASE` is the cook saying "if the guest likes it spicy, add chilli, otherwise do not".',
        gu: 'રસોડાનાં સાધનો વિચારો: છોલવાનું, છીણવાનું, mixer. Fridge માંના શાકભાજી એમ જ રહે છે; તમે ફક્ત થાળી માટે તૈયાર કરો છો. `CASE` એટલે રસોઈયો કહે "મહેમાનને તીખું ભાવે તો મરચું નાખો, નહીંતર નહીં".',
      },
    },
    { type: 'h', text: { en: 'Common functions', gu: 'વારંવાર વપરાતા functions' } },
    {
      type: 'table',
      head: [
        { en: 'Group', gu: 'Group' },
        { en: 'Functions', gu: 'Functions' },
      ],
      rows: [
        [{ en: 'Text', gu: 'Text' }, { en: '`LEN`, `UPPER`, `LOWER`, `TRIM`, `LEFT`, `RIGHT`, `SUBSTRING`, `CHARINDEX`, `REPLACE`, `CONCAT`', gu: '`LEN`, `UPPER`, `LOWER`, `TRIM`, `LEFT`, `RIGHT`, `SUBSTRING`, `CHARINDEX`, `REPLACE`, `CONCAT`' }],
        [{ en: 'Number', gu: 'Number' }, { en: '`ROUND`, `CEILING`, `FLOOR`, `ABS`, `%` (remainder)', gu: '`ROUND`, `CEILING`, `FLOOR`, `ABS`, `%` (શેષ)' }],
        [{ en: 'Date', gu: 'Date' }, { en: '`GETDATE`, `YEAR`, `MONTH`, `DATENAME`, `DATEADD`, `DATEDIFF`, `EOMONTH`', gu: '`GETDATE`, `YEAR`, `MONTH`, `DATENAME`, `DATEADD`, `DATEDIFF`, `EOMONTH`' }],
        [{ en: 'Type change', gu: 'Type બદલવા' }, { en: '`CAST`, `CONVERT`, `TRY_CAST`, `TRY_CONVERT`', gu: '`CAST`, `CONVERT`, `TRY_CAST`, `TRY_CONVERT`' }],
        [{ en: 'NULL', gu: 'NULL' }, { en: '`ISNULL`, `COALESCE`, `NULLIF`', gu: '`ISNULL`, `COALESCE`, `NULLIF`' }],
      ],
    },
    { type: 'h', text: { en: 'Syntax', gu: 'Syntax' } },
    {
      type: 'list',
      items: [
        { en: '`CAST(value AS type)` and `CONVERT(type, value, style)`. The style number in `CONVERT` picks a date format, for example 103 gives day/month/year.', gu: '`CAST(value AS type)` અને `CONVERT(type, value, style)`. `CONVERT` નો style number date format પસંદ કરે છે, જેમ કે 103 દિવસ/મહિનો/વર્ષ આપે.' },
        { en: '`CASE WHEN condition THEN result ELSE other END`. Conditions are checked from top to bottom and the first true one wins.', gu: '`CASE WHEN condition THEN result ELSE other END`. Conditions ઉપરથી નીચે તપાસાય છે અને પહેલી સાચી condition જીતે છે.' },
        { en: '`ISNULL(a, b)` gives `b` when `a` is NULL. `COALESCE(a, b, c)` gives the first value that is not NULL.', gu: '`ISNULL(a, b)` માં `a` NULL હોય તો `b` મળે. `COALESCE(a, b, c)` પહેલી NULL ન હોય તેવી value આપે.' },
        { en: '`NULLIF(a, b)` gives NULL when both are equal. It is a handy guard against divide by zero.', gu: '`NULLIF(a, b)` બંને સરખા હોય તો NULL આપે. Zero વડે ભાગાકાર ટાળવા તે કામનું છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: '`ISNULL`', gu: '`ISNULL`' },
        { en: '`COALESCE`', gu: '`COALESCE`' },
      ],
      rows: [
        [{ en: 'Number of values', gu: 'કેટલી values' }, { en: 'Exactly 2', gu: 'બરાબર 2' }, { en: '2 or more', gu: '2 કે વધુ' }],
        [{ en: 'Result type', gu: 'Result type' }, { en: 'Type of the first value', gu: 'પહેલી value નો type' }, { en: 'Highest priority type among all', gu: 'બધામાંથી સૌથી ઊંચી priority વાળો type' }],
        [{ en: 'Standard SQL', gu: 'Standard SQL' }, { en: 'No, SQL Server only', gu: 'ના, ફક્ત SQL Server' }, { en: 'Yes', gu: 'હા' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Reports and screens that need neat text, rounded money or readable dates.', gu: 'સુઘડ text, round કરેલા પૈસા કે વાંચી શકાય તેવી તારીખ માંગતા reports અને screens.' },
        { en: 'Cleaning imported data, using `TRY_CAST` to find bad values.', gu: 'Import કરેલો data સાફ કરવા, ખરાબ values શોધવા `TRY_CAST` વાપરીને.' },
        { en: 'Showing a friendly word such as "Not given" instead of NULL.', gu: 'NULL ને બદલે "Not given" જેવો સમજાય તેવો શબ્દ બતાવવા.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `= NULL`. Nothing is equal to NULL, so use `IS NULL` or `IS NOT NULL`.', gu: '`= NULL` લખવું. કંઈ પણ NULL ની બરાબર નથી, એટલે `IS NULL` કે `IS NOT NULL` વાપરો.' },
        { en: 'Joining text with `+` when one part is NULL: the whole result becomes NULL. `CONCAT` treats NULL as empty.', gu: 'એક ભાગ NULL હોય ત્યારે `+` થી text જોડવો: આખું result NULL થઈ જાય. `CONCAT` NULL ને ખાલી ગણે છે.' },
        { en: 'Dividing two integers: `7 / 2` gives `3`. Write `7 / 2.0` to keep the decimals.', gu: 'બે integers નો ભાગાકાર: `7 / 2` થી `3` મળે. Decimals રાખવા `7 / 2.0` લખો.' },
        { en: 'Putting a function around a column in `WHERE`, such as `YEAR(OrderDate) = 2026`. It stops an index from being used well. Compare with a date range instead.', gu: '`WHERE` માં column પર function લગાવવું, જેમ કે `YEAR(OrderDate) = 2026`. તેથી index બરાબર વપરાતો નથી. તેને બદલે date range થી સરખાવો.' },
        { en: '`LEN` ignores spaces at the end of a text. Use `DATALENGTH` to see the real size in bytes.', gu: '`LEN` text ના છેડાની spaces ગણતું નથી. સાચું byte માપ જોવા `DATALENGTH` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Clean up names', gu: 'ઉદાહરણ 1: નામ સાફ કરો' } },
    {
      type: 'p',
      text: {
        en: 'The names were typed with extra spaces. We trim them, change the case and pick parts of the email address.',
        gu: 'નામ વધારાની spaces સાથે લખાયાં હતાં. આપણે તેને trim કરીએ, case બદલીએ અને email ના ભાગ કાઢીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(30), Email varchar(40));
INSERT INTO Students VALUES
    (1, '  Asha Patel ', 'asha@school.in'),
    (2, 'ravi shah',     'ravi@school.in');

SELECT UPPER(TRIM(Name))                           AS CapsName,
       LEN(TRIM(Name))                             AS Letters,
       LEFT(Email, CHARINDEX('@', Email) - 1)      AS UserName,
       REPLACE(Email, 'school.in', 'college.in')   AS NewEmail
FROM Students
ORDER BY Id;`,
      output: `CapsName   Letters UserName NewEmail
ASHA PATEL 10      asha     asha@college.in
RAVI SHAH  9       ravi     ravi@college.in`,
    },
    {
      type: 'p',
      text: {
        en: '`CHARINDEX` finds where `@` is, and `LEFT` takes all letters before it. The table itself is not changed.',
        gu: '`CHARINDEX` `@` ક્યાં છે તે શોધે છે, અને `LEFT` તેની પહેલાંના બધા અક્ષરો લે છે. Table માં કોઈ ફેરફાર થતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Round shop prices', gu: 'ઉદાહરણ 2: દુકાનના ભાવ round કરો' } },
    {
      type: 'p',
      text: {
        en: 'We add 18% tax and look at different ways of rounding. We also pack items into boxes of 12 using division and remainder.',
        gu: 'આપણે 18% tax ઉમેરીએ અને round કરવાની જુદી રીતો જોઈએ. ભાગાકાર અને શેષ વાપરી વસ્તુઓને 12 ના boxes માં પણ ગોઠવીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Products;
CREATE TABLE Products (Id int PRIMARY KEY, Name varchar(20), Price decimal(8,2), Stock int);
INSERT INTO Products VALUES (1, 'Notebook', 45.50, 100), (2, 'Pencil', 7.25, 30);

SELECT Name,
       CAST(Price * 1.18 AS decimal(8,2))  AS WithTax,
       CEILING(Price * 1.18)               AS RoundUp,
       FLOOR(Price * 1.18)                 AS RoundDown,
       Stock / 12                          AS FullBoxes,
       Stock % 12                          AS LooseItems
FROM Products
ORDER BY Id;`,
      output: `Name     WithTax RoundUp RoundDown FullBoxes LooseItems
Notebook 53.69   54      53        8         4
Pencil   8.56    9       8         2         6`,
    },
    {
      type: 'p',
      text: {
        en: '`Stock / 12` has two integers, so the answer is an integer. Here that is exactly what we want.',
        gu: '`Stock / 12` માં બંને integer છે, એટલે જવાબ પણ integer છે. અહીં આપણને એ જ જોઈએ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Work with dates', gu: 'ઉદાહરણ 3: તારીખો સાથે કામ' } },
    {
      type: 'p',
      text: {
        en: 'A library lends books for 14 days. We find the due date, the day name, the days a book was kept and the last day of that month.',
        gu: 'Library 14 દિવસ માટે પુસ્તક આપે છે. આપણે પાછું આપવાની તારીખ, વારનું નામ, પુસ્તક કેટલા દિવસ રાખ્યું અને તે મહિનાનો છેલ્લો દિવસ શોધીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Loans;
CREATE TABLE Loans (Id int PRIMARY KEY, Student varchar(20), TakenOn date, ReturnedOn date);
INSERT INTO Loans VALUES
    (1, 'Meera', '2026-01-05', '2026-01-12'),
    (2, 'Jay',   '2026-02-20', '2026-03-10');

SELECT Student,
       DATEADD(DAY, 14, TakenOn)             AS DueDate,
       DATENAME(WEEKDAY, TakenOn)            AS TakenDay,
       DATEDIFF(DAY, TakenOn, ReturnedOn)    AS DaysKept,
       EOMONTH(TakenOn)                      AS MonthEnd
FROM Loans
ORDER BY Id;`,
      output: `Student DueDate    TakenDay DaysKept MonthEnd
Meera   2026-01-19 Monday   7        2026-01-31
Jay     2026-03-06 Friday   18       2026-02-28`,
    },
    {
      type: 'p',
      text: {
        en: 'Write dates as `YYYY-MM-DD`. `GETDATE()` gives the current date and time, so its result changes every time.',
        gu: 'તારીખ `YYYY-MM-DD` રૂપે લખો. `GETDATE()` હમણાંની તારીખ અને સમય આપે છે, એટલે તેનું result દર વખતે બદલાય.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Convert types and fill missing values', gu: 'ઉદાહરણ 4: Type બદલો અને ખૂટતી values ભરો' } },
    {
      type: 'p',
      text: {
        en: 'Data from a form arrived as text. `TRY_CAST` returns NULL for bad text instead of failing, and `COALESCE` picks the first phone number that exists.',
        gu: 'Form નો data text રૂપે આવ્યો છે. ખરાબ text માટે `TRY_CAST` error ને બદલે NULL આપે છે, અને `COALESCE` જે પહેલો phone number હોય તે પસંદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Signups;
CREATE TABLE Signups (
    Id int PRIMARY KEY, Name varchar(20), AgeText varchar(10),
    Mobile varchar(15), HomePhone varchar(15), JoinedOn date);
INSERT INTO Signups VALUES
    (1, 'Kiran', '21',     '90000-00001', NULL,          '2026-04-09'),
    (2, 'Sonal', 'twenty', NULL,          '079-000-002', '2026-11-25'),
    (3, 'Vivek', '35',     NULL,          NULL,          '2026-07-01');

SELECT Name,
       TRY_CAST(AgeText AS int)                   AS Age,
       COALESCE(Mobile, HomePhone, 'Not given')   AS Phone,
       CONVERT(varchar(10), JoinedOn, 103)        AS Joined
FROM Signups
ORDER BY Id;`,
      output: `Name  Age  Phone       Joined
Kiran 21   90000-00001 09/04/2026
Sonal NULL 079-000-002 25/11/2026
Vivek 35   Not given   01/07/2026`,
    },
    {
      type: 'p',
      text: {
        en: 'A plain `CAST` on `twenty` would stop the whole query with an error. Use `TRY_CAST` when you do not trust the input.',
        gu: '`twenty` પર સાદું `CAST` આખી query ને error સાથે રોકી દેત. Input પર ભરોસો ન હોય ત્યારે `TRY_CAST` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A report card with CASE', gu: 'ઉદાહરણ 5: CASE થી report card' } },
    {
      type: 'p',
      text: {
        en: 'We turn marks into grades, mark absent students and calculate attendance safely even when no classes were held.',
        gu: 'આપણે marks ને grade માં ફેરવીએ, ગેરહાજર વિદ્યાર્થીને ઓળખીએ અને એક પણ class ન લેવાયો હોય તો પણ હાજરી સલામત રીતે ગણીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Results;
CREATE TABLE Results (Id int PRIMARY KEY, Name varchar(20), Marks int NULL, Present int, Classes int);
INSERT INTO Results VALUES
    (1, 'Hetal', 91,   45, 50),
    (2, 'Imran', 64,   30, 50),
    (3, 'Pooja', NULL,  0, 0),
    (4, 'Rahul', 28,   20, 50);

SELECT Name,
       ISNULL(CAST(Marks AS varchar(10)), 'Absent') AS Marks,
       CASE
           WHEN Marks IS NULL THEN '-'
           WHEN Marks >= 75   THEN 'A'
           WHEN Marks >= 50   THEN 'B'
           WHEN Marks >= 35   THEN 'C'
           ELSE 'Fail'
       END AS Grade,
       Present * 100 / NULLIF(Classes, 0) AS AttendancePct
FROM Results
ORDER BY Id;`,
      output: `Name  Marks  Grade AttendancePct
Hetal 91     A     90
Imran 64     B     60
Pooja Absent -     NULL
Rahul 28     Fail  40`,
    },
    {
      type: 'list',
      items: [
        { en: 'The `IS NULL` check comes first. Without it, Pooja would fall into `ELSE` and be shown as failed.', gu: '`IS NULL` ની તપાસ પહેલી છે. તે વગર Pooja `ELSE` માં જાત અને નાપાસ દેખાત.' },
        { en: '`ISNULL` returns the type of its first value, so we cast `Marks` to text before putting the word `Absent`.', gu: '`ISNULL` પહેલી value નો type પાછો આપે છે, એટલે `Absent` શબ્દ મૂકતા પહેલાં `Marks` ને text માં cast કર્યું.' },
        { en: '`NULLIF(Classes, 0)` avoids the divide by zero error.', gu: '`NULLIF(Classes, 0)` zero વડે ભાગાકારની error ટાળે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Any calculation with NULL gives NULL. Whenever a column can be empty, decide what the query should show for it.',
        gu: 'NULL સાથેની કોઈ પણ ગણતરી NULL આપે છે. Column ખાલી રહી શકતો હોય ત્યારે query શું બતાવે તે નક્કી કરો.',
      },
    },
  ],
  questions: [],
};
