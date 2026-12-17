import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-intro',
  title: { en: 'What is Docker?', gu: 'Docker શું છે?' },
  summary: { en: 'Pack your app with everything it needs and run it the same way everywhere.', gu: 'તમારી app ને જરૂરી બધી વસ્તુ સાથે pack કરો અને દરેક જગ્યાએ એક સરખી રીતે ચલાવો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Docker** is a tool that packs an application together with everything it needs (runtime, libraries, settings) into one package. That package is called an **image**. A running copy of an image is called a **container**.',
        gu: '**Docker** એક એવું tool છે જે application ને તેની જરૂરી બધી વસ્તુ (runtime, libraries, settings) સાથે એક package માં બાંધે છે. આ package ને **image** કહે છે. Image ની ચાલતી copy ને **container** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You may have heard "it works on my machine". Your computer has one version of .NET, the server has another, and a friend has none at all. With Docker the app carries its own surroundings, so it behaves the same on every computer that runs Docker.',
        gu: 'તમે "મારા computer પર તો ચાલે છે" એવું સાંભળ્યું હશે. તમારા computer પર .NET નું એક version હોય, server પર બીજું, અને મિત્ર પાસે કશું જ ન હોય. Docker સાથે app પોતાનું વાતાવરણ સાથે લઈને ફરે છે, એટલે Docker ચાલતા દરેક computer પર તે એક સરખી રીતે વર્તે છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'New team members start working in minutes, without installing databases and tools one by one.', gu: 'Team માં નવા આવનાર database અને tools એક એક કરીને install કર્યા વગર થોડી મિનિટમાં કામ શરૂ કરી શકે.' },
        { en: 'Two projects can use two different versions of the same software without fighting.', gu: 'બે projects એક જ software નાં બે અલગ version ટકરાવ વગર વાપરી શકે.' },
        { en: 'The same image you tested is the one you put on the server.', gu: 'જે image તમે test કરી તે જ server પર મૂકો છો.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a **tiffin box**. The food is cooked and packed at home, and it tastes the same whether you open it in the office, at school or in a train. The packed recipe is the image. The tiffin you open and eat from is the container.',
        gu: '**ટિફિન** નો વિચાર કરો. ખાવાનું ઘરે બનાવીને pack થાય છે, અને ઑફિસમાં, શાળામાં કે train માં ખોલો, સ્વાદ એ જ રહે છે. Pack કરવાની તૈયાર રીત એટલે image. તમે જે ટિફિન ખોલીને જમો તે container.',
      },
    },
    { type: 'h', text: { en: 'Containers and virtual machines', gu: 'Containers અને virtual machines' } },
    {
      type: 'p',
      text: {
        en: 'A **virtual machine (VM)** is a complete pretend computer with its own full operating system. A **container** does not carry a whole operating system. All containers on a machine share one Linux **kernel** (the core of the operating system), and each container only sees its own files, processes and network.',
        gu: '**Virtual machine (VM)** એક આખું નકલી computer છે, જેની પોતાની પૂરી operating system હોય છે. **Container** આખી operating system સાથે લાવતું નથી. એક machine પરનાં બધાં containers એક જ Linux **kernel** (operating system નો મુખ્ય ભાગ) વહેંચે છે, અને દરેક container ફક્ત પોતાની files, processes અને network જ જુએ છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Virtual machine', gu: 'Virtual machine' },
        { en: 'Container', gu: 'Container' },
      ],
      rows: [
        [{ en: 'Operating system', gu: 'Operating system' }, { en: 'Each VM has a full one.', gu: 'દરેક VM માં આખી હોય.' }, { en: 'Shares the kernel.', gu: 'Kernel વહેંચે છે.' }],
        [{ en: 'Size', gu: 'કદ' }, { en: 'Usually many GB.', gu: 'સામાન્ય રીતે ઘણા GB.' }, { en: 'Usually MBs.', gu: 'સામાન્ય રીતે MB માં.' }],
        [{ en: 'Start time', gu: 'શરૂ થવાનો સમય' }, { en: 'Often a minute or more.', gu: 'ઘણી વાર એક મિનિટ કે વધુ.' }, { en: 'Usually seconds or less.', gu: 'સામાન્ય રીતે થોડી seconds કે ઓછું.' }],
        [{ en: 'Isolation', gu: 'અલગતા' }, { en: 'Very strong.', gu: 'ઘણી મજબૂત.' }, { en: 'Good, but the kernel is shared.', gu: 'સારી, પણ kernel સહિયારું છે.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'On Windows and macOS, Linux containers run inside a small Linux virtual machine that Docker Desktop manages for you. So containers and VMs often work together.',
        gu: 'Windows અને macOS પર Linux containers એક નાની Linux virtual machine ની અંદર ચાલે છે, જે Docker Desktop તમારા માટે સંભાળે છે. એટલે containers અને VMs ઘણી વાર સાથે કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'You write a **Dockerfile**: a text file with the steps to build your image.', gu: 'તમે **Dockerfile** લખો છો: image બનાવવાનાં પગલાં વાળી text file.' },
        { en: '`docker build` turns it into an **image**. An image is read-only.', gu: '`docker build` તેમાંથી **image** બનાવે છે. Image ફક્ત વાંચી શકાય (read-only) હોય છે.' },
        { en: '`docker run` starts a **container** from the image. You can start many containers from one image.', gu: '`docker run` image માંથી **container** શરૂ કરે છે. એક image માંથી ઘણાં containers શરૂ થઈ શકે.' },
        { en: 'A **registry** such as Docker Hub stores images so others can download (`pull`) them.', gu: '**Registry** (જેમ કે Docker Hub) images સાચવે છે, જેથી બીજા તેને download (`pull`) કરી શકે.' },
        { en: 'The **Docker Engine** is the background program that does the real work. The `docker` command only sends it requests.', gu: '**Docker Engine** પાછળ ચાલતો program છે જે ખરું કામ કરે છે. `docker` command ફક્ત તેને વિનંતી મોકલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use Docker for web apps and APIs, for running databases while you develop, for automated builds and tests, and for deploying to cloud services. You may not need it for a tiny script you run only once, and it is not a natural fit for desktop apps with windows.',
        gu: 'Web apps અને APIs માટે, development વખતે database ચલાવવા, automatic build અને test માટે, અને cloud પર deploy કરવા Docker વાપરો. એક જ વાર ચલાવવાની નાની script માટે કદાચ જરૂર નથી, અને window વાળી desktop apps માટે તે સહેલાઈથી બંધબેસતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Treating a container like a VM**: logging in and installing things by hand. Those changes are lost when the container is removed. Put them in the Dockerfile.', gu: '**Container ને VM માનવું**: અંદર જઈને હાથથી install કરવું. Container કાઢી નાખો એટલે તે ફેરફાર જતા રહે. તે Dockerfile માં લખો.' },
        { en: '**Keeping important data inside a container**. Use volumes for data.', gu: '**મહત્વનો data container ની અંદર રાખવો**. Data માટે volumes વાપરો.' },
        { en: '**Mixing up image and container**. The image is the plan, the container is the running thing.', gu: '**Image અને container ને ભેળવી દેવા**. Image એ યોજના છે, container એ ચાલતી વસ્તુ છે.' },
        { en: '**Thinking containers are secure by magic**. Use trusted images and keep them updated.', gu: '**Containers આપોઆપ સુરક્ષિત છે એવું માનવું**. ભરોસાપાત્ર images વાપરો અને તેને update કરતા રહો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first hello', gu: 'ઉદાહરણ 1: પહેલું hello' } },
    {
      type: 'p',
      text: {
        en: 'Do not worry about installing yet (the next lesson does that). This one command downloads a tiny test image and runs it.',
        gu: 'હમણાં installation ની ચિંતા ન કરો (તે આગળના પાઠમાં છે). આ એક command નાની test image download કરીને ચલાવે છે.',
      },
    },
    {
      type: 'code',
      code: `docker run hello-world`,
      output: `Hello from Docker!
This message shows that your installation appears to be working correctly.
...`,
    },
    { type: 'h', text: { en: 'Example 2: Run a tool you never installed', gu: 'ઉદાહરણ 2: Install કર્યા વગરનું tool ચલાવો' } },
    {
      type: 'p',
      text: {
        en: '`alpine` is a very small Linux image. We run one command inside it, and `--rm` deletes the container afterwards.',
        gu: '`alpine` ખૂબ નાની Linux image છે. આપણે તેની અંદર એક command ચલાવીએ છીએ, અને `--rm` પછી container કાઢી નાખે છે.',
      },
    },
    {
      type: 'code',
      code: `docker run --rm alpine echo "Hello from inside a container"`,
      output: `Hello from inside a container`,
    },
    { type: 'h', text: { en: 'Example 3: Two versions side by side', gu: 'ઉદાહરણ 3: બે version સાથે સાથે' } },
    {
      type: 'p',
      text: {
        en: 'The part after `:` is the **tag**, usually a version. Here two Redis versions are used and neither is installed on your computer.',
        gu: '`:` પછીનો ભાગ **tag** છે, સામાન્ય રીતે version. અહીં Redis નાં બે version વપરાય છે અને એકેય તમારા computer પર install નથી.',
      },
    },
    {
      type: 'code',
      code: `docker run --rm redis:7 redis-server --version
docker run --rm redis:8 redis-server --version`,
      output: `Redis server v=7.x.x ...
Redis server v=8.x.x ...`,
    },
    { type: 'h', text: { en: 'Example 4: A web server in one line', gu: 'ઉદાહરણ 4: એક line માં web server' } },
    {
      type: 'p',
      text: {
        en: 'Start the Nginx web server, open `http://localhost:8080` in your browser, and then remove it.',
        gu: 'Nginx web server શરૂ કરો, browser માં `http://localhost:8080` ખોલો, અને પછી તેને કાઢી નાખો.',
      },
    },
    {
      type: 'code',
      code: `docker run -d -p 8080:80 --name my-web nginx

# open http://localhost:8080 in the browser, then:
docker rm -f my-web`,
    },
    {
      type: 'list',
      items: [
        { en: '`-d` runs it in the background.', gu: '`-d` તેને background માં ચલાવે છે.' },
        { en: '`-p 8080:80` connects port 8080 of your computer to port 80 inside the container.', gu: '`-p 8080:80` તમારા computer ના port 8080 ને container ની અંદરના port 80 સાથે જોડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Run C# without installing .NET', gu: 'ઉદાહરણ 5: .NET install કર્યા વગર C# ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case: your computer has no .NET SDK, but you want to create and run a console app. The SDK image has everything.',
        gu: 'એક વાસ્તવિક સ્થિતિ: તમારા computer પર .NET SDK નથી, પણ તમારે console app બનાવીને ચલાવવી છે. SDK image માં બધું જ છે.',
      },
    },
    {
      type: 'code',
      code: `docker run --rm mcr.microsoft.com/dotnet/sdk:10.0 sh -c "dotnet new console -o /tmp/hello > /dev/null && dotnet run --project /tmp/hello"`,
      output: `Hello, World!`,
    },
    {
      type: 'p',
      text: {
        en: 'The first run takes longer because the image has to be downloaded. After that it is stored on your computer and reused.',
        gu: 'પહેલી વાર વધુ સમય લાગે છે કારણ કે image download થાય છે. પછી તે તમારા computer પર સચવાય છે અને ફરી વપરાય છે.',
      },
    },
  ],
  questions: [],
};
