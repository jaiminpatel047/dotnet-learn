import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-pivot-merge',
  title: { en: 'PIVOT, UNPIVOT and MERGE', gu: 'PIVOT, UNPIVOT અને MERGE' },
  summary: {
    en: 'Turn rows into columns and back again, and insert, update and delete in one statement with MERGE.',
    gu: 'Rows ને columns માં અને પાછાં ફેરવો, અને MERGE થી એક જ statement માં insert, update અને delete કરો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '**PIVOT** turns values from rows into column headings, with a total or other aggregate in each cell.', gu: '**PIVOT** rows ની values ને column headings બનાવે છે, દરેક cell માં total કે બીજો aggregate.' },
        { en: '**UNPIVOT** does the reverse: several columns become rows.', gu: '**UNPIVOT** ઊલટું કરે છે: ઘણા columns rows બને છે.' },
        { en: '**MERGE** compares a source table with a target table and inserts, updates or deletes rows in one statement.', gu: '**MERGE** source table ને target table સાથે સરખાવી એક જ statement માં rows insert, update કે delete કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Databases like long lists: one row per sale. People like grids: one row per item and one column per month. Data from Excel often comes as a grid and must become a list. A daily price file must update old products and add new ones.',
        gu: 'Database ને લાંબી યાદી ફાવે: દરેક વેચાણની એક row. લોકોને grid ફાવે: દરેક item ની એક row અને દરેક મહિનાનો એક column. Excel નો data ઘણી વાર grid રૂપે આવે છે અને તેને યાદી બનાવવો પડે છે. રોજની price file એ જૂના products update અને નવા ઉમેરવાના હોય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A teacher has slips saying "student, subject, mark". Writing them into a register with one column per subject is a pivot. Cutting the register back into slips is an unpivot. Updating the register from a new correction list, adding new names on the way, is a merge.',
        gu: 'શિક્ષક પાસે "વિદ્યાર્થી, વિષય, marks" લખેલી ચિઠ્ઠીઓ છે. તેમને દરેક વિષયના column વાળા register માં લખવું એ pivot. Register ને પાછું ચિઠ્ઠીઓમાં ફેરવવું એ unpivot. નવી સુધારા યાદીથી register update કરવું અને સાથે નવાં નામ ઉમેરવાં એ merge.',
      },
    },
    { type: 'h', text: { en: 'PIVOT syntax', gu: 'PIVOT syntax' } },
    {
      type: 'p',
      text: {
        en: '`SELECT ... FROM (source query) AS s PIVOT (SUM(Value) FOR Heading IN ([A], [B])) AS p`. Every source column that is not `Value` or `Heading` is used for grouping, so select only what you need in the source query.',
        gu: '`SELECT ... FROM (source query) AS s PIVOT (SUM(Value) FOR Heading IN ([A], [B])) AS p`. `Value` કે `Heading` સિવાયનો દરેક source column grouping માં વપરાય છે, એટલે source query માં જોઈતા columns જ લો.',
      },
    },
    { type: 'h', text: { en: 'MERGE clauses', gu: 'MERGE ના ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Clause', gu: 'ભાગ' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'Usual action', gu: 'સામાન્ય કામ' },
      ],
      rows: [
        [{ en: '`WHEN MATCHED`', gu: '`WHEN MATCHED`' }, { en: 'Row is in both', gu: 'Row બંનેમાં છે' }, { en: '`UPDATE`', gu: '`UPDATE`' }],
        [{ en: '`WHEN NOT MATCHED BY TARGET`', gu: '`WHEN NOT MATCHED BY TARGET`' }, { en: 'Row is only in the source', gu: 'Row ફક્ત source માં છે' }, { en: '`INSERT`', gu: '`INSERT`' }],
        [{ en: '`WHEN NOT MATCHED BY SOURCE`', gu: '`WHEN NOT MATCHED BY SOURCE`' }, { en: 'Row is only in the target', gu: 'Row ફક્ત target માં છે' }, { en: '`DELETE` or mark inactive', gu: '`DELETE` કે inactive કરો' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A `MERGE` statement must end with a semicolon. The `OUTPUT` clause with `$action` tells you what happened to each row.',
        gu: '`MERGE` statement semicolon થી પૂરું થવું જ જોઈએ. `$action` વાળો `OUTPUT` clause દરેક row સાથે શું થયું તે જણાવે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'PIVOT: report grids with a fixed set of headings, such as months or subjects.', gu: 'PIVOT: મહિના કે વિષય જેવી નક્કી headings વાળા report grids.' },
        { en: 'UNPIVOT: loading spreadsheet-like tables into a proper design.', gu: 'UNPIVOT: spreadsheet જેવા tables ને યોગ્ય design માં load કરવા.' },
        { en: 'MERGE: syncing a staging table into a main table in a nightly job.', gu: 'MERGE: રાત્રિના job માં staging table ને મુખ્ય table સાથે sync કરવા.' },
        { en: 'For a single row used by many users at once, a plain `UPDATE` followed by `INSERT` inside a transaction, with proper locking, is often easier to reason about.', gu: 'ઘણા users એકસાથે વાપરતા હોય તેવી એક row માટે, યોગ્ય locking સાથે transaction માં સાદું `UPDATE` અને પછી `INSERT` સમજવામાં ઘણી વાર સહેલું રહે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting extra columns such as an id in the PIVOT source, which gives one row per id instead of one per name.', gu: 'PIVOT source માં id જેવા વધારાના columns રાખવા, જેથી નામ દીઠને બદલે id દીઠ row મળે.' },
        { en: 'Expecting new headings to appear by themselves. The `IN` list is fixed; a changing list needs dynamic SQL.', gu: 'નવી headings આપમેળે આવશે એમ માનવું. `IN` યાદી નક્કી હોય છે; બદલાતી યાદી માટે dynamic SQL જોઈએ.' },
        { en: 'Forgetting that `UNPIVOT` silently drops NULL cells.', gu: '`UNPIVOT` NULL cells ને ચૂપચાપ કાઢી નાખે છે તે ભૂલવું.' },
        { en: 'Duplicate keys in the MERGE source. SQL Server raises an error when it would update the same row twice.', gu: 'MERGE source માં duplicate keys. એક જ row બે વાર update થવાની હોય તો SQL Server error આપે છે.' },
        { en: 'Using `WHEN NOT MATCHED BY SOURCE THEN DELETE` with a partial source. It deletes everything that is not in the file.', gu: 'અધૂરા source સાથે `WHEN NOT MATCHED BY SOURCE THEN DELETE` વાપરવું. File માં ન હોય તે બધું delete થઈ જાય.' },
        { en: 'Thinking MERGE is safe for concurrent users by itself. Add the `HOLDLOCK` hint on the target to stop two sessions inserting the same key.', gu: 'MERGE એકસાથેના users માટે આપમેળે સલામત છે એમ માનવું. બે sessions એક જ key insert ન કરે તે માટે target પર `HOLDLOCK` hint મૂકો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Months as columns', gu: 'ઉદાહરણ 1: મહિના columns રૂપે' } },
    {
      type: 'p',
      text: {
        en: 'Sales are stored one per row. `PIVOT` shows one row per item with a column for each month.',
        gu: 'વેચાણ દરેક row માં એક રીતે સચવાયું છે. `PIVOT` દરેક item ની એક row અને દરેક મહિનાનો column બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Sales;
CREATE TABLE Sales (Item varchar(10), Mon char(3), Amount int);
INSERT INTO Sales VALUES
    ('Rice', 'Jan', 100), ('Rice', 'Jan', 50), ('Rice', 'Feb', 200),
    ('Tea',  'Jan', 80),  ('Tea',  'Mar', 90);

SELECT Item, Jan, Feb, Mar
FROM (SELECT Item, Mon, Amount FROM Sales) AS s
PIVOT (SUM(Amount) FOR Mon IN (Jan, Feb, Mar)) AS p
ORDER BY Item;`,
      output: `Item Jan Feb  Mar
Rice 150 200  NULL
Tea  80  NULL 90`,
    },
    {
      type: 'p',
      text: {
        en: 'The two January rice sales were added together. A cell with no sale is NULL.',
        gu: 'January ના ચોખાના બે વેચાણ ઉમેરાઈ ગયાં. વેચાણ વગરનો cell NULL છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A mark sheet without NULL', gu: 'ઉદાહરણ 2: NULL વગરની marksheet' } },
    {
      type: 'p',
      text: {
        en: 'We replace empty cells with 0 and add a total. The second query gets the same grid with `CASE`, which many people find easier to change.',
        gu: 'ખાલી cells ને 0 થી બદલીએ અને total ઉમેરીએ. બીજી query `CASE` થી એ જ grid બનાવે છે, જે ઘણાને બદલવામાં સહેલી લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Marks;
CREATE TABLE Marks (Student varchar(10), Subject varchar(10), Score int);
INSERT INTO Marks VALUES
    ('Asha', 'Maths', 90), ('Asha', 'English', 75), ('Asha', 'Science', 85),
    ('Ravi', 'Maths', 60), ('Ravi', 'English', 70);

SELECT Student,
       ISNULL(Maths, 0)   AS Maths,
       ISNULL(English, 0) AS English,
       ISNULL(Science, 0) AS Science,
       ISNULL(Maths, 0) + ISNULL(English, 0) + ISNULL(Science, 0) AS Total
FROM Marks
PIVOT (MAX(Score) FOR Subject IN (Maths, English, Science)) AS p
ORDER BY Student;

SELECT Student,
       SUM(CASE WHEN Subject = 'Maths'   THEN Score ELSE 0 END) AS Maths,
       SUM(CASE WHEN Subject = 'English' THEN Score ELSE 0 END) AS English,
       SUM(Score) AS Total
FROM Marks
GROUP BY Student
ORDER BY Student;`,
      output: `Student Maths English Science Total
Asha    90    75      85      250
Ravi    60    70      0       130

Student Maths English Total
Asha    90    75      250
Ravi    60    70      130`,
    },
    {
      type: 'p',
      text: {
        en: 'This `CASE` form is called **conditional aggregation**. It also lets you mix counts and sums in one grid.',
        gu: 'આ `CASE` રીતને **conditional aggregation** કહે છે. તેનાથી એક જ grid માં count અને sum ભેગા પણ રાખી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: UNPIVOT an Excel-like table', gu: 'ઉદાહરણ 3: Excel જેવા table ને UNPIVOT કરો' } },
    {
      type: 'p',
      text: {
        en: 'Each quarter is a column. We turn the quarters into rows so we can total and filter them.',
        gu: 'દરેક quarter એક column છે. Total અને filter કરી શકાય તે માટે quarters ને rows બનાવીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS BranchGrid;
CREATE TABLE BranchGrid (Branch varchar(10), Q1 int, Q2 int, Q3 int);
INSERT INTO BranchGrid VALUES ('Surat', 10, 20, 30), ('Rajkot', 15, NULL, 25);

SELECT Branch, Quarter, Amount
FROM BranchGrid
UNPIVOT (Amount FOR Quarter IN (Q1, Q2, Q3)) AS u
ORDER BY Branch, Quarter;`,
      output: `Branch Quarter Amount
Rajkot Q1      15
Rajkot Q3      25
Surat  Q1      10
Surat  Q2      20
Surat  Q3      30`,
    },
    {
      type: 'p',
      text: {
        en: 'Rajkot has no Q2 row because that cell was NULL. The columns listed in `IN` must have the same data type.',
        gu: 'Rajkot ની Q2 row નથી, કારણ કે તે cell NULL હતો. `IN` માં લખેલા columns નો data type સરખો હોવો જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Update or insert with MERGE', gu: 'ઉદાહરણ 4: MERGE થી update કે insert' } },
    {
      type: 'p',
      text: {
        en: 'A new delivery arrives. Items already in stock get more quantity, new items are added.',
        gu: 'નવો માલ આવ્યો છે. Stock માં હોય તે items ની quantity વધે, નવા items ઉમેરાય.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Stock;
DROP TABLE IF EXISTS Delivery;
CREATE TABLE Stock (Item varchar(10) PRIMARY KEY, Qty int);
CREATE TABLE Delivery (Item varchar(10) PRIMARY KEY, Qty int);
INSERT INTO Stock VALUES ('Rice', 10), ('Sugar', 5);
INSERT INTO Delivery VALUES ('Sugar', 20), ('Tea', 8);

MERGE Stock WITH (HOLDLOCK) AS t
USING Delivery AS s
    ON t.Item = s.Item
WHEN MATCHED THEN
    UPDATE SET Qty = t.Qty + s.Qty
WHEN NOT MATCHED BY TARGET THEN
    INSERT (Item, Qty) VALUES (s.Item, s.Qty);

SELECT Item, Qty FROM Stock ORDER BY Item;`,
      output: `Item  Qty
Rice  10
Sugar 25
Tea   8`,
    },
    {
      type: 'p',
      text: {
        en: 'This update-or-insert is often called an **upsert**. Rice is not in the delivery, so it stays as it is.',
        gu: 'આ update-કે-insert ને ઘણી વાર **upsert** કહે છે. Rice delivery માં નથી, એટલે તે જેમ છે તેમ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Sync a product list and see the changes', gu: 'ઉદાહરણ 5: Product યાદી sync કરો અને ફેરફાર જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'The supplier sends the full list every night. Changed prices are updated, new products are added and missing products are marked inactive. `OUTPUT` records what happened.',
        gu: 'Supplier દર રાત્રે પૂરી યાદી મોકલે છે. બદલાયેલા ભાવ update થાય, નવા products ઉમેરાય અને ન આવેલા products inactive થાય. `OUTPUT` શું થયું તે નોંધે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Products;
DROP TABLE IF EXISTS Feed;
CREATE TABLE Products (Code char(2) PRIMARY KEY, Price int, IsActive bit);
CREATE TABLE Feed (Code char(2) PRIMARY KEY, Price int);
INSERT INTO Products VALUES ('P1', 100, 1), ('P2', 200, 1), ('P3', 300, 1);
INSERT INTO Feed VALUES ('P1', 100), ('P2', 220), ('P4', 400);

DECLARE @log TABLE (Act varchar(10), Code char(2), OldPrice int, NewPrice int);

MERGE Products WITH (HOLDLOCK) AS t
USING Feed AS s
    ON t.Code = s.Code
WHEN MATCHED AND t.Price <> s.Price THEN
    UPDATE SET Price = s.Price
WHEN NOT MATCHED BY TARGET THEN
    INSERT (Code, Price, IsActive) VALUES (s.Code, s.Price, 1)
WHEN NOT MATCHED BY SOURCE AND t.IsActive = 1 THEN
    UPDATE SET IsActive = 0
OUTPUT $action, inserted.Code, deleted.Price, inserted.Price INTO @log;

SELECT Act, Code, OldPrice, NewPrice FROM @log ORDER BY Code;
SELECT Code, Price, IsActive FROM Products ORDER BY Code;`,
      output: `Act    Code OldPrice NewPrice
UPDATE P2   200      220
UPDATE P3   300      300
INSERT P4   NULL     400

Code Price IsActive
P1   100   1
P2   220   1
P3   300   0
P4   400   1`,
    },
    {
      type: 'list',
      items: [
        { en: 'P1 did not change, so the extra condition `t.Price <> s.Price` skipped it and it is not in the log.', gu: 'P1 બદલાયું નથી, એટલે વધારાની condition `t.Price <> s.Price` એ તેને છોડ્યું અને તે log માં નથી.' },
        { en: 'P3 was not deleted. Keeping it inactive protects old bills that refer to it.', gu: 'P3 delete નથી થયું. તેને inactive રાખવાથી તેનો ઉલ્લેખ કરતા જૂના bills સચવાય છે.' },
        { en: 'If `Price` could be NULL, the `<>` check would miss changes, so handle NULL separately.', gu: '`Price` NULL હોઈ શકે તો `<>` તપાસ ફેરફાર ચૂકી જાય, એટલે NULL અલગથી સંભાળો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Test a `MERGE` inside `BEGIN TRANSACTION` ... `ROLLBACK` first and read the `OUTPUT` before running it for real.',
        gu: 'પહેલાં `MERGE` ને `BEGIN TRANSACTION` ... `ROLLBACK` ની અંદર ચકાસો અને સાચે ચલાવતા પહેલાં `OUTPUT` વાંચો.',
      },
    },
  ],
  questions: [],
};
