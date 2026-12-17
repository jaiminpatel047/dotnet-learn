import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-select-where',
  title: { en: 'SELECT and WHERE', gu: 'SELECT અને WHERE' },
  summary: {
    en: 'Read exactly the data you want using conditions: AND, OR, NOT, IN, BETWEEN, LIKE, NULL checks and column aliases.',
    gu: 'શરતો વડે જોઈતો data જ વાંચો: AND, OR, NOT, IN, BETWEEN, LIKE, NULL ની તપાસ અને column aliases.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`SELECT` reads data from a table. It chooses the **columns** you see. `WHERE` is a filter that chooses the **rows**: only rows where the condition is true come out. Reading does not change the stored data.',
        gu: '`SELECT` table માંથી data વાંચે છે. તમને કયા **columns** દેખાય તે તે નક્કી કરે છે. `WHERE` એ filter છે જે **rows** પસંદ કરે છે: જે rows માટે શરત true હોય તે જ બહાર આવે છે. વાંચવાથી સાચવેલો data બદલાતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'A table can hold lakhs of rows. Nobody wants all of them. You want today\'s bills, students of one city or products under 500 rupees.',
        gu: 'એક table માં લાખો rows હોઈ શકે. બધી કોઈને જોઈતી નથી. તમને આજનાં bills, એક શહેરના વિદ્યાર્થી કે 500 રૂપિયાથી સસ્તી વસ્તુઓ જોઈએ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like filters on a shopping app. You pick the price range, the brand and the colour, and the app shows only matching items with the details you care about.',
        gu: 'તે shopping app ના filters જેવું છે. તમે ભાવની મર્યાદા, brand અને રંગ પસંદ કરો, અને app ફક્ત મેળ ખાતી વસ્તુઓ જોઈતી વિગતો સાથે બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Syntax and how it works', gu: 'Syntax અને કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: '`SELECT columns FROM table WHERE condition ORDER BY column;` SQL Server first takes the table (`FROM`), then keeps matching rows (`WHERE`), then picks the columns (`SELECT`) and at last sorts (`ORDER BY`). This is why a new alias made in `SELECT` cannot be used in `WHERE`.',
        gu: '`SELECT columns FROM table WHERE condition ORDER BY column;` SQL Server પહેલાં table લે છે (`FROM`), પછી મેળ ખાતી rows રાખે છે (`WHERE`), પછી columns પસંદ કરે છે (`SELECT`) અને છેલ્લે sort કરે છે (`ORDER BY`). એટલે `SELECT` માં બનાવેલો નવો alias `WHERE` માં વાપરી શકાતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Operators', gu: 'Operators' } },
    {
      type: 'table',
      head: [
        { en: 'Operator', gu: 'Operator' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: '`=`, `<>`', gu: '`=`, `<>`' }, { en: 'Equal, not equal', gu: 'સમાન, અસમાન' }, { en: '`City <> \'Surat\'`', gu: '`City <> \'Surat\'`' }],
        [{ en: '`>`, `<`, `>=`, `<=`', gu: '`>`, `<`, `>=`, `<=`' }, { en: 'Compare', gu: 'સરખામણી' }, { en: '`Marks >= 35`', gu: '`Marks >= 35`' }],
        [{ en: '`AND`', gu: '`AND`' }, { en: 'Both must be true', gu: 'બંને true હોવી જોઈએ' }, { en: '`Age > 10 AND City = \'Surat\'`', gu: '`Age > 10 AND City = \'Surat\'`' }],
        [{ en: '`OR`', gu: '`OR`' }, { en: 'At least one is true', gu: 'ઓછામાં ઓછી એક true' }, { en: '`City = \'Surat\' OR City = \'Anand\'`', gu: '`City = \'Surat\' OR City = \'Anand\'`' }],
        [{ en: '`NOT`', gu: '`NOT`' }, { en: 'Reverses a condition', gu: 'શરત ઊલટાવે' }, { en: '`NOT City = \'Surat\'`', gu: '`NOT City = \'Surat\'`' }],
        [{ en: '`IN`', gu: '`IN`' }, { en: 'Matches any value in a list', gu: 'યાદીની કોઈ પણ value' }, { en: '`City IN (\'Surat\', \'Anand\')`', gu: '`City IN (\'Surat\', \'Anand\')`' }],
        [{ en: '`BETWEEN`', gu: '`BETWEEN`' }, { en: 'In a range, both ends included', gu: 'મર્યાદામાં, બંને છેડા સાથે' }, { en: '`Marks BETWEEN 60 AND 80`', gu: '`Marks BETWEEN 60 AND 80`' }],
        [{ en: '`LIKE`', gu: '`LIKE`' }, { en: 'Matches a text pattern', gu: 'Text ના pattern સાથે મેળ' }, { en: '`Name LIKE \'A%\'`', gu: '`Name LIKE \'A%\'`' }],
        [{ en: '`IS NULL`', gu: '`IS NULL`' }, { en: 'Value is missing', gu: 'Value નથી' }, { en: '`Phone IS NULL`', gu: '`Phone IS NULL`' }],
      ],
    },
    { type: 'h', text: { en: 'LIKE patterns', gu: 'LIKE ના patterns' } },
    {
      type: 'list',
      items: [
        { en: '`%` means any number of characters, even none. `\'%patel\'` ends with patel.', gu: '`%` એટલે ગમે તેટલા characters, શૂન્ય પણ ચાલે. `\'%patel\'` એટલે patel પર પૂરું થાય.' },
        { en: '`_` means exactly one character.', gu: '`_` એટલે બરાબર એક character.' },
        { en: '`[AK]%` starts with A or K. `[^AK]%` does not start with A or K.', gu: '`[AK]%` એટલે A કે K થી શરૂ. `[^AK]%` એટલે A કે K થી શરૂ ન થાય.' },
        { en: 'With most English collations, upper and lower case letters are treated the same.', gu: 'મોટા ભાગના અંગ્રેજી collations માં capital અને small અક્ષરો સરખા ગણાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'NULL is special', gu: 'NULL ખાસ છે' } },
    {
      type: 'p',
      text: {
        en: '`NULL` means **unknown** or missing. It is not zero and not empty text. Comparing anything with it, even `NULL = NULL`, gives unknown, so the row is not returned. Use `IS NULL` or `IS NOT NULL`. `ISNULL(Phone, \'-\')` or `COALESCE(Phone, Email, \'-\')` show something else in its place.',
        gu: '`NULL` એટલે **અજ્ઞાત** કે ખૂટતી value. તે zero નથી અને ખાલી text પણ નથી. તેની સાથે કોઈ પણ સરખામણી, `NULL = NULL` પણ, unknown આપે છે, એટલે row આવતી નથી. `IS NULL` કે `IS NOT NULL` વાપરો. તેની જગ્યાએ બીજું બતાવવા `ISNULL(Phone, \'-\')` કે `COALESCE(Phone, Email, \'-\')` વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Aliases', gu: 'Aliases' } },
    {
      type: 'p',
      text: {
        en: 'An **alias** is a temporary, friendly name: `Price * Qty AS Total`. Tables can have short aliases too: `FROM Students AS s`. Use `[ ]` when the alias has a space: `AS [Full Name]`.',
        gu: '**Alias** એટલે કામચલાઉ, સહેલું નામ: `Price * Qty AS Total`. Tables ને પણ ટૂંકા alias આપી શકાય: `FROM Students AS s`. Alias માં space હોય તો `[ ]` વાપરો: `AS [Full Name]`.',
      },
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Name the columns you need instead of `SELECT *`. Less data travels and the code does not change by surprise.', gu: '`SELECT *` ને બદલે જોઈતા columns નાં નામ લખો. ઓછો data જાય છે અને code અચાનક બદલાતો નથી.' },
        { en: 'Use `IN` instead of many `OR` conditions on one column.', gu: 'એક column પર ઘણા `OR` ને બદલે `IN` વાપરો.' },
        { en: 'For date and time ranges prefer `>= start AND < nextDay`, because `BETWEEN` can miss rows with a time on the last day.', gu: 'તારીખ-સમયની મર્યાદા માટે `>= start AND < nextDay` વધુ સારું, કારણ કે `BETWEEN` છેલ્લા દિવસની સમય વાળી rows ચૂકી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `Phone = NULL`. It returns no rows. Write `Phone IS NULL`.', gu: '`Phone = NULL` લખવું. તે કોઈ row આપતું નથી. `Phone IS NULL` લખો.' },
        { en: 'Mixing `AND` and `OR` without brackets. `AND` is checked before `OR`.', gu: 'Brackets વગર `AND` અને `OR` ભેગા કરવા. `AND` ની તપાસ `OR` પહેલાં થાય છે.' },
        { en: 'Using `NOT IN` with a list or subquery that contains NULL. It then returns nothing.', gu: 'NULL ધરાવતી યાદી કે subquery સાથે `NOT IN` વાપરવું. ત્યારે કંઈ આવતું નથી.' },
        { en: 'Starting a `LIKE` pattern with `%` on a very big table. A normal index cannot jump to the match, so it is slow.', gu: 'ખૂબ મોટા table પર `LIKE` pattern `%` થી શરૂ કરવો. સામાન્ય index સીધો મેળ પર જઈ શકતો નથી, એટલે ધીમું પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Choose columns and rename them', gu: 'ઉદાહરણ 1: Columns પસંદ કરો અને નામ બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Show each fruit with a clearer heading and a calculated total.',
        gu: 'દરેક ફળ વધુ સ્પષ્ટ મથાળા અને ગણેલા total સાથે બતાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Fruits;
GO

CREATE TABLE Fruits (Id int, Name nvarchar(20), Price int, Qty int);
INSERT INTO Fruits VALUES (1, N'Mango', 100, 5), (2, N'Banana', 40, 12), (3, N'Apple', 160, 2);

SELECT Name AS Fruit,
       Price AS [Price Per Kg],
       Price * Qty AS Total
FROM Fruits
ORDER BY Id;`,
      output: `Fruit   Price Per Kg  Total
Mango   100           500
Banana  40            480
Apple   160           320`,
    },
    { type: 'h', text: { en: 'Example 2: AND, OR, NOT with brackets', gu: 'ઉદાહરણ 2: Brackets સાથે AND, OR, NOT' } },
    {
      type: 'p',
      text: {
        en: 'We want students from Surat or Anand who passed. See how brackets change the answer.',
        gu: 'આપણને Surat કે Anand ના પાસ થયેલા વિદ્યાર્થી જોઈએ છે. Brackets થી જવાબ કેવી રીતે બદલાય છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
GO

CREATE TABLE Students (Name nvarchar(20), City nvarchar(20), Marks int);
INSERT INTO Students VALUES
    (N'Aarav', N'Surat', 25),
    (N'Diya', N'Anand', 90),
    (N'Kabir', N'Surat', 72),
    (N'Meera', N'Rajkot', 81);

-- Without brackets: AND is done first, so Aarav slips in
SELECT Name, City, Marks FROM Students
WHERE City = N'Surat' OR City = N'Anand' AND Marks >= 35
ORDER BY Name;

-- With brackets: correct
SELECT Name, City, Marks FROM Students
WHERE (City = N'Surat' OR City = N'Anand') AND Marks >= 35
ORDER BY Name;

SELECT Name, City FROM Students
WHERE NOT City = N'Surat'
ORDER BY Name;`,
      output: `Name   City   Marks
Aarav  Surat  25
Diya   Anand  90
Kabir  Surat  72

Name   City   Marks
Diya   Anand  90
Kabir  Surat  72

Name   City
Diya   Anand
Meera  Rajkot`,
    },
    { type: 'h', text: { en: 'Example 3: IN and BETWEEN', gu: 'ઉદાહરણ 3: IN અને BETWEEN' } },
    {
      type: 'p',
      text: {
        en: 'Find employees in chosen departments, then employees in a salary range. Both 30000 and 50000 are included.',
        gu: 'પસંદ કરેલા departments ના employees શોધો, પછી પગારની મર્યાદાવાળા. 30000 અને 50000 બંને ગણાય છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Employees;
GO

CREATE TABLE Employees (Name nvarchar(20), Dept nvarchar(20), Salary int);
INSERT INTO Employees VALUES
    (N'Nisha', N'Sales', 30000),
    (N'Imran', N'IT', 55000),
    (N'Pooja', N'HR', 42000),
    (N'Om', N'Accounts', 50000),
    (N'Tara', N'IT', 28000);

SELECT Name, Dept FROM Employees
WHERE Dept IN (N'IT', N'HR')
ORDER BY Name;

SELECT Name, Salary FROM Employees
WHERE Salary BETWEEN 30000 AND 50000
ORDER BY Salary;`,
      output: `Name   Dept
Imran  IT
Pooja  HR
Tara   IT

Name   Salary
Nisha  30000
Pooja  42000
Om     50000`,
    },
    { type: 'h', text: { en: 'Example 4: Search text with LIKE', gu: 'ઉદાહરણ 4: LIKE થી text શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Three searches in a customer list: starts with R, contains "shah", and a four letter first name pattern.',
        gu: 'Customer યાદીમાં ત્રણ શોધ: R થી શરૂ, "shah" ધરાવતું, અને ચાર અક્ષરના પહેલા નામનું pattern.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Customers;
GO

CREATE TABLE Customers (Id int, FullName nvarchar(40));
INSERT INTO Customers VALUES
    (1, N'Ravi Patel'),
    (2, N'Riya Shah'),
    (3, N'Amit Shah'),
    (4, N'Kiran Desai');

SELECT FullName FROM Customers WHERE FullName LIKE N'R%'      ORDER BY Id;
SELECT FullName FROM Customers WHERE FullName LIKE N'%shah%'  ORDER BY Id;
SELECT FullName FROM Customers WHERE FullName LIKE N'____ %'  ORDER BY Id;  -- 4 letters, space`,
      output: `FullName
Ravi Patel
Riya Shah

FullName
Riya Shah
Amit Shah

FullName
Ravi Patel
Riya Shah
Amit Shah`,
    },
    { type: 'h', text: { en: 'Example 5: A contact list with missing values', gu: 'ઉદાહરણ 5: ખૂટતી values વાળી contact યાદી' } },
    {
      type: 'p',
      text: {
        en: 'Some parents have not given a phone number. Find them, notice that `= NULL` finds nothing, and show a friendly text in the final list.',
        gu: 'કેટલાક વાલીઓએ phone number આપ્યો નથી. તેમને શોધો, જુઓ કે `= NULL` કંઈ શોધતું નથી, અને છેલ્લી યાદીમાં સમજાય તેવું text બતાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Parents;
GO

CREATE TABLE Parents (Id int, Name nvarchar(20), Phone varchar(15), Email varchar(50));
INSERT INTO Parents VALUES
    (1, N'Heena', '90000-00001', NULL),
    (2, N'Jay', NULL, 'jay@example.com'),
    (3, N'Sana', NULL, NULL);

SELECT COUNT(*) AS WithEqualsNull FROM Parents WHERE Phone = NULL;

SELECT Name FROM Parents WHERE Phone IS NULL ORDER BY Id;

SELECT Name,
       COALESCE(Phone, Email, 'Ask in person') AS HowToContact
FROM Parents
ORDER BY Id;`,
      output: `WithEqualsNull
0

Name
Jay
Sana

Name   HowToContact
Heena  90000-00001
Jay    jay@example.com
Sana   Ask in person`,
    },
    {
      type: 'tip',
      text: {
        en: 'When a query returns too many or too few rows, check three things first: NULL values, brackets around `OR`, and the ends of your range.',
        gu: 'Query વધુ કે ઓછી rows આપે ત્યારે પહેલાં ત્રણ બાબતો તપાસો: NULL values, `OR` ની આસપાસ brackets, અને મર્યાદાના છેડા.',
      },
    },
  ],
  questions: [],
};
