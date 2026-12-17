import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-transactions-deadlocks',
  title: { en: 'Transactions, Locks and Deadlocks', gu: 'Transactions, Locks અને Deadlocks' },
  summary: {
    en: 'Keep data correct when many users work at once: isolation levels, locking, blocking and deadlocks.',
    gu: 'ઘણા users એકસાથે કામ કરે ત્યારે data સાચો રાખો: isolation levels, locking, blocking અને deadlocks.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **transaction** is a group of changes that succeed together or fail together. It promises **ACID**: Atomicity (all or nothing), Consistency (rules stay true), Isolation (others do not disturb it) and Durability (committed data survives a crash).',
        gu: '**Transaction** એટલે ફેરફારોનો સમૂહ, જે બધા સાથે સફળ થાય કે સાથે નિષ્ફળ. તે **ACID** નું વચન આપે છે: Atomicity (બધું કે કંઈ નહીં), Consistency (નિયમો સાચા રહે), Isolation (બીજા ખલેલ ન કરે) અને Durability (commit થયેલો data crash પછી પણ રહે).',
      },
    },
    {
      type: 'p',
      text: {
        en: 'To give isolation, SQL Server uses **locks**. A shared lock (S) is for reading, an exclusive lock (X) is for writing, and an update lock (U) is taken when a row is read with the plan to change it.',
        gu: 'Isolation આપવા SQL Server **locks** વાપરે છે. Shared lock (S) વાંચવા માટે, exclusive lock (X) લખવા માટે, અને update lock (U) તે row માટે જે બદલવાના ઈરાદાથી વંચાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'These bugs do not appear on your own machine with one user. In production they show up as double bookings, wrong balances, timeouts and "transaction was deadlocked" errors.',
        gu: 'આ bugs તમારા machine પર એક user સાથે દેખાતા નથી. Production માં તે double booking, ખોટા balance, timeouts અને "transaction was deadlocked" errors રૂપે દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '**Blocking** is waiting outside a locked bathroom: when the person comes out, you go in. A **deadlock** is two people on a narrow bridge, each waiting for the other to step back. Nobody will ever move, so someone from outside must send one back.',
        gu: '**Blocking** એટલે બંધ bathroom બહાર રાહ જોવી: અંદરની વ્યક્તિ બહાર આવે એટલે તમે જાઓ. **Deadlock** એટલે સાંકડા પુલ પર બે લોકો, બંને બીજાના પાછા હટવાની રાહ જુએ છે. કોઈ કદી ખસશે નહીં, એટલે બહારથી કોઈએ એકને પાછો મોકલવો પડે.',
      },
    },
    { type: 'h', text: { en: 'Isolation levels', gu: 'Isolation levels' } },
    {
      type: 'table',
      head: [
        { en: 'Level', gu: 'Level' },
        { en: 'Dirty read', gu: 'Dirty read' },
        { en: 'Non-repeatable read', gu: 'Non-repeatable read' },
        { en: 'Phantom', gu: 'Phantom' },
      ],
      rows: [
        [{ en: 'READ UNCOMMITTED', gu: 'READ UNCOMMITTED' }, { en: 'Possible', gu: 'શક્ય' }, { en: 'Possible', gu: 'શક્ય' }, { en: 'Possible', gu: 'શક્ય' }],
        [{ en: 'READ COMMITTED (default)', gu: 'READ COMMITTED (default)' }, { en: 'No', gu: 'ના' }, { en: 'Possible', gu: 'શક્ય' }, { en: 'Possible', gu: 'શક્ય' }],
        [{ en: 'REPEATABLE READ', gu: 'REPEATABLE READ' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }, { en: 'Possible', gu: 'શક્ય' }],
        [{ en: 'SNAPSHOT', gu: 'SNAPSHOT' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }],
        [{ en: 'SERIALIZABLE', gu: 'SERIALIZABLE' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: '**Dirty read**: you see data that was never committed.', gu: '**Dirty read**: કદી commit ન થયેલો data દેખાય.' },
        { en: '**Non-repeatable read**: the same row has a different value when read again.', gu: '**Non-repeatable read**: એ જ row ફરી વાંચતાં value બદલાયેલી.' },
        { en: '**Phantom**: the same search returns new rows the second time.', gu: '**Phantom**: એ જ search બીજી વાર નવી rows આપે.' },
        { en: '**Read Committed Snapshot** (`READ_COMMITTED_SNAPSHOT ON`) lets readers see the last committed version instead of waiting for writers. It is on by default in Azure SQL Database.', gu: '**Read Committed Snapshot** (`READ_COMMITTED_SNAPSHOT ON`) માં readers writers ની રાહ જોવાને બદલે છેલ્લું commit થયેલું version જુએ છે. Azure SQL Database માં તે default ચાલુ હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'How a deadlock happens', gu: 'Deadlock કેવી રીતે થાય છે' } },
    {
      type: 'list',
      items: [
        { en: 'Transaction A locks row 1. Transaction B locks row 2.', gu: 'Transaction A row 1 lock કરે છે. Transaction B row 2 lock કરે છે.' },
        { en: 'A asks for row 2 and waits. B asks for row 1 and waits.', gu: 'A row 2 માંગે છે અને રાહ જુએ છે. B row 1 માંગે છે અને રાહ જુએ છે.' },
        { en: 'SQL Server notices the circle, picks a **victim**, rolls it back and raises error **1205**.', gu: 'SQL Server આ ચક્ર પકડે છે, એક **victim** પસંદ કરી rollback કરે છે અને error **1205** આપે છે.' },
        { en: 'The other transaction continues. The victim should **retry the whole transaction**.', gu: 'બીજો transaction આગળ વધે છે. Victim એ **આખો transaction ફરી ચલાવવો** જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'How to prevent trouble', gu: 'મુશ્કેલી કેવી રીતે ટાળવી' } },
    {
      type: 'list',
      items: [
        { en: 'Keep transactions short. Never wait for a user or call an HTTP API inside one.', gu: 'Transactions ટૂંકા રાખો. તેની અંદર user ની રાહ ન જુઓ કે HTTP API call ન કરો.' },
        { en: 'Touch tables and rows in the **same order** everywhere.', gu: 'બધે tables અને rows ને **એક જ ક્રમમાં** અડો.' },
        { en: 'Give updates good indexes, so they lock few rows.', gu: 'Updates ને સારા indexes આપો, જેથી ઓછી rows lock થાય.' },
        { en: 'Choose the lowest isolation level that is still correct.', gu: 'સાચું પરિણામ આપે તેવું સૌથી નીચું isolation level પસંદ કરો.' },
        { en: 'The deadlock graph is saved by the `system_health` Extended Events session. Read it to see the two statements.', gu: 'Deadlock graph `system_health` Extended Events session માં સચવાય છે. બે statements જોવા તે વાંચો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Adding `NOLOCK` everywhere to "fix" slowness. It can read uncommitted data, miss rows or read them twice.', gu: 'ધીમાપણું "સુધારવા" બધે `NOLOCK` મૂકવું. તે uncommitted data વાંચી શકે, rows ચૂકી શકે કે બે વાર વાંચી શકે.' },
        { en: 'Reading a value, calculating in C#, then writing it back. Two users overwrite each other (**lost update**).', gu: 'Value વાંચવી, C# માં ગણવી, પછી લખવી. બે users એકબીજાનું લખાણ ભૂંસે છે (**lost update**).' },
        { en: 'Catching an error and forgetting `ROLLBACK`, which leaves locks held.', gu: 'Error પકડીને `ROLLBACK` ભૂલી જવું, જેથી locks પકડાયેલા રહે.' },
        { en: 'With EF Core retry enabled, starting a manual transaction without using `CreateExecutionStrategy()`.', gu: 'EF Core retry ચાલુ હોય ત્યારે `CreateExecutionStrategy()` વગર જાતે transaction શરૂ કરવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: All or nothing', gu: 'ઉદાહરણ 1: બધું કે કંઈ નહીં' } },
    {
      type: 'p',
      text: {
        en: 'The second update breaks a `CHECK` rule, so the first one is undone too. `SET XACT_ABORT ON` makes sure a run-time error cannot leave a half-finished transaction.',
        gu: 'બીજું update `CHECK` નિયમ તોડે છે, એટલે પહેલું પણ રદ થાય છે. `SET XACT_ABORT ON` ખાતરી કરે છે કે run-time error અધૂરો transaction ન છોડે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Wallets;
CREATE TABLE Wallets (Id int PRIMARY KEY, Balance int NOT NULL CHECK (Balance >= 0));
INSERT INTO Wallets VALUES (1, 100), (2, 50);

SET XACT_ABORT ON;

BEGIN TRY
    BEGIN TRANSACTION;
        UPDATE Wallets SET Balance += 500 WHERE Id = 2;
        UPDATE Wallets SET Balance -= 500 WHERE Id = 1;   -- breaks the CHECK
    COMMIT;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

SELECT Id, Balance FROM Wallets ORDER BY Id;`,
      output: `ErrorNo
547

Id Balance
1  100
2  50`,
    },
    { type: 'h', text: { en: 'Example 2: Dirty read between two windows', gu: 'ઉદાહરણ 2: બે windows વચ્ચે dirty read' } },
    {
      type: 'p',
      text: {
        en: 'Open two query windows in SSMS. Run window A, and during its 10 second wait run window B.',
        gu: 'SSMS માં બે query windows ખોલો. Window A ચલાવો, અને તેની 10 second ની રાહ દરમિયાન window B ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `-- Setup (run once)
DROP TABLE IF EXISTS Stock;
CREATE TABLE Stock (Id int PRIMARY KEY, Qty int NOT NULL);
INSERT INTO Stock VALUES (1, 10);

-- Window A
BEGIN TRANSACTION;
UPDATE Stock SET Qty = 0 WHERE Id = 1;
WAITFOR DELAY '00:00:10';
ROLLBACK;

-- Window B (run while A is waiting)
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
SELECT Qty AS DirtyQty FROM Stock WHERE Id = 1;

SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
SELECT Qty AS RealQty FROM Stock WHERE Id = 1;`,
      output: `DirtyQty
0

RealQty
10`,
    },
    {
      type: 'p',
      text: {
        en: 'The first query shows 0, a value that never really existed. The second query waits until A rolls back and then shows 10. (With Read Committed Snapshot on, it shows 10 at once.)',
        gu: 'પહેલી query 0 બતાવે છે, જે value ખરેખર કદી હતી જ નહીં. બીજી query A rollback કરે ત્યાં સુધી રાહ જુએ છે અને પછી 10 બતાવે છે. (Read Committed Snapshot ચાલુ હોય તો તરત 10 બતાવે.)',
      },
    },
    { type: 'h', text: { en: 'Example 3: Stop lost updates', gu: 'ઉદાહરણ 3: Lost update રોકો' } },
    {
      type: 'p',
      text: {
        en: 'Two safe ways. Do the check and change in **one statement**, or use a `rowversion` column and update only if nobody changed the row (**optimistic concurrency**).',
        gu: 'બે સલામત રીત. ચકાસણી અને ફેરફાર **એક જ statement** માં કરો, અથવા `rowversion` column વાપરો અને કોઈએ row બદલી ન હોય તો જ update કરો (**optimistic concurrency**).',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Seats;
CREATE TABLE Seats (Id int PRIMARY KEY, FreeCount int NOT NULL, Version rowversion);
INSERT INTO Seats (Id, FreeCount) VALUES (1, 1);

-- Way 1: one atomic statement
UPDATE Seats SET FreeCount -= 1 WHERE Id = 1 AND FreeCount > 0;
SELECT @@ROWCOUNT AS FirstBuyer;

UPDATE Seats SET FreeCount -= 1 WHERE Id = 1 AND FreeCount > 0;
SELECT @@ROWCOUNT AS SecondBuyer;

-- Way 2: two users read the same version, only the first save wins
DECLARE @seen binary(8) = (SELECT Version FROM Seats WHERE Id = 1);

UPDATE Seats SET FreeCount = 5 WHERE Id = 1 AND Version = @seen;
SELECT @@ROWCOUNT AS UserOne;

UPDATE Seats SET FreeCount = 9 WHERE Id = 1 AND Version = @seen;
SELECT @@ROWCOUNT AS UserTwo;`,
      output: `FirstBuyer
1

SecondBuyer
0

UserOne
1

UserTwo
0`,
    },
    {
      type: 'p',
      text: {
        en: 'If you must read first and then write, use `SELECT ... WITH (UPDLOCK, HOLDLOCK)` inside a transaction, so the second reader waits.',
        gu: 'પહેલાં વાંચીને પછી લખવું જ પડે, તો transaction ની અંદર `SELECT ... WITH (UPDLOCK, HOLDLOCK)` વાપરો, જેથી બીજો reader રાહ જુએ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: See who is blocking whom', gu: 'ઉદાહરણ 4: કોણ કોને રોકે છે તે જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Window A keeps a row locked. Window B gives up after 2 seconds because of `LOCK_TIMEOUT`. While something is blocked, the third query shows the blocker.',
        gu: 'Window A row ને lock રાખે છે. `LOCK_TIMEOUT` ને કારણે window B 2 seconds પછી છોડી દે છે. કંઈક blocked હોય ત્યારે ત્રીજી query blocker બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `-- Setup (run once)
DROP TABLE IF EXISTS Tickets;
CREATE TABLE Tickets (Id int PRIMARY KEY, Status varchar(10) NOT NULL);
INSERT INTO Tickets VALUES (1, 'Open');

-- Window A: do not commit yet
BEGIN TRANSACTION;
UPDATE Tickets SET Status = 'Working' WHERE Id = 1;
WAITFOR DELAY '00:00:15';
COMMIT;

-- Window B
SET LOCK_TIMEOUT 2000;
BEGIN TRY
    UPDATE Tickets SET Status = 'Closed' WHERE Id = 1;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

-- Window C: while any request is waiting
SELECT session_id, blocking_session_id, wait_type, wait_time
FROM sys.dm_exec_requests
WHERE blocking_session_id <> 0;`,
      output: `ErrorNo
1222`,
    },
    {
      type: 'p',
      text: {
        en: 'The output is from window B. The session numbers in window C are different on every machine. If window A is idle with an open transaction, look in `sys.dm_exec_sessions` for `open_transaction_count > 0`.',
        gu: 'Output window B નું છે. Window C ના session numbers દરેક machine પર જુદા હોય છે. Window A ખુલ્લા transaction સાથે નવરી હોય, તો `sys.dm_exec_sessions` માં `open_transaction_count > 0` શોધો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Create a deadlock and retry from C#', gu: 'ઉદાહરણ 5: Deadlock બનાવો અને C# થી retry કરો' } },
    {
      type: 'p',
      text: {
        en: 'Two transfers lock the rows in opposite order. A `Barrier` makes sure both hold their first lock before asking for the second. One becomes the victim and runs again. The program creates a table in a database named `DeadlockDemo`, which you create first with `CREATE DATABASE DeadlockDemo`.',
        gu: 'બે transfers rows ને ઊલટા ક્રમમાં lock કરે છે. `Barrier` ખાતરી કરે છે કે બીજો lock માંગતા પહેલાં બંને પાસે પહેલો lock હોય. એક victim બને છે અને ફરી ચાલે છે. Program `DeadlockDemo` database માં table બનાવે છે, જે તમારે પહેલાં `CREATE DATABASE DeadlockDemo` થી બનાવવું.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.Data.SqlClient@6.1.*
#:property PublishAot=false

using Microsoft.Data.SqlClient;

const string cs = @"Server=(localdb)\\MSSQLLocalDB;Database=DeadlockDemo;Integrated Security=true;TrustServerCertificate=true";

Run("""
    DROP TABLE IF EXISTS Bank;
    CREATE TABLE Bank (Id int PRIMARY KEY, Balance int NOT NULL);
    INSERT INTO Bank VALUES (1, 1000), (2, 1000);
    """);

using var bothLocked = new Barrier(2);
int deadlocks = 0;

await Task.WhenAll(
    Task.Run(() => Transfer(1, 2, 100)),
    Task.Run(() => Transfer(2, 1, 50)));

Console.WriteLine($"Deadlocks: {deadlocks}");

using (var connection = new SqlConnection(cs))
{
    connection.Open();
    using var command = new SqlCommand("SELECT Id, Balance FROM Bank ORDER BY Id", connection);
    using var reader = command.ExecuteReader();
    while (reader.Read())
    {
        Console.WriteLine($"Account {reader.GetInt32(0)}: {reader.GetInt32(1)}");
    }
}

void Transfer(int from, int to, int amount)
{
    for (int attempt = 1; attempt <= 3; attempt++)
    {
        using var connection = new SqlConnection(cs);
        connection.Open();
        using var transaction = connection.BeginTransaction();
        try
        {
            Change(from, -amount);
            if (attempt == 1)
            {
                bothLocked.SignalAndWait();
            }
            Change(to, amount);
            transaction.Commit();
            return;
        }
        catch (SqlException ex) when (ex.Number == 1205 && attempt < 3)
        {
            Interlocked.Increment(ref deadlocks);
            Thread.Sleep(100 * attempt);
        }

        void Change(int id, int by)
        {
            using var command = new SqlCommand(
                "UPDATE Bank SET Balance += @by WHERE Id = @id", connection, transaction);
            command.Parameters.AddWithValue("@by", by);
            command.Parameters.AddWithValue("@id", id);
            command.ExecuteNonQuery();
        }
    }
}

void Run(string sql)
{
    using var connection = new SqlConnection(cs);
    connection.Open();
    using var command = new SqlCommand(sql, connection);
    command.ExecuteNonQuery();
}`,
      output: `Deadlocks: 1
Account 1: 950
Account 2: 1050`,
    },
    {
      type: 'list',
      items: [
        { en: 'The better fix is to always update the smaller `Id` first. Then this deadlock cannot happen at all.', gu: 'વધુ સારો ઉપાય: હંમેશા નાનો `Id` પહેલાં update કરો. પછી આ deadlock થઈ જ ન શકે.' },
        { en: 'Keep retry as a safety net, with a small limit and a short wait.', gu: 'Retry ને safety net તરીકે રાખો, નાની મર્યાદા અને ટૂંકી રાહ સાથે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Blocking is normal and short. It becomes a problem when it is long. A deadlock never solves itself by waiting.',
        gu: 'Blocking સામાન્ય અને ટૂંકું હોય છે. લાંબું ચાલે ત્યારે તે સમસ્યા છે. Deadlock રાહ જોવાથી કદી ઉકેલાતો નથી.',
      },
    },
  ],
  questions: [],
};
