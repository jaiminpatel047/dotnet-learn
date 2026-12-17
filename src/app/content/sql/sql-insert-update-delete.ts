import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-insert-update-delete',
  title: { en: 'INSERT, UPDATE and DELETE', gu: 'INSERT, UPDATE અને DELETE' },
  summary: {
    en: 'Add, change and remove rows, see exactly what changed with OUTPUT, and learn habits that protect you from costly mistakes.',
    gu: 'Rows ઉમેરો, બદલો અને કાઢો, OUTPUT થી શું બદલાયું તે જુઓ, અને મોંઘી ભૂલોથી બચાવતી ટેવો શીખો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'These three **DML** commands change the data in a table. `INSERT` adds new rows, `UPDATE` changes existing rows and `DELETE` removes rows.',
        gu: 'આ ત્રણ **DML** commands table નો data બદલે છે. `INSERT` નવી rows ઉમેરે છે, `UPDATE` હાલની rows બદલે છે અને `DELETE` rows કાઢે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Data never stays the same. A new student joins, a price goes up, an order is cancelled. Every Save, Edit and Delete button in an application ends up as one of these commands.',
        gu: 'Data કદી એકસરખો રહેતો નથી. નવો વિદ્યાર્થી આવે, ભાવ વધે, order રદ થાય. Application નું દરેક Save, Edit અને Delete button છેવટે આમાંનો એક command બને છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of the contacts in your phone. Saving a new number is `INSERT`, correcting a number is `UPDATE`, and removing a contact is `DELETE`. `WHERE` is how you choose **which** contact. Without it you change them all.',
        gu: 'તમારા phone ના contacts વિચારો. નવો number save કરવો એ `INSERT`, number સુધારવો એ `UPDATE`, અને contact કાઢવો એ `DELETE`. **કયો** contact તે `WHERE` થી પસંદ થાય છે. તેના વગર બધા બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Syntax', gu: 'Syntax' } },
    {
      type: 'table',
      head: [
        { en: 'Task', gu: 'કામ' },
        { en: 'Syntax', gu: 'Syntax' },
      ],
      rows: [
        [{ en: 'Add rows', gu: 'Rows ઉમેરવી' }, { en: '`INSERT INTO T (a, b) VALUES (1, 2), (3, 4);`', gu: '`INSERT INTO T (a, b) VALUES (1, 2), (3, 4);`' }],
        [{ en: 'Copy rows from a query', gu: 'Query માંથી rows copy' }, { en: '`INSERT INTO T (a, b) SELECT x, y FROM S;`', gu: '`INSERT INTO T (a, b) SELECT x, y FROM S;`' }],
        [{ en: 'Change rows', gu: 'Rows બદલવી' }, { en: '`UPDATE T SET a = 5, b = b + 1 WHERE Id = 7;`', gu: '`UPDATE T SET a = 5, b = b + 1 WHERE Id = 7;`' }],
        [{ en: 'Remove rows', gu: 'Rows કાઢવી' }, { en: '`DELETE FROM T WHERE Id = 7;`', gu: '`DELETE FROM T WHERE Id = 7;`' }],
      ],
    },
    { type: 'h', text: { en: 'The OUTPUT clause', gu: 'OUTPUT clause' } },
    {
      type: 'p',
      text: {
        en: '`OUTPUT` returns the rows that the command touched. It uses two special names: `inserted` holds the new values and `deleted` holds the old values. An `UPDATE` has both, an `INSERT` has only `inserted`, and a `DELETE` has only `deleted`. With `OUTPUT ... INTO AnotherTable` you can keep a history.',
        gu: '`OUTPUT` command એ જે rows ને અડ્યો તે પાછી આપે છે. તે બે ખાસ નામ વાપરે છે: `inserted` માં નવી values અને `deleted` માં જૂની values. `UPDATE` માં બંને હોય, `INSERT` માં ફક્ત `inserted`, અને `DELETE` માં ફક્ત `deleted`. `OUTPUT ... INTO AnotherTable` થી history રાખી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Safe habits', gu: 'સલામત ટેવો' } },
    {
      type: 'list',
      items: [
        { en: 'Run a `SELECT` with the same `WHERE` first, and look at the rows.', gu: 'પહેલાં એ જ `WHERE` સાથે `SELECT` ચલાવો અને rows જુઓ.' },
        { en: 'Use the primary key in `WHERE` when you mean one row.', gu: 'એક જ row બદલવી હોય ત્યારે `WHERE` માં primary key વાપરો.' },
        { en: 'For important changes, `BEGIN TRANSACTION`, check the row count with `@@ROWCOUNT`, then `COMMIT` or `ROLLBACK`.', gu: 'મહત્વના ફેરફાર માટે `BEGIN TRANSACTION` કરો, `@@ROWCOUNT` થી row count તપાસો, પછી `COMMIT` કે `ROLLBACK` કરો.' },
        { en: 'Always list the column names in `INSERT`, so a new column does not break your code.', gu: '`INSERT` માં column નાં નામ હંમેશા લખો, જેથી નવો column આવે તો code ન તૂટે.' },
        { en: 'Many applications use **soft delete**: set `IsDeleted = 1` instead of removing the row.', gu: 'ઘણી applications **soft delete** વાપરે છે: row કાઢવાને બદલે `IsDeleted = 1` કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use `INSERT` for something that did not exist, `UPDATE` when the same thing now has new facts, and `DELETE` only when the record is really not needed. Bills and payments are usually never deleted; they are marked as cancelled.',
        gu: 'પહેલાં ન હતું તે ઉમેરવા `INSERT`, એ જ વસ્તુની માહિતી બદલાય ત્યારે `UPDATE`, અને record ખરેખર ન જોઈએ ત્યારે જ `DELETE` વાપરો. Bills અને payments સામાન્ય રીતે delete થતાં નથી; તેને cancelled તરીકે mark કરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `WHERE`. Then **every** row is updated or deleted.', gu: '`WHERE` ભૂલી જવું. ત્યારે **બધી** rows update કે delete થાય છે.' },
        { en: 'Selecting only the `UPDATE` and `SET` lines in SSMS and leaving out the `WHERE` line.', gu: 'SSMS માં ફક્ત `UPDATE` અને `SET` ની લીટી select કરવી અને `WHERE` ની લીટી છૂટી જવી.' },
        { en: 'Giving values in the wrong order when column names are not listed.', gu: 'Column નાં નામ લખ્યા વગર values ખોટા ક્રમમાં આપવી.' },
        { en: 'Deleting a parent row while child rows still point to it. The foreign key stops it.', gu: 'Child rows ઈશારો કરતી હોય ત્યારે parent row delete કરવી. Foreign key તેને રોકે છે.' },
        { en: 'Starting a transaction and forgetting `COMMIT` or `ROLLBACK`, which keeps others waiting.', gu: 'Transaction શરૂ કરીને `COMMIT` કે `ROLLBACK` ભૂલી જવું, જેથી બીજા રાહ જોતા રહે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Add rows with INSERT', gu: 'ઉદાહરણ 1: INSERT થી rows ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'Insert one row and then several rows in one statement. The `Marks` column is left out for one student, so it becomes `NULL`.',
        gu: 'પહેલાં એક row અને પછી એક statement માં ઘણી rows insert કરો. એક વિદ્યાર્થી માટે `Marks` column છોડ્યો છે, એટલે તે `NULL` બને છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
GO

CREATE TABLE Students (RollNo int PRIMARY KEY, Name nvarchar(30), Marks int);

INSERT INTO Students (RollNo, Name, Marks) VALUES (1, N'Aarav', 78);

INSERT INTO Students (RollNo, Name, Marks) VALUES
    (2, N'Diya', 88),
    (3, N'Kabir', 69);

INSERT INTO Students (RollNo, Name) VALUES (4, N'Meera');

SELECT RollNo, Name, Marks FROM Students ORDER BY RollNo;`,
      output: `RollNo  Name   Marks
1       Aarav  78
2       Diya   88
3       Kabir  69
4       Meera  NULL`,
    },
    { type: 'h', text: { en: 'Example 2: Copy rows with INSERT SELECT', gu: 'ઉદાહરણ 2: INSERT SELECT થી rows copy કરો' } },
    {
      type: 'p',
      text: {
        en: 'Copy only the students who scored 75 or more into a toppers table.',
        gu: '75 કે વધુ marks વાળા વિદ્યાર્થીઓને જ toppers table માં copy કરો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Results;
DROP TABLE IF EXISTS Toppers;
GO

CREATE TABLE Results (Name nvarchar(30), Marks int);
CREATE TABLE Toppers (Name nvarchar(30), Marks int);

INSERT INTO Results VALUES (N'Aarav', 78), (N'Diya', 88), (N'Kabir', 69);

INSERT INTO Toppers (Name, Marks)
SELECT Name, Marks
FROM Results
WHERE Marks >= 75;

SELECT @@ROWCOUNT AS Copied;

SELECT Name, Marks FROM Toppers ORDER BY Marks DESC;`,
      output: `Copied
2

Name   Marks
Diya   88
Aarav  78`,
    },
    { type: 'h', text: { en: 'Example 3: UPDATE and see old and new values', gu: 'ઉદાહરણ 3: UPDATE કરો અને જૂની-નવી values જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Raise the price of all stationery by 10 percent. `OUTPUT` shows the price before and after.',
        gu: 'બધી stationery નો ભાવ 10 ટકા વધારો. `OUTPUT` પહેલાંનો અને પછીનો ભાવ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Products;
GO

CREATE TABLE Products (Id int PRIMARY KEY, Name nvarchar(30), Category nvarchar(20), Price decimal(8,2));
INSERT INTO Products VALUES
    (1, N'Pen', N'Stationery', 10),
    (2, N'Notebook', N'Stationery', 40),
    (3, N'Soap', N'Grocery', 35);

UPDATE Products
SET Price = Price * 1.10
OUTPUT inserted.Id, deleted.Price AS OldPrice, inserted.Price AS NewPrice
WHERE Category = N'Stationery';

SELECT Id, Name, Price FROM Products ORDER BY Id;`,
      output: `Id  OldPrice  NewPrice
1   10.00     11.00
2   40.00     44.00

Id  Name      Price
1   Pen       11.00
2   Notebook  44.00
3   Soap      35.00`,
    },
    {
      type: 'p',
      text: {
        en: 'SQL Server does not promise the order of `OUTPUT` rows. When the order matters, save them into a table and `SELECT` with `ORDER BY`, as in the next example.',
        gu: 'SQL Server `OUTPUT` rows ના ક્રમની ખાતરી આપતું નથી. ક્રમ મહત્વનો હોય તો તેને table માં સાચવો અને `ORDER BY` સાથે `SELECT` કરો, જેમ આગળના example માં છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: DELETE and keep a history', gu: 'ઉદાહરણ 4: DELETE કરો અને history રાખો' } },
    {
      type: 'p',
      text: {
        en: 'Remove cancelled orders, but first let `OUTPUT ... INTO` copy them into an archive table, all in one statement.',
        gu: 'Cancelled orders કાઢો, પણ `OUTPUT ... INTO` થી તે જ statement માં તેને archive table માં copy કરો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS ShopOrders;
DROP TABLE IF EXISTS ShopOrdersArchive;
GO

CREATE TABLE ShopOrders (Id int PRIMARY KEY, Customer nvarchar(30), Status varchar(10));
CREATE TABLE ShopOrdersArchive (Id int, Customer nvarchar(30), Status varchar(10));

INSERT INTO ShopOrders VALUES
    (1, N'Nisha', 'Paid'),
    (2, N'Imran', 'Cancelled'),
    (3, N'Pooja', 'Paid'),
    (4, N'Om', 'Cancelled');

DELETE FROM ShopOrders
OUTPUT deleted.Id, deleted.Customer, deleted.Status
INTO ShopOrdersArchive (Id, Customer, Status)
WHERE Status = 'Cancelled';

SELECT Id, Customer, Status FROM ShopOrders ORDER BY Id;
SELECT Id, Customer, Status FROM ShopOrdersArchive ORDER BY Id;`,
      output: `Id  Customer  Status
1   Nisha     Paid
3   Pooja     Paid

Id  Customer  Status
2   Imran     Cancelled
4   Om        Cancelled`,
    },
    { type: 'h', text: { en: 'Example 5: A safe salary change', gu: 'ઉદાહરણ 5: સલામત પગાર ફેરફાર' } },
    {
      type: 'p',
      text: {
        en: 'We expect to change exactly one employee. If the count is different, the change is rolled back. Here two people share the name Ravi, so the first try is cancelled and the second try uses the primary key.',
        gu: 'આપણે બરાબર એક employee બદલવાની અપેક્ષા રાખીએ છીએ. Count જુદો હોય તો ફેરફાર rollback થાય છે. અહીં બે વ્યક્તિનું નામ Ravi છે, એટલે પહેલો પ્રયત્ન રદ થાય છે અને બીજો primary key વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Payroll;
GO

CREATE TABLE Payroll (EmpId int PRIMARY KEY, Name nvarchar(30), Salary int);
INSERT INTO Payroll VALUES (1, N'Ravi', 30000), (2, N'Sana', 35000), (3, N'Ravi', 28000);

-- Try 1: the name is not unique
BEGIN TRANSACTION;
UPDATE Payroll SET Salary = 40000 WHERE Name = N'Ravi';

IF @@ROWCOUNT = 1
BEGIN
    COMMIT;
    SELECT 'Saved' AS Try1;
END
ELSE
BEGIN
    ROLLBACK;
    SELECT 'Cancelled' AS Try1;
END;

-- Try 2: the primary key picks one row
BEGIN TRANSACTION;
UPDATE Payroll SET Salary = 40000 WHERE EmpId = 1;

IF @@ROWCOUNT = 1
BEGIN
    COMMIT;
    SELECT 'Saved' AS Try2;
END
ELSE
BEGIN
    ROLLBACK;
    SELECT 'Cancelled' AS Try2;
END;

SELECT EmpId, Name, Salary FROM Payroll ORDER BY EmpId;`,
      output: `Try1
Cancelled

Try2
Saved

EmpId  Name  Salary
1      Ravi  40000
2      Sana  35000
3      Ravi  28000`,
    },
    {
      type: 'tip',
      text: {
        en: 'Before pressing F5 on an `UPDATE` or `DELETE`, read the `WHERE` line once more.',
        gu: '`UPDATE` કે `DELETE` પર F5 દબાવતા પહેલાં `WHERE` ની લીટી ફરી એક વાર વાંચો.',
      },
    },
  ],
  questions: [],
};
