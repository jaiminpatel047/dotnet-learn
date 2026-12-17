import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-indexes-execution-plans',
  title: { en: 'SQL Indexes and Execution Plans', gu: 'SQL Indexes અને Execution Plans' },
  summary: {
    en: 'Why a query is slow, which index fixes it, how to read the plan, and how to page through big tables.',
    gu: 'Query ધીમી કેમ છે, કયો index સુધારે, plan કેવી રીતે વાંચવો, અને મોટા tables માં paging કેવી રીતે કરવું.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **index** is a sorted structure (a B-tree) that lets SQL Server find rows without reading the whole table. An **execution plan** shows the steps SQL Server chose to run your query.',
        gu: '**Index** એક sorted structure (B-tree) છે, જેથી SQL Server આખું table વાંચ્યા વગર rows શોધી શકે. **Execution plan** બતાવે છે કે SQL Server એ તમારી query ચલાવવા કયાં પગલાં પસંદ કર્યાં.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Index type', gu: 'Index પ્રકાર' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Clustered', gu: 'Clustered' }, { en: 'The table rows themselves, kept in key order. Only one per table.', gu: 'Table ની rows પોતે, key ના ક્રમમાં. Table દીઠ ફક્ત એક.' }],
        [{ en: 'Non-clustered', gu: 'Non-clustered' }, { en: 'A separate sorted copy of some columns, pointing back to the row. Many allowed.', gu: 'અમુક columns ની અલગ sorted નકલ, જે row તરફ ઈશારો કરે છે. ઘણા હોઈ શકે.' }],
        [{ en: 'Composite', gu: 'Composite' }, { en: 'Key made of more than one column. Order matters.', gu: 'એકથી વધુ columns ની key. ક્રમ મહત્વનો છે.' }],
        [{ en: 'Covering', gu: 'Covering' }, { en: 'Contains every column the query needs, often with `INCLUDE`.', gu: 'Query ને જોઈતા બધા columns ધરાવે છે, ઘણી વાર `INCLUDE` થી.' }],
        [{ en: 'Filtered', gu: 'Filtered' }, { en: 'Indexes only the rows that match a `WHERE`.', gu: 'ફક્ત `WHERE` સાથે મેળ ખાતી rows ને index કરે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'A query that is fast with 1,000 rows can take many seconds with 10 million. Buying a bigger server rarely helps as much as one correct index.',
        gu: '1,000 rows પર ઝડપી query 1 કરોડ rows પર ઘણી seconds લઈ શકે છે. મોટું server ખરીદવું ભાગ્યે જ એક સાચા index જેટલી મદદ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A dictionary is a **clustered** index: the pages themselves are in word order. The index at the back of a textbook is **non-clustered**: it gives page numbers and you turn to them. A phone book sorted by surname and then first name is **composite**: you cannot use it quickly if you know only the first name.',
        gu: 'શબ્દકોશ **clustered** index છે: પાનાં પોતે શબ્દના ક્રમમાં છે. પાઠ્યપુસ્તક પાછળની સૂચિ **non-clustered** છે: તે page નંબર આપે છે અને તમે ત્યાં જાઓ છો. અટક અને પછી નામ પ્રમાણે ગોઠવેલી phone book **composite** છે: ફક્ત નામ ખબર હોય તો ઝડપથી શોધી ન શકાય.',
      },
    },
    { type: 'h', text: { en: 'How to read an execution plan', gu: 'Execution plan કેવી રીતે વાંચવો' } },
    {
      type: 'list',
      items: [
        { en: 'In SSMS press `Ctrl + M` for the **actual** plan, then run the query. Read it from right to left.', gu: 'SSMS માં **actual** plan માટે `Ctrl + M` દબાવો, પછી query ચલાવો. તેને જમણેથી ડાબે વાંચો.' },
        { en: 'Also run `SET STATISTICS IO, TIME ON`. **Logical reads** is the best number to compare before and after.', gu: '`SET STATISTICS IO, TIME ON` પણ ચલાવો. પહેલાં-પછીની સરખામણી માટે **logical reads** સૌથી સારો આંકડો છે.' },
        { en: '**Index Seek**: jumps to the needed rows. **Index Scan** or **Table Scan**: reads everything.', gu: '**Index Seek**: જરૂરી rows પર સીધો કૂદે છે. **Index Scan** કે **Table Scan**: બધું વાંચે છે.' },
        { en: '**Key Lookup**: the index found the row but some columns are missing, so it goes to the clustered index again.', gu: '**Key Lookup**: index એ row શોધી પણ અમુક columns નથી, એટલે ફરી clustered index પર જાય છે.' },
        { en: 'A big gap between **estimated** and **actual** rows often means old statistics.', gu: '**Estimated** અને **actual** rows વચ્ચે મોટો ફરક ઘણી વાર જૂના statistics બતાવે છે.' },
        { en: 'A yellow warning (implicit conversion, spill to tempdb) deserves attention.', gu: 'પીળી warning (implicit conversion, tempdb માં spill) પર ધ્યાન આપો.' },
      ],
    },
    { type: 'h', text: { en: 'Choosing keys', gu: 'Keys પસંદ કરવી' } },
    {
      type: 'list',
      items: [
        { en: 'A good clustered key is **narrow, unique, unchanging and ever-increasing**. A random `NEWID()` GUID splits pages.', gu: 'સારી clustered key **નાની, unique, ન બદલાતી અને સતત વધતી** હોય. Random `NEWID()` GUID pages તોડે છે.' },
        { en: 'In a composite index put columns used with `=` first, then the range or sort column.', gu: 'Composite index માં `=` વાળા columns પહેલાં મૂકો, પછી range કે sort વાળો column.' },
        { en: 'Index your foreign keys; SQL Server does not do it automatically.', gu: 'Foreign keys પર index બનાવો; SQL Server તે આપોઆપ કરતું નથી.' },
        { en: 'Every index makes `INSERT`, `UPDATE` and `DELETE` slower and uses space.', gu: 'દરેક index `INSERT`, `UPDATE` અને `DELETE` ધીમા કરે છે અને જગ્યા રોકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Add an index when a frequent or slow query filters, joins or sorts on a column and returns a small part of a large table. Skip it for tiny tables and for columns nobody searches.',
        gu: 'વારંવાર ચાલતી કે ધીમી query કોઈ column પર filter, join કે sort કરે અને મોટા table નો નાનો ભાગ પાછો આપે ત્યારે index ઉમેરો. નાના tables અને કોઈ ન શોધતું હોય તેવા columns માટે નહીં.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Wrapping the column in a function: `WHERE YEAR(OrderDate) = 2025`. The index cannot seek.', gu: 'Column ને function માં લપેટવો: `WHERE YEAR(OrderDate) = 2025`. Index seek કરી શકતો નથી.' },
        { en: 'A leading wildcard: `LIKE \'%patel\'` cannot seek either.', gu: 'શરૂઆતમાં wildcard: `LIKE \'%patel\'` પણ seek કરી શકતું નથી.' },
        { en: 'Comparing a `varchar` column with an `nvarchar` parameter, which can cause an implicit conversion and a scan.', gu: '`varchar` column ને `nvarchar` parameter સાથે સરખાવવો, જેનાથી implicit conversion અને scan થઈ શકે.' },
        { en: 'Creating every index that the "missing index" hint suggests without thinking.', gu: '"Missing index" સૂચવે તે દરેક index વિચાર્યા વગર બનાવવો.' },
        { en: 'Using `SELECT *`, which makes covering almost impossible.', gu: '`SELECT *` વાપરવું, જેનાથી covering લગભગ અશક્ય બને છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Clustered and non-clustered index', gu: 'ઉદાહરણ 1: Clustered અને non-clustered index' } },
    {
      type: 'p',
      text: {
        en: 'The primary key becomes the clustered index by default. We add one non-clustered index and list both. Run these scripts in a practice database.',
        gu: 'Primary key default રીતે clustered index બને છે. આપણે એક non-clustered index ઉમેરીને બંને બતાવીએ છીએ. આ scripts practice database માં ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;

CREATE TABLE Students
(
    Id    int IDENTITY CONSTRAINT PK_Students PRIMARY KEY,
    Email varchar(100) NOT NULL,
    City  varchar(50)  NOT NULL
);

CREATE UNIQUE NONCLUSTERED INDEX IX_Students_Email ON Students (Email);

SELECT name, type_desc, is_unique
FROM sys.indexes
WHERE object_id = OBJECT_ID('Students')
ORDER BY index_id;`,
      output: `name              type_desc     is_unique
PK_Students       CLUSTERED     1
IX_Students_Email NONCLUSTERED  1`,
    },
    { type: 'h', text: { en: 'Example 2: Column order in a composite index', gu: 'ઉદાહરણ 2: Composite index માં column નો ક્રમ' } },
    {
      type: 'p',
      text: {
        en: 'We make 20,000 orders and one index on `(CustomerId, OrderDate)`. The view `sys.dm_db_index_usage_stats` then tells us whether each query did a seek or a scan.',
        gu: 'આપણે 20,000 orders અને `(CustomerId, OrderDate)` પર એક index બનાવીએ છીએ. પછી `sys.dm_db_index_usage_stats` view કહે છે કે દરેક query એ seek કર્યો કે scan.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;

CREATE TABLE Orders
(
    Id         int  NOT NULL PRIMARY KEY,
    CustomerId int  NOT NULL,
    OrderDate  date NOT NULL,
    Amount     int  NOT NULL
);

INSERT INTO Orders (Id, CustomerId, OrderDate, Amount)
SELECT n, n % 500, DATEADD(DAY, n % 730, '2024-01-01'), n % 1000
FROM (SELECT TOP (20000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects a CROSS JOIN sys.all_objects b) AS numbers;

CREATE INDEX IX_Orders_Customer_Date ON Orders (CustomerId, OrderDate);

DECLARE @count int;

-- first key column: seek
SELECT @count = COUNT(*) FROM Orders WHERE CustomerId = 42;
-- both key columns: seek
SELECT @count = COUNT(*) FROM Orders WHERE CustomerId = 42 AND OrderDate >= '2025-01-01';
-- second column only: scan
SELECT @count = COUNT(*) FROM Orders WHERE OrderDate = '2025-01-01';

SELECT i.name, s.user_seeks, s.user_scans
FROM sys.dm_db_index_usage_stats s
JOIN sys.indexes i ON i.object_id = s.object_id AND i.index_id = s.index_id
WHERE s.database_id = DB_ID()
  AND s.object_id = OBJECT_ID('Orders')
  AND i.name = 'IX_Orders_Customer_Date';`,
      output: `name                    user_seeks user_scans
IX_Orders_Customer_Date 2          1`,
    },
    {
      type: 'p',
      text: {
        en: 'Reading this view needs a server permission (`VIEW SERVER PERFORMANCE STATE` on SQL Server 2022 and later). On your own LocalDB you already have it.',
        gu: 'આ view વાંચવા server permission જોઈએ (SQL Server 2022 અને પછી `VIEW SERVER PERFORMANCE STATE`). તમારા પોતાના LocalDB પર તે પહેલેથી હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Remove the key lookup with INCLUDE', gu: 'ઉદાહરણ 3: INCLUDE થી key lookup દૂર કરો' } },
    {
      type: 'p',
      text: {
        en: 'The query also needs `Amount`, which the first index does not have. The `INDEX` hint only forces the demo to use that index. Then a covering index is created.',
        gu: 'Query ને `Amount` પણ જોઈએ છે, જે પહેલા index માં નથી. `INDEX` hint ફક્ત demo માટે તે index વાપરવા ફરજ પાડે છે. પછી covering index બનાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Sales;

CREATE TABLE Sales
(
    Id         int NOT NULL CONSTRAINT PK_Sales PRIMARY KEY,
    CustomerId int NOT NULL,
    Amount     int NOT NULL
);

INSERT INTO Sales (Id, CustomerId, Amount)
SELECT n, n % 500, n % 1000
FROM (SELECT TOP (20000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects a CROSS JOIN sys.all_objects b) AS numbers;

CREATE INDEX IX_Sales_Customer ON Sales (CustomerId);

DECLARE @total int;
SELECT @total = SUM(Amount) FROM Sales WITH (INDEX (IX_Sales_Customer)) WHERE CustomerId = 42;

CREATE INDEX IX_Sales_Customer_Covering ON Sales (CustomerId) INCLUDE (Amount);

SELECT @total = SUM(Amount) FROM Sales WHERE CustomerId = 42;

SELECT i.name, s.user_seeks, s.user_lookups
FROM sys.dm_db_index_usage_stats s
JOIN sys.indexes i ON i.object_id = s.object_id AND i.index_id = s.index_id
WHERE s.database_id = DB_ID() AND s.object_id = OBJECT_ID('Sales')
  AND (s.user_seeks > 0 OR s.user_lookups > 0)
ORDER BY i.name;`,
      output: `name                       user_seeks user_lookups
IX_Sales_Customer          1          0
IX_Sales_Customer_Covering 1          0
PK_Sales                   0          1`,
    },
    {
      type: 'list',
      items: [
        { en: 'The first query used the small index **and** looked up `PK_Sales` for `Amount`.', gu: 'પહેલી query એ નાનો index વાપર્યો **અને** `Amount` માટે `PK_Sales` માં lookup કર્યું.' },
        { en: 'The second query needed only the covering index.', gu: 'બીજી query ને ફક્ત covering index ની જરૂર પડી.' },
        { en: 'After this you would drop `IX_Sales_Customer`: the covering index does the same job.', gu: 'આ પછી `IX_Sales_Customer` કાઢી નાખો: covering index તે જ કામ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Write conditions that can seek', gu: 'ઉદાહરણ 4: Seek થઈ શકે તેવી condition લખો' } },
    {
      type: 'p',
      text: {
        en: 'Both queries give the same count. `SHOWPLAN_TEXT` prints the plan instead of running the query. A condition that can use a seek is called **SARGable**.',
        gu: 'બંને query સરખી ગણતરી આપે છે. `SHOWPLAN_TEXT` query ચલાવવાને બદલે plan બતાવે છે. Seek વાપરી શકે તેવી condition ને **SARGable** કહે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Visits;

CREATE TABLE Visits (Id int IDENTITY PRIMARY KEY, VisitedOn datetime2 NOT NULL);

INSERT INTO Visits (VisitedOn)
SELECT DATEADD(HOUR, n, '2024-01-01')
FROM (SELECT TOP (20000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects a CROSS JOIN sys.all_objects b) AS numbers;

CREATE INDEX IX_Visits_VisitedOn ON Visits (VisitedOn);
GO
SET SHOWPLAN_TEXT ON;
GO
SELECT COUNT(*) FROM Visits WHERE YEAR(VisitedOn) = 2025;

SELECT COUNT(*) FROM Visits WHERE VisitedOn >= '2025-01-01' AND VisitedOn < '2026-01-01';
GO
SET SHOWPLAN_TEXT OFF;`,
      output: `First plan contains:  Index Scan ... IX_Visits_VisitedOn
Second plan contains: Index Seek ... IX_Visits_VisitedOn`,
    },
    {
      type: 'p',
      text: {
        en: 'The real plan text is longer; the output above shows only the line that matters. `GO` is a batch separator understood by SSMS and `sqlcmd`.',
        gu: 'સાચો plan text લાંબો હોય છે; ઉપરના output માં ફક્ત મહત્વની લીટી બતાવી છે. `GO` એ batch separator છે, જે SSMS અને `sqlcmd` સમજે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Paging a large table', gu: 'ઉદાહરણ 5: મોટા table માં paging' } },
    {
      type: 'p',
      text: {
        en: '`OFFSET` reads and throws away all earlier rows, so page 5,000 is much slower than page 1. **Keyset paging** remembers the last row seen and seeks directly after it.',
        gu: '`OFFSET` પહેલાંની બધી rows વાંચીને ફેંકી દે છે, એટલે page 5,000 page 1 કરતાં ઘણું ધીમું છે. **Keyset paging** છેલ્લે જોયેલી row યાદ રાખે છે અને સીધો તેની પછી seek કરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Messages;

CREATE TABLE Messages (Id int NOT NULL PRIMARY KEY, SentOn date NOT NULL);

INSERT INTO Messages (Id, SentOn)
SELECT n, DATEADD(DAY, n / 100, '2024-01-01')
FROM (SELECT TOP (20000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects a CROSS JOIN sys.all_objects b) AS numbers;

CREATE INDEX IX_Messages_SentOn ON Messages (SentOn DESC, Id DESC);

-- OFFSET paging: skips 10,000 rows first
SELECT Id, SentOn FROM Messages
ORDER BY SentOn DESC, Id DESC
OFFSET 10000 ROWS FETCH NEXT 3 ROWS ONLY;

-- Keyset paging: the client sends back the last row of the previous page
DECLARE @lastDate date = '2024-04-10', @lastId int = 10000;

SELECT TOP (3) Id, SentOn FROM Messages
WHERE SentOn < @lastDate
   OR (SentOn = @lastDate AND Id < @lastId)
ORDER BY SentOn DESC, Id DESC;`,
      output: `Id    SentOn
10000 2024-04-10
9999  2024-04-09
9998  2024-04-09

Id    SentOn
9999  2024-04-09
9998  2024-04-09
9997  2024-04-09`,
    },
    {
      type: 'list',
      items: [
        { en: 'Always add a unique column (`Id`) to the `ORDER BY`, otherwise rows with the same date can repeat or disappear between pages.', gu: '`ORDER BY` માં હંમેશા unique column (`Id`) ઉમેરો, નહીં તો સરખી તારીખ વાળી rows pages વચ્ચે ફરી આવે કે ગાયબ થાય.' },
        { en: 'Keyset paging suits "load more" and infinite scroll. It cannot jump straight to page 50.', gu: 'Keyset paging "load more" અને infinite scroll માટે સારું છે. તે સીધું page 50 પર કૂદી શકતું નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Measure first, change one thing, measure again. Compare logical reads, not your feeling about speed.',
        gu: 'પહેલાં માપો, એક વસ્તુ બદલો, ફરી માપો. Speed નો અંદાજ નહીં, logical reads સરખાવો.',
      },
    },
  ],
  questions: [],
};
