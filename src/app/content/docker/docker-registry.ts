import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-registry',
  title: { en: 'Tags and Registries', gu: 'Tags અને Registry' },
  summary: { en: 'Name your images, give them versions and share them.', gu: 'તમારી images ને નામ અને version આપો અને વહેંચો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **registry** is a server that stores images. A **repository** is one image name inside it. A **tag** is a label for one version, like `1.4.0`. `docker push` uploads and `docker pull` downloads.',
        gu: '**Registry** images સંગ્રહ કરતું server છે. **Repository** એટલે તેની અંદર એક image નું નામ. **Tag** એક version નું label છે, જેમ કે `1.4.0`. `docker push` upload કરે અને `docker pull` download કરે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An image built on your laptop exists only there. The server cannot run it until it can download it. A registry is the meeting point, and tags tell exactly which version to run.',
        gu: 'તમારા laptop પર બનેલી image ફક્ત ત્યાં જ છે. Server download ન કરી શકે ત્યાં સુધી ચલાવી ન શકે. Registry મળવાની જગ્યા છે, અને tags બરાબર કયું version ચલાવવું તે કહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A library keeps books (images). Each book has a title (repository) and an edition number (tag). Anyone with a library card (login) can borrow a copy.',
        gu: 'Library પુસ્તકો (images) રાખે છે. દરેક પુસ્તકનું નામ (repository) અને આવૃત્તિ નંબર (tag) હોય છે. Library card (login) વાળા નકલ લઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Reading an image name', gu: 'Image નું નામ વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'In `registry.example.com/shop/api:1.4.0` the first part is the registry, `shop/api` is the repository and `1.4.0` is the tag. Without a registry, Docker uses **Docker Hub**. Without a tag, it uses `latest`.',
        gu: '`registry.example.com/shop/api:1.4.0` માં પહેલો ભાગ registry, `shop/api` repository અને `1.4.0` tag છે. Registry ન લખો તો Docker **Docker Hub** વાપરે. Tag ન લખો તો `latest`.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Registry', gu: 'Registry' },
        { en: 'Address', gu: 'Address' },
      ],
      rows: [
        [{ en: 'Docker Hub', gu: 'Docker Hub' }, { en: '`docker.io`', gu: '`docker.io`' }],
        [{ en: 'GitHub Container Registry', gu: 'GitHub Container Registry' }, { en: '`ghcr.io`', gu: '`ghcr.io`' }],
        [{ en: 'Azure Container Registry', gu: 'Azure Container Registry' }, { en: '`<name>.azurecr.io`', gu: '`<name>.azurecr.io`' }],
        [{ en: 'Amazon ECR', gu: 'Amazon ECR' }, { en: '`<account>.dkr.ecr.<region>.amazonaws.com`', gu: '`<account>.dkr.ecr.<region>.amazonaws.com`' }],
        [{ en: 'Your own', gu: 'તમારી પોતાની' }, { en: 'For example `localhost:5000`', gu: 'જેમ કે `localhost:5000`' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Images are made of **layers**. A push or pull moves only the layers that are missing on the other side.', gu: 'Images **layers** ની બનેલી છે. Push કે pull ફક્ત સામે ન હોય તે layers જ મોકલે છે.' },
        { en: 'A tag can be **moved** to a different image later. `latest` is only a default name, not "the newest".', gu: 'Tag પાછળથી બીજી image પર **ખસેડી** શકાય. `latest` ફક્ત default નામ છે, "સૌથી નવું" એવો અર્થ નથી.' },
        { en: 'A **digest** (`sha256:...`) is a fingerprint of the content. It can never point to anything else.', gu: '**Digest** (`sha256:...`) content ની fingerprint છે. તે બીજી કોઈ વસ્તુ તરફ કદી ન જઈ શકે.' },
        { en: 'A common versioning style is `MAJOR.MINOR.PATCH`, for example `2.3.1`.', gu: 'પ્રચલિત version રીત `MAJOR.MINOR.PATCH` છે, જેમ કે `2.3.1`.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Whenever an image must run on a different machine: a server, a teammate computer or a build pipeline. Use a **private** repository for your company code.',
        gu: 'જ્યારે image બીજા machine પર ચલાવવી હોય: server, સાથીનું computer કે build pipeline. Company ના code માટે **private** repository વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `latest` on a live server. You cannot tell which code is running or go back safely.', gu: 'Live server પર `latest` ચલાવવું. કયો code ચાલે છે તે ખબર ન પડે અને સલામત રીતે પાછા ન જવાય.' },
        { en: 'Pushing without the registry name in the tag. Docker then tries Docker Hub and says access denied.', gu: 'Tag માં registry નું નામ વગર push કરવું. Docker પછી Docker Hub પર પ્રયત્ન કરે છે અને access denied કહે છે.' },
        { en: 'Typing a password inside the command. It is saved in shell history. Use `--password-stdin`.', gu: 'Command માં password લખવો. તે shell history માં રહી જાય છે. `--password-stdin` વાપરો.' },
        { en: 'Overwriting an old version tag with new code.', gu: 'જૂના version tag પર નવો code ચઢાવી દેવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Pull a specific version', gu: 'ઉદાહરણ 1: ચોક્કસ version pull કરો' } },
    {
      type: 'p',
      text: {
        en: 'Ask for the version you want and look at what you have.',
        gu: 'જોઈતું version માંગો અને તમારી પાસે શું છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `docker pull redis:8-alpine
docker image ls redis`,
      output: `REPOSITORY   TAG        IMAGE ID       SIZE
redis        8-alpine   1a2b3c4d5e6f   ...`,
    },
    {
      type: 'p',
      text: {
        en: 'The output is shortened and only an illustration. IDs and columns differ between versions of Docker.',
        gu: 'Output ટૂંકું કરેલું છે અને ફક્ત નમૂનો છે. ID અને columns Docker ના version પ્રમાણે અલગ હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Give one image several tags', gu: 'ઉદાહરણ 2: એક image ને ઘણાં tags આપો' } },
    {
      type: 'p',
      text: {
        en: 'One build, three names: the exact version, the minor line and the Git commit.',
        gu: 'એક build, ત્રણ નામ: ચોક્કસ version, minor line અને Git commit.',
      },
    },
    {
      type: 'code',
      code: `docker build -t shop-api:1.4.0 .
docker tag shop-api:1.4.0 shop-api:1.4
docker tag shop-api:1.4.0 shop-api:sha-9f3c2a1
docker image ls shop-api`,
    },
    {
      type: 'p',
      text: {
        en: '`docker tag` does not copy the image. All three names point to the same content.',
        gu: '`docker tag` image ની નકલ નથી કરતું. ત્રણેય નામ એક જ content તરફ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Push to a registry', gu: 'ઉદાહરણ 3: Registry પર push કરો' } },
    {
      type: 'p',
      text: {
        en: 'Log in, tag with the full address, then push. The token is read from a variable, not typed in the command.',
        gu: 'Login કરો, આખા address સાથે tag કરો, પછી push કરો. Token command માં લખવાને બદલે variable માંથી વંચાય છે.',
      },
    },
    {
      type: 'code',
      code: `# REGISTRY_TOKEN is an environment variable you set safely beforehand
echo "$REGISTRY_TOKEN" | docker login ghcr.io -u <your-username> --password-stdin

docker tag shop-api:1.4.0 ghcr.io/<your-username>/shop-api:1.4.0
docker push ghcr.io/<your-username>/shop-api:1.4.0

# on the server
docker pull ghcr.io/<your-username>/shop-api:1.4.0
docker logout ghcr.io`,
    },
    {
      type: 'p',
      text: {
        en: 'Replace `<your-username>` with your own name in **lowercase**. Image repository names cannot have capital letters.',
        gu: '`<your-username>` ની જગ્યાએ તમારું નામ **નાના અક્ષરો** માં લખો. Image repository ના નામમાં capital અક્ષર ન ચાલે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Your own private registry', gu: 'ઉદાહરણ 4: તમારી પોતાની private registry' } },
    {
      type: 'p',
      text: {
        en: 'Docker provides a `registry` image. It is a nice way to practise on your own computer.',
        gu: 'Docker ની `registry` image છે. તમારા computer પર અભ્યાસ કરવાની સારી રીત.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name registry -p 127.0.0.1:5000:5000 -v registry-data:/var/lib/registry registry:3

docker tag shop-api:1.4.0 localhost:5000/shop-api:1.4.0
docker push localhost:5000/shop-api:1.4.0

curl http://localhost:5000/v2/_catalog
curl http://localhost:5000/v2/shop-api/tags/list`,
      output: `{"repositories":["shop-api"]}
{"name":"shop-api","tags":["1.4.0"]}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The output shows only the replies of the two `curl` commands.', gu: 'Output માં ફક્ત બે `curl` commands ના જવાબ છે.' },
        { en: 'This simple setup has no login and no HTTPS. A registry used by other machines needs both.', gu: 'આ સાદા setup માં login કે HTTPS નથી. બીજાં machines વાપરે તે registry ને બંને જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Release and roll back with Compose', gu: 'ઉદાહરણ 5: Compose થી release અને rollback' } },
    {
      type: 'p',
      text: {
        en: 'The server file never changes. Only the version number given to it changes.',
        gu: 'Server ની file કદી બદલાતી નથી. ફક્ત તેને આપેલો version નંબર બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml on the server
services:
  api:
    image: registry.example.com/shop/api:\${API_VERSION:?set API_VERSION}
    ports:
      - "80:8080"
    restart: unless-stopped

# build machine (Linux shell)
#   VERSION=1.5.0
#   docker build -t registry.example.com/shop/api:$VERSION .
#   docker push registry.example.com/shop/api:$VERSION

# server: release
#   API_VERSION=1.5.0 docker compose pull
#   API_VERSION=1.5.0 docker compose up -d

# server: roll back
#   API_VERSION=1.4.0 docker compose up -d`,
    },
    {
      type: 'list',
      items: [
        { en: 'Rollback is easy because the old tag still exists and was never overwritten.', gu: 'જૂનો tag હજી છે અને overwrite થયો નથી, એટલે rollback સહેલું છે.' },
        { en: 'For the strictest control, write the image as `name@sha256:<digest>`.', gu: 'સૌથી કડક નિયંત્રણ માટે image ને `name@sha256:<digest>` તરીકે લખો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If your computer is ARM (for example Apple silicon) and the server is Intel or AMD, build with `--platform linux/amd64`.',
        gu: 'તમારું computer ARM હોય (જેમ કે Apple silicon) અને server Intel કે AMD હોય તો `--platform linux/amd64` સાથે build કરો.',
      },
    },
  ],
  questions: [],
};
