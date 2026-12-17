import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-user-functions',
  title: { en: 'User-Defined Functions', gu: 'User-Defined Functions' },
  summary: {
    en: 'Make your own functions: scalar, inline table valued and multi statement table valued, and know which one is fast.',
    gu: 'પોતાનાં functions બનાવો: scalar, inline table valued અને multi statement table valued, અને જાણો કયું ઝડપી છે.',
  },
  difficulty: 'Medium',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **user-defined function** is your own function saved in the database. It takes parameters and **returns something**: one value or a table. Unlike a stored procedure, you can use it inside a `SELECT`, `WHERE` or `JOIN`.',
        gu: '**User-defined function** એટલે database માં સાચવેલું તમારું પોતાનું function. તે parameters લે છે અને **કંઈક પાછું આપે છે**: એક value કે એક table. Stored procedure થી અલગ, તેને `SELECT`, `WHERE` કે `JOIN` ની અંદર વાપરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'A rule such as "grade from marks" or "price with tax" is needed in many queries. If you copy the formula everywhere, one change means editing many places. A function keeps the rule in **one place**.',
        gu: '"Marks પરથી grade" કે "tax સાથે ભાવ" જેવો નિયમ ઘણી queries માં જોઈએ છે. Formula બધે copy કરો, તો એક ફેરફાર માટે ઘણી જગ્યાએ સુધારવું પડે. Function નિયમને **એક જ જગ્યાએ** રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A **calculator button** is a function: you give a number, you get an answer back, and nothing else in the room changes. A SQL function is the same. It reads and calculates, but it must not change your tables.',
        gu: '**Calculator નું button** એ function છે: તમે number આપો, જવાબ પાછો મળે, અને બીજું કંઈ બદલાતું નથી. SQL function પણ એવું જ છે. તે વાંચે અને ગણે, પણ તમારી tables બદલી ન શકે.',
      },
    },
    { type: 'h', text: { en: 'Three kinds', gu: 'ત્રણ પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Returns', gu: 'શું આપે' },
        { en: 'Body', gu: 'Body' },
        { en: 'Speed', gu: 'ઝડપ' },
      ],
      rows: [
        [
          { en: 'Scalar', gu: 'Scalar' },
          { en: 'One value', gu: 'એક value' },
          { en: '`BEGIN ... RETURN value; END`', gu: '`BEGIN ... RETURN value; END`' },
          { en: 'Can be slow on many rows', gu: 'ઘણી rows પર ધીમું થઈ શકે' },
        ],
        [
          { en: 'Inline table valued', gu: 'Inline table valued' },
          { en: 'A table', gu: 'Table' },
          { en: 'A single `RETURN (SELECT ...)`', gu: 'એક જ `RETURN (SELECT ...)`' },
          { en: 'Fast, like a view with parameters', gu: 'ઝડપી, parameters વાળી view જેવું' },
        ],
        [
          { en: 'Multi statement table valued', gu: 'Multi statement table valued' },
          { en: 'A table', gu: 'Table' },
          { en: 'Declare a table, fill it in many steps', gu: 'Table declare કરો, ઘણાં પગલાંમાં ભરો' },
          { en: 'Often slower', gu: 'ઘણી વાર ધીમું' },
        ],
      ],
    },
    { type: 'h', text: { en: 'How to call them', gu: 'કેવી રીતે call કરવાં' } },
    {
      type: 'list',
      items: [
        { en: 'Scalar functions need the schema name: `dbo.GetGrade(Marks)`.', gu: 'Scalar function સાથે schema નું નામ જરૂરી છે: `dbo.GetGrade(Marks)`.' },
        { en: 'Table functions go in `FROM`: `SELECT * FROM dbo.OrdersOf(1)`.', gu: 'Table function `FROM` માં આવે: `SELECT * FROM dbo.OrdersOf(1)`.' },
        { en: '`CROSS APPLY` runs a table function for every row on the left. `OUTER APPLY` also keeps rows that got nothing back.', gu: '`CROSS APPLY` ડાબી બાજુની દરેક row માટે table function ચલાવે છે. `OUTER APPLY` જેને કંઈ ન મળ્યું તે rows પણ રાખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Limits of a function', gu: 'Function ની મર્યાદા' } },
    {
      type: 'list',
      items: [
        { en: 'It cannot `INSERT`, `UPDATE` or `DELETE` normal tables.', gu: 'તે સામાન્ય tables માં `INSERT`, `UPDATE` કે `DELETE` ન કરી શકે.' },
        { en: 'It cannot use `TRY ... CATCH`, transactions, temp tables or `EXEC` of a stored procedure.', gu: 'તે `TRY ... CATCH`, transactions, temp tables કે stored procedure નું `EXEC` વાપરી ન શકે.' },
        { en: 'SQL Server 2019 can **inline** many simple scalar functions (compatibility level 150 or higher), which makes them much faster. Not every function qualifies.', gu: 'SQL Server 2019 ઘણાં સાદાં scalar functions ને **inline** કરી શકે છે (compatibility level 150 કે વધુ), જેથી તે ઘણાં ઝડપી બને. દરેક function આ માટે લાયક નથી.' },
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'A small formula for one value: scalar function.', gu: 'એક value માટે નાની formula: scalar function.' },
        { en: 'A reusable filtered query: inline table valued function. Prefer this one when you can.', gu: 'ફરી વપરાતી filter વાળી query: inline table valued function. બની શકે ત્યારે આને પસંદ કરો.' },
        { en: 'Rows that need several steps to build: multi statement, or consider a procedure.', gu: 'ઘણાં પગલાંથી બનતી rows: multi statement, અથવા procedure વિચારો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting a function around a column in `WHERE`, like `dbo.Clean(Name) = \'asha\'`. An index on the column usually cannot be used for a seek.', gu: '`WHERE` માં column ની આસપાસ function મૂકવું, જેમ કે `dbo.Clean(Name) = \'asha\'`. તો column નો index સામાન્ય રીતે seek માટે વાપરી શકાતો નથી.' },
        { en: 'A scalar function that runs a query for every row of a big table.', gu: 'મોટી table ની દરેક row માટે query ચલાવતું scalar function.' },
        { en: 'Forgetting `dbo.` when calling a scalar function.', gu: 'Scalar function call કરતાં `dbo.` ભૂલી જવું.' },
        { en: 'Choosing a multi statement function when one `SELECT` would be enough.', gu: 'એક `SELECT` પૂરતું હોય ત્યાં multi statement function પસંદ કરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A scalar function for grades', gu: 'ઉદાહરણ 1: Grade માટે scalar function' } },
    {
      type: 'p',
      text: {
        en: 'The grade rule lives in one function and is used for every student.',
        gu: 'Grade નો નિયમ એક function માં રહે છે અને દરેક student માટે વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `DROP FUNCTION IF EXISTS dbo.GetGrade;
DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20), Marks int);
INSERT INTO Students VALUES (1, 'Asha', 88), (2, 'Ravi', 61), (3, 'Meera', 30);
GO
CREATE FUNCTION dbo.GetGrade (@Marks int)
RETURNS varchar(10)
AS
BEGIN
    RETURN CASE
        WHEN @Marks >= 75 THEN 'A'
        WHEN @Marks >= 35 THEN 'B'
        ELSE 'Fail'
    END;
END;
GO
SELECT Name, Marks, dbo.GetGrade(Marks) AS Grade
FROM Students
ORDER BY Id;`,
      output: `Name  Marks Grade
Asha  88    A
Ravi  61    B
Meera 30    Fail`,
    },
    { type: 'h', text: { en: 'Example 2: An inline table valued function', gu: 'ઉદાહરણ 2: Inline table valued function' } },
    {
      type: 'p',
      text: {
        en: 'Think of it as a view that accepts parameters. There is no `BEGIN ... END`, only one `RETURN` with a query.',
        gu: 'તેને parameters લેતી view સમજો. તેમાં `BEGIN ... END` નથી, ફક્ત query સાથે એક `RETURN` છે.',
      },
    },
    {
      type: 'code',
      code: `DROP FUNCTION IF EXISTS dbo.ProductsUnder;
DROP TABLE IF EXISTS Products;
CREATE TABLE Products (Id int PRIMARY KEY, Name varchar(20), Price int);
INSERT INTO Products VALUES (1, 'Pen', 10), (2, 'Bag', 450), (3, 'Bottle', 120);
GO
CREATE FUNCTION dbo.ProductsUnder (@MaxPrice int)
RETURNS TABLE
AS
RETURN
(
    SELECT Name, Price
    FROM Products
    WHERE Price <= @MaxPrice
);
GO
SELECT Name, Price FROM dbo.ProductsUnder(200) ORDER BY Price;`,
      output: `Name   Price
Pen    10
Bottle 120`,
    },
    { type: 'h', text: { en: 'Example 3: CROSS APPLY and OUTER APPLY', gu: 'ઉદાહરણ 3: CROSS APPLY અને OUTER APPLY' } },
    {
      type: 'p',
      text: {
        en: 'The function returns the 2 biggest orders of one customer. `APPLY` runs it once for each customer. Kiran has no orders, so only `OUTER APPLY` shows that name.',
        gu: 'Function એક customer ના 2 સૌથી મોટા orders આપે છે. `APPLY` તેને દરેક customer માટે ચલાવે છે. Kiran નો કોઈ order નથી, એટલે ફક્ત `OUTER APPLY` તે નામ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP FUNCTION IF EXISTS dbo.TopOrders;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customers;
CREATE TABLE Customers (Id int PRIMARY KEY, Name varchar(20));
CREATE TABLE Orders (Id int PRIMARY KEY, CustomerId int, Amount int);
INSERT INTO Customers VALUES (1, 'Nisha'), (2, 'Imran'), (3, 'Kiran');
INSERT INTO Orders VALUES (1, 1, 200), (2, 1, 900), (3, 1, 500), (4, 2, 300);
GO
CREATE FUNCTION dbo.TopOrders (@CustomerId int)
RETURNS TABLE
AS
RETURN
(
    SELECT TOP (2) Amount
    FROM Orders
    WHERE CustomerId = @CustomerId
    ORDER BY Amount DESC
);
GO
SELECT c.Name, t.Amount
FROM Customers AS c
CROSS APPLY dbo.TopOrders(c.Id) AS t
ORDER BY c.Id, t.Amount DESC;

SELECT c.Name, t.Amount
FROM Customers AS c
OUTER APPLY dbo.TopOrders(c.Id) AS t
ORDER BY c.Id, t.Amount DESC;`,
      output: `Name  Amount
Nisha 900
Nisha 500
Imran 300

Name  Amount
Nisha 900
Nisha 500
Imran 300
Kiran NULL`,
    },
    { type: 'h', text: { en: 'Example 4: A multi statement table valued function', gu: 'ઉદાહરણ 4: Multi statement table valued function' } },
    {
      type: 'p',
      text: {
        en: 'You declare the shape of the returned table, fill it step by step and end with `RETURN`. Here a `WHILE` loop builds a loan payment plan.',
        gu: 'પાછી આપવાની table નો આકાર declare કરો, પગલે પગલે ભરો અને અંતે `RETURN` લખો. અહીં `WHILE` loop loan ના હપ્તાની યોજના બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP FUNCTION IF EXISTS dbo.PaymentPlan;
GO
CREATE FUNCTION dbo.PaymentPlan (@Loan int, @Instalment int)
RETURNS @plan TABLE (PaymentNo int, Paid int, Remaining int)
AS
BEGIN
    DECLARE @no int = 1, @left int = @Loan, @pay int;

    IF @Instalment <= 0 RETURN;      -- avoid an endless loop

    WHILE @left > 0
    BEGIN
        SET @pay = IIF(@left < @Instalment, @left, @Instalment);
        SET @left -= @pay;
        INSERT INTO @plan VALUES (@no, @pay, @left);
        SET @no += 1;
    END;

    RETURN;
END;
GO
SELECT PaymentNo, Paid, Remaining
FROM dbo.PaymentPlan(10000, 4000)
ORDER BY PaymentNo;`,
      output: `PaymentNo Paid Remaining
1         4000 6000
2         4000 2000
3         2000 0`,
    },
    { type: 'h', text: { en: 'Example 5: A salary slip with a reusable calculation', gu: 'ઉદાહરણ 5: ફરી વપરાતી ગણતરીવાળી salary slip' } },
    {
      type: 'p',
      text: {
        en: 'When a rule gives back several values, an inline table function is a good choice. It returns all of them in one go and stays fast.',
        gu: 'નિયમ ઘણી values આપે ત્યારે inline table function સારી પસંદગી છે. તે બધી એકસાથે આપે છે અને ઝડપી રહે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP FUNCTION IF EXISTS dbo.SalaryParts;
DROP TABLE IF EXISTS Employees;
CREATE TABLE Employees (Id int PRIMARY KEY, Name varchar(20), Basic decimal(10,2));
INSERT INTO Employees VALUES (1, 'Priya', 30000), (2, 'Farhan', 50000);
GO
CREATE FUNCTION dbo.SalaryParts (@Basic decimal(10,2))
RETURNS TABLE
AS
RETURN
(
    SELECT
        CAST(@Basic * 0.40 AS decimal(10,2)) AS Hra,
        CAST(@Basic * 0.12 AS decimal(10,2)) AS Pf,
        CAST(@Basic + @Basic * 0.40 - @Basic * 0.12 AS decimal(10,2)) AS NetPay
);
GO
SELECT e.Name, e.Basic, s.Hra, s.Pf, s.NetPay
FROM Employees AS e
CROSS APPLY dbo.SalaryParts(e.Basic) AS s
ORDER BY e.Id;`,
      output: `Name   Basic    Hra      Pf      NetPay
Priya  30000.00 12000.00 3600.00 38400.00
Farhan 50000.00 20000.00 6000.00 64000.00`,
    },
    {
      type: 'p',
      text: {
        en: 'The percentages are only sample numbers for learning. If the rule changes, you edit one function and every report follows.',
        gu: 'આ ટકા ફક્ત શીખવા માટેના નમૂના છે. નિયમ બદલાય તો એક function સુધારો, દરેક report તે અનુસરશે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Procedure to **do** something, function to **get** something. If it can be one `SELECT`, make it inline.',
        gu: 'કંઈક **કરવા** procedure, કંઈક **મેળવવા** function. એક `SELECT` માં થઈ શકે તો inline બનાવો.',
      },
    },
  ],
  questions: [],
};
