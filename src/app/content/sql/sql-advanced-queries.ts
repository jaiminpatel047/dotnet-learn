import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-advanced-queries',
  title: { en: 'CTEs and Window Functions', gu: 'CTE અને Window Functions' },
  summary: {
    en: 'Write clear step-by-step queries with CTEs, walk trees with recursion, and rank, total and compare rows with window functions.',
    gu: 'CTE થી પગલે પગલે સ્પષ્ટ queries લખો, recursion થી tree માં ફરો, અને window functions થી rows ને rank, total અને compare કરો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'table',
      head: [
        { en: 'Feature', gu: 'Feature' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: 'CTE', gu: 'CTE' }, { en: 'A named temporary result for one statement, written with `WITH`.', gu: '`WITH` થી લખાતું, એક statement પૂરતું નામ વાળું result.' }],
        [{ en: 'Recursive CTE', gu: 'Recursive CTE' }, { en: 'A CTE that refers to itself, for trees and series.', gu: 'પોતાને જ બોલાવતો CTE, trees અને series માટે.' }],
        [{ en: 'Window function', gu: 'Window function' }, { en: 'Calculates over related rows without merging them.', gu: 'Rows ને ભેગી કર્યા વગર સંબંધિત rows પર ગણતરી.' }],
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Reports such as "top 2 salaries in each department" or "all employees under this manager" can turn into many database calls and loops in C#. SQL can answer them in one round trip, close to the data.',
        gu: '"દરેક department ના top 2 પગાર" કે "આ manager નીચેના બધા કર્મચારી" જેવા reports C# માં ઘણા database calls અને loops બની શકે. SQL તેનો જવાબ એક round trip માં, data ની નજીક આપી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A **CTE** is a rough note you make while solving one sum. A **recursive CTE** is tracing a family tree: parent, then children, then their children. A **window function** is a teacher writing the rank next to each name while every student stays on the list.',
        gu: '**CTE** એક દાખલો ગણતી વખતે બનાવેલી કાચી નોંધ છે. **Recursive CTE** એટલે કુટુંબનું વૃક્ષ ઉકેલવું: માતા-પિતા, પછી બાળકો, પછી તેમનાં બાળકો. **Window function** એટલે શિક્ષક દરેક નામ સામે rank લખે અને બધા વિદ્યાર્થી યાદીમાં રહે.',
      },
    },
    { type: 'h', text: { en: 'CTE syntax and recursion', gu: 'CTE syntax અને recursion' } },
    {
      type: 'list',
      items: [
        { en: '`WITH Name AS ( SELECT ... ) SELECT ... FROM Name`. The statement before `WITH` must end with a semicolon.', gu: '`WITH Name AS ( SELECT ... ) SELECT ... FROM Name`. `WITH` પહેલાંનું statement semicolon થી પૂરું થવું જોઈએ.' },
        { en: 'Several CTEs can follow one `WITH`, separated by commas, and a later one can use an earlier one.', gu: 'એક `WITH` પછી commas થી અલગ ઘણા CTE લખી શકાય, અને પછીનો CTE આગળનાને વાપરી શકે.' },
        { en: 'A recursive CTE has an **anchor** (the starting rows), `UNION ALL`, and a **recursive part** that joins to the rows found in the previous step.', gu: 'Recursive CTE માં **anchor** (શરૂઆતની rows), `UNION ALL` અને પાછલા પગલામાં મળેલી rows સાથે join કરતો **recursive ભાગ** હોય છે.' },
        { en: 'It stops when a step finds no new rows. The default limit is 100 levels, changed with `OPTION (MAXRECURSION n)`.', gu: 'કોઈ પગલામાં નવી row ન મળે ત્યારે તે અટકે છે. Default મર્યાદા 100 levels છે, જે `OPTION (MAXRECURSION n)` થી બદલાય.' },
      ],
    },
    { type: 'h', text: { en: 'How window functions work', gu: 'Window functions કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: '`OVER (...)` defines the window of rows.', gu: '`OVER (...)` rows ની window નક્કી કરે છે.' },
        { en: '`PARTITION BY` restarts the calculation for each group.', gu: '`PARTITION BY` દરેક group માટે ગણતરી ફરી શરૂ કરે છે.' },
        { en: '`ORDER BY` inside `OVER` decides the order for ranking, running totals and `LAG` / `LEAD`.', gu: '`OVER` ની અંદરનું `ORDER BY` ranking, running total અને `LAG` / `LEAD` નો ક્રમ નક્કી કરે છે.' },
        { en: '`ROWS UNBOUNDED PRECEDING` means "from the first row of the group up to this row".', gu: '`ROWS UNBOUNDED PRECEDING` એટલે "group ની પહેલી row થી આ row સુધી".' },
        { en: '`LAG` reads a value from the previous row and `LEAD` from the next row.', gu: '`LAG` પાછલી row ની value વાંચે છે અને `LEAD` આગલી row ની.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Function', gu: 'Function' },
        { en: 'Numbers for marks 90, 90, 80', gu: 'Marks 90, 90, 80 માટે numbers' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`ROW_NUMBER`', gu: '`ROW_NUMBER`' }, { en: '1, 2, 3', gu: '1, 2, 3' }, { en: 'A different number for every row.', gu: 'દરેક row ને જુદો number.' }],
        [{ en: '`RANK`', gu: '`RANK`' }, { en: '1, 1, 3', gu: '1, 1, 3' }, { en: 'Ties share a rank, then a gap.', gu: 'Tie ને સરખો rank, પછી ખાલી જગ્યા.' }],
        [{ en: '`DENSE_RANK`', gu: '`DENSE_RANK`' }, { en: '1, 1, 2', gu: '1, 1, 2' }, { en: 'Ties share a rank, no gap.', gu: 'Tie ને સરખો rank, ખાલી જગ્યા નહીં.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'CTE: break a long query into readable steps.', gu: 'CTE: લાંબી query ને વાંચી શકાય તેવાં પગલાંમાં વહેંચવા.' },
        { en: 'Recursive CTE: org charts, category trees, folders and date series.', gu: 'Recursive CTE: org chart, category tree, folders અને તારીખોની series.' },
        { en: 'Window functions: rankings, top N per group, running balance, month-on-month change and removing duplicates.', gu: 'Window functions: rankings, group દીઠ top N, running balance, મહિના-દર-મહિનાનો ફેરફાર અને duplicates કાઢવા.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking a CTE stores its result. If you refer to it twice, it may run twice. Use a temp table to keep a result.', gu: 'CTE result સાચવે છે એમ માનવું. બે વાર વાપરો તો બે વાર ચાલી શકે. Result રાખવા temp table વાપરો.' },
        { en: 'Putting a window function directly in `WHERE`. It is not allowed; calculate it in a CTE and filter outside.', gu: 'Window function સીધું `WHERE` માં લખવું. તે ચાલતું નથી; CTE માં ગણો અને બહાર filter કરો.' },
        { en: 'Ordering by a column with ties for `ROW_NUMBER`, so the numbers can change between runs. Add a unique column as a tie-breaker.', gu: '`ROW_NUMBER` માટે tie વાળા column પર order કરવું, જેથી numbers દર વખતે બદલાઈ શકે. Tie તોડવા unique column ઉમેરો.' },
        { en: 'Writing a running total without `ROWS`. The default frame adds all tied rows at once.', gu: '`ROWS` વગર running total લખવું. Default frame tie વાળી બધી rows એકસાથે ઉમેરે છે.' },
        { en: 'Bad data that forms a loop in a tree, which makes recursion hit the limit.', gu: 'Tree માં loop બનાવતો ખોટો data, જેથી recursion મર્યાદા પર પહોંચે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A simple CTE', gu: 'ઉદાહરણ 1: સાદો CTE' } },
    {
      type: 'p',
      text: {
        en: 'Find the customers who spent more than the average customer. The CTE gives the totals a name, and we use that name twice.',
        gu: 'સરેરાશ customer કરતાં વધુ ખર્ચ કરનાર customers શોધો. CTE totals ને નામ આપે છે, અને આપણે તે નામ બે વાર વાપરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Purchases;
CREATE TABLE Purchases (Customer varchar(20), Amount int);
INSERT INTO Purchases VALUES ('Asha', 500), ('Asha', 700), ('Ravi', 200), ('Meera', 900);

WITH Totals AS
(
    SELECT Customer, SUM(Amount) AS Total
    FROM Purchases
    GROUP BY Customer
)
SELECT Customer, Total
FROM Totals
WHERE Total > (SELECT AVG(Total) FROM Totals)
ORDER BY Total DESC;`,
      output: `Customer Total
Asha     1200
Meera    900`,
    },
    { type: 'h', text: { en: 'Example 2: Recursive CTE for an organisation tree', gu: 'ઉદાહરણ 2: સંસ્થાના tree માટે recursive CTE' } },
    {
      type: 'p',
      text: {
        en: 'The first part (**anchor**) picks the boss. The second part joins employees to rows already found, again and again, until nothing new appears.',
        gu: 'પહેલો ભાગ (**anchor**) boss ને પસંદ કરે છે. બીજો ભાગ મળેલી rows સાથે employees ને વારંવાર join કરે છે, જ્યાં સુધી નવું કંઈ ન મળે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Staff;
CREATE TABLE Staff (Id int PRIMARY KEY, Name varchar(20), ManagerId int NULL);
INSERT INTO Staff VALUES
    (1, 'Nisha', NULL), (2, 'Amit', 1), (3, 'Bhavna', 1), (4, 'Chirag', 2);

WITH Tree AS
(
    SELECT Id, Name, 0 AS Depth, CAST(Name AS varchar(200)) AS Path
    FROM Staff
    WHERE ManagerId IS NULL

    UNION ALL

    SELECT s.Id, s.Name, t.Depth + 1, CAST(t.Path + ' > ' + s.Name AS varchar(200))
    FROM Staff s
    JOIN Tree t ON s.ManagerId = t.Id
)
SELECT Depth, Path
FROM Tree
ORDER BY Path
OPTION (MAXRECURSION 50);`,
      output: `Depth Path
0     Nisha
1     Nisha > Amit
2     Nisha > Amit > Chirag
1     Nisha > Bhavna`,
    },
    {
      type: 'p',
      text: {
        en: 'Both parts must return the same column types, which is why `Path` is cast to the same size twice.',
        gu: 'બંને ભાગે સરખા column types પાછા આપવા પડે, એટલે `Path` ને બે વાર એક જ size માં cast કર્યું છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: ROW_NUMBER, RANK and DENSE_RANK', gu: 'ઉદાહરણ 3: ROW_NUMBER, RANK અને DENSE_RANK' } },
    {
      type: 'p',
      text: {
        en: 'Two students have the same marks. See how the three functions treat the tie.',
        gu: 'બે વિદ્યાર્થીના marks સરખા છે. ત્રણ functions tie ને કેવી રીતે ગણે છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Exam;
CREATE TABLE Exam (Id int PRIMARY KEY, Name varchar(20), Marks int);
INSERT INTO Exam VALUES (1, 'Asha', 90), (2, 'Ravi', 90), (3, 'Meera', 80), (4, 'Jay', 70);

SELECT Name, Marks,
       ROW_NUMBER() OVER (ORDER BY Marks DESC, Id) AS RowNo,
       RANK()       OVER (ORDER BY Marks DESC)     AS Rnk,
       DENSE_RANK() OVER (ORDER BY Marks DESC)     AS DenseRnk
FROM Exam
ORDER BY RowNo;`,
      output: `Name  Marks RowNo Rnk DenseRnk
Asha  90    1     1   1
Ravi  90    2     1   1
Meera 80    3     3   2
Jay   70    4     4   3`,
    },
    {
      type: 'p',
      text: {
        en: 'For "second highest marks", use `DENSE_RANK = 2`. `RANK` has no number 2 here.',
        gu: '"બીજા સૌથી વધુ marks" માટે `DENSE_RANK = 2` વાપરો. અહીં `RANK` માં 2 number જ નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Running total, LAG and LEAD', gu: 'ઉદાહરણ 4: Running total, LAG અને LEAD' } },
    {
      type: 'p',
      text: {
        en: 'For a shop we show the total so far, the change from the previous month and the sales of the next month. No rows are lost.',
        gu: 'દુકાન માટે અત્યાર સુધીનો total, પાછલા મહિનાથી ફેરફાર અને આગલા મહિનાનું વેચાણ બતાવીએ. એક પણ row ગુમાવતા નથી.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS MonthlySales;
CREATE TABLE MonthlySales (Mon int PRIMARY KEY, Amount int);
INSERT INTO MonthlySales VALUES (1, 100), (2, 150), (3, 120), (4, 200);

SELECT Mon, Amount,
       SUM(Amount) OVER (ORDER BY Mon ROWS UNBOUNDED PRECEDING) AS Running,
       Amount - LAG(Amount) OVER (ORDER BY Mon)                 AS Change,
       LEAD(Amount, 1, 0) OVER (ORDER BY Mon)                   AS NextMonth
FROM MonthlySales
ORDER BY Mon;`,
      output: `Mon Amount Running Change NextMonth
1   100    100     NULL   150
2   150    250     50     120
3   120    370     -30    200
4   200    570     80     0`,
    },
    {
      type: 'p',
      text: {
        en: 'The first month has no previous row, so `Change` is NULL. The third argument of `LEAD` gives 0 when there is no next row.',
        gu: 'પહેલા મહિનાની પાછલી row નથી, એટલે `Change` NULL છે. `LEAD` નો ત્રીજો argument આગલી row ન હોય ત્યારે 0 આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Remove duplicates, then top 2 per department', gu: 'ઉદાહરણ 5: Duplicates કાઢો, પછી દરેક department ના top 2' } },
    {
      type: 'p',
      text: {
        en: 'An import added the same employee twice. A CTE numbers the copies and deletes the extra ones. A second CTE then picks the two best paid people in every department.',
        gu: 'Import થી એક જ employee બે વાર ઉમેરાયો. CTE નકલોને number આપી વધારાની delete કરે છે. પછી બીજો CTE દરેક department ના સૌથી વધુ પગારવાળા બે લોકોને પસંદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Team;
CREATE TABLE Team (Id int PRIMARY KEY, Name varchar(20), Dept varchar(10), Salary int);
INSERT INTO Team VALUES
    (1, 'Asha', 'IT', 80000), (2, 'Ravi', 'IT', 60000), (3, 'Om', 'IT', 70000),
    (4, 'Meera', 'HR', 50000), (5, 'Jay', 'HR', 30000), (6, 'Asha', 'IT', 80000);

WITH Copies AS
(
    SELECT ROW_NUMBER() OVER (PARTITION BY Name, Dept ORDER BY Id) AS CopyNo
    FROM Team
)
DELETE FROM Copies
WHERE CopyNo > 1;

SELECT @@ROWCOUNT AS Deleted;

WITH Ranked AS
(
    SELECT Dept, Name, Salary,
           ROW_NUMBER() OVER (PARTITION BY Dept ORDER BY Salary DESC, Id) AS Place
    FROM Team
)
SELECT Dept, Place, Name, Salary
FROM Ranked
WHERE Place <= 2
ORDER BY Dept, Place;`,
      output: `Deleted
1

Dept Place Name  Salary
HR   1     Meera 50000
HR   2     Jay   30000
IT   1     Asha  80000
IT   2     Om    70000`,
    },
    {
      type: 'list',
      items: [
        { en: 'Deleting from the CTE deletes from the real table `Team`.', gu: 'CTE માંથી delete કરવાથી સાચા table `Team` માંથી delete થાય છે.' },
        { en: 'Before such a delete, run a `SELECT` on the CTE to see which rows will go.', gu: 'આવા delete પહેલાં CTE પર `SELECT` ચલાવી કઈ rows જશે તે જુઓ.' },
        { en: 'If tied salaries should all be shown, use `DENSE_RANK` instead of `ROW_NUMBER`.', gu: 'સરખા પગારવાળા બધા બતાવવા હોય તો `ROW_NUMBER` ને બદલે `DENSE_RANK` વાપરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Use `GROUP BY` when you want one row per group. Use a window function when you want to keep every row and add a calculation beside it.',
        gu: 'Group દીઠ એક row જોઈએ ત્યારે `GROUP BY` વાપરો. દરેક row રાખીને બાજુમાં ગણતરી ઉમેરવી હોય ત્યારે window function વાપરો.',
      },
    },
  ],
  questions: [],
};
