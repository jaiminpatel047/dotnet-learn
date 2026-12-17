import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-subqueries',
  title: { en: 'Subqueries and APPLY', gu: 'Subqueries અને APPLY' },
  summary: {
    en: 'Put one query inside another: scalar, IN, EXISTS, correlated subqueries, derived tables and APPLY.',
    gu: 'એક query ની અંદર બીજી query: scalar, IN, EXISTS, correlated subqueries, derived tables અને APPLY.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **subquery** is a `SELECT` written inside brackets inside another statement. The inner query gives something the outer query needs: one value, a list, a yes or no answer, or a whole table.',
        gu: '**Subquery** એટલે બીજા statement ની અંદર brackets માં લખેલું `SELECT`. અંદરની query બહારની query ને જોઈતી વસ્તુ આપે છે: એક value, એક યાદી, હા કે ના, અથવા આખું table.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: '"Who earns more than the average?" needs two steps: first find the average, then compare. A subquery does both in one statement, so the answer is always based on the current data.',
        gu: '"સરેરાશ કરતાં વધુ કોણ કમાય છે?" માટે બે પગલાં જોઈએ: પહેલાં સરેરાશ શોધો, પછી સરખાવો. Subquery બંને એક statement માં કરે છે, એટલે જવાબ હંમેશા હાલના data પર આધારિત રહે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You want a shirt cheaper than the one your friend bought. First you ask your friend the price (inner query), then you search the shop (outer query).',
        gu: 'તમારે મિત્રે ખરીદેલા shirt કરતાં સસ્તો shirt જોઈએ છે. પહેલાં મિત્રને ભાવ પૂછો (અંદરની query), પછી દુકાનમાં શોધો (બહારની query).',
      },
    },
    { type: 'h', text: { en: 'Kinds of subquery', gu: 'Subquery ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Returns', gu: 'શું આપે' },
        { en: 'Typical use', gu: 'ક્યાં વપરાય' },
      ],
      rows: [
        [{ en: 'Scalar', gu: 'Scalar' }, { en: 'One value', gu: 'એક value' }, { en: '`WHERE Salary > (SELECT AVG ...)`', gu: '`WHERE Salary > (SELECT AVG ...)`' }],
        [{ en: '`IN`', gu: '`IN`' }, { en: 'One column, many rows', gu: 'એક column, ઘણી rows' }, { en: 'Is the value in this list?', gu: 'Value આ યાદીમાં છે?' }],
        [{ en: '`EXISTS`', gu: '`EXISTS`' }, { en: 'True or false', gu: 'True કે false' }, { en: 'Is there at least one row?', gu: 'ઓછામાં ઓછી એક row છે?' }],
        [{ en: 'Derived table', gu: 'Derived table' }, { en: 'A table', gu: 'એક table' }, { en: 'Written in `FROM`, with an alias', gu: '`FROM` માં લખાય, alias સાથે' }],
        [{ en: '`APPLY`', gu: '`APPLY`' }, { en: 'A table for each outer row', gu: 'બહારની દરેક row માટે એક table' }, { en: 'Top N per group', gu: 'દરેક group ના top N' }],
      ],
    },
    { type: 'h', text: { en: 'Correlated subqueries', gu: 'Correlated subqueries' } },
    {
      type: 'p',
      text: {
        en: 'A normal subquery can run on its own. A **correlated** subquery uses a column from the outer query, so logically it is worked out again for each outer row. SQL Server often turns it into a join internally.',
        gu: 'સામાન્ય subquery એકલી પણ ચાલી શકે. **Correlated** subquery બહારની query નો column વાપરે છે, એટલે તર્ક પ્રમાણે તે બહારની દરેક row માટે ફરી ગણાય. SQL Server ઘણી વાર તેને અંદરખાને join માં ફેરવે છે.',
      },
    },
    { type: 'h', text: { en: 'APPLY', gu: 'APPLY' } },
    {
      type: 'list',
      items: [
        { en: '`CROSS APPLY` runs the right side for each left row and keeps only left rows that got a result, like an inner join.', gu: '`CROSS APPLY` ડાબી દરેક row માટે જમણી બાજુ ચલાવે છે અને result મળેલી ડાબી rows જ રાખે છે, inner join જેવું.' },
        { en: '`OUTER APPLY` keeps every left row and fills NULL when there is no result, like a left join.', gu: '`OUTER APPLY` ડાબી બધી rows રાખે છે અને result ન હોય ત્યાં NULL ભરે છે, left join જેવું.' },
        { en: 'Unlike a derived table in a join, the right side of `APPLY` may use columns of the left row, together with `TOP` and `ORDER BY`.', gu: 'Join માંના derived table થી ઊલટું, `APPLY` ની જમણી બાજુ ડાબી row ના columns વાપરી શકે છે, `TOP` અને `ORDER BY` સાથે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Compare rows with a total or average.', gu: 'Rows ને total કે સરેરાશ સાથે સરખાવવા.' },
        { en: 'Use `EXISTS` when you only need to know whether related rows are there.', gu: 'સંબંધિત rows છે કે નહીં એટલું જ જાણવું હોય ત્યારે `EXISTS` વાપરો.' },
        { en: 'Use a join instead when you need columns from both tables.', gu: 'બંને tables ના columns જોઈએ ત્યારે join વાપરો.' },
        { en: 'Use `APPLY` for "latest order of each customer" or "top 2 products of each category".', gu: '"દરેક customer નો છેલ્લો order" કે "દરેક category ના top 2 products" માટે `APPLY` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `NOT IN` when the list can contain NULL. The result is empty. Use `NOT EXISTS`.', gu: 'યાદીમાં NULL હોઈ શકે ત્યારે `NOT IN` વાપરવું. Result ખાલી આવે. `NOT EXISTS` વાપરો.' },
        { en: 'A "scalar" subquery that returns two rows. SQL Server raises an error at run time.', gu: '"Scalar" subquery બે rows પાછી આપે. SQL Server run time પર error આપે છે.' },
        { en: 'Forgetting the alias of a derived table.', gu: 'Derived table નો alias ભૂલવો.' },
        { en: 'Writing a column without its table alias inside a subquery. A typing mistake can silently take the column from the outer table.', gu: 'Subquery માં table alias વગર column લખવો. લખવાની ભૂલથી column ચૂપચાપ બહારના table માંથી લેવાઈ શકે.' },
        { en: 'Repeating the same subquery many times. A derived table or CTE is clearer.', gu: 'એ જ subquery વારંવાર લખવી. Derived table કે CTE વધુ સ્પષ્ટ રહે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A scalar subquery', gu: 'ઉદાહરણ 1: Scalar subquery' } },
    {
      type: 'p',
      text: {
        en: 'List the employees who earn more than the average salary, and show the average next to each name.',
        gu: 'સરેરાશ પગાર કરતાં વધુ કમાતા employees બતાવો, અને દરેક નામ સામે સરેરાશ પણ બતાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Employees;
CREATE TABLE Employees (Id int PRIMARY KEY, Name varchar(20), Salary int);
INSERT INTO Employees VALUES (1, 'Asha', 50000), (2, 'Ravi', 30000), (3, 'Meera', 70000), (4, 'Jay', 30000);

SELECT Name, Salary,
       (SELECT AVG(Salary) FROM Employees) AS AverageSalary
FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees)
ORDER BY Salary DESC;`,
      output: `Name  Salary AverageSalary
Meera 70000  45000
Asha  50000  45000`,
    },
    { type: 'h', text: { en: 'Example 2: IN, and the NOT IN trap', gu: 'ઉદાહરણ 2: IN, અને NOT IN ની જાળ' } },
    {
      type: 'p',
      text: {
        en: 'Which books were borrowed, and which were never borrowed? One loan row has no book id, and that single NULL breaks `NOT IN`.',
        gu: 'કયાં પુસ્તકો લેવાયાં અને કયાં કદી નહીં? એક loan row માં book id નથી, અને એ એક NULL `NOT IN` ને બગાડે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Loans;
DROP TABLE IF EXISTS Books;
CREATE TABLE Books (Id int PRIMARY KEY, Title varchar(20));
CREATE TABLE Loans (BookId int NULL);
INSERT INTO Books VALUES (1, 'Maths'), (2, 'Science'), (3, 'History');
INSERT INTO Loans VALUES (1), (1), (NULL);

SELECT Title AS Borrowed
FROM Books
WHERE Id IN (SELECT BookId FROM Loans)
ORDER BY Id;

SELECT COUNT(*) AS NotInRows
FROM Books
WHERE Id NOT IN (SELECT BookId FROM Loans);

SELECT Title AS NeverBorrowed
FROM Books
WHERE Id NOT IN (SELECT BookId FROM Loans WHERE BookId IS NOT NULL)
ORDER BY Id;`,
      output: `Borrowed
Maths

NotInRows
0

NeverBorrowed
Science
History`,
    },
    {
      type: 'p',
      text: {
        en: 'SQL cannot be sure that 2 is different from an unknown value, so `NOT IN` returns nothing. `IN` is not harmed, and Maths appears only once.',
        gu: '2 અજાણી value થી જુદો છે તેની SQL ખાતરી કરી શકતું નથી, એટલે `NOT IN` કશું આપતું નથી. `IN` ને અસર થતી નથી, અને Maths એક જ વાર આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: EXISTS and NOT EXISTS', gu: 'ઉદાહરણ 3: EXISTS અને NOT EXISTS' } },
    {
      type: 'p',
      text: {
        en: 'Find the customers who have at least one big order, and the customers with no order at all.',
        gu: 'ઓછામાં ઓછો એક મોટો order કરનાર customers અને એક પણ order વગરના customers શોધો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customers;
CREATE TABLE Customers (Id int PRIMARY KEY, Name varchar(20));
CREATE TABLE Orders (Id int PRIMARY KEY, CustomerId int NULL, Amount int);
INSERT INTO Customers VALUES (1, 'Kiran'), (2, 'Sonal'), (3, 'Vivek');
INSERT INTO Orders VALUES (1, 1, 1500), (2, 1, 2000), (3, 2, 300), (4, NULL, 100);

SELECT c.Name AS BigBuyer
FROM Customers AS c
WHERE EXISTS (SELECT 1 FROM Orders AS o
              WHERE o.CustomerId = c.Id AND o.Amount > 1000)
ORDER BY c.Id;

SELECT c.Name AS NoOrder
FROM Customers AS c
WHERE NOT EXISTS (SELECT 1 FROM Orders AS o WHERE o.CustomerId = c.Id)
ORDER BY c.Id;`,
      output: `BigBuyer
Kiran

NoOrder
Vivek`,
    },
    {
      type: 'p',
      text: {
        en: '`EXISTS` only checks for a row, so `SELECT 1` is enough. It also works correctly with the NULL order.',
        gu: '`EXISTS` ફક્ત row છે કે નહીં તે તપાસે છે, એટલે `SELECT 1` પૂરતું છે. NULL વાળા order સાથે પણ તે સાચું ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Correlated subquery and derived table', gu: 'ઉદાહરણ 4: Correlated subquery અને derived table' } },
    {
      type: 'p',
      text: {
        en: 'Find who earns more than the average of **their own** department. We write it first as a correlated subquery and then as a derived table that also shows the average.',
        gu: '**પોતાના** department ની સરેરાશ કરતાં વધુ કોણ કમાય છે તે શોધો. પહેલાં correlated subquery થી અને પછી સરેરાશ પણ બતાવતા derived table થી લખીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Staff;
CREATE TABLE Staff (Id int PRIMARY KEY, Name varchar(20), Dept varchar(10), Salary int);
INSERT INTO Staff VALUES
    (1, 'Asha', 'IT', 80000), (2, 'Ravi', 'IT', 60000),
    (3, 'Meera', 'HR', 50000), (4, 'Jay', 'HR', 30000);

SELECT s.Name, s.Dept, s.Salary
FROM Staff AS s
WHERE s.Salary > (SELECT AVG(x.Salary) FROM Staff AS x WHERE x.Dept = s.Dept)
ORDER BY s.Id;

SELECT s.Name, s.Salary, d.DeptAverage
FROM Staff AS s
JOIN (SELECT Dept, AVG(Salary) AS DeptAverage
      FROM Staff
      GROUP BY Dept) AS d ON d.Dept = s.Dept
WHERE s.Salary > d.DeptAverage
ORDER BY s.Id;`,
      output: `Name  Dept Salary
Asha  IT   80000
Meera HR   50000

Name  Salary DeptAverage
Asha  80000  70000
Meera 50000  40000`,
    },
    { type: 'h', text: { en: 'Example 5: Latest two orders with APPLY', gu: 'ઉદાહરણ 5: APPLY થી છેલ્લા બે orders' } },
    {
      type: 'p',
      text: {
        en: 'A customer screen shows the two newest orders of each customer. The inner query uses `c.Id` from the row on the left.',
        gu: 'Customer screen દરેક customer ના બે સૌથી નવા orders બતાવે છે. અંદરની query ડાબી row નો `c.Id` વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customers;
CREATE TABLE Customers (Id int PRIMARY KEY, Name varchar(20));
CREATE TABLE Orders (Id int PRIMARY KEY, CustomerId int, OrderDate date, Amount int);
INSERT INTO Customers VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meera');
INSERT INTO Orders VALUES
    (1, 1, '2026-01-05', 500), (2, 1, '2026-02-10', 700), (3, 1, '2026-03-15', 200),
    (4, 2, '2026-02-01', 900);

SELECT c.Name, o.OrderDate, o.Amount
FROM Customers AS c
CROSS APPLY (SELECT TOP (2) x.OrderDate, x.Amount
             FROM Orders AS x
             WHERE x.CustomerId = c.Id
             ORDER BY x.OrderDate DESC) AS o
ORDER BY c.Id, o.OrderDate DESC;

SELECT c.Name, o.OrderDate AS LastOrder
FROM Customers AS c
OUTER APPLY (SELECT TOP (1) x.OrderDate
             FROM Orders AS x
             WHERE x.CustomerId = c.Id
             ORDER BY x.OrderDate DESC) AS o
ORDER BY c.Id;`,
      output: `Name OrderDate  Amount
Asha 2026-03-15 200
Asha 2026-02-10 700
Ravi 2026-02-01 900

Name  LastOrder
Asha  2026-03-15
Ravi  2026-02-01
Meera NULL`,
    },
    {
      type: 'list',
      items: [
        { en: 'Meera is missing from `CROSS APPLY` and present with NULL in `OUTER APPLY`.', gu: 'Meera `CROSS APPLY` માં નથી અને `OUTER APPLY` માં NULL સાથે છે.' },
        { en: 'An index on `Orders (CustomerId, OrderDate)` lets each lookup read only the rows it needs.', gu: '`Orders (CustomerId, OrderDate)` પર index હોય તો દરેક શોધ જોઈતી rows જ વાંચે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Run the inner query alone first (if it is not correlated). When it gives the right answer, wrap it inside the outer query.',
        gu: 'અંદરની query પહેલાં એકલી ચલાવો (correlated ન હોય તો). સાચો જવાબ આપે પછી તેને બહારની query માં મૂકો.',
      },
    },
  ],
  questions: [],
};
