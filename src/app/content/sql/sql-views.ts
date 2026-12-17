import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-views',
  title: { en: 'Views, Updatable Views and Indexed Views', gu: 'Views, Updatable Views અને Indexed Views' },
  summary: {
    en: 'Save a query under a name, use it like a table, change data through it and make it fast with an index.',
    gu: 'Query ને નામ આપીને સાચવો, table ની જેમ વાપરો, તેના દ્વારા data બદલો અને index થી તેને ઝડપી બનાવો.',
  },
  difficulty: 'Medium',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **view** is a saved `SELECT` query with a name. You can use that name in `FROM` just like a table. A normal view stores **no data**. Every time you read it, SQL Server runs the query inside it on the real tables.',
        gu: '**View** એટલે નામ આપીને સાચવેલી `SELECT` query. તે નામને table ની જેમ `FROM` માં વાપરી શકાય. સામાન્ય view **કોઈ data સાચવતી નથી**. તમે તેને વાંચો ત્યારે દર વખતે SQL Server અંદરની query સાચી tables પર ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'list',
      items: [
        { en: '**Write once, use many times**: a long join is written in one place.', gu: '**એક વાર લખો, ઘણી વાર વાપરો**: લાંબી join એક જ જગ્યાએ લખાય છે.' },
        { en: '**Hide columns**: staff can read names without seeing salaries.', gu: '**Columns છુપાવો**: staff salary જોયા વગર નામ વાંચી શકે.' },
        { en: '**Keep old code working**: if a table changes, the view can still give the old shape.', gu: '**જૂનો code ચાલુ રાખો**: table બદલાય તો પણ view જૂનો આકાર આપી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A view is like a **window** in a wall. Through the window you see part of the room. The window does not hold the furniture. If someone moves a chair inside, you see the new position the next time you look.',
        gu: 'View એ દીવાલમાંની **બારી** જેવી છે. બારીમાંથી તમને ઓરડાનો અમુક ભાગ દેખાય છે. બારીમાં કંઈ ફર્નિચર રાખેલું નથી. અંદર કોઈ ખુરશી ખસેડે, તો ફરી જોશો ત્યારે નવી જગ્યા દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'Syntax', gu: 'Syntax' } },
    {
      type: 'p',
      text: {
        en: 'Write `CREATE VIEW name AS SELECT ...`. Change it with `ALTER VIEW` (or `CREATE OR ALTER VIEW`) and remove it with `DROP VIEW`. `CREATE VIEW` must be the first statement of its batch, so we write `GO` before it.',
        gu: '`CREATE VIEW name AS SELECT ...` લખો. `ALTER VIEW` (અથવા `CREATE OR ALTER VIEW`) થી બદલો અને `DROP VIEW` થી કાઢો. `CREATE VIEW` તેના batch નું પહેલું statement હોવું જોઈએ, એટલે તેની પહેલાં `GO` લખીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Updatable views', gu: 'Updatable views' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes you can run `INSERT`, `UPDATE` or `DELETE` on a view. The change goes to the real table. This works only when SQL Server can tell exactly which row of which table to change.',
        gu: 'ક્યારેક view પર `INSERT`, `UPDATE` કે `DELETE` ચલાવી શકાય. ફેરફાર સાચી table માં જાય છે. આ ત્યારે જ ચાલે જ્યારે SQL Server ને ચોક્કસ ખબર પડે કે કઈ table ની કઈ row બદલવાની છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'One statement may change columns of **only one** base table.', gu: 'એક statement **ફક્ત એક જ** base table ના columns બદલી શકે.' },
        { en: 'The view must not use `GROUP BY`, `DISTINCT`, `UNION`, or functions like `SUM` for the columns you change.', gu: 'View માં `GROUP BY`, `DISTINCT`, `UNION` કે બદલાતા columns માટે `SUM` જેવાં functions ન હોવાં જોઈએ.' },
        { en: '`WITH CHECK OPTION` stops changes that would make a row disappear from the view.', gu: '`WITH CHECK OPTION` એવા ફેરફાર રોકે છે જેનાથી row view માંથી ગાયબ થઈ જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Indexed views', gu: 'Indexed views' } },
    {
      type: 'p',
      text: {
        en: 'When you create a **unique clustered index** on a view, SQL Server **stores** the result on disk and keeps it up to date on every change. Reads of big totals become very fast, but inserts and updates become a little slower.',
        gu: 'View પર **unique clustered index** બનાવો ત્યારે SQL Server પરિણામ disk પર **સાચવે છે** અને દરેક ફેરફાર વખતે તેને તાજું રાખે છે. મોટા totals વાંચવા ખૂબ ઝડપી બને, પણ insert અને update થોડા ધીમા થાય.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Normal view', gu: 'સામાન્ય view' },
        { en: 'Indexed view', gu: 'Indexed view' },
      ],
      rows: [
        [{ en: 'Stores data', gu: 'Data સાચવે' }, { en: 'No', gu: 'ના' }, { en: 'Yes', gu: 'હા' }],
        [{ en: 'Read speed', gu: 'વાંચવાની ઝડપ' }, { en: 'Same as the query', gu: 'Query જેટલી જ' }, { en: 'Very fast', gu: 'ખૂબ ઝડપી' }],
        [{ en: 'Cost on writes', gu: 'લખવા પર ખર્ચ' }, { en: 'None', gu: 'કંઈ નહીં' }, { en: 'Extra work', gu: 'વધારાનું કામ' }],
        [{ en: 'Rules', gu: 'નિયમો' }, { en: 'Few', gu: 'થોડા' }, { en: 'Strict (`SCHEMABINDING`, `COUNT_BIG(*)` with `GROUP BY`, no outer join)', gu: 'કડક (`SCHEMABINDING`, `GROUP BY` સાથે `COUNT_BIG(*)`, outer join નહીં)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use a view when many reports need the same join or filter.', gu: 'ઘણા reports ને એક જ join કે filter જોઈએ ત્યારે view વાપરો.' },
        { en: 'Use an indexed view for totals that are read very often and changed less often.', gu: 'ઘણી વાર વંચાતા અને ઓછા બદલાતા totals માટે indexed view વાપરો.' },
        { en: 'Do not use a view when you need parameters. Use an inline table valued function.', gu: 'Parameters જોઈએ તો view ન વાપરો. Inline table valued function વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking a normal view makes a query faster. It does not.', gu: 'સામાન્ય view query ને ઝડપી બનાવે છે એમ માનવું. તે નથી બનાવતી.' },
        { en: 'Writing `ORDER BY` inside the view. Put `ORDER BY` in the query that reads the view.', gu: 'View ની અંદર `ORDER BY` લખવું. `ORDER BY` view વાંચતી query માં લખો.' },
        { en: 'Using `SELECT *` in a view. New table columns do not appear until the view is refreshed.', gu: 'View માં `SELECT *` વાપરવું. View refresh ન થાય ત્યાં સુધી table ના નવા columns દેખાતા નથી.' },
        { en: 'Building views on top of views many levels deep. They become hard to read and slow.', gu: 'View ઉપર view ના ઘણા સ્તર બનાવવા. તે સમજવા અઘરા અને ધીમા બને છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first view', gu: 'ઉદાહરણ 1: તમારી પહેલી view' } },
    {
      type: 'p',
      text: {
        en: 'The view shows only students who passed, and it hides the phone column.',
        gu: 'View ફક્ત pass થયેલા students બતાવે છે અને phone column છુપાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP VIEW IF EXISTS PassedStudents;
DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20), Marks int, Phone varchar(15));
INSERT INTO Students VALUES
    (1, 'Asha', 82, '00000-00001'),
    (2, 'Ravi', 28, '00000-00002'),
    (3, 'Meera', 67, '00000-00003');
GO
CREATE VIEW PassedStudents
AS
SELECT Id, Name, Marks
FROM Students
WHERE Marks >= 35;
GO
SELECT Name, Marks FROM PassedStudents ORDER BY Marks DESC;`,
      output: `Name  Marks
Asha  82
Meera 67`,
    },
    { type: 'h', text: { en: 'Example 2: A view that hides a join', gu: 'ઉદાહરણ 2: Join છુપાવતી view' } },
    {
      type: 'p',
      text: {
        en: 'The join and the total are written once. The report query stays very short. A new sale shows up in the view at once.',
        gu: 'Join અને total એક જ વાર લખાય છે. Report ની query ખૂબ ટૂંકી રહે છે. નવું વેચાણ view માં તરત દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `DROP VIEW IF EXISTS ShopSales;
DROP TABLE IF EXISTS Sales;
DROP TABLE IF EXISTS Shops;
CREATE TABLE Shops (ShopId int PRIMARY KEY, City varchar(20));
CREATE TABLE Sales (SaleId int PRIMARY KEY, ShopId int, Amount int);
INSERT INTO Shops VALUES (1, 'Surat'), (2, 'Rajkot');
INSERT INTO Sales VALUES (1, 1, 500), (2, 1, 300), (3, 2, 400);
GO
CREATE VIEW ShopSales
AS
SELECT s.City, SUM(a.Amount) AS Total
FROM Shops AS s
JOIN Sales AS a ON a.ShopId = s.ShopId
GROUP BY s.City;
GO
SELECT City, Total FROM ShopSales ORDER BY City;

INSERT INTO Sales VALUES (4, 2, 1000);

SELECT City, Total FROM ShopSales ORDER BY City;`,
      output: `City   Total
Rajkot 400
Surat  800

City   Total
Rajkot 1400
Surat  800`,
    },
    { type: 'h', text: { en: 'Example 3: Change data through a view', gu: 'ઉદાહરણ 3: View દ્વારા data બદલો' } },
    {
      type: 'p',
      text: {
        en: 'The first update is allowed and changes the real table. The second one would move the employee out of the Pune view, so `WITH CHECK OPTION` rejects it with error 550.',
        gu: 'પહેલું update માન્ય છે અને સાચી table બદલે છે. બીજું employee ને Pune view માંથી બહાર કાઢી નાખત, એટલે `WITH CHECK OPTION` તેને error 550 સાથે નકારે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP VIEW IF EXISTS PuneStaff;
DROP TABLE IF EXISTS Employees;
CREATE TABLE Employees (Id int PRIMARY KEY, Name varchar(20), City varchar(20), Salary int);
INSERT INTO Employees VALUES (1, 'Nisha', 'Pune', 40000), (2, 'Imran', 'Pune', 45000), (3, 'Kiran', 'Delhi', 50000);
GO
CREATE VIEW PuneStaff
AS
SELECT Id, Name, City, Salary
FROM Employees
WHERE City = 'Pune'
WITH CHECK OPTION;
GO
UPDATE PuneStaff SET Salary = 42000 WHERE Id = 1;

BEGIN TRY
    UPDATE PuneStaff SET City = 'Delhi' WHERE Id = 2;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

SELECT Id, Name, City, Salary FROM Employees ORDER BY Id;`,
      output: `ErrorNo
550

Id Name  City  Salary
1  Nisha Pune  42000
2  Imran Pune  45000
3  Kiran Delhi 50000`,
    },
    { type: 'h', text: { en: 'Example 4: The SELECT * surprise', gu: 'ઉદાહરણ 4: SELECT * નું આશ્ચર્ય' } },
    {
      type: 'p',
      text: {
        en: 'A view remembers its column list from the day it was created. After adding a column to the table, run `sp_refreshview`.',
        gu: 'View બનાવી તે વખતની column list યાદ રાખે છે. Table માં column ઉમેર્યા પછી `sp_refreshview` ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP VIEW IF EXISTS AllProducts;
DROP TABLE IF EXISTS Products;
GO
CREATE TABLE Products (Id int PRIMARY KEY, Name varchar(20));
INSERT INTO Products VALUES (1, 'Pen');
GO
CREATE VIEW AllProducts AS SELECT * FROM Products;
GO
ALTER TABLE Products ADD Price int NOT NULL DEFAULT 10;
GO
SELECT * FROM AllProducts;

EXEC sp_refreshview 'AllProducts';

SELECT * FROM AllProducts;`,
      output: `Id Name
1  Pen

Id Name Price
1  Pen  10`,
    },
    {
      type: 'p',
      text: {
        en: 'In real projects, list the column names in the view instead of `*`.',
        gu: 'સાચા projects માં view માં `*` ને બદલે column ના નામ લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: An indexed view for fast totals', gu: 'ઉદાહરણ 5: ઝડપી totals માટે indexed view' } },
    {
      type: 'p',
      text: {
        en: '`SCHEMABINDING` locks the table design the view depends on, and table names need the schema (`dbo.`). The unique clustered index stores one ready total per city. `WITH (NOEXPAND)` tells SQL Server to read the stored rows.',
        gu: '`SCHEMABINDING` view જેના પર આધારિત છે તે table design ને બાંધી દે છે, અને table ના નામ સાથે schema (`dbo.`) જોઈએ. Unique clustered index દરેક city નો તૈયાર total સાચવે છે. `WITH (NOEXPAND)` SQL Server ને સાચવેલી rows વાંચવા કહે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP VIEW IF EXISTS dbo.CityOrderTotals;
DROP TABLE IF EXISTS dbo.CityOrders;
CREATE TABLE dbo.CityOrders (Id int PRIMARY KEY, City varchar(20) NOT NULL, Amount int NOT NULL);
INSERT INTO dbo.CityOrders VALUES (1, 'Surat', 200), (2, 'Surat', 300), (3, 'Vadodara', 150);
GO
CREATE VIEW dbo.CityOrderTotals
WITH SCHEMABINDING
AS
SELECT City, SUM(Amount) AS Total, COUNT_BIG(*) AS OrderCount
FROM dbo.CityOrders
GROUP BY City;
GO
CREATE UNIQUE CLUSTERED INDEX IX_CityOrderTotals ON dbo.CityOrderTotals (City);
GO
INSERT INTO dbo.CityOrders VALUES (4, 'Vadodara', 850);

SELECT City, Total, OrderCount
FROM dbo.CityOrderTotals WITH (NOEXPAND)
ORDER BY City;`,
      output: `City     Total OrderCount
Surat    500   2
Vadodara 1000  2`,
    },
    {
      type: 'list',
      items: [
        { en: 'The total changed by itself after the insert. No job or trigger was needed.', gu: 'Insert પછી total આપમેળે બદલાયો. કોઈ job કે trigger ની જરૂર ન પડી.' },
        { en: 'An indexed view needs special `SET` options such as `QUOTED_IDENTIFIER ON`. SSMS turns them on by default. With `sqlcmd`, add the `-I` switch.', gu: 'Indexed view ને `QUOTED_IDENTIFIER ON` જેવા ખાસ `SET` options જોઈએ. SSMS તે default ચાલુ રાખે છે. `sqlcmd` માં `-I` switch ઉમેરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A view is a saved question, not a saved answer. Only an indexed view saves the answer.',
        gu: 'View એ સાચવેલો પ્રશ્ન છે, સાચવેલો જવાબ નહીં. ફક્ત indexed view જવાબ સાચવે છે.',
      },
    },
  ],
  questions: [],
};
