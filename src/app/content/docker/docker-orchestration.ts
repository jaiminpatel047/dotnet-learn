import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-orchestration',
  title: { en: 'Orchestration: Swarm and Kubernetes', gu: 'Orchestration: Swarm અને Kubernetes' },
  summary: { en: 'Let a system run and repair containers across many servers.', gu: 'ઘણાં servers પર containers ચલાવવા અને સુધારવાનું કામ system ને સોંપો.' },
  difficulty: 'Hard',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Orchestration** means automatically managing many containers on many machines. You say what you want, for example "run 3 copies of the API", and the orchestrator keeps it that way.',
        gu: '**Orchestration** એટલે ઘણાં machines પરનાં ઘણાં containers ને આપોઆપ સંભાળવાં. તમે શું જોઈએ તે કહો, જેમ કે "API ની 3 નકલ ચલાવો", અને orchestrator તે જાળવી રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'A server can fail at night. Its containers must start on another server.', gu: 'રાત્રે server બંધ પડી શકે. તેનાં containers બીજા server પર ચાલુ થવાં જોઈએ.' },
        { en: 'More visitors need more copies, and fewer visitors need fewer.', gu: 'વધુ મુલાકાતી માટે વધુ નકલ, ઓછા માટે ઓછી.' },
        { en: 'New versions should be released without stopping the website.', gu: 'Website બંધ કર્યા વગર નવાં versions release થવાં જોઈએ.' },
        { en: 'Requests must be shared between the copies.', gu: 'Requests નકલો વચ્ચે વહેંચાવી જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A conductor of an orchestra does not play an instrument. He makes sure the right players play at the right time, and brings in another if one is missing.',
        gu: 'સંગીત મંડળીનો સંચાલક પોતે વાજિંત્ર વગાડતો નથી. સાચા કલાકાર સાચા સમયે વગાડે તે જુએ છે, અને કોઈ ન આવે તો બીજાને બેસાડે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A group of machines is a **cluster**. Some machines manage, others do the work. The key idea is **desired state**: the system keeps comparing what you asked for with what is really running, and fixes the difference.',
        gu: 'Machines નું જૂથ એટલે **cluster**. કેટલાંક machines સંચાલન કરે, બીજાં કામ કરે. મુખ્ય વિચાર **desired state** છે: system તમે માંગેલું અને ખરેખર ચાલતું સતત સરખાવે છે, અને ફરક સુધારે છે.',
      },
    },
    { type: 'h', text: { en: 'Swarm and Kubernetes', gu: 'Swarm અને Kubernetes' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Docker Swarm', gu: 'Docker Swarm' },
        { en: 'Kubernetes', gu: 'Kubernetes' },
      ],
      rows: [
        [{ en: 'Setup', gu: 'Setup' }, { en: 'Built into Docker Engine.', gu: 'Docker Engine માં જ છે.' }, { en: 'Separate system, or a cloud service.', gu: 'અલગ system, કે cloud service.' }],
        [{ en: 'Learning', gu: 'શીખવું' }, { en: 'Easy.', gu: 'સહેલું.' }, { en: 'Takes more time.', gu: 'વધુ સમય લાગે.' }],
        [{ en: 'Features', gu: 'સુવિધા' }, { en: 'The basics.', gu: 'મૂળભૂત.' }, { en: 'Very rich, with many add-ons.', gu: 'ઘણી, અનેક add-ons સાથે.' }],
        [{ en: 'Popularity', gu: 'પ્રચલન' }, { en: 'Small setups.', gu: 'નાનાં setups.' }, { en: 'The industry standard.', gu: 'Industry નું standard.' }],
      ],
    },
    { type: 'h', text: { en: 'Kubernetes words', gu: 'Kubernetes ના શબ્દો' } },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Node', gu: 'Node' }, { en: 'One machine in the cluster.', gu: 'Cluster નું એક machine.' }],
        [{ en: 'Pod', gu: 'Pod' }, { en: 'The smallest unit: one or more containers together.', gu: 'સૌથી નાનો એકમ: સાથે રહેતાં એક કે વધુ containers.' }],
        [{ en: 'Deployment', gu: 'Deployment' }, { en: 'Keeps the wanted number of pods and updates them.', gu: 'જોઈતી સંખ્યામાં pods રાખે અને update કરે.' }],
        [{ en: 'Service', gu: 'Service' }, { en: 'A fixed name and address in front of the pods.', gu: 'Pods ની આગળ કાયમી નામ અને address.' }],
        [{ en: '`kubectl`', gu: '`kubectl`' }, { en: 'The command tool to talk to the cluster.', gu: 'Cluster સાથે વાત કરવાનું command tool.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it when one server is not enough or downtime is costly. For a small app on one server, Compose is simpler and perfectly good.',
        gu: 'એક server પૂરું ન પડે કે app બંધ રહેવી મોંઘી પડે ત્યારે વાપરો. એક server પરની નાની app માટે Compose સાદું અને પૂરતું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Choosing Kubernetes for a tiny project and spending all the time on the cluster.', gu: 'નાના project માટે Kubernetes લેવું અને બધો સમય cluster પાછળ જવો.' },
        { en: 'Keeping data inside a pod. Pods are replaced at any time.', gu: 'Data pod ની અંદર રાખવો. Pods ગમે ત્યારે બદલાય છે.' },
        { en: 'Thinking Kubernetes Secrets are encrypted by default. They are only encoded (base64), so control who can read them.', gu: 'Kubernetes Secrets default રીતે encrypted છે એમ માનવું. તે ફક્ત encoded (base64) છે, એટલે કોણ વાંચી શકે તે નિયંત્રિત કરો.' },
        { en: 'No health probes, so traffic goes to a copy that is not ready.', gu: 'Health probes ન મૂકવા, એટલે તૈયાર ન હોય તે નકલ પર traffic જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first Swarm service', gu: 'ઉદાહરણ 1: પહેલી Swarm service' } },
    {
      type: 'p',
      text: {
        en: 'One computer can act as a cluster of one, which is enough for learning.',
        gu: 'એક computer એક machine વાળા cluster તરીકે કામ કરી શકે, જે શીખવા માટે પૂરતું છે.',
      },
    },
    {
      type: 'code',
      code: `docker swarm init
docker service create --name web --replicas 3 -p 8080:80 nginx:alpine
docker service ls`,
      output: `ID             NAME   MODE         REPLICAS   IMAGE
k3j9d0a1b2c3   web    replicated   3/3        nginx:alpine`,
    },
    {
      type: 'p',
      text: {
        en: 'The output is shortened and illustrative. `3/3` means three copies wanted and three running.',
        gu: 'Output ટૂંકું અને નમૂના પૂરતું છે. `3/3` એટલે ત્રણ નકલ માંગી અને ત્રણ ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Scale, update and roll back', gu: 'ઉદાહરણ 2: Scale, update અને rollback' } },
    {
      type: 'p',
      text: {
        en: 'Change the number of copies and the version without stopping everything together.',
        gu: 'બધું એકસાથે બંધ કર્યા વગર નકલની સંખ્યા અને version બદલો.',
      },
    },
    {
      type: 'code',
      code: `docker service scale web=5
docker service ps web

docker service update --image nginx:stable-alpine --update-parallelism 1 --update-delay 10s web

docker service rollback web

# clean up the practice cluster
docker service rm web
docker swarm leave --force`,
    },
    {
      type: 'p',
      text: {
        en: 'With `--update-parallelism 1`, copies are replaced one at a time. This is called a **rolling update**.',
        gu: '`--update-parallelism 1` થી નકલો એક પછી એક બદલાય છે. તેને **rolling update** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A Swarm stack file', gu: 'ઉદાહરણ 3: Swarm stack file' } },
    {
      type: 'p',
      text: {
        en: 'A stack file looks like a Compose file, with a `deploy` section for the cluster.',
        gu: 'Stack file Compose file જેવી જ દેખાય છે, cluster માટે `deploy` ભાગ સાથે.',
      },
    },
    {
      type: 'code',
      code: `# stack.yaml
services:
  api:
    image: registry.example.com/shop/api:1.4.0
    ports:
      - "80:8080"
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
        order: start-first
      restart_policy:
        condition: on-failure

# terminal (after docker swarm init)
#   docker stack deploy -c stack.yaml shop
#   docker stack services shop
#   docker stack rm shop`,
    },
    {
      type: 'list',
      items: [
        { en: 'A stack does not build images. Push them to a registry first.', gu: 'Stack images build નથી કરતું. પહેલાં તેને registry પર push કરો.' },
        { en: '`start-first` starts the new copy before stopping the old one.', gu: '`start-first` જૂની નકલ બંધ કરતાં પહેલાં નવી ચાલુ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: A Kubernetes Deployment and Service', gu: 'ઉદાહરણ 4: Kubernetes Deployment અને Service' } },
    {
      type: 'p',
      text: {
        en: 'The same wish, three copies of the API, written for Kubernetes. Docker Desktop can turn on a local cluster for practice.',
        gu: 'એ જ ઇચ્છા, API ની ત્રણ નકલ, Kubernetes ની રીતે. અભ્યાસ માટે Docker Desktop માં local cluster ચાલુ કરી શકાય.',
      },
    },
    {
      type: 'code',
      code: `# shop.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shop-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: shop-api
  template:
    metadata:
      labels:
        app: shop-api
    spec:
      containers:
        - name: api
          image: registry.example.com/shop/api:1.4.0
          ports:
            - containerPort: 8080
---
apiVersion: v1
kind: Service
metadata:
  name: shop-api
spec:
  selector:
    app: shop-api
  ports:
    - port: 80
      targetPort: 8080

# terminal
#   kubectl apply -f shop.yaml
#   kubectl get pods
#   kubectl port-forward service/shop-api 5000:80`,
    },
    {
      type: 'p',
      text: {
        en: 'The label `app: shop-api` is the glue: the Service finds the pods by that label.',
        gu: '`app: shop-api` label જોડવાનું કામ કરે છે: Service તે label થી pods શોધે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Probes, limits and a safe release', gu: 'ઉદાહરણ 5: Probes, limits અને સલામત release' } },
    {
      type: 'p',
      text: {
        en: 'A more realistic container section, followed by the commands used on release day. The app must provide the two health addresses.',
        gu: 'વધુ વાસ્તવિક container ભાગ, અને release ના દિવસે વપરાતા commands. App માં બે health address હોવાં જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `# part of the Deployment: spec.template.spec
containers:
  - name: api
    image: registry.example.com/shop/api:1.4.0
    ports:
      - containerPort: 8080
    env:
      - name: ConnectionStrings__Default
        valueFrom:
          secretKeyRef:
            name: shop-secrets
            key: db-connection
    resources:
      requests:
        cpu: 100m
        memory: 128Mi
      limits:
        memory: 512Mi
    readinessProbe:
      httpGet:
        path: /health/ready
        port: 8080
    livenessProbe:
      httpGet:
        path: /health/live
        port: 8080

# terminal
#   kubectl create secret generic shop-secrets --from-file=db-connection=./secrets/db_connection.txt
#   kubectl apply -f shop.yaml
#   kubectl set image deployment/shop-api api=registry.example.com/shop/api:1.5.0
#   kubectl rollout status deployment/shop-api
#   kubectl rollout undo deployment/shop-api
#   kubectl scale deployment/shop-api --replicas=5`,
    },
    {
      type: 'list',
      items: [
        { en: '**Readiness** failing: no traffic is sent to that pod.', gu: '**Readiness** નિષ્ફળ: તે pod પર traffic મોકલાતો નથી.' },
        { en: '**Liveness** failing: the container is restarted. Do not make it depend on the database.', gu: '**Liveness** નિષ્ફળ: container restart થાય છે. તેને database પર આધારિત ન બનાવો.' },
        { en: '`requests` is what the pod needs to be placed. `limits` is the most it may use.', gu: '`requests` pod ને ગોઠવવા માટે જરૂરી માત્રા. `limits` વધુમાં વધુ વપરાશ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Learn in this order: Dockerfile, then Compose, then Kubernetes. Each step builds on the one before.',
        gu: 'આ ક્રમમાં શીખો: Dockerfile, પછી Compose, પછી Kubernetes. દરેક પગથિયું આગળના પર ઊભું છે.',
      },
    },
  ],
  questions: [],
};
