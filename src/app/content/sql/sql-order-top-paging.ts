import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-order-top-paging',
  title: { en: 'ORDER BY, TOP, DISTINCT and Paging', gu: 'ORDER BY, TOP, DISTINCT અને Paging' },
  summary: {
    en: 'Sort results, take the first few rows, remove duplicates and show long lists page by page with OFFSET FETCH.',
    gu: 'Result ને sort કરો, પહેલી થોડી rows લો, duplicates દૂર કરો અને OFFSET FETCH થી લાંબી યાદી page પ્રમાણે બતાવો.',
  },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '`ORDER BY` sorts the result.', gu: '`ORDER BY` result ને ક્રમમાં ગોઠવે છે.' },
        { en: '`TOP` keeps only the first few rows.', gu: '`TOP` ફક્ત પહેલી થોડી rows રાખે છે.' },
        { en: '`DISTINCT` removes repeated rows from the result.', gu: '`DISTINCT` result માંથી ફરી આવતી rows દૂર કરે છે.' },
        { en: '`OFFSET ... FETCH` skips some rows and takes the next few. This is called **paging**.', gu: '`OFFSET ... FETCH` થોડી rows છોડીને પછીની થોડી લે છે. તેને **paging** કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'A table has **no fixed order**. Without `ORDER BY`, SQL Server may return rows in any order, and it can change tomorrow. And nobody can read 10,000 rows on one screen, so applications show 10 or 20 at a time.',
        gu: 'Table નો **કોઈ નક્કી ક્રમ હોતો નથી**. `ORDER BY` વગર SQL Server rows ગમે તે ક્રમમાં આપી શકે, અને તે કાલે બદલાઈ પણ શકે. વળી એક screen પર 10,000 rows કોઈ વાંચી ન શકે, એટલે applications એક વારમાં 10 કે 20 બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of exam results. Arranging answer sheets by marks is `ORDER BY`. The first three prize winners are `TOP 3`. The list of schools without repeats is `DISTINCT`. Reading a printed result book one page at a time is paging.',
        gu: 'પરીક્ષાનું પરિણામ વિચારો. Marks પ્રમાણે ઉત્તરવહી ગોઠવવી એ `ORDER BY`. પહેલા ત્રણ ઈનામ વિજેતા એ `TOP 3`. ફરી આવ્યા વગરની શાળાઓની યાદી એ `DISTINCT`. છાપેલી result book એક એક page વાંચવી એ paging.',
      },
    },
    { type: 'h', text: { en: 'Syntax', gu: 'Syntax' } },
    {
      type: 'table',
      head: [
        { en: 'Syntax', gu: 'Syntax' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`ORDER BY Marks DESC, Name ASC`', gu: '`ORDER BY Marks DESC, Name ASC`' }, { en: 'Highest marks first; equal marks sorted by name', gu: 'વધુ marks પહેલાં; સરખા marks નામ પ્રમાણે' }],
        [{ en: '`SELECT TOP (3) ...`', gu: '`SELECT TOP (3) ...`' }, { en: 'First 3 rows', gu: 'પહેલી 3 rows' }],
        [{ en: '`SELECT TOP (3) WITH TIES ...`', gu: '`SELECT TOP (3) WITH TIES ...`' }, { en: 'Also rows that tie with the 3rd', gu: 'ત્રીજી row સાથે બરાબરી વાળી rows પણ' }],
        [{ en: '`SELECT TOP (10) PERCENT ...`', gu: '`SELECT TOP (10) PERCENT ...`' }, { en: 'First 10 percent of rows', gu: 'પહેલી 10 ટકા rows' }],
        [{ en: '`SELECT DISTINCT City ...`', gu: '`SELECT DISTINCT City ...`' }, { en: 'Each city once', gu: 'દરેક city એક વાર' }],
        [{ en: '`ORDER BY Id OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY`', gu: '`ORDER BY Id OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY`' }, { en: 'Skip 20 rows, take the next 10', gu: '20 rows છોડો, પછીની 10 લો' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: '**What about** `LIMIT`? MySQL, PostgreSQL and SQLite write `LIMIT 10 OFFSET 20` at the end of the query. SQL Server has no `LIMIT`: use `TOP (10)` for the first rows, and `OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY` to skip rows.',
        gu: '`LIMIT` **નું શું?** MySQL, PostgreSQL અને SQLite query ના અંતે `LIMIT 10 OFFSET 20` લખે છે. SQL Server માં `LIMIT` નથી: પહેલી rows માટે `TOP (10)` વાપરો, અને rows છોડવા `OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: '`ORDER BY` runs almost at the end of a query, so it can use column aliases. `TOP` and `OFFSET FETCH` cut the result **after** it is sorted. `ASC` (small to big) is the default and `DESC` is the reverse. SQL Server places `NULL` first in ascending order. `DISTINCT` looks at **all** selected columns together, not only the first one.',
        gu: '`ORDER BY` query ના લગભગ અંતે ચાલે છે, એટલે તે column aliases વાપરી શકે છે. `TOP` અને `OFFSET FETCH` result sort થયા **પછી** કાપે છે. `ASC` (નાનાથી મોટું) default છે અને `DESC` ઊલટું. SQL Server ascending ક્રમમાં `NULL` ને પહેલાં મૂકે છે. `DISTINCT` પસંદ કરેલા **બધા** columns ભેગા જુએ છે, ફક્ત પહેલો નહીં.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'For page number `p` with `s` rows per page, skip `(p - 1) * s` rows and fetch `s` rows.',
        gu: 'દરેક page પર `s` rows હોય ત્યારે page number `p` માટે `(p - 1) * s` rows છોડો અને `s` rows લો.',
      },
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use `TOP` for "latest 5 orders" or "3 best students".', gu: '"છેલ્લા 5 orders" કે "3 શ્રેષ્ઠ વિદ્યાર્થી" માટે `TOP` વાપરો.' },
        { en: 'Use `OFFSET FETCH` for pages in a list screen.', gu: 'યાદી વાળા screen ના pages માટે `OFFSET FETCH` વાપરો.' },
        { en: 'Use `DISTINCT` to fill a dropdown with unique values.', gu: 'Dropdown માં unique values ભરવા `DISTINCT` વાપરો.' },
        { en: 'For paging, end `ORDER BY` with a unique column such as `Id`, so a row never appears on two pages.', gu: 'Paging માટે `ORDER BY` ના અંતે `Id` જેવો unique column રાખો, જેથી એક row બે pages પર ન દેખાય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `TOP` without `ORDER BY`. You get some rows, but you cannot say which ones.', gu: '`ORDER BY` વગર `TOP` વાપરવું. અમુક rows મળે, પણ કઈ તે કહી ન શકાય.' },
        { en: 'Using `OFFSET` without `ORDER BY`. It is a syntax error.', gu: '`ORDER BY` વગર `OFFSET` વાપરવું. તે syntax error છે.' },
        { en: 'Adding `DISTINCT` to hide duplicates caused by a wrong join. Fix the join.', gu: 'ખોટા join થી આવતા duplicates છુપાવવા `DISTINCT` મૂકવું. Join સુધારો.' },
        { en: 'Storing numbers as text, then wondering why 100 comes before 9.', gu: 'Numbers ને text તરીકે સાચવવા, પછી 100 એ 9 કરતાં પહેલાં કેમ આવે છે તેની નવાઈ.' },
        { en: 'Expecting very high page numbers to be as fast as page 1. SQL Server still has to pass over all the skipped rows.', gu: 'ખૂબ મોટા page number ને page 1 જેટલા ઝડપી માનવા. છોડેલી બધી rows પરથી SQL Server ને પસાર થવું જ પડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Sort by one and two columns', gu: 'ઉદાહરણ 1: એક અને બે columns થી sort કરો' } },
    {
      type: 'p',
      text: {
        en: 'Sort students by marks from high to low. When marks are equal, sort by name.',
        gu: 'વિદ્યાર્થીઓને વધુથી ઓછા marks પ્રમાણે ગોઠવો. Marks સરખા હોય તો નામ પ્રમાણે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
GO

CREATE TABLE Students (Name nvarchar(20), Marks int);
INSERT INTO Students VALUES (N'Kabir', 72), (N'Diya', 90), (N'Aarav', 72), (N'Meera', 81);

SELECT Name, Marks
FROM Students
ORDER BY Marks DESC, Name ASC;`,
      output: `Name   Marks
Diya   90
Meera  81
Aarav  72
Kabir  72`,
    },
    { type: 'h', text: { en: 'Example 2: TOP and WITH TIES', gu: 'ઉદાહરણ 2: TOP અને WITH TIES' } },
    {
      type: 'p',
      text: {
        en: 'Two players share the second score. `TOP (2)` cuts one of them out, while `WITH TIES` keeps both.',
        gu: 'બે ખેલાડીઓનો બીજો score સરખો છે. `TOP (2)` તેમાંથી એકને કાપી નાખે છે, જ્યારે `WITH TIES` બંનેને રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Players;
GO

CREATE TABLE Players (Id int, Name nvarchar(20), Runs int);
INSERT INTO Players VALUES (1, N'Yash', 95), (2, N'Isha', 80), (3, N'Rohan', 80), (4, N'Neha', 40);

SELECT TOP (2) Name, Runs
FROM Players
ORDER BY Runs DESC, Id;

SELECT TOP (2) WITH TIES Name, Runs
FROM Players
ORDER BY Runs DESC;`,
      output: `Name  Runs
Yash  95
Isha  80

Name   Runs
Yash   95
Isha   80
Rohan  80`,
    },
    {
      type: 'p',
      text: {
        en: 'With `WITH TIES` the two players with 80 runs may swap places, because nothing says which comes first.',
        gu: '`WITH TIES` માં 80 runs વાળા બે ખેલાડીની જગ્યા અદલબદલ થઈ શકે, કારણ કે કોણ પહેલું તે કશું કહેતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Unique values with DISTINCT', gu: 'ઉદાહરણ 3: DISTINCT થી unique values' } },
    {
      type: 'p',
      text: {
        en: 'First list each city once. Then list each pair of city and area once. Finally count the different cities.',
        gu: 'પહેલાં દરેક city એક વાર બતાવો. પછી city અને area ની દરેક જોડી એક વાર. છેલ્લે જુદાં cities ગણો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Deliveries;
GO

CREATE TABLE Deliveries (Id int, City nvarchar(20), Area nvarchar(20));
INSERT INTO Deliveries VALUES
    (1, N'Surat', N'Adajan'),
    (2, N'Rajkot', N'Kalawad'),
    (3, N'Surat', N'Vesu'),
    (4, N'Surat', N'Adajan');

SELECT DISTINCT City FROM Deliveries ORDER BY City;

SELECT DISTINCT City, Area FROM Deliveries ORDER BY City, Area;

SELECT COUNT(DISTINCT City) AS CityCount FROM Deliveries;`,
      output: `City
Rajkot
Surat

City    Area
Rajkot  Kalawad
Surat   Adajan
Surat   Vesu

CityCount
2`,
    },
    { type: 'h', text: { en: 'Example 4: Page through a list', gu: 'ઉદાહરણ 4: યાદીને page પ્રમાણે જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Seven books, three per page. Page 2 skips 3 rows. Page 3 has only one row left.',
        gu: 'સાત પુસ્તક, દરેક page પર ત્રણ. Page 2 માટે 3 rows છોડાય છે. Page 3 માં એક જ row બાકી છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Books;
GO

CREATE TABLE Books (Id int PRIMARY KEY, Title nvarchar(30));
INSERT INTO Books VALUES
    (1, N'Maths'), (2, N'Science'), (3, N'English'), (4, N'Gujarati'),
    (5, N'History'), (6, N'Geography'), (7, N'Computer');

-- Page 2
SELECT Id, Title FROM Books
ORDER BY Id
OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY;

-- Page 3
SELECT Id, Title FROM Books
ORDER BY Id
OFFSET 6 ROWS FETCH NEXT 3 ROWS ONLY;`,
      output: `Id  Title
4   Gujarati
5   History
6   Geography

Id  Title
7   Computer`,
    },
    { type: 'h', text: { en: 'Example 5: A product page with total count', gu: 'ઉદાહરણ 5: કુલ count સાથે product page' } },
    {
      type: 'p',
      text: {
        en: 'This is what a shop screen needs: filter, sort by price, return one page and also say how many products matched. `COUNT(*) OVER()` counts the rows before the page is cut.',
        gu: 'દુકાનના screen ને આ જોઈએ છે: filter કરો, ભાવ પ્રમાણે ગોઠવો, એક page આપો અને કેટલી products મળી તે પણ કહો. `COUNT(*) OVER()` page કપાતા પહેલાંની rows ગણે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Products;
GO

CREATE TABLE Products (Id int PRIMARY KEY, Name nvarchar(30), Category nvarchar(20), Price int);
INSERT INTO Products VALUES
    (1, N'Pen', N'Stationery', 10),
    (2, N'Notebook', N'Stationery', 40),
    (3, N'Soap', N'Grocery', 35),
    (4, N'Bag', N'Stationery', 450),
    (5, N'Scale', N'Stationery', 15),
    (6, N'Eraser', N'Stationery', 5);

DECLARE @PageNumber int = 2;
DECLARE @PageSize   int = 2;

SELECT Name,
       Price,
       COUNT(*) OVER () AS TotalRows
FROM Products
WHERE Category = N'Stationery'
ORDER BY Price DESC, Id
OFFSET (@PageNumber - 1) * @PageSize ROWS
FETCH NEXT @PageSize ROWS ONLY;`,
      output: `Name   Price  TotalRows
Scale  15     5
Pen    10     5`,
    },
    {
      type: 'list',
      items: [
        { en: 'The sorted list is Bag, Notebook, Scale, Pen, Eraser, so page 2 shows Scale and Pen.', gu: 'ક્રમમાં યાદી Bag, Notebook, Scale, Pen, Eraser છે, એટલે page 2 માં Scale અને Pen આવે છે.' },
        { en: 'If the page number is past the end, no rows come back, so the total is not returned either. Run a separate `COUNT(*)` if you need it then.', gu: 'Page number અંત પછીનો હોય તો કોઈ row આવતી નથી, એટલે total પણ મળતું નથી. ત્યારે જોઈએ તો અલગ `COUNT(*)` ચલાવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If the order of rows matters, write `ORDER BY`. There is no other guarantee.',
        gu: 'Rows નો ક્રમ મહત્વનો હોય તો `ORDER BY` લખો. બીજી કોઈ ખાતરી નથી.',
      },
    },
  ],
  questions: [],
};
