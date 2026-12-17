import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-aggregate-group-by',
  title: { en: 'Aggregates and GROUP BY', gu: 'Aggregates અને GROUP BY' },
  summary: {
    en: 'Turn many rows into totals and averages with COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING and ROLLUP.',
    gu: 'COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING અને ROLLUP થી ઘણી rows માંથી totals અને સરેરાશ કાઢો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **aggregate function** reads many rows and gives back one answer: how many, how much in total, the average, the smallest or the biggest. `GROUP BY` splits the rows into groups first, so you get one answer **per group**.',
        gu: '**Aggregate function** ઘણી rows વાંચીને એક જવાબ આપે છે: કેટલી, કુલ કેટલું, સરેરાશ, સૌથી નાનું કે સૌથી મોટું. `GROUP BY` પહેલાં rows ને groups માં વહેંચે છે, એટલે **દરેક group દીઠ** એક જવાબ મળે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'A shop owner does not want to read 10,000 bills. The owner wants "sales per city" or "best month". The database can add these up far faster than loading every row into your program.',
        gu: 'દુકાનદારને 10,000 bills વાંચવા નથી. તેને "શહેર દીઠ વેચાણ" કે "સૌથી સારો મહિનો" જોઈએ. દરેક row program માં લાવવા કરતાં database આ સરવાળા ઘણા ઝડપથી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You have a bag of mixed coins. First you make one pile for each kind of coin (`GROUP BY`), then you count each pile (`COUNT`). If you keep only the piles with more than 10 coins, that is `HAVING`.',
        gu: 'તમારી પાસે મિશ્ર સિક્કાની થેલી છે. પહેલાં દરેક પ્રકારના સિક્કાની અલગ ઢગલી કરો (`GROUP BY`), પછી દરેક ઢગલી ગણો (`COUNT`). 10 થી વધુ સિક્કાવાળી ઢગલીઓ જ રાખો, એ `HAVING` છે.',
      },
    },
    { type: 'h', text: { en: 'The five main aggregates', gu: 'પાંચ મુખ્ય aggregates' } },
    {
      type: 'table',
      head: [
        { en: 'Function', gu: 'Function' },
        { en: 'Gives', gu: 'શું આપે' },
        { en: 'NULL values', gu: 'NULL values' },
      ],
      rows: [
        [{ en: '`COUNT(*)`', gu: '`COUNT(*)`' }, { en: 'Number of rows', gu: 'Rows ની સંખ્યા' }, { en: 'Counted', gu: 'ગણાય છે' }],
        [{ en: '`COUNT(column)`', gu: '`COUNT(column)`' }, { en: 'Number of values in the column', gu: 'Column ની values ની સંખ્યા' }, { en: 'Skipped', gu: 'છોડી દેવાય' }],
        [{ en: '`SUM`', gu: '`SUM`' }, { en: 'Total', gu: 'સરવાળો' }, { en: 'Skipped', gu: 'છોડી દેવાય' }],
        [{ en: '`AVG`', gu: '`AVG`' }, { en: 'Average', gu: 'સરેરાશ' }, { en: 'Skipped', gu: 'છોડી દેવાય' }],
        [{ en: '`MIN` / `MAX`', gu: '`MIN` / `MAX`' }, { en: 'Smallest / biggest, also for text and dates', gu: 'સૌથી નાનું / મોટું, text અને તારીખ માટે પણ' }, { en: 'Skipped', gu: 'છોડી દેવાય' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'SQL Server works in this order, which is different from the order you write:',
        gu: 'SQL Server આ ક્રમમાં કામ કરે છે, જે તમે લખો તે ક્રમથી જુદો છે:',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`FROM`: take the rows.', gu: '`FROM`: rows લો.' },
        { en: '`WHERE`: remove single rows.', gu: '`WHERE`: એક-એક row કાઢો.' },
        { en: '`GROUP BY`: make the groups.', gu: '`GROUP BY`: groups બનાવો.' },
        { en: '`HAVING`: remove whole groups.', gu: '`HAVING`: આખા groups કાઢો.' },
        { en: '`SELECT`, then `ORDER BY`: show and sort the answer.', gu: '`SELECT`, પછી `ORDER BY`: જવાબ બતાવો અને sort કરો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: '`GROUP BY ROLLUP (A, B)` adds extra rows: a subtotal for every `A` and one grand total at the end. In those extra rows the rolled-up column shows NULL, and `GROUPING(column)` returns 1 there.',
        gu: '`GROUP BY ROLLUP (A, B)` વધારાની rows ઉમેરે છે: દરેક `A` નો subtotal અને છેલ્લે એક grand total. એ વધારાની rows માં rollup થયેલો column NULL બતાવે છે, અને ત્યાં `GROUPING(column)` 1 આપે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Dashboards, monthly reports and counts on a screen.', gu: 'Dashboards, માસિક reports અને screen પરના counts.' },
        { en: 'Finding duplicates: group by the column and keep `HAVING COUNT(*) > 1`.', gu: 'Duplicates શોધવા: column પર group કરો અને `HAVING COUNT(*) > 1` રાખો.' },
        { en: 'Reports that need subtotals and a grand total in one query.', gu: 'એક જ query માં subtotals અને grand total જોઈએ તેવા reports.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Selecting a column that is neither in `GROUP BY` nor inside an aggregate. SQL Server raises an error.', gu: '`GROUP BY` માં પણ ન હોય અને aggregate માં પણ ન હોય તેવો column select કરવો. SQL Server error આપે છે.' },
        { en: 'Using `WHERE SUM(Amount) > 100`. A total is known only after grouping, so write it in `HAVING`.', gu: '`WHERE SUM(Amount) > 100` લખવું. સરવાળો grouping પછી જ ખબર પડે, એટલે તે `HAVING` માં લખો.' },
        { en: '`AVG` of an integer column gives an integer. Multiply by `1.0` to keep decimals.', gu: 'Integer column નો `AVG` integer જ આપે. Decimals રાખવા `1.0` વડે ગુણો.' },
        { en: 'Forgetting that `AVG` skips NULL. A missing mark is not counted as zero.', gu: '`AVG` NULL ને છોડે છે તે ભૂલવું. ખૂટતા marks zero ગણાતા નથી.' },
        { en: 'Expecting `GROUP BY` to sort the result. Add `ORDER BY`.', gu: '`GROUP BY` result ને sort કરશે એમ માનવું. `ORDER BY` ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Counting rows', gu: 'ઉદાહરણ 1: Rows ગણો' } },
    {
      type: 'p',
      text: {
        en: 'Three ways to count give three different answers.',
        gu: 'ગણવાની ત્રણ રીત ત્રણ જુદા જવાબ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20), City varchar(20) NULL);
INSERT INTO Students VALUES
    (1, 'Asha', 'Surat'), (2, 'Ravi', 'Rajkot'), (3, 'Meera', 'Surat'),
    (4, 'Jay', NULL),     (5, 'Nita', 'Vadodara');

SELECT COUNT(*)             AS AllStudents,
       COUNT(City)          AS WithCity,
       COUNT(DISTINCT City) AS DifferentCities
FROM Students;`,
      output: `AllStudents WithCity DifferentCities
5           4        3`,
    },
    {
      type: 'p',
      text: {
        en: 'Jay has no city, so `COUNT(City)` skips him. `DISTINCT` counts Surat only once.',
        gu: 'Jay નું city નથી, એટલે `COUNT(City)` તેને છોડે છે. `DISTINCT` Surat ને એક જ વાર ગણે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Total, average, lowest and highest', gu: 'ઉદાહરણ 2: સરવાળો, સરેરાશ, સૌથી ઓછું અને વધુ' } },
    {
      type: 'p',
      text: {
        en: 'One query gives a summary of the whole class. Notice the difference between the two averages.',
        gu: 'એક query આખા class નો સાર આપે છે. બે સરેરાશ વચ્ચેનો ફરક જુઓ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Marks;
CREATE TABLE Marks (Id int PRIMARY KEY, Name varchar(20), Score int NULL);
INSERT INTO Marks VALUES (1, 'Asha', 80), (2, 'Ravi', 65), (3, 'Meera', 92), (4, 'Jay', NULL);

SELECT SUM(Score)                              AS Total,
       AVG(Score)                              AS IntAverage,
       CAST(AVG(Score * 1.0) AS decimal(5,2))  AS Average,
       MIN(Score)                              AS Lowest,
       MAX(Score)                              AS Highest
FROM Marks;`,
      output: `Total IntAverage Average Lowest Highest
237   79         79.00   65     92`,
    },
    {
      type: 'p',
      text: {
        en: 'The average is 237 / 3, not 237 / 4, because the NULL score is skipped. Here the answer is exactly 79; with other numbers the integer average would drop the decimals.',
        gu: 'NULL score છોડાય છે, એટલે સરેરાશ 237 / 3 છે, 237 / 4 નહીં. અહીં જવાબ બરાબર 79 છે; બીજા numbers માં integer સરેરાશ decimals કાઢી નાખત.',
      },
    },
    { type: 'h', text: { en: 'Example 3: One line per city', gu: 'ઉદાહરણ 3: દરેક શહેર માટે એક line' } },
    {
      type: 'p',
      text: {
        en: 'Group the orders by city to see how many orders and how much money each city brought.',
        gu: 'દરેક શહેરમાંથી કેટલા orders અને કેટલા પૈસા આવ્યા તે જોવા orders ને city પ્રમાણે group કરો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;
CREATE TABLE Orders (Id int PRIMARY KEY, City varchar(20), Amount int);
INSERT INTO Orders VALUES
    (1, 'Surat', 500), (2, 'Rajkot', 300), (3, 'Surat', 700),
    (4, 'Ahmedabad', 900), (5, 'Rajkot', 100);

SELECT City, COUNT(*) AS Orders, SUM(Amount) AS Total, MAX(Amount) AS Biggest
FROM Orders
GROUP BY City
ORDER BY Total DESC;`,
      output: `City      Orders Total Biggest
Surat     2      1200  700
Ahmedabad 1      900   900
Rajkot    2      400   300`,
    },
    { type: 'h', text: { en: 'Example 4: WHERE and HAVING together', gu: 'ઉદાહરણ 4: WHERE અને HAVING સાથે' } },
    {
      type: 'p',
      text: {
        en: 'Which customers have paid more than 1000 in total, counting only paid bills? `WHERE` drops cancelled bills first, and `HAVING` then drops small customers.',
        gu: 'ફક્ત paid bills ગણીને, કયા customers એ કુલ 1000 થી વધુ ચૂકવ્યા? `WHERE` પહેલાં cancelled bills કાઢે છે, પછી `HAVING` નાના customers ને કાઢે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Bills;
CREATE TABLE Bills (Id int PRIMARY KEY, Customer varchar(20), Amount int, Status varchar(10));
INSERT INTO Bills VALUES
    (1, 'Kiran', 800,  'Paid'),
    (2, 'Kiran', 600,  'Paid'),
    (3, 'Sonal', 2000, 'Cancelled'),
    (4, 'Sonal', 400,  'Paid'),
    (5, 'Vivek', 1500, 'Paid');

SELECT Customer, COUNT(*) AS PaidBills, SUM(Amount) AS Total
FROM Bills
WHERE Status = 'Paid'
GROUP BY Customer
HAVING SUM(Amount) > 1000
ORDER BY Customer;`,
      output: `Customer PaidBills Total
Kiran    2         1400
Vivek    1         1500`,
    },
    {
      type: 'p',
      text: {
        en: 'Sonal is missing: without the cancelled bill her total is only 400.',
        gu: 'Sonal નથી: cancelled bill કાઢ્યા પછી તેનો સરવાળો ફક્ત 400 છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Sales report with ROLLUP', gu: 'ઉદાહરણ 5: ROLLUP થી sales report' } },
    {
      type: 'p',
      text: {
        en: 'A manager wants sales per city and item, a subtotal per city and one grand total. `ROLLUP` does all of it in one query.',
        gu: 'Manager ને city અને item દીઠ વેચાણ, દરેક city નો subtotal અને એક grand total જોઈએ છે. `ROLLUP` આ બધું એક query માં કરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS ShopSales;
CREATE TABLE ShopSales (City varchar(20), Item varchar(20), Amount int);
INSERT INTO ShopSales VALUES
    ('Rajkot', 'Rice', 400), ('Rajkot', 'Sugar', 200),
    ('Surat',  'Rice', 500), ('Surat',  'Rice', 100), ('Surat', 'Sugar', 300);

SELECT CASE WHEN GROUPING(City) = 1 THEN 'All cities' ELSE City END AS City,
       CASE WHEN GROUPING(Item) = 1 THEN 'All items'  ELSE Item END AS Item,
       SUM(Amount) AS Total
FROM ShopSales
GROUP BY ROLLUP (City, Item)
ORDER BY GROUPING(City), ShopSales.City, GROUPING(Item), ShopSales.Item;`,
      output: `City       Item      Total
Rajkot     Rice      400
Rajkot     Sugar     200
Rajkot     All items 600
Surat      Rice      600
Surat      Sugar     300
Surat      All items 900
All cities All items 1500`,
    },
    {
      type: 'list',
      items: [
        { en: '`GROUPING` tells a total row apart from a real NULL stored in the table.', gu: '`GROUPING` total row અને table માં સાચેસાચ સાચવેલા NULL વચ્ચે ફરક બતાવે છે.' },
        { en: 'The order of columns in `ROLLUP` matters: `(City, Item)` gives subtotals per city, not per item.', gu: '`ROLLUP` માં columns નો ક્રમ મહત્ત્વનો છે: `(City, Item)` city દીઠ subtotal આપે, item દીઠ નહીં.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Filter rows with `WHERE` as early as you can. `HAVING` is for conditions that need a total or a count.',
        gu: 'બને તેટલી વહેલી rows ને `WHERE` થી filter કરો. `HAVING` સરવાળો કે count માંગતી conditions માટે છે.',
      },
    },
  ],
  questions: [],
};
