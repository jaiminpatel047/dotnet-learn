import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-joins',
  title: { en: 'Joins', gu: 'Joins' },
  summary: {
    en: 'Combine rows from different tables with inner, left, right, full, cross and self joins.',
    gu: 'Inner, left, right, full, cross અને self join થી જુદા tables ની rows ભેગી કરો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **join** puts rows from two tables side by side. A condition after `ON` says which rows belong together, usually an id in one table that matches an id in the other.',
        gu: '**Join** બે tables ની rows ને બાજુ બાજુમાં મૂકે છે. `ON` પછીની condition કહે છે કે કઈ rows એકબીજાની છે, સામાન્ય રીતે એક table નો id બીજા table ના id સાથે મળે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Good databases store each fact once. The order table keeps only the customer id, not the name and address again and again. A join brings the pieces back together when you need to read them.',
        gu: 'સારા database દરેક હકીકત એક જ વાર સાચવે છે. Order table માં ફક્ત customer id હોય છે, નામ અને સરનામું વારંવાર નહીં. વાંચવું હોય ત્યારે join ટુકડાઓને ફરી ભેગા કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A school has a student list and a bus pass list. Matching them by roll number is a join. Do you want only students who have a pass, or every student with the pass number where there is one? That choice is the join type.',
        gu: 'School પાસે વિદ્યાર્થીની યાદી અને bus pass ની યાદી છે. Roll number થી બંને મેળવવું એ join છે. ફક્ત pass વાળા વિદ્યાર્થી જોઈએ, કે બધા વિદ્યાર્થી અને જેની પાસે pass હોય તેનો number? આ પસંદગી એ join નો પ્રકાર છે.',
      },
    },
    { type: 'h', text: { en: 'Types of join', gu: 'Join ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Join', gu: 'Join' },
        { en: 'Rows you get', gu: 'કઈ rows મળે' },
      ],
      rows: [
        [{ en: '`INNER JOIN`', gu: '`INNER JOIN`' }, { en: 'Only rows that match on both sides.', gu: 'ફક્ત બંને બાજુ મળતી rows.' }],
        [{ en: '`LEFT JOIN`', gu: '`LEFT JOIN`' }, { en: 'All rows of the left table; NULL where the right side has no match.', gu: 'ડાબા table ની બધી rows; જમણી બાજુ match ન હોય ત્યાં NULL.' }],
        [{ en: '`RIGHT JOIN`', gu: '`RIGHT JOIN`' }, { en: 'All rows of the right table; NULL where the left side has no match.', gu: 'જમણા table ની બધી rows; ડાબી બાજુ match ન હોય ત્યાં NULL.' }],
        [{ en: '`FULL JOIN`', gu: '`FULL JOIN`' }, { en: 'All rows of both tables, matched where possible.', gu: 'બંને tables ની બધી rows, શક્ય ત્યાં મેળવેલી.' }],
        [{ en: '`CROSS JOIN`', gu: '`CROSS JOIN`' }, { en: 'Every left row with every right row. No `ON`.', gu: 'ડાબી દરેક row જમણી દરેક row સાથે. `ON` નથી.' }],
        [{ en: 'Self join', gu: 'Self join' }, { en: 'A table joined to itself, using two different short names.', gu: 'Table પોતાની સાથે જ join, બે જુદા ટૂંકા નામ વાપરીને.' }],
      ],
    },
    { type: 'h', text: { en: 'Syntax', gu: 'Syntax' } },
    {
      type: 'p',
      text: {
        en: '`SELECT ... FROM A AS a INNER JOIN B AS b ON b.AId = a.Id`. The short names (`a`, `b`) are **aliases**. To join more tables, add another `JOIN ... ON ...` line for each one.',
        gu: '`SELECT ... FROM A AS a INNER JOIN B AS b ON b.AId = a.Id`. ટૂંકા નામ (`a`, `b`) ને **alias** કહે છે. વધુ tables જોડવા દરેક માટે વધુ એક `JOIN ... ON ...` line ઉમેરો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Think of pairing every row of A with every row of B, then keeping the pairs where `ON` is true. SQL Server uses faster methods, but the answer is the same.', gu: 'એમ વિચારો કે A ની દરેક row B ની દરેક row સાથે જોડી બને, પછી `ON` સાચું હોય તે જોડીઓ રહે. SQL Server ઝડપી રીતો વાપરે છે, પણ જવાબ એ જ હોય છે.' },
        { en: 'If one customer has three orders, the customer name appears three times.', gu: 'એક customer ના ત્રણ orders હોય તો તેનું નામ ત્રણ વાર આવે.' },
        { en: 'An outer join (left, right, full) then adds back the unmatched rows with NULL.', gu: 'પછી outer join (left, right, full) match ન થયેલી rows ને NULL સાથે પાછી ઉમેરે છે.' },
        { en: 'A NULL id never matches anything, not even another NULL.', gu: 'NULL id કશા સાથે મળતો નથી, બીજા NULL સાથે પણ નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: '`INNER`: you only care about complete pairs, such as orders with their customer.', gu: '`INNER`: ફક્ત પૂરી જોડી જોઈએ, જેમ કે customer સાથેના orders.' },
        { en: '`LEFT`: the main list must stay complete, such as all customers even without orders.', gu: '`LEFT`: મુખ્ય યાદી પૂરી રહેવી જોઈએ, જેમ કે order વગરના સહિત બધા customers.' },
        { en: '`FULL`: comparing two lists to find what is missing on either side.', gu: '`FULL`: બે યાદી સરખાવી કોઈ પણ બાજુ શું ખૂટે છે તે શોધવા.' },
        { en: '`CROSS`: making all combinations, such as every size in every colour.', gu: '`CROSS`: બધા combinations બનાવવા, જેમ કે દરેક size દરેક colour માં.' },
        { en: 'Self join: employee and manager stored in the same table.', gu: 'Self join: employee અને manager એક જ table માં હોય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Filtering the right table of a `LEFT JOIN` in `WHERE`. The NULL rows are removed and it behaves like an inner join. Put that condition in `ON`.', gu: '`LEFT JOIN` ના જમણા table પર `WHERE` માં filter કરવું. NULL rows નીકળી જાય અને તે inner join જેવું વર્તે. એ condition `ON` માં મૂકો.' },
        { en: 'Forgetting or writing a wrong `ON` condition, which multiplies rows.', gu: '`ON` condition ભૂલવી કે ખોટી લખવી, જેથી rows ગુણાઈ જાય.' },
        { en: '`SUM` after joining two "many" tables counts amounts more than once.', gu: 'બે "many" tables join કર્યા પછી `SUM` કરવાથી રકમ એકથી વધુ વાર ગણાય.' },
        { en: 'Not using aliases, so it is unclear which table a column comes from.', gu: 'Alias ન વાપરવા, જેથી column કયા table નો છે તે સ્પષ્ટ ન રહે.' },
        { en: 'Using `DISTINCT` to hide repeated rows instead of fixing the join.', gu: 'Join સુધારવાને બદલે repeat rows છુપાવવા `DISTINCT` વાપરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Inner join', gu: 'ઉદાહરણ 1: Inner join' } },
    {
      type: 'p',
      text: {
        en: 'Show every order together with the name of the customer.',
        gu: 'દરેક order ને customer ના નામ સાથે બતાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customers;
CREATE TABLE Customers (Id int PRIMARY KEY, Name varchar(20));
CREATE TABLE Orders (Id int PRIMARY KEY, CustomerId int, Amount int);
INSERT INTO Customers VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meera');
INSERT INTO Orders VALUES (101, 1, 500), (102, 2, 300), (103, 1, 200);

SELECT o.Id AS OrderNo, c.Name, o.Amount
FROM Orders AS o
INNER JOIN Customers AS c ON c.Id = o.CustomerId
ORDER BY o.Id;`,
      output: `OrderNo Name Amount
101     Asha 500
102     Ravi 300
103     Asha 200`,
    },
    {
      type: 'p',
      text: {
        en: 'Meera has no order, so she does not appear. Asha appears twice because she ordered twice.',
        gu: 'Meera નો કોઈ order નથી, એટલે તે દેખાતી નથી. Asha એ બે વાર order કર્યો, એટલે તે બે વાર દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Left join keeps everyone', gu: 'ઉદાહરણ 2: Left join બધાને રાખે' } },
    {
      type: 'p',
      text: {
        en: 'Count the orders of every customer, including those with none. Then list only the customers who never ordered.',
        gu: 'દરેક customer ના orders ગણો, એક પણ ન હોય તેના પણ. પછી કદી order ન કરનાર customers ની યાદી બનાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customers;
CREATE TABLE Customers (Id int PRIMARY KEY, Name varchar(20));
CREATE TABLE Orders (Id int PRIMARY KEY, CustomerId int, Amount int);
INSERT INTO Customers VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meera');
INSERT INTO Orders VALUES (101, 1, 500), (102, 2, 300), (103, 1, 200);

SELECT c.Name, COUNT(o.Id) AS Orders, ISNULL(SUM(o.Amount), 0) AS Total
FROM Customers AS c
LEFT JOIN Orders AS o ON o.CustomerId = c.Id
GROUP BY c.Id, c.Name
ORDER BY c.Id;

SELECT c.Name AS NeverOrdered
FROM Customers AS c
LEFT JOIN Orders AS o ON o.CustomerId = c.Id
WHERE o.Id IS NULL;`,
      output: `Name  Orders Total
Asha  2      700
Ravi  1      300
Meera 0      0

NeverOrdered
Meera`,
    },
    {
      type: 'p',
      text: {
        en: 'Use `COUNT(o.Id)`, not `COUNT(*)`. The row for Meera exists, so `COUNT(*)` would wrongly say 1.',
        gu: '`COUNT(*)` નહીં, `COUNT(o.Id)` વાપરો. Meera ની row તો છે, એટલે `COUNT(*)` ખોટી રીતે 1 કહેત.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Right join and full join', gu: 'ઉદાહરણ 3: Right join અને full join' } },
    {
      type: 'p',
      text: {
        en: 'Some students have no club and one club has no student. Compare what each join keeps.',
        gu: 'અમુક વિદ્યાર્થી કોઈ club માં નથી અને એક club માં કોઈ વિદ્યાર્થી નથી. દરેક join શું રાખે છે તે સરખાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
DROP TABLE IF EXISTS Clubs;
CREATE TABLE Clubs (Id int PRIMARY KEY, ClubName varchar(20));
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20), ClubId int NULL);
INSERT INTO Clubs VALUES (1, 'Chess'), (2, 'Music'), (3, 'Drama');
INSERT INTO Students VALUES (1, 'Jay', 1), (2, 'Nita', 2), (3, 'Om', NULL);

SELECT s.Name, c.ClubName
FROM Students AS s
RIGHT JOIN Clubs AS c ON c.Id = s.ClubId
ORDER BY c.Id;

SELECT s.Name, c.ClubName
FROM Students AS s
FULL JOIN Clubs AS c ON c.Id = s.ClubId
ORDER BY ISNULL(s.Id, 999), c.Id;`,
      output: `Name ClubName
Jay  Chess
Nita Music
NULL Drama

Name ClubName
Jay  Chess
Nita Music
Om   NULL
NULL Drama`,
    },
    {
      type: 'p',
      text: {
        en: 'A right join is just a left join with the tables swapped, so most people write left joins only.',
        gu: 'Right join એટલે tables ની અદલાબદલી કરેલું left join, એટલે મોટાભાગના લોકો ફક્ત left join લખે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Cross join and self join', gu: 'ઉદાહરણ 4: Cross join અને self join' } },
    {
      type: 'p',
      text: {
        en: 'A cross join builds all T-shirt variants. A self join reads the employee table twice: once as the employee (`e`) and once as the manager (`m`).',
        gu: 'Cross join T-shirt ના બધા પ્રકાર બનાવે છે. Self join employee table ને બે વાર વાંચે છે: એક વાર employee (`e`) તરીકે અને એક વાર manager (`m`) તરીકે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Sizes;
DROP TABLE IF EXISTS Colours;
DROP TABLE IF EXISTS Employees;
CREATE TABLE Sizes (Id int, SizeName varchar(10));
CREATE TABLE Colours (Colour varchar(10));
CREATE TABLE Employees (Id int PRIMARY KEY, Name varchar(20), ManagerId int NULL);
INSERT INTO Sizes VALUES (1, 'Small'), (2, 'Large');
INSERT INTO Colours VALUES ('Blue'), ('Red');
INSERT INTO Employees VALUES (1, 'Nisha', NULL), (2, 'Amit', 1), (3, 'Bhavna', 1), (4, 'Chirag', 2);

SELECT s.SizeName, c.Colour
FROM Sizes AS s
CROSS JOIN Colours AS c
ORDER BY s.Id, c.Colour;

SELECT e.Name AS Employee, ISNULL(m.Name, 'No manager') AS Manager
FROM Employees AS e
LEFT JOIN Employees AS m ON m.Id = e.ManagerId
ORDER BY e.Id;`,
      output: `SizeName Colour
Small    Blue
Small    Red
Large    Blue
Large    Red

Employee Manager
Nisha    No manager
Amit     Nisha
Bhavna   Nisha
Chirag   Amit`,
    },
    {
      type: 'p',
      text: {
        en: 'A cross join of two tables with 1,000 rows each gives 1,000,000 rows, so use it with small lists.',
        gu: 'દરેકમાં 1,000 rows વાળા બે tables નું cross join 1,000,000 rows આપે, એટલે તે નાની યાદી સાથે જ વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A shop bill from four tables', gu: 'ઉદાહરણ 5: ચાર tables થી દુકાનનું bill' } },
    {
      type: 'p',
      text: {
        en: 'Customers, orders, order lines and products are separate tables. We join them to print one readable bill with the amount of each line.',
        gu: 'Customers, orders, order lines અને products અલગ tables છે. દરેક line ની રકમ સાથે એક વાંચી શકાય તેવું bill બનાવવા આપણે તેમને join કરીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS OrderLines;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Products;
DROP TABLE IF EXISTS Customers;
CREATE TABLE Customers (Id int PRIMARY KEY, Name varchar(20), City varchar(20));
CREATE TABLE Products (Id int PRIMARY KEY, Name varchar(20), Price int);
CREATE TABLE Orders (Id int PRIMARY KEY, CustomerId int REFERENCES Customers(Id));
CREATE TABLE OrderLines (
    OrderId int REFERENCES Orders(Id),
    ProductId int REFERENCES Products(Id),
    Qty int,
    PRIMARY KEY (OrderId, ProductId));

INSERT INTO Customers VALUES (1, 'Asha', 'Surat'), (2, 'Ravi', 'Rajkot');
INSERT INTO Products VALUES (1, 'Rice', 60), (2, 'Sugar', 45), (3, 'Tea', 250);
INSERT INTO Orders VALUES (101, 1), (102, 2);
INSERT INTO OrderLines VALUES (101, 1, 5), (101, 3, 1), (102, 2, 2);

SELECT o.Id AS OrderNo,
       c.Name AS Customer,
       c.City,
       p.Name AS Product,
       l.Qty,
       l.Qty * p.Price AS LineTotal
FROM Orders AS o
JOIN Customers  AS c ON c.Id = o.CustomerId
JOIN OrderLines AS l ON l.OrderId = o.Id
JOIN Products   AS p ON p.Id = l.ProductId
ORDER BY o.Id, p.Id;`,
      output: `OrderNo Customer City   Product Qty LineTotal
101     Asha     Surat  Rice    5   300
101     Asha     Surat  Tea     1   250
102     Ravi     Rajkot Sugar   2   90`,
    },
    {
      type: 'list',
      items: [
        { en: '`JOIN` alone means `INNER JOIN`.', gu: 'ફક્ત `JOIN` એટલે `INNER JOIN`.' },
        { en: 'Start from one table and add one link at a time, checking the row count as you go.', gu: 'એક table થી શરૂ કરો અને એક-એક જોડાણ ઉમેરો, સાથે rows ની સંખ્યા તપાસતા જાઓ.' },
        { en: 'A real bill would also store the price in `OrderLines`, so old bills do not change when the price changes.', gu: 'સાચા bill માં ભાવ `OrderLines` માં પણ સચવાય, જેથી ભાવ બદલાય ત્યારે જૂના bills ન બદલાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Columns used in `ON` are often foreign keys. An index on them makes joins on big tables much faster.',
        gu: '`ON` માં વપરાતા columns ઘણી વાર foreign keys હોય છે. તેમના પર index મૂકવાથી મોટા tables ના joins ઘણા ઝડપી થાય છે.',
      },
    },
  ],
  questions: [],
};
