import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-query-optimization',
  title: { en: 'Query Optimization', gu: 'Query Optimization (query ઝડપી બનાવવી)' },
  summary: {
    en: 'Write queries SQL Server can run quickly: sargable conditions, statistics, plans, parameter sniffing, N+1 and SELECT *.',
    gu: 'SQL Server ઝડપથી ચલાવી શકે તેવી queries લખો: sargable conditions, statistics, plans, parameter sniffing, N+1 અને SELECT *.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Query optimization** means getting the same result with less work. Inside SQL Server, the **query optimizer** looks at your query and chooses a **plan**: which index to read, how to join and in what order.',
        gu: '**Query optimization** એટલે ઓછા કામે એ જ પરિણામ મેળવવું. SQL Server ની અંદર **query optimizer** તમારી query જોઈને **plan** પસંદ કરે છે: કયો index વાંચવો, join કેવી રીતે અને કયા ક્રમમાં કરવું.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A slow query makes the whole page slow, uses more CPU and holds locks longer, so other users wait too. Often a small change in how the query is written makes it many times faster.',
        gu: 'ધીમી query આખું page ધીમું કરે છે, વધુ CPU વાપરે છે અને locks લાંબા સમય પકડે છે, એટલે બીજા users પણ રાહ જુએ છે. ઘણી વાર query લખવાની રીતમાં નાનો ફેરફાર તેને અનેક ગણી ઝડપી બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The optimizer is like a map app. It guesses traffic from old information and picks a route. With fresh information it picks well. With old information it may send you into a jam.',
        gu: 'Optimizer map app જેવો છે. તે પહેલાંની માહિતી પરથી traffic નો અંદાજ કરી રસ્તો પસંદ કરે છે. તાજી માહિતી હોય તો સારો રસ્તો, જૂની માહિતી હોય તો ભીડમાં મોકલી દે.',
      },
    },
    { type: 'h', text: { en: 'Measure first', gu: 'પહેલાં માપો' } },
    {
      type: 'list',
      items: [
        { en: '`SET STATISTICS IO ON` shows **logical reads**: how many 8 KB pages were read. Fewer is better.', gu: '`SET STATISTICS IO ON` **logical reads** બતાવે છે: કેટલાં 8 KB pages વંચાયાં. ઓછાં સારાં.' },
        { en: '`SET STATISTICS TIME ON` shows CPU time and total time.', gu: '`SET STATISTICS TIME ON` CPU time અને કુલ સમય બતાવે છે.' },
        { en: 'In SSMS `Ctrl + M` shows the **actual execution plan**. Read from right to left, and look for scans on big tables, Key Lookups and thick arrows.', gu: 'SSMS માં `Ctrl + M` **actual execution plan** બતાવે છે. જમણેથી ડાબે વાંચો, અને મોટા tables પરના scans, Key Lookups અને જાડા arrows શોધો.' },
        { en: 'Compare **estimated rows** with **actual rows**. A very large gap means the optimizer guessed wrongly.', gu: '**Estimated rows** ને **actual rows** સાથે સરખાવો. બહુ મોટો ફરક એટલે optimizer નો અંદાજ ખોટો.' },
      ],
    },
    { type: 'h', text: { en: 'Sargable conditions', gu: 'Sargable conditions' } },
    {
      type: 'p',
      text: {
        en: 'A condition is **sargable** when SQL Server can use it to jump into an index. Keep the column alone on one side, and do the calculation on the other side.',
        gu: 'Condition **sargable** ત્યારે કહેવાય જ્યારે SQL Server તેનાથી index માં સીધો કૂદી શકે. Column ને એક બાજુ એકલો રાખો, અને ગણતરી બીજી બાજુ કરો.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Slow (not sargable)', gu: 'ધીમું (sargable નથી)' },
        { en: 'Fast (sargable)', gu: 'ઝડપી (sargable)' },
      ],
      rows: [
        [{ en: '`Price * 2 > 1000`', gu: '`Price * 2 > 1000`' }, { en: '`Price > 500`', gu: '`Price > 500`' }],
        [{ en: '`LEFT(Name, 1) = \'A\'`', gu: '`LEFT(Name, 1) = \'A\'`' }, { en: '`Name LIKE \'A%\'`', gu: '`Name LIKE \'A%\'`' }],
        [{ en: '`YEAR(OrderDate) = 2026`', gu: '`YEAR(OrderDate) = 2026`' }, { en: '`OrderDate >= \'2026-01-01\' AND OrderDate < \'2027-01-01\'`', gu: '`OrderDate >= \'2026-01-01\' AND OrderDate < \'2027-01-01\'`' }],
        [{ en: '`ISNULL(City, \'\') = \'Surat\'`', gu: '`ISNULL(City, \'\') = \'Surat\'`' }, { en: '`City = \'Surat\'`', gu: '`City = \'Surat\'`' }],
      ],
    },
    { type: 'h', text: { en: 'Statistics', gu: 'Statistics' } },
    {
      type: 'p',
      text: {
        en: '**Statistics** are small summaries of how values are spread in a column. The optimizer uses them to guess how many rows a condition will return. SQL Server updates them automatically after enough changes, but on large tables that can be too late, so you may update them yourself.',
        gu: '**Statistics** column માં values કેવી રીતે વહેંચાયેલી છે તેનો નાનો સારાંશ છે. Condition કેટલી rows આપશે તેનો અંદાજ કરવા optimizer તે વાપરે છે. પૂરતા ફેરફાર પછી SQL Server તેને આપોઆપ update કરે છે, પણ મોટા tables પર તે મોડું પડી શકે, એટલે તમે જાતે પણ update કરી શકો.',
      },
    },
    { type: 'h', text: { en: 'Parameter sniffing', gu: 'Parameter sniffing' } },
    {
      type: 'p',
      text: {
        en: 'When a stored procedure or parameterized query runs first, SQL Server looks at the parameter value, builds a plan for it and **saves** the plan. Later calls reuse it. This is usually good. It is bad when one value returns 10 rows and another returns millions. Newer versions can handle some of these cases automatically, but not all.',
        gu: 'Stored procedure કે parameterized query પહેલી વાર ચાલે ત્યારે SQL Server parameter ની value જોઈને plan બનાવે છે અને તેને **save** કરે છે. પછીના calls એ જ plan વાપરે છે. સામાન્ય રીતે આ સારું છે. એક value 10 rows આપે અને બીજી લાખો, ત્યારે તે નુકસાન કરે છે. નવાં versions આવા અમુક કિસ્સા આપોઆપ સંભાળે છે, પણ બધા નહીં.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`OPTION (RECOMPILE)`: build a fresh plan every time. Good for queries that do not run very often.', gu: '`OPTION (RECOMPILE)`: દર વખતે નવો plan. બહુ વારંવાર ન ચાલતી queries માટે સારું.' },
        { en: '`OPTION (OPTIMIZE FOR (@x = value))`: build the plan for a typical value.', gu: '`OPTION (OPTIMIZE FOR (@x = value))`: સામાન્ય value માટે plan બનાવો.' },
        { en: 'A **covering index** often removes the problem, because one plan is then good for every value.', gu: '**Covering index** ઘણી વાર સમસ્યા જ દૂર કરે છે, કારણ કે પછી એક plan દરેક value માટે સારો રહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'N+1 and SELECT *', gu: 'N+1 અને SELECT *' } },
    {
      type: 'p',
      text: {
        en: '**N+1** means one query to get a list, then one more query for every item. With 500 customers that is 501 trips to the database. `SELECT *` reads and sends columns you never use, and stops a small index from covering the query.',
        gu: '**N+1** એટલે list લાવવા એક query, પછી દરેક item માટે એક વધુ query. 500 customers હોય તો database ના 501 ફેરા. `SELECT *` એવા columns પણ વાંચે અને મોકલે છે જે તમે વાપરતા નથી, અને નાના index ને query cover કરતાં રોકે છે.',
      },
    },
    { type: 'h', text: { en: 'When to optimize', gu: 'ક્યારે optimize કરવું' } },
    {
      type: 'p',
      text: {
        en: 'Optimize the queries that are slow or run very often. Test with data close to the real size: with 10 rows every query looks fast.',
        gu: 'ધીમી કે બહુ વારંવાર ચાલતી queries optimize કરો. સાચા કદની નજીકના data સાથે test કરો: 10 rows પર દરેક query ઝડપી લાગે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Changing things without measuring before and after.', gu: 'પહેલાં અને પછી માપ્યા વગર ફેરફાર કરવા.' },
        { en: 'Clearing the whole plan cache on a production server to "fix" one query.', gu: 'એક query "સુધારવા" production server નો આખો plan cache સાફ કરવો.' },
        { en: 'Adding query hints everywhere. They stay even after the data changes.', gu: 'બધે query hints મૂકવા. Data બદલાયા પછી પણ તે રહે છે.' },
        { en: 'Lazy loading in EF Core inside a loop, which silently creates N+1.', gu: 'Loop ની અંદર EF Core નું lazy loading, જે ચૂપચાપ N+1 બનાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Make a condition sargable', gu: 'ઉદાહરણ 1: Condition ને sargable બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'We create 20,000 products with an index on `Price`. Both queries ask the same question, but the first one does arithmetic on the column.',
        gu: 'આપણે `Price` પર index સાથે 20,000 products બનાવીએ છીએ. બંને query એ જ સવાલ પૂછે છે, પણ પહેલી column પર ગણતરી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Products;

CREATE TABLE Products (Id int PRIMARY KEY, Price int NOT NULL);

INSERT INTO Products (Id, Price)
SELECT n, n
FROM (SELECT TOP (20000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects a CROSS JOIN sys.all_objects b) AS numbers;

CREATE INDEX IX_Products_Price ON Products (Price);

SET STATISTICS IO ON;

SELECT COUNT(*) AS SlowWay FROM Products WHERE Price * 2 > 39000;

SELECT COUNT(*) AS FastWay FROM Products WHERE Price > 19500;

SET STATISTICS IO OFF;`,
      output: `SlowWay
500
logical reads 37

FastWay
500
logical reads 4`,
    },
    {
      type: 'p',
      text: {
        en: 'The real message is longer; only the `logical reads` part is shown, and your numbers may differ a little. The first query read the whole index. The second jumped to price 19501 and read only what it needed.',
        gu: 'સાચો message લાંબો હોય છે; ફક્ત `logical reads` વાળો ભાગ બતાવ્યો છે, અને તમારા આંકડા થોડા જુદા હોઈ શકે. પહેલી query એ આખો index વાંચ્યો. બીજી સીધી price 19501 પર ગઈ અને જરૂર પૂરતું વાંચ્યું.',
      },
    },
    { type: 'h', text: { en: 'Example 2: The cost of SELECT *', gu: 'ઉદાહરણ 2: SELECT * ની કિંમત' } },
    {
      type: 'p',
      text: {
        en: 'The table has a big `Notes` column. The index on `City` contains `Name` too. Asking only for the needed columns lets the index answer alone.',
        gu: 'Table માં મોટો `Notes` column છે. `City` પરના index માં `Name` પણ છે. ફક્ત જરૂરી columns માંગો તો index એકલો જ જવાબ આપી દે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Customers;

CREATE TABLE Customers
(
    Id    int PRIMARY KEY,
    Name  varchar(50)  NOT NULL,
    City  varchar(30)  NOT NULL,
    Notes char(1000)   NOT NULL
);

INSERT INTO Customers (Id, Name, City, Notes)
SELECT n, CONCAT('Customer ', n),
       CASE WHEN n % 100 = 0 THEN 'Bhuj' ELSE 'Surat' END, 'x'
FROM (SELECT TOP (5000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects a CROSS JOIN sys.all_objects b) AS numbers;

CREATE INDEX IX_Customers_City ON Customers (City) INCLUDE (Name);

DECLARE @id int, @name varchar(50), @city varchar(30), @notes char(1000);

SET STATISTICS IO ON;

-- every column
SELECT @id = Id, @name = Name, @city = City, @notes = Notes
FROM Customers WHERE City = 'Bhuj';

-- only what the screen shows
SELECT @id = Id, @name = Name FROM Customers WHERE City = 'Bhuj';

SET STATISTICS IO OFF;`,
      output: `Query            Logical reads
all columns      about 160
only Id and Name 2`,
    },
    {
      type: 'list',
      items: [
        { en: 'The output is a short summary of the two `STATISTICS IO` messages.', gu: 'Output બંને `STATISTICS IO` messages નો ટૂંકો સારાંશ છે.' },
        { en: 'We store results in variables only to keep the screen small. `SELECT *` costs the same as listing every column.', gu: 'Screen નાની રાખવા જ પરિણામ variables માં લીધાં છે. `SELECT *` ની કિંમત બધા columns લખવા જેટલી જ છે.' },
        { en: 'The first query had to visit the table again for `Notes` (a Key Lookup) for each of the 50 rows.', gu: 'પહેલી query ને 50 rows માંથી દરેક માટે `Notes` લેવા ફરી table માં જવું પડ્યું (Key Lookup).' },
      ],
    },
    { type: 'h', text: { en: 'Example 3: See old statistics and refresh them', gu: 'ઉદાહરણ 3: જૂના statistics જુઓ અને તાજા કરો' } },
    {
      type: 'p',
      text: {
        en: 'We add rows after the index is built. `modification_counter` shows how many changes the statistics have not seen yet.',
        gu: 'Index બન્યા પછી આપણે rows ઉમેરીએ છીએ. `modification_counter` બતાવે છે કે કેટલા ફેરફાર statistics એ હજી જોયા નથી.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Admissions;

CREATE TABLE Admissions (Id int IDENTITY PRIMARY KEY, City varchar(20) NOT NULL);

INSERT INTO Admissions (City)
SELECT TOP (1000) 'Surat' FROM sys.all_objects;

CREATE INDEX IX_Admissions_City ON Admissions (City);

INSERT INTO Admissions (City)
SELECT TOP (300) 'Rajkot' FROM sys.all_objects;

SELECT p.rows, p.modification_counter
FROM sys.stats s
CROSS APPLY sys.dm_db_stats_properties(s.object_id, s.stats_id) p
WHERE s.object_id = OBJECT_ID('Admissions') AND s.name = 'IX_Admissions_City';

UPDATE STATISTICS Admissions IX_Admissions_City WITH FULLSCAN;

SELECT p.rows, p.modification_counter
FROM sys.stats s
CROSS APPLY sys.dm_db_stats_properties(s.object_id, s.stats_id) p
WHERE s.object_id = OBJECT_ID('Admissions') AND s.name = 'IX_Admissions_City';

SELECT CAST(h.range_high_key AS varchar(20)) AS City, h.equal_rows
FROM sys.stats s
CROSS APPLY sys.dm_db_stats_histogram(s.object_id, s.stats_id) h
WHERE s.object_id = OBJECT_ID('Admissions') AND s.name = 'IX_Admissions_City'
ORDER BY h.step_number;`,
      output: `rows modification_counter
1000 300

rows modification_counter
1300 0

City   equal_rows
Rajkot 300
Surat  1000`,
    },
    {
      type: 'p',
      text: {
        en: 'Before the update the optimizer did not know that Rajkot exists. The last result is the **histogram**: the picture of the data that it uses now.',
        gu: 'Update પહેલાં optimizer ને ખબર જ નહોતી કે Rajkot છે. છેલ્લું પરિણામ **histogram** છે: data નું એ ચિત્ર જે તે હવે વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Parameter sniffing', gu: 'ઉદાહરણ 4: Parameter sniffing' } },
    {
      type: 'p',
      text: {
        en: 'The first call asks for a few recent bills, so SQL Server saves a plan that uses the index and looks up each row. The second call asks for all bills and reuses that plan. The second procedure uses `OPTION (RECOMPILE)`.',
        gu: 'પહેલો call થોડાં નવાં bills માંગે છે, એટલે SQL Server index વાપરીને દરેક row lookup કરતો plan save કરે છે. બીજો call બધાં bills માંગે છે અને એ જ plan વાપરે છે. બીજી procedure `OPTION (RECOMPILE)` વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS GetBills;
DROP PROCEDURE IF EXISTS GetBillsFresh;
DROP TABLE IF EXISTS Bills;

CREATE TABLE Bills (Id int PRIMARY KEY, BillDate date NOT NULL, Amount int NOT NULL);

INSERT INTO Bills (Id, BillDate, Amount)
SELECT n, DATEADD(DAY, n / 20, '2024-01-01'), 100
FROM (SELECT TOP (20000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects a CROSS JOIN sys.all_objects b) AS numbers;

CREATE INDEX IX_Bills_Date ON Bills (BillDate);
GO
CREATE PROCEDURE GetBills @From date AS
    SELECT COUNT(*) AS Bills, SUM(Amount) AS Total FROM Bills WHERE BillDate >= @From;
GO
CREATE PROCEDURE GetBillsFresh @From date AS
    SELECT COUNT(*) AS Bills, SUM(Amount) AS Total FROM Bills WHERE BillDate >= @From
    OPTION (RECOMPILE);
GO
SET STATISTICS IO ON;

EXEC GetBills @From = '2026-09-26';        -- few rows: plan is saved
EXEC GetBills @From = '2024-01-01';        -- all rows: same plan reused
EXEC GetBillsFresh @From = '2024-01-01';   -- plan made for this value

SET STATISTICS IO OFF;`,
      output: `Bills Total
21    2100
logical reads: under 100

Bills Total
20000 2000000
logical reads: more than 40000

Bills Total
20000 2000000
logical reads: under 100`,
    },
    {
      type: 'p',
      text: {
        en: 'The output shortens the `STATISTICS IO` messages. The same query with the same data read hundreds of times more pages, only because of the saved plan. A covering index, `(BillDate) INCLUDE (Amount)`, would also fix it.',
        gu: 'Output માં `STATISTICS IO` messages ટૂંકા કર્યા છે. ફક્ત save થયેલા plan ને કારણે એ જ query એ એ જ data પર સેંકડો ગણાં વધુ pages વાંચ્યાં. `(BillDate) INCLUDE (Amount)` covering index પણ તે સુધારે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Fix an N+1 problem', gu: 'ઉદાહરણ 5: N+1 સમસ્યા સુધારો' } },
    {
      type: 'p',
      text: {
        en: 'The loop behaves like application code that asks for orders once per customer. Then one query with `JOIN` and `GROUP BY` gives the same report.',
        gu: 'Loop એવા application code જેવું વર્તે છે જે customer દીઠ એક વાર orders માંગે છે. પછી `JOIN` અને `GROUP BY` વાળી એક query એ જ report આપે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customers;

CREATE TABLE Customers (Id int PRIMARY KEY, Name varchar(30) NOT NULL);
CREATE TABLE Orders (Id int IDENTITY PRIMARY KEY, CustomerId int NOT NULL, Amount int NOT NULL);
CREATE INDEX IX_Orders_Customer ON Orders (CustomerId) INCLUDE (Amount);

INSERT INTO Customers VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meena');
INSERT INTO Orders (CustomerId, Amount) VALUES (1, 500), (1, 250), (2, 900);

-- N+1 way: one query for the list, then one per customer
DECLARE @id int = 0, @queries int = 1, @total int;

WHILE 1 = 1
BEGIN
    SELECT @id = MIN(Id) FROM Customers WHERE Id > @id;
    IF @id IS NULL BREAK;

    SELECT @total = SUM(Amount) FROM Orders WHERE CustomerId = @id;
    SET @queries += 1;
END;

SELECT @queries AS QueriesInLoop;

-- better: one query
SELECT c.Name, COUNT(o.Id) AS Orders, ISNULL(SUM(o.Amount), 0) AS Total
FROM Customers c
LEFT JOIN Orders o ON o.CustomerId = c.Id
GROUP BY c.Id, c.Name
ORDER BY c.Id;`,
      output: `QueriesInLoop
4

Name  Orders Total
Asha  2      750
Ravi  1      900
Meena 0      0`,
    },
    {
      type: 'list',
      items: [
        { en: 'With 3 customers it is 4 queries. With 10,000 customers it is 10,001, and each one travels over the network.', gu: '3 customers હોય તો 4 queries. 10,000 customers હોય તો 10,001, અને દરેક network પર જાય છે.' },
        { en: 'In EF Core, use a projection with `Select` or use `Include` instead of loading related data inside a loop.', gu: 'EF Core માં loop ની અંદર related data load કરવાને બદલે `Select` projection કે `Include` વાપરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Fix in this order: write the query well, add the right index, then think about hints. Measure after every step.',
        gu: 'આ ક્રમમાં સુધારો: query સારી લખો, સાચો index ઉમેરો, પછી જ hints વિશે વિચારો. દરેક પગલા પછી માપો.',
      },
    },
  ],
  questions: [],
};
