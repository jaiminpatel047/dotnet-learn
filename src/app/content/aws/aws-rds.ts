import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-rds',
  title: { en: 'Amazon RDS', gu: 'Amazon RDS' },
  summary: { en: 'Use a relational database while AWS looks after the server, backups and patching.', gu: 'Relational database વાપરો, અને server, backups તથા patching ની સંભાળ AWS રાખે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Amazon RDS** (Relational Database Service) runs a normal database engine for you: PostgreSQL, MySQL, MariaDB, SQL Server, Oracle or Db2. AWS also has **Aurora**, its own engine that is compatible with MySQL and PostgreSQL. Your application connects with the same driver and the same SQL as usual.',
        gu: '**Amazon RDS** (Relational Database Service) તમારા માટે સામાન્ય database engine ચલાવે છે: PostgreSQL, MySQL, MariaDB, SQL Server, Oracle કે Db2. AWS પાસે **Aurora** પણ છે, જે MySQL અને PostgreSQL સાથે compatible એવું તેનું પોતાનું engine છે. તમારી application એ જ driver અને એ જ SQL થી connect થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If you install a database on your own virtual machine, you must patch the operating system, take backups, test restores and handle a failed disk at night. RDS does most of that work. You still design the tables, write good queries, add indexes and control who can connect.',
        gu: 'તમે પોતાના virtual machine પર database install કરો તો operating system patch કરવી, backups લેવા, restore ચકાસવું અને રાત્રે disk બગડે તે સંભાળવું પડે. RDS આમાંનું મોટા ભાગનું કામ કરે છે. Tables design કરવા, સારી queries લખવી, indexes ઉમેરવા અને કોણ connect કરી શકે તે નક્કી કરવું હજી પણ તમારું કામ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Renting a serviced office is different from owning a building. The owner handles electricity, repairs and security guards. You still decide what goes into your cupboards and who gets a key.',
        gu: 'Serviced office ભાડે લેવી અને પોતાનું મકાન રાખવું અલગ છે. વીજળી, repair અને security માલિક સંભાળે છે. તમારા કબાટમાં શું મૂકવું અને ચાવી કોને આપવી તે તમે જ નક્કી કરો છો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'You create a **DB instance**: you choose the engine, an instance size and storage. RDS gives you an **endpoint**, which is a DNS host name. The instance lives inside your VPC, and a **security group** decides which machines may reach the database port.',
        gu: 'તમે **DB instance** બનાવો છો: engine, instance size અને storage પસંદ કરો છો. RDS તમને **endpoint** આપે છે, જે એક DNS host name છે. Instance તમારા VPC ની અંદર રહે છે, અને **security group** નક્કી કરે છે કે કયા machines database port સુધી પહોંચી શકે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Feature', gu: 'Feature' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
        { en: 'Solves', gu: 'કઈ સમસ્યા ઉકેલે છે' },
      ],
      rows: [
        [{ en: 'Multi-AZ instance', gu: 'Multi-AZ instance' }, { en: 'Keeps a synchronous standby in another Availability Zone. The standby does not answer reads.', gu: 'બીજા Availability Zone માં synchronous standby રાખે છે. Standby reads ના જવાબ આપતું નથી.' }, { en: 'Staying up when a server or zone fails', gu: 'Server કે zone બગડે ત્યારે ચાલુ રહેવું' }],
        [{ en: 'Multi-AZ cluster', gu: 'Multi-AZ cluster' }, { en: 'One writer and two standbys that can also answer reads.', gu: 'એક writer અને બે standbys જે reads ના જવાબ પણ આપી શકે.' }, { en: 'Staying up, plus some read scaling', gu: 'ચાલુ રહેવું અને થોડું read scaling' }],
        [{ en: 'Read replica', gu: 'Read replica' }, { en: 'An asynchronous, read-only copy with its own endpoint.', gu: 'પોતાના endpoint વાળી asynchronous, read-only copy.' }, { en: 'Too many reads, reports', gu: 'ઘણા reads, reports' }],
        [{ en: 'Automated backups', gu: 'Automated backups' }, { en: 'Lets you restore to a point in time, kept for up to 35 days.', gu: 'કોઈ ચોક્કસ સમય પર restore કરવા દે છે, વધુમાં વધુ 35 દિવસ રહે છે.' }, { en: 'Mistakes such as a bad delete', gu: 'ખોટા delete જેવી ભૂલો' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Your data has relations, you need transactions, joins and flexible queries.', gu: 'Data માં સંબંધો હોય અને transactions, joins તથા લવચીક queries જોઈએ ત્યારે.' },
        { en: 'You want a familiar engine without managing the operating system.', gu: 'Operating system સંભાળ્યા વગર પરિચિત engine જોઈએ ત્યારે.' },
        { en: 'If you need full control of the operating system or an unsupported extension, a database on EC2 may be needed.', gu: 'Operating system પર પૂરો કાબૂ કે support ન હોય તેવું extension જોઈએ તો EC2 પર database ચલાવવું પડી શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A running instance and its storage and backups cost money even when nobody uses it. Delete practice instances when you finish.',
        gu: 'કોઈ ન વાપરે તો પણ ચાલતું instance, તેનું storage અને backups ના પૈસા લાગે છે. Practice પૂરી થાય એટલે instances delete કરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Making the database **publicly accessible** and opening the port to the whole internet. Keep it in private subnets.', gu: 'Database ને **publicly accessible** બનાવી port આખા internet માટે ખોલવો. તેને private subnets માં રાખો.' },
        { en: 'Thinking Multi-AZ is a backup. A wrong `DELETE` is copied to the standby at once.', gu: 'Multi-AZ ને backup માનવું. ખોટું `DELETE` તરત standby માં પણ પહોંચી જાય છે.' },
        { en: 'Reading your own new row from a read replica immediately. The replica can lag behind.', gu: 'નવી લખેલી row તરત read replica માંથી વાંચવી. Replica પાછળ રહી શકે છે.' },
        { en: 'Writing the database password in source code. Keep it in AWS Secrets Manager.', gu: 'Database password source code માં લખવો. તેને AWS Secrets Manager માં રાખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create a private database', gu: 'ઉદાહરણ 1: Private database બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'This creates a small PostgreSQL instance. RDS generates the master password and keeps it in Secrets Manager, so you never type it. The ids are placeholders.',
        gu: 'આ નાનું PostgreSQL instance બનાવે છે. RDS master password જાતે બનાવી Secrets Manager માં રાખે છે, એટલે તમારે તે ક્યારેય લખવો પડતો નથી. Ids ફક્ત placeholders છે.',
      },
    },
    {
      type: 'code',
      code: `aws rds create-db-instance \\
  --db-instance-identifier shop-db \\
  --engine postgres \\
  --db-instance-class db.t4g.micro \\
  --allocated-storage 20 \\
  --master-username shopadmin \\
  --manage-master-user-password \\
  --db-subnet-group-name shop-private-subnets \\
  --vpc-security-group-ids sg-0123456789abcdef0 \\
  --no-publicly-accessible \\
  --backup-retention-period 7 \\
  --multi-az

aws rds wait db-instance-available --db-instance-identifier shop-db

aws rds describe-db-instances \\
  --db-instance-identifier shop-db \\
  --query "DBInstances[0].Endpoint.Address" --output text`,
      output: `shop-db.abcdefgh1234.ap-south-1.rds.amazonaws.com`,
    },
    {
      type: 'p',
      text: {
        en: 'The output shown is a sample. `--multi-az` adds a standby and therefore costs more, so leave it out for practice.',
        gu: 'બતાવેલું output માત્ર sample છે. `--multi-az` standby ઉમેરે છે એટલે ખર્ચ વધે છે, તેથી practice માં તે ન લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Connect from .NET', gu: 'ઉદાહરણ 2: .NET થી connect કરો' } },
    {
      type: 'p',
      text: {
        en: 'RDS PostgreSQL is ordinary PostgreSQL, so the **Npgsql** package works. The connection string comes from configuration, and `VerifyFull` makes sure the traffic is encrypted and the server is really yours. The certificate file is the CA bundle you download from the RDS documentation.',
        gu: 'RDS PostgreSQL સામાન્ય PostgreSQL જ છે, એટલે **Npgsql** package ચાલે છે. Connection string configuration માંથી આવે છે, અને `VerifyFull` ખાતરી કરે છે કે traffic encrypted છે અને server ખરેખર તમારું છે. Certificate file એટલે RDS documentation માંથી download કરેલું CA bundle.',
      },
    },
    {
      type: 'code',
      code: `using Npgsql;

// Host=shop-db.example.ap-south-1.rds.amazonaws.com;Database=shop;
// Username=app_user;Password=<from-secrets-manager>;
// SSL Mode=VerifyFull;Root Certificate=/app/certs/rds-bundle.pem
var connectionString = Environment.GetEnvironmentVariable("SHOP_DB")
    ?? throw new InvalidOperationException("SHOP_DB is not set");

await using var dataSource = NpgsqlDataSource.Create(connectionString);

await using var command = dataSource.CreateCommand("SELECT count(*) FROM orders WHERE status = $1");
command.Parameters.AddWithValue("paid");

var paid = await command.ExecuteScalarAsync();
Console.WriteLine($"Paid orders: {paid}");`,
    },
    {
      type: 'p',
      text: {
        en: 'Create a separate database user such as `app_user` with only the rights the application needs. Do not run the application as the master user.',
        gu: '`app_user` જેવો અલગ database user બનાવો અને application ને જોઈએ તેટલા જ rights આપો. Application ને master user તરીકે ન ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Add a read replica for reports', gu: 'ઉદાહરણ 3: Reports માટે read replica ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'Heavy reports can slow down order taking. A replica has its own endpoint, and you point only the report code at it.',
        gu: 'ભારે reports order લેવાનું કામ ધીમું કરી શકે. Replica ને પોતાનું endpoint હોય છે, અને તમે ફક્ત report code ને તે તરફ વાળો છો.',
      },
    },
    {
      type: 'code',
      code: `aws rds create-db-instance-read-replica \\
  --db-instance-identifier shop-db-reports \\
  --source-db-instance-identifier shop-db

                 writes + fresh reads
  [ Orders API ] ------------------------> [ shop-db (primary) ]
                                                   |
                                                   | asynchronous copy
                                                   v
  [ Report job ] ------------------------> [ shop-db-reports ]
                      read only`,
    },
    { type: 'h', text: { en: 'Example 4: Restore after a mistake', gu: 'ઉદાહરણ 4: ભૂલ પછી restore કરો' } },
    {
      type: 'p',
      text: {
        en: 'Someone deleted rows at 10:15 UTC. You restore to a time just before that. RDS always creates a **new** instance, so the original stays untouched while you compare and copy the lost rows back.',
        gu: 'કોઈએ 10:15 UTC વાગ્યે rows delete કરી. તમે તેની થોડી પહેલાંના સમય પર restore કરો છો. RDS હંમેશા **નવું** instance બનાવે છે, એટલે તમે સરખાવીને ખોવાયેલી rows પાછી લાવો ત્યાં સુધી મૂળ instance યથાવત રહે છે.',
      },
    },
    {
      type: 'code',
      code: `aws rds restore-db-instance-to-point-in-time \\
  --source-db-instance-identifier shop-db \\
  --target-db-instance-identifier shop-db-before-delete \\
  --restore-time 2026-12-15T10:10:00Z \\
  --db-subnet-group-name shop-private-subnets \\
  --vpc-security-group-ids sg-0123456789abcdef0 \\
  --no-publicly-accessible

# a manual snapshot stays until you delete it
aws rds create-db-snapshot \\
  --db-instance-identifier shop-db \\
  --db-snapshot-identifier shop-db-before-release-12`,
    },
    {
      type: 'p',
      text: {
        en: 'Practise a restore before you need one. A backup that was never restored is only a hope.',
        gu: 'જરૂર પડે તે પહેલાં restore ની practice કરો. કદી restore ન કરેલું backup માત્ર આશા છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Survive a failover in EF Core', gu: 'ઉદાહરણ 5: EF Core માં failover સહન કરો' } },
    {
      type: 'p',
      text: {
        en: 'During a Multi-AZ failover the endpoint name stays the same but points to the standby, and open connections break for a short time. Retries let requests recover. With retries on, a transaction you start yourself must run inside the execution strategy, so the whole block is repeated together.',
        gu: 'Multi-AZ failover દરમિયાન endpoint નું નામ એ જ રહે છે પણ તે standby તરફ વળે છે, અને ખુલ્લા connections થોડો સમય તૂટે છે. Retries થી requests ફરી સફળ થઈ શકે. Retries ચાલુ હોય ત્યારે તમે જાતે શરૂ કરેલું transaction execution strategy ની અંદર ચલાવવું પડે, જેથી આખો block એકસાથે ફરી ચાલે.',
      },
    },
    {
      type: 'code',
      code: `builder.Services.AddDbContext<ShopDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("Shop"),
        npgsql => npgsql.EnableRetryOnFailure(maxRetryCount: 5)));

app.MapPost("/orders/{id:int}/pay", async (int id, ShopDbContext db) =>
{
    var strategy = db.Database.CreateExecutionStrategy();

    await strategy.ExecuteAsync(async () =>
    {
        db.ChangeTracker.Clear();
        await using var transaction = await db.Database.BeginTransactionAsync();

        var order = await db.Orders.SingleAsync(o => o.Id == id);
        if (order.Status != "paid")
        {
            order.Status = "paid";
            db.Payments.Add(new Payment { OrderId = id, Amount = order.Total });
        }

        await db.SaveChangesAsync();
        await transaction.CommitAsync();
    });

    return Results.NoContent();
});`,
    },
    {
      type: 'p',
      text: {
        en: 'The status check matters: if the commit succeeded but the reply was lost, the retry must not add a second payment.',
        gu: 'Status ની તપાસ મહત્વની છે: commit સફળ થયું હોય પણ જવાબ ખોવાઈ ગયો હોય, તો retry બીજું payment ન ઉમેરવું જોઈએ.',
      },
    },
  ],
  questions: [],
};
