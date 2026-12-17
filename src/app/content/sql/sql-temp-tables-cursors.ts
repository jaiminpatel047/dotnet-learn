import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-temp-tables-cursors',
  title: { en: 'Temp Tables, Table Variables and Cursors', gu: 'Temp Tables, Table Variables અને Cursors' },
  summary: {
    en: 'Hold rows for a short time, go through rows one by one with a cursor, and learn the faster set-based way.',
    gu: 'Rows થોડા સમય માટે રાખો, cursor થી એક એક row પર ફરો, અને વધુ ઝડપી set-based રીત શીખો.',
  },
  difficulty: 'Medium',
  minutes: 27,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **temp table** has a name starting with `#`. It is a real table stored in the `tempdb` database and removed when your session or procedure ends.', gu: '**Temp table** નું નામ `#` થી શરૂ થાય છે. તે `tempdb` database માં બનતી સાચી table છે અને તમારું session કે procedure પૂરું થતાં નીકળી જાય છે.' },
        { en: 'A **table variable** is declared with `DECLARE @t TABLE (...)`. It lives only until the end of the batch.', gu: '**Table variable** `DECLARE @t TABLE (...)` થી declare થાય છે. તે ફક્ત batch ના અંત સુધી રહે છે.' },
        { en: 'A **cursor** is a pointer that walks through the result of a query one row at a time.', gu: '**Cursor** એ pointer છે જે query ના પરિણામ પર એક વખતે એક row ફરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Big work is easier in steps. You can first collect the needed rows in a temporary place, then join, filter or total them. This is easier to read and sometimes faster than one huge query.',
        gu: 'મોટું કામ પગલાંમાં સહેલું બને. પહેલાં જરૂરી rows કામચલાઉ જગ્યાએ ભેગી કરો, પછી join, filter કે total કરો. એક વિશાળ query કરતાં આ વાંચવામાં સહેલું અને ક્યારેક ઝડપી હોય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A temp table is the **rough page** you use while solving a maths sum. You throw it away after the answer. A cursor is like handing out exam papers **one student at a time**. A set-based query is like saying "everyone, take your paper" in one go.',
        gu: 'Temp table એ ગણિતનો દાખલો ગણતી વખતનું **રફ પાનું** છે. જવાબ આવ્યા પછી ફેંકી દેવાય. Cursor એટલે પરીક્ષાનાં પેપર **એક એક student** ને આપવાં. Set-based query એટલે "બધા પોતાનું પેપર લઈ લો" એમ એક વારમાં કહેવું.',
      },
    },
    { type: 'h', text: { en: 'Temp table or table variable', gu: 'Temp table કે table variable' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: '`#temp` table', gu: '`#temp` table' },
        { en: '`@table` variable', gu: '`@table` variable' },
      ],
      rows: [
        [{ en: 'Lives until', gu: 'ક્યાં સુધી રહે' }, { en: 'Session or procedure ends', gu: 'Session કે procedure પૂરું થાય' }, { en: 'Batch ends', gu: 'Batch પૂરો થાય' }],
        [{ en: 'Column statistics', gu: 'Column statistics' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }],
        [{ en: 'Indexes', gu: 'Indexes' }, { en: 'Any, even added later', gu: 'કોઈ પણ, પછી પણ ઉમેરાય' }, { en: 'Only those written in the declaration', gu: 'ફક્ત declaration માં લખેલા' }],
        [{ en: '`ROLLBACK`', gu: '`ROLLBACK`' }, { en: 'Rows are undone', gu: 'Rows પાછી ખેંચાય' }, { en: 'Rows stay', gu: 'Rows રહે છે' }],
        [{ en: 'Good for', gu: 'શેના માટે સારું' }, { en: 'Many rows, joins', gu: 'ઘણી rows, joins' }, { en: 'Few rows, logs, table parameters', gu: 'થોડી rows, logs, table parameters' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'SQL Server 2019 (compatibility level 150) guesses the row count of a table variable better than older versions, but it still has no column statistics. A table starting with `##` is a **global** temp table that other sessions can see.',
        gu: 'SQL Server 2019 (compatibility level 150) table variable ની row ગણતરીનો અંદાજ જૂના versions કરતાં સારો લગાવે છે, છતાં column statistics હોતાં નથી. `##` થી શરૂ થતી table **global** temp table છે, જે બીજાં sessions પણ જોઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Cursor steps', gu: 'Cursor નાં પગલાં' } },
    {
      type: 'list',
      items: [
        { en: '`DECLARE` the cursor for a query.', gu: 'Query માટે cursor `DECLARE` કરો.' },
        { en: '`OPEN` it, then `FETCH NEXT` into variables.', gu: 'તેને `OPEN` કરો, પછી `FETCH NEXT` થી variables માં values લો.' },
        { en: 'Loop `WHILE @@FETCH_STATUS = 0` and fetch again at the end of the loop.', gu: '`WHILE @@FETCH_STATUS = 0` loop ચલાવો અને loop ના અંતે ફરી fetch કરો.' },
        { en: '`CLOSE` and `DEALLOCATE` it.', gu: 'તેને `CLOSE` અને `DEALLOCATE` કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Think in sets first', gu: 'પહેલાં sets માં વિચારો' } },
    {
      type: 'p',
      text: {
        en: 'SQL is built to change **many rows with one statement**. Before writing a cursor, try `UPDATE` with `CASE`, a `JOIN`, `GROUP BY` or window functions like `SUM(...) OVER`. Keep cursors for jobs that truly work item by item, such as running a procedure for each database or each customer.',
        gu: 'SQL **એક statement થી ઘણી rows** બદલવા બનેલું છે. Cursor લખતાં પહેલાં `CASE` સાથે `UPDATE`, `JOIN`, `GROUP BY` કે `SUM(...) OVER` જેવાં window functions અજમાવો. Cursor ખરેખર એક એક વસ્તુ પર થતા કામ માટે રાખો, જેમ કે દરેક database કે દરેક customer માટે procedure ચલાવવું.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting the second `FETCH NEXT` inside the loop, which makes an endless loop.', gu: 'Loop ની અંદર બીજો `FETCH NEXT` ભૂલી જવો, જેથી loop કદી પૂરું ન થાય.' },
        { en: 'Not closing and deallocating the cursor.', gu: 'Cursor ને close અને deallocate ન કરવો.' },
        { en: 'Using a table variable for lakhs of rows and then joining it.', gu: 'લાખો rows માટે table variable વાપરીને પછી તેની join કરવી.' },
        { en: 'Expecting a `@table` variable to be visible after `GO`.', gu: '`GO` પછી પણ `@table` variable દેખાશે એમ માનવું.' },
        { en: 'Writing a cursor where one `UPDATE` would do the job.', gu: 'એક `UPDATE` થી કામ થતું હોય ત્યાં cursor લખવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first temp table', gu: 'ઉદાહરણ 1: તમારી પહેલી temp table' } },
    {
      type: 'p',
      text: {
        en: '`SELECT ... INTO #name` creates the temp table and fills it in one step. Later queries use it like any table.',
        gu: '`SELECT ... INTO #name` એક જ પગલામાં temp table બનાવીને ભરે છે. પછીની queries તેને કોઈ પણ table ની જેમ વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS #Toppers;
DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20), City varchar(20), Marks int);
INSERT INTO Students VALUES
    (1, 'Asha', 'Surat', 88),
    (2, 'Ravi', 'Rajkot', 55),
    (3, 'Meera', 'Surat', 91),
    (4, 'Imran', 'Rajkot', 79);

SELECT Name, City, Marks
INTO #Toppers
FROM Students
WHERE Marks >= 75;

SELECT City, COUNT(*) AS Toppers
FROM #Toppers
GROUP BY City
ORDER BY City;`,
      output: `City   Toppers
Rajkot 1
Surat  2`,
    },
    { type: 'h', text: { en: 'Example 2: ROLLBACK treats them differently', gu: 'ઉદાહરણ 2: ROLLBACK બંને સાથે જુદી રીતે વર્તે' } },
    {
      type: 'p',
      text: {
        en: 'Both get one row inside a transaction that is rolled back. The temp table loses the row, the table variable keeps it. This makes table variables handy for keeping a log of what went wrong.',
        gu: 'બંનેમાં rollback થનારા transaction ની અંદર એક row ઉમેરાય છે. Temp table row ગુમાવે છે, table variable રાખે છે. એટલે શું ખોટું થયું તેનો log રાખવા table variable કામ લાગે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS #TempLog;
CREATE TABLE #TempLog (Note varchar(30));
DECLARE @Log TABLE (Note varchar(30));

BEGIN TRANSACTION;
    INSERT INTO #TempLog VALUES ('Payment started');
    INSERT INTO @Log VALUES ('Payment started');
ROLLBACK;

SELECT COUNT(*) AS RowsInTempTable FROM #TempLog;
SELECT COUNT(*) AS RowsInTableVariable FROM @Log;`,
      output: `RowsInTempTable
0

RowsInTableVariable
1`,
    },
    { type: 'h', text: { en: 'Example 3: A temp table shared with a procedure', gu: 'ઉદાહરણ 3: Procedure સાથે વહેંચાયેલી temp table' } },
    {
      type: 'p',
      text: {
        en: 'A procedure can see a temp table created by its caller. The main script picks the bill rows, and the procedure adds tax to them.',
        gu: 'Procedure તેને call કરનારે બનાવેલી temp table જોઈ શકે છે. મુખ્ય script bill ની rows પસંદ કરે છે અને procedure તેમાં tax ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.AddTax;
DROP TABLE IF EXISTS #Bill;
CREATE TABLE #Bill (Item varchar(20), Amount decimal(10,2), Total decimal(10,2) NULL);
INSERT INTO #Bill (Item, Amount) VALUES ('Rice', 500), ('Oil', 200);
CREATE INDEX IX_Bill_Item ON #Bill (Item);
GO
CREATE PROCEDURE dbo.AddTax @Percent int
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE #Bill SET Total = Amount + Amount * @Percent / 100;
END;
GO
EXEC dbo.AddTax @Percent = 5;

SELECT Item, Amount, Total FROM #Bill ORDER BY Item;`,
      output: `Item Amount Total
Oil  200.00 210.00
Rice 500.00 525.00`,
    },
    {
      type: 'p',
      text: {
        en: 'It works, but the procedure now secretly depends on `#Bill`. To pass rows openly, use a **table-valued parameter**.',
        gu: 'આ ચાલે છે, પણ procedure હવે છૂપી રીતે `#Bill` પર આધારિત છે. Rows ખુલ્લી રીતે મોકલવા **table-valued parameter** વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A cursor, row by row', gu: 'ઉદાહરણ 4: Cursor, એક એક row' } },
    {
      type: 'p',
      text: {
        en: 'The cursor reads each customer and builds one reminder line. `LOCAL FAST_FORWARD` is the light option: forward only and read only.',
        gu: 'Cursor દરેક customer વાંચીને એક reminder line બનાવે છે. `LOCAL FAST_FORWARD` હલકો વિકલ્પ છે: ફક્ત આગળ જાય અને ફક્ત વાંચે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Dues;
CREATE TABLE Dues (Id int PRIMARY KEY, Name varchar(20), Due int);
INSERT INTO Dues VALUES (1, 'Nisha', 500), (2, 'Farhan', 1200);

DECLARE @name varchar(20), @due int;
DECLARE @out TABLE (LineNum int IDENTITY(1,1), Reminder varchar(60));

DECLARE due_cursor CURSOR LOCAL FAST_FORWARD FOR
    SELECT Name, Due FROM Dues ORDER BY Id;

OPEN due_cursor;
FETCH NEXT FROM due_cursor INTO @name, @due;

WHILE @@FETCH_STATUS = 0
BEGIN
    INSERT INTO @out (Reminder) VALUES (CONCAT(@name, ', please pay Rs ', @due));
    FETCH NEXT FROM due_cursor INTO @name, @due;
END;

CLOSE due_cursor;
DEALLOCATE due_cursor;

SELECT Reminder FROM @out ORDER BY LineNum;`,
      output: `Reminder
Nisha, please pay Rs 500
Farhan, please pay Rs 1200`,
    },
    { type: 'h', text: { en: 'Example 5: Replace a cursor with set-based SQL', gu: 'ઉદાહરણ 5: Cursor ની જગ્યાએ set-based SQL' } },
    {
      type: 'p',
      text: {
        en: 'Two common cursor jobs done without a cursor: giving different raises by department with one `UPDATE`, and a running total with a window function.',
        gu: 'Cursor થી થતાં બે સામાન્ય કામ cursor વગર: એક `UPDATE` થી department પ્રમાણે જુદો પગાર વધારો, અને window function થી running total.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Team;
DROP TABLE IF EXISTS DailySales;
CREATE TABLE Team (Id int PRIMARY KEY, Name varchar(20), Dept varchar(10), Salary int);
CREATE TABLE DailySales (SaleDay date PRIMARY KEY, Amount int);
INSERT INTO Team VALUES (1, 'Priya', 'IT', 50000), (2, 'Kiran', 'HR', 40000), (3, 'Imran', 'IT', 60000);
INSERT INTO DailySales VALUES ('2026-01-01', 300), ('2026-01-02', 500), ('2026-01-03', 200);

-- one statement instead of a loop
UPDATE Team
SET Salary = Salary + Salary * CASE Dept WHEN 'IT' THEN 10 ELSE 5 END / 100;

SELECT Name, Dept, Salary FROM Team ORDER BY Id;

-- running total without a cursor
SELECT SaleDay, Amount,
       SUM(Amount) OVER (ORDER BY SaleDay ROWS UNBOUNDED PRECEDING) AS RunningTotal
FROM DailySales
ORDER BY SaleDay;`,
      output: `Name  Dept Salary
Priya IT   55000
Kiran HR   42000
Imran IT   66000

SaleDay    Amount RunningTotal
2026-01-01 300    300
2026-01-02 500    800
2026-01-03 200    1000`,
    },
    {
      type: 'list',
      items: [
        { en: 'The set-based form is shorter and usually much faster on big tables.', gu: 'Set-based રીત ટૂંકી છે અને મોટી tables પર સામાન્ય રીતે ઘણી ઝડપી છે.' },
        { en: 'A huge update can be split into **batches** with `WHILE` and `UPDATE TOP (1000)`. That is still set-based inside each batch.', gu: 'વિશાળ update ને `WHILE` અને `UPDATE TOP (1000)` થી **batches** માં વહેંચી શકાય. દરેક batch ની અંદર તે set-based જ રહે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If you are about to write "for each row", stop and ask: can I say this about all rows at once?',
        gu: '"દરેક row માટે" લખવા જાઓ ત્યારે અટકીને પૂછો: શું આ વાત બધી rows માટે એક સાથે કહી શકાય?',
      },
    },
  ],
  questions: [],
};
