import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-service-mesh',
  title: { en: 'Service Mesh', gu: 'Service Mesh' },
  summary: { en: 'Move network jobs such as encryption and retries out of your code into a shared layer.', gu: 'Encryption અને retries જેવા network ના કામ તમારા code માંથી કાઢીને એક સહિયારા layer માં લઈ જાઓ.' },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **service mesh** is a layer that handles traffic between services. A small proxy sits next to each service (a **sidecar**) or on each machine, and all calls go through these proxies. **Istio** and **Linkerd** are well-known meshes.',
        gu: '**Service mesh** એ services વચ્ચેનો traffic સંભાળતો layer છે. દરેક service ની બાજુમાં (**sidecar**) અથવા દરેક machine પર એક નાનું proxy બેસે છે, અને બધા calls આ proxies માંથી પસાર થાય છે. **Istio** અને **Linkerd** જાણીતા mesh છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Encryption, retries, timeouts and metrics are needed by every service. Writing them again in each language is slow and uneven. The mesh applies them from one place, without changing application code.',
        gu: 'Encryption, retries, timeouts અને metrics દરેક service ને જોઈએ. દરેક language માં ફરી લખવું ધીમું અને અસમાન બને છે. Mesh આ બધું application code બદલ્યા વગર એક જગ્યાએથી લાગુ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Office staff do not carry letters to each other. Every desk has a tray, and the mail room picks up, seals, delivers and records each letter. The staff only write the letter.',
        gu: 'Office ના કર્મચારી એકબીજાને પત્ર પહોંચાડવા જતા નથી. દરેક desk પર tray હોય છે, અને mail room પત્ર લે છે, seal કરે છે, પહોંચાડે છે અને નોંધ રાખે છે. કર્મચારી ફક્ત પત્ર લખે છે.',
      },
    },
    { type: 'h', text: { en: 'Two parts of a mesh', gu: 'Mesh ના બે ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: 'Data plane', gu: 'Data plane' }, { en: 'The proxies that carry the real traffic.', gu: 'સાચો traffic લઈ જતા proxies.' }],
        [{ en: 'Control plane', gu: 'Control plane' }, { en: 'Gives rules and certificates to the proxies.', gu: 'Proxies ને rules અને certificates આપે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'What you get, and the cost', gu: 'શું મળે છે અને તેની કિંમત' } },
    {
      type: 'list',
      items: [
        { en: '**mTLS**: both sides prove who they are and the traffic is encrypted.', gu: '**mTLS**: બંને બાજુ પોતાની ઓળખ સાબિત કરે છે અને traffic encrypted રહે છે.' },
        { en: 'Traffic splitting for safe releases, retries, timeouts and ejection of bad instances.', gu: 'સુરક્ષિત release માટે traffic વહેંચણી, retries, timeouts અને ખરાબ instances ને બહાર કાઢવા.' },
        { en: 'The same metrics and traces for all services.', gu: 'બધી services માટે એકસરખા metrics અને traces.' },
        { en: '**Cost**: more memory, a little more delay and one more system to learn and upgrade. Few services rarely need it.', gu: '**કિંમત**: વધુ memory, થોડો વધુ વિલંબ, અને શીખવા તથા upgrade કરવા એક વધુ system. થોડી services ને ભાગ્યે જ તેની જરૂર પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Retrying in the code **and** in the mesh. The attempts multiply.', gu: 'Code માં **અને** mesh માં, બંને જગ્યાએ retry રાખવા. પ્રયત્નો ગુણાઈ જાય છે.' },
        { en: 'Thinking the mesh fixes bad design, such as long chains of calls.', gu: 'Mesh ખરાબ design, જેમ કે calls ની લાંબી સાંકળ, સુધારી દેશે એમ માનવું.' },
        { en: 'Expecting full traces without code help. Services must still pass the trace headers forward.', gu: 'Code ની મદદ વગર પૂરા traces ની આશા રાખવી. Services એ trace headers આગળ મોકલવા જ પડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The sidecar picture', gu: 'ઉદાહરણ 1: Sidecar નું ચિત્ર' } },
    {
      type: 'p',
      text: {
        en: 'The application talks in plain HTTP to its own proxy. The proxies talk to each other with mTLS.',
        gu: 'Application પોતાના proxy સાથે સાદા HTTP માં વાત કરે છે. Proxies એકબીજા સાથે mTLS થી વાત કરે છે.',
      },
    },
    {
      type: 'code',
      code: `               [ control plane ]
            rules |          | certificates
                  v          v
  Pod: orders                        Pod: stock
 +-----------------------+          +-----------------------+
 | app  --HTTP--> proxy  | ==mTLS==>| proxy  --HTTP-->  app |
 +-----------------------+          +-----------------------+`,
    },
    { type: 'h', text: { en: 'Example 2: Add a namespace to the mesh', gu: 'ઉદાહરણ 2: Namespace ને mesh માં ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'These are Istio commands for a cluster where Istio is already installed. The label asks Istio to add a sidecar to new Pods, so existing Pods must be restarted.',
        gu: 'આ Istio પહેલેથી install હોય તેવા cluster માટેના commands છે. Label થી Istio નવા Pods માં sidecar ઉમેરે છે, એટલે હાલના Pods restart કરવા પડે.',
      },
    },
    {
      type: 'code',
      code: `kubectl label namespace shop istio-injection=enabled
kubectl rollout restart deployment -n shop
kubectl get pods -n shop
istioctl analyze -n shop`,
    },
    { type: 'h', text: { en: 'Example 3: Send 10% of traffic to a new version', gu: 'ઉદાહરણ 3: 10% traffic નવા version પર મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'This is a **canary release**. The `DestinationRule` names the two versions by Pod label, and the `VirtualService` splits the traffic and sets a timeout.',
        gu: 'આને **canary release** કહે છે. `DestinationRule` Pod label પરથી બે version ને નામ આપે છે, અને `VirtualService` traffic વહેંચે છે તથા timeout મૂકે છે.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: networking.istio.io/v1
kind: DestinationRule
metadata:
  name: stock
  namespace: shop
spec:
  host: stock
  subsets:
    - name: v1
      labels:
        version: v1
    - name: v2
      labels:
        version: v2
---
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: stock
  namespace: shop
spec:
  hosts:
    - stock
  http:
    - route:
        - destination:
            host: stock
            subset: v1
          weight: 90
        - destination:
            host: stock
            subset: v2
          weight: 10
      timeout: 3s
      retries:
        attempts: 2
        perTryTimeout: 1s
        retryOn: 5xx,connect-failure`,
    },
    { type: 'h', text: { en: 'Example 4: Remove bad instances', gu: 'ઉદાહરણ 4: ખરાબ instances બહાર કાઢો' } },
    {
      type: 'p',
      text: {
        en: 'This works like a circuit breaker per instance. After 5 errors in a row, a Pod gets no traffic for 30 seconds. The connection limits stop a queue from growing without end.',
        gu: 'આ દરેક instance માટેના circuit breaker જેવું છે. સળંગ 5 errors પછી તે Pod ને 30 seconds સુધી traffic મળતો નથી. Connection limits queue ને અનંત વધતી અટકાવે છે.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: networking.istio.io/v1
kind: DestinationRule
metadata:
  name: payment
  namespace: shop
spec:
  host: payment
  trafficPolicy:
    connectionPool:
      tcp:
        maxConnections: 100
      http:
        http1MaxPendingRequests: 50
    outlierDetection:
      consecutive5xxErrors: 5
      interval: 10s
      baseEjectionTime: 30s
      maxEjectionPercent: 50`,
    },
    { type: 'h', text: { en: 'Example 5: Allow only the right caller', gu: 'ઉદાહરણ 5: ફક્ત સાચા caller ને છૂટ' } },
    {
      type: 'p',
      text: {
        en: 'First require mTLS in the namespace. Then allow only the `orders` service account to send `POST` requests to the payment service. Other callers are rejected.',
        gu: 'પહેલાં namespace માં mTLS ફરજિયાત કરો. પછી ફક્ત `orders` service account ને payment service પર `POST` request મોકલવા દો. બીજા callers નકારાય છે.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: security.istio.io/v1
kind: PeerAuthentication
metadata:
  name: default
  namespace: shop
spec:
  mtls:
    mode: STRICT
---
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata:
  name: payment-only-from-orders
  namespace: shop
spec:
  selector:
    matchLabels:
      app: payment
  action: ALLOW
  rules:
    - from:
        - source:
            principals:
              - cluster.local/ns/shop/sa/orders
      to:
        - operation:
            methods: ["POST"]`,
    },
    {
      type: 'tip',
      text: {
        en: 'A mesh protects traffic between services. Your application must still check what each **user** is allowed to do.',
        gu: 'Mesh services વચ્ચેના traffic ને સુરક્ષિત રાખે છે. દરેક **user** ને શું કરવાની છૂટ છે તે તમારી application એ હજી ચકાસવું પડે.',
      },
    },
  ],
  questions: [],
};
