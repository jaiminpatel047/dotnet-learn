import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-normalization-design',
  title: { en: 'Table Design and Normalization', gu: 'Table Design અને Normalization' },
  summary: {
    en: 'Link tables with relationships, remove repeated data with 1NF, 2NF and 3NF, and know when to repeat data on purpose.',
    gu: 'Relationships થી tables જોડો, 1NF, 2NF અને 3NF થી વારંવાર લખાયેલો data કાઢો, અને ક્યારે જાણીજોઈને data ફરી લખવો તે સમજો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Database design** means deciding which tables you need, which columns go in each, and how the tables connect. **Normalization** is a step by step method to store each fact **only once**, in the right place.',
        gu: '**Database design** એટલે નક્કી કરવું કે કયાં tables જોઈએ, દરેકમાં કયા columns હોય, અને tables કેવી રીતે જોડાય. **Normalization** દરેક હકીકત **ફક્ત એક વાર**, સાચી જગ્યાએ રાખવાની પગલાંવાર રીત છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If the same fact is written in many rows, the copies slowly stop matching. These problems are called **anomalies**.',
        gu: 'એક જ હકીકત ઘણી rows માં લખાય તો તેની નકલો ધીમે ધીમે એકબીજાથી જુદી પડે છે. આ સમસ્યાઓને **anomalies** કહે છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '**Update anomaly**: a department changes its city, and you update only some of the rows.', gu: '**Update anomaly**: department નું શહેર બદલાય, અને તમે અમુક rows જ update કરો.' },
        { en: '**Insert anomaly**: you cannot add a new course until at least one student joins it.', gu: '**Insert anomaly**: ઓછામાં ઓછો એક વિદ્યાર્થી ન જોડાય ત્યાં સુધી નવો course ઉમેરી ન શકાય.' },
        { en: '**Delete anomaly**: you delete the last student of a course, and the course name is lost too.', gu: '**Delete anomaly**: course નો છેલ્લો વિદ્યાર્થી delete કરો, તો course નું નામ પણ ખોવાઈ જાય.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In your phone you save a friend\'s number once, in contacts. You do not copy it into every chat. When the number changes, you fix one place and every chat is correct.',
        gu: 'Phone માં તમે મિત્રનો નંબર contacts માં એક વાર save કરો છો. દરેક chat માં તેની નકલ નથી કરતા. નંબર બદલાય તો એક જગ્યાએ સુધારો અને બધી chats સાચી.',
      },
    },
    { type: 'h', text: { en: 'Keys and relationships', gu: 'Keys અને relationships' } },
    {
      type: 'p',
      text: {
        en: 'A **primary key** identifies one row. A **foreign key** is a column that points to the primary key of another table. SQL Server then refuses values that point to nothing.',
        gu: '**Primary key** એક row ને ઓળખે છે. **Foreign key** એવો column છે જે બીજા table ની primary key તરફ ઈશારો કરે છે. પછી SQL Server ક્યાંય ન પહોંચતી value સ્વીકારતું નથી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Relationship', gu: 'Relationship' },
        { en: 'Example', gu: 'ઉદાહરણ' },
        { en: 'How to build it', gu: 'કેવી રીતે બનાવવું' },
      ],
      rows: [
        [{ en: 'One to many', gu: 'One to many' }, { en: 'One city has many students.', gu: 'એક શહેરમાં ઘણા વિદ્યાર્થી.' }, { en: 'Foreign key on the "many" side.', gu: '"Many" બાજુ પર foreign key.' }],
        [{ en: 'Many to many', gu: 'Many to many' }, { en: 'Students and courses.', gu: 'વિદ્યાર્થીઓ અને courses.' }, { en: 'A third table (junction table) with two foreign keys.', gu: 'બે foreign keys વાળું ત્રીજું table (junction table).' }],
        [{ en: 'One to one', gu: 'One to one' }, { en: 'One employee has one parking card.', gu: 'એક employee ને એક parking card.' }, { en: 'Foreign key that is also unique or the primary key.', gu: 'Foreign key જે unique કે primary key પણ હોય.' }],
      ],
    },
    { type: 'h', text: { en: 'The three normal forms', gu: 'ત્રણ normal forms' } },
    {
      type: 'table',
      head: [
        { en: 'Form', gu: 'Form' },
        { en: 'Rule', gu: 'નિયમ' },
        { en: 'Broken when', gu: 'ક્યારે તૂટે' },
      ],
      rows: [
        [{ en: '1NF', gu: '1NF' }, { en: 'One value in one cell, and each row has a key.', gu: 'એક cell માં એક value, અને દરેક row ની key.' }, { en: 'A column holds `9825011111,9825022222`.', gu: 'Column માં `9825011111,9825022222` હોય.' }],
        [{ en: '2NF', gu: '2NF' }, { en: '1NF, and every other column depends on the **whole** key.', gu: '1NF, અને બીજો દરેક column **આખી** key પર આધારિત.' }, { en: 'The key is (StudentId, CourseId) but `CourseName` depends only on CourseId.', gu: 'Key (StudentId, CourseId) છે પણ `CourseName` ફક્ત CourseId પર આધારિત.' }],
        [{ en: '3NF', gu: '3NF' }, { en: '2NF, and no column depends on another non-key column.', gu: '2NF, અને કોઈ column બીજા non-key column પર આધારિત નહીં.' }, { en: 'An employee table has `DeptId` and also `DeptCity`.', gu: 'Employee table માં `DeptId` અને `DeptCity` પણ હોય.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'An easy way to remember 3NF: every non-key column must describe **the key, the whole key, and nothing but the key**.',
        gu: '3NF યાદ રાખવાની સહેલી રીત: દરેક non-key column **key વિશે, આખી key વિશે, અને ફક્ત key વિશે** જ કહે.',
      },
    },
    { type: 'h', text: { en: 'When to denormalize', gu: 'ક્યારે denormalize કરવું' } },
    {
      type: 'p',
      text: {
        en: '**Denormalization** means repeating data on purpose. Design in 3NF first, and change it only for a clear reason.',
        gu: '**Denormalization** એટલે જાણીજોઈને data ફરી રાખવો. પહેલાં 3NF માં design કરો, અને સ્પષ્ટ કારણ હોય તો જ બદલો.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '**History**: a bill must keep the price of the day of sale, even if the product price changes later. This is really a different fact.', gu: '**History**: bill માં વેચાણના દિવસનો ભાવ રહેવો જોઈએ, ભલે પછી product નો ભાવ બદલાય. આ ખરેખર જુદી હકીકત છે.' },
        { en: '**Speed**: a report that adds millions of rows again and again can use a stored total or a summary table.', gu: '**Speed**: લાખો rows વારંવાર ઉમેરતો report સંગ્રહેલો total કે summary table વાપરી શકે.' },
        { en: 'For every copy, decide **who keeps it correct**: the same transaction, a computed column, an indexed view or a scheduled job.', gu: 'દરેક નકલ માટે નક્કી કરો કે **તેને સાચી કોણ રાખશે**: એ જ transaction, computed column, indexed view કે scheduled job.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Columns like `Phone1`, `Phone2`, `Phone3`. A fourth phone needs a table change.', gu: '`Phone1`, `Phone2`, `Phone3` જેવા columns. ચોથા phone માટે table બદલવું પડે.' },
        { en: 'Not creating foreign keys because "the application checks it". Sooner or later bad rows appear.', gu: '"Application ચકાસે છે" કહી foreign keys ન બનાવવી. વહેલી કે મોડી ખોટી rows આવે છે.' },
        { en: 'Using a name or phone number as the primary key. These change.', gu: 'નામ કે phone નંબરને primary key બનાવવો. તે બદલાય છે.' },
        { en: 'Splitting so much that a simple screen needs ten joins for no benefit.', gu: 'એટલા ટુકડા કરવા કે સાદી screen માટે કોઈ ફાયદા વગર દસ joins જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One to many with a foreign key', gu: 'ઉદાહરણ 1: Foreign key સાથે one to many' } },
    {
      type: 'p',
      text: {
        en: 'Each student belongs to one city. The city name is stored once. A student with city 9, which does not exist, is rejected with error 547.',
        gu: 'દરેક વિદ્યાર્થી એક શહેરનો છે. શહેરનું નામ એક જ વાર સચવાય છે. શહેર 9 અસ્તિત્વમાં નથી, એટલે તે વિદ્યાર્થી error 547 સાથે નકારાય છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
DROP TABLE IF EXISTS Cities;

CREATE TABLE Cities (CityId int PRIMARY KEY, CityName varchar(30) NOT NULL);
CREATE TABLE Students
(
    StudentId int PRIMARY KEY,
    Name      varchar(30) NOT NULL,
    CityId    int NOT NULL REFERENCES Cities (CityId)
);

INSERT INTO Cities VALUES (1, 'Surat'), (2, 'Rajkot');
INSERT INTO Students VALUES (1, 'Asha', 1), (2, 'Ravi', 2), (3, 'Meena', 1);

BEGIN TRY
    INSERT INTO Students VALUES (4, 'Kiran', 9);   -- city 9 does not exist
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

SELECT s.Name, c.CityName
FROM Students s
JOIN Cities c ON c.CityId = s.CityId
ORDER BY s.StudentId;`,
      output: `ErrorNo
547

Name  CityName
Asha  Surat
Ravi  Rajkot
Meena Surat`,
    },
    { type: 'h', text: { en: 'Example 2: Reach 1NF', gu: 'ઉદાહરણ 2: 1NF સુધી પહોંચો' } },
    {
      type: 'p',
      text: {
        en: 'The old table keeps many phone numbers in one cell. We move them to a new table with one number per row. `STRING_SPLIT` cuts the text at each comma.',
        gu: 'જૂનું table એક cell માં ઘણા phone નંબર રાખે છે. આપણે તેમને નવા table માં, row દીઠ એક નંબર, ખસેડીએ છીએ. `STRING_SPLIT` દરેક comma પર text કાપે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS OldContacts;
DROP TABLE IF EXISTS ContactPhones;

CREATE TABLE OldContacts (ContactId int PRIMARY KEY, Name varchar(30), Phones varchar(100));
INSERT INTO OldContacts VALUES
(1, 'Asha', '90000-00001,90000-00002'),
(2, 'Ravi', '90000-00003');

CREATE TABLE ContactPhones
(
    ContactId int         NOT NULL,
    Phone     varchar(15) NOT NULL,
    PRIMARY KEY (ContactId, Phone)
);

INSERT INTO ContactPhones (ContactId, Phone)
SELECT o.ContactId, s.value
FROM OldContacts o
CROSS APPLY STRING_SPLIT(o.Phones, ',') s;

SELECT o.Name, p.Phone
FROM OldContacts o
JOIN ContactPhones p ON p.ContactId = o.ContactId
ORDER BY o.ContactId, p.Phone;`,
      output: `Name Phone
Asha 90000-00001
Asha 90000-00002
Ravi 90000-00003`,
    },
    {
      type: 'p',
      text: {
        en: 'Now you can search one number, stop duplicates and add a third number without changing the table. In a real project you would then drop the old `Phones` column.',
        gu: 'હવે તમે એક નંબર શોધી શકો, duplicate રોકી શકો અને table બદલ્યા વગર ત્રીજો નંબર ઉમેરી શકો. સાચા project માં પછી જૂનો `Phones` column કાઢી નાખો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Reach 2NF with a junction table', gu: 'ઉદાહરણ 3: Junction table થી 2NF' } },
    {
      type: 'p',
      text: {
        en: 'In the flat table the key is (student, course). The student name depends only on the student, and the course name only on the course. We split it into three tables. This is also a **many to many** relationship.',
        gu: 'Flat table માં key (student, course) છે. વિદ્યાર્થીનું નામ ફક્ત student પર અને course નું નામ ફક્ત course પર આધારિત છે. આપણે તેને ત્રણ tables માં વહેંચીએ છીએ. આ **many to many** relationship પણ છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Enrollments;
DROP TABLE IF EXISTS Students;
DROP TABLE IF EXISTS Courses;
DROP TABLE IF EXISTS FlatMarks;

CREATE TABLE FlatMarks
(
    StudentId int, StudentName varchar(30),
    CourseId  int, CourseName  varchar(30),
    Marks     int
);
INSERT INTO FlatMarks VALUES
(1, 'Asha', 10, 'Maths',   88),
(1, 'Asha', 20, 'Science', 75),
(2, 'Ravi', 10, 'Maths',   67);

CREATE TABLE Students (StudentId int PRIMARY KEY, StudentName varchar(30) NOT NULL);
CREATE TABLE Courses  (CourseId  int PRIMARY KEY, CourseName  varchar(30) NOT NULL);
CREATE TABLE Enrollments
(
    StudentId int NOT NULL REFERENCES Students (StudentId),
    CourseId  int NOT NULL REFERENCES Courses (CourseId),
    Marks     int NOT NULL,
    PRIMARY KEY (StudentId, CourseId)
);

INSERT INTO Students    SELECT DISTINCT StudentId, StudentName FROM FlatMarks;
INSERT INTO Courses     SELECT DISTINCT CourseId, CourseName FROM FlatMarks;
INSERT INTO Enrollments SELECT StudentId, CourseId, Marks FROM FlatMarks;

-- a new course with no students is now possible
INSERT INTO Courses VALUES (30, 'English');

SELECT c.CourseName, COUNT(e.StudentId) AS Students
FROM Courses c
LEFT JOIN Enrollments e ON e.CourseId = c.CourseId
GROUP BY c.CourseId, c.CourseName
ORDER BY c.CourseId;`,
      output: `CourseName Students
Maths      2
Science    1
English    0`,
    },
    { type: 'h', text: { en: 'Example 4: Reach 3NF and stop update anomalies', gu: 'ઉદાહરણ 4: 3NF થી update anomaly રોકો' } },
    {
      type: 'p',
      text: {
        en: '`DeptCity` describes the department, not the employee. First we see the damage when only one row is updated. Then we move department facts to their own table.',
        gu: '`DeptCity` department વિશે કહે છે, employee વિશે નહીં. પહેલાં આપણે જોઈએ કે ફક્ત એક row update થાય તો શું બગડે. પછી department ની માહિતી તેના પોતાના table માં ખસેડીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Employees;
DROP TABLE IF EXISTS Departments;
DROP TABLE IF EXISTS FlatEmployees;

CREATE TABLE FlatEmployees
(
    EmpId int PRIMARY KEY, Name varchar(30),
    DeptId int, DeptName varchar(30), DeptCity varchar(30)
);
INSERT INTO FlatEmployees VALUES
(1, 'Neha',  5, 'Accounts', 'Surat'),
(2, 'Imran', 5, 'Accounts', 'Surat'),
(3, 'Divya', 7, 'Sales',    'Vadodara');

-- the mistake: only one row of the department is changed
UPDATE FlatEmployees SET DeptCity = 'Ahmedabad' WHERE EmpId = 1;

SELECT DeptName, COUNT(DISTINCT DeptCity) AS DifferentCities
FROM FlatEmployees
GROUP BY DeptName
ORDER BY DeptName;

CREATE TABLE Departments
(
    DeptId int PRIMARY KEY, DeptName varchar(30) NOT NULL, DeptCity varchar(30) NOT NULL
);
CREATE TABLE Employees
(
    EmpId int PRIMARY KEY, Name varchar(30) NOT NULL,
    DeptId int NOT NULL REFERENCES Departments (DeptId)
);

INSERT INTO Departments VALUES (5, 'Accounts', 'Surat'), (7, 'Sales', 'Vadodara');
INSERT INTO Employees SELECT EmpId, Name, DeptId FROM FlatEmployees;

-- one row to change, everybody sees it
UPDATE Departments SET DeptCity = 'Ahmedabad' WHERE DeptId = 5;

SELECT e.Name, d.DeptName, d.DeptCity
FROM Employees e
JOIN Departments d ON d.DeptId = e.DeptId
ORDER BY e.EmpId;`,
      output: `DeptName DifferentCities
Accounts 2
Sales    1

Name  DeptName DeptCity
Neha  Accounts Ahmedabad
Imran Accounts Ahmedabad
Divya Sales    Vadodara`,
    },
    { type: 'h', text: { en: 'Example 5: A shop bill with planned copies', gu: 'ઉદાહરણ 5: આયોજનપૂર્વકની નકલ વાળું દુકાનનું bill' } },
    {
      type: 'p',
      text: {
        en: 'We denormalize two things on purpose. `UnitPrice` keeps the price on the day of sale. `Orders.Total` is a stored sum, and the same transaction that adds the items sets it.',
        gu: 'આપણે બે વસ્તુ જાણીજોઈને denormalize કરીએ છીએ. `UnitPrice` વેચાણના દિવસનો ભાવ રાખે છે. `Orders.Total` સંગ્રહેલો સરવાળો છે, અને items ઉમેરતું એ જ transaction તેને ભરે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS OrderItems;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Products;

CREATE TABLE Products (ProductId int PRIMARY KEY, Name varchar(30) NOT NULL, Price int NOT NULL);
CREATE TABLE Orders   (OrderId int PRIMARY KEY, Total int NOT NULL DEFAULT 0);
CREATE TABLE OrderItems
(
    OrderId   int NOT NULL REFERENCES Orders (OrderId),
    ProductId int NOT NULL REFERENCES Products (ProductId),
    Qty       int NOT NULL CHECK (Qty > 0),
    UnitPrice int NOT NULL,                  -- price on the day of sale
    LineTotal AS Qty * UnitPrice,            -- computed, can never go wrong
    PRIMARY KEY (OrderId, ProductId)
);

INSERT INTO Products VALUES (1, 'Rice 5kg', 400), (2, 'Oil 1L', 150);

SET XACT_ABORT ON;
BEGIN TRANSACTION;
    INSERT INTO Orders (OrderId) VALUES (101);

    INSERT INTO OrderItems (OrderId, ProductId, Qty, UnitPrice)
    SELECT 101, ProductId, 2, Price FROM Products;

    UPDATE Orders
    SET Total = (SELECT SUM(LineTotal) FROM OrderItems WHERE OrderId = 101)
    WHERE OrderId = 101;
COMMIT;

-- the shop raises the price later
UPDATE Products SET Price = 450 WHERE ProductId = 1;

SELECT p.Name, i.Qty, i.UnitPrice, p.Price AS PriceToday, i.LineTotal
FROM OrderItems i
JOIN Products p ON p.ProductId = i.ProductId
ORDER BY p.ProductId;

SELECT OrderId, Total FROM Orders;`,
      output: `Name     Qty UnitPrice PriceToday LineTotal
Rice 5kg 2   400       450        800
Oil 1L   2   150       150        300

OrderId Total
101     1100`,
    },
    {
      type: 'list',
      items: [
        { en: 'The old bill did not change when the price changed. That is correct.', gu: 'ભાવ બદલાયો તોય જૂનું bill બદલાયું નહીં. એ સાચું છે.' },
        { en: 'Every code path that changes `OrderItems` must also update `Total`. This duty is the price of denormalization.', gu: '`OrderItems` બદલતા દરેક code એ `Total` પણ update કરવો પડે. આ જવાબદારી denormalization ની કિંમત છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Ask one question for every column: "If this changes, in how many rows must I change it?" The best answer is one.',
        gu: 'દરેક column માટે એક સવાલ પૂછો: "આ બદલાય તો કેટલી rows માં બદલવું પડે?" સૌથી સારો જવાબ છે: એક.',
      },
    },
  ],
  questions: [],
};
