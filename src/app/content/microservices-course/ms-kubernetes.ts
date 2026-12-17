import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-kubernetes',
  title: { en: 'Kubernetes', gu: 'Kubernetes' },
  summary: { en: 'Run containers on many machines and keep them healthy automatically.', gu: 'ઘણા machines પર containers ચલાવો અને તેમને આપમેળે તંદુરસ્ત રાખો.' },
  difficulty: 'Hard',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Kubernetes** (also written K8s) is a system that runs containers on a group of machines called a **cluster**. You describe the result you want in a YAML file, and Kubernetes keeps working to make reality match it.',
        gu: '**Kubernetes** (K8s પણ લખાય છે) એ **cluster** કહેવાતા machines ના સમૂહ પર containers ચલાવતી system છે. તમે YAML file માં જોઈતું પરિણામ લખો છો, અને Kubernetes વાસ્તવિક સ્થિતિ તેવી જ રાખવા સતત કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'With dozens of containers, someone has to restart the crashed ones, add copies during heavy traffic, roll out new versions and connect services. Kubernetes does this without a person watching at night.',
        gu: 'ડઝનબંધ containers હોય ત્યારે crash થયેલાને restart કરવા, ભારે traffic માં copies વધારવી, નવા version મૂકવા અને services જોડવી પડે. Kubernetes આ કામ રાત્રે કોઈ જાગ્યા વગર કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A wedding caterer is told "keep 5 servers on the floor". If one goes home sick, another is sent. The host states the number and does not manage each person.',
        gu: 'લગ્નના caterer ને કહેવાય કે "floor પર 5 પીરસનારા રાખો". એક બીમાર થઈ ઘરે જાય તો બીજો મૂકાય છે. યજમાન ફક્ત સંખ્યા કહે છે, દરેક માણસને સંભાળતો નથી.',
      },
    },
    { type: 'h', text: { en: 'The main objects', gu: 'મુખ્ય objects' } },
    {
      type: 'table',
      head: [
        { en: 'Object', gu: 'Object' },
        { en: 'Job', gu: 'કામ' },
      ],
      rows: [
        [{ en: 'Pod', gu: 'Pod' }, { en: 'The smallest unit. Usually one container.', gu: 'સૌથી નાનો એકમ. સામાન્ય રીતે એક container.' }],
        [{ en: 'Deployment', gu: 'Deployment' }, { en: 'Keeps a number of identical Pods and updates them.', gu: 'એકસરખા Pods ની સંખ્યા જાળવે અને update કરે.' }],
        [{ en: 'Service', gu: 'Service' }, { en: 'One stable name and address for changing Pods.', gu: 'બદલાતા Pods માટે એક સ્થિર નામ અને address.' }],
        [{ en: 'ConfigMap / Secret', gu: 'ConfigMap / Secret' }, { en: 'Settings and sensitive values kept outside the image.', gu: 'Image ની બહાર રાખેલી settings અને સંવેદનશીલ values.' }],
        [{ en: 'Ingress / Gateway', gu: 'Ingress / Gateway' }, { en: 'Brings outside HTTP traffic into the cluster.', gu: 'બહારનો HTTP traffic cluster માં લાવે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'No resource **requests and limits**, so one service can starve the others.', gu: 'Resource **requests અને limits** ન આપવા, જેથી એક service બીજાને ભૂખ્યા રાખે.' },
        { en: 'A liveness probe that also checks the database. When the database is slow, every Pod gets restarted.', gu: 'Database પણ ચકાસતો liveness probe. Database ધીમું પડે ત્યારે બધા Pods restart થાય.' },
        { en: 'Believing a Secret is encrypted. By default it is only base64 encoded, so control who can read it.', gu: 'Secret encrypted છે એમ માનવું. Default રીતે તે ફક્ત base64 encoded છે, એટલે કોણ વાંચી શકે તે નિયંત્રિત કરો.' },
        { en: 'Using the `latest` image tag, so nobody knows which version is running.', gu: '`latest` image tag વાપરવો, જેથી કયું version ચાલે છે તે કોઈને ખબર ન રહે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A single Pod', gu: 'ઉદાહરણ 1: એક Pod' } },
    {
      type: 'p',
      text: {
        en: 'Good for learning. In real work you rarely create a Pod directly, because nobody brings it back if it is deleted.',
        gu: 'શીખવા માટે સારું. સાચા કામમાં ભાગ્યે જ સીધો Pod બનાવાય છે, કારણ કે તે delete થાય તો કોઈ પાછો લાવતું નથી.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: v1
kind: Pod
metadata:
  name: orders
  labels:
    app: orders
spec:
  containers:
    - name: api
      image: registry.example.com/orders-api:1.0
      ports:
        - containerPort: 8080`,
    },
    { type: 'h', text: { en: 'Example 2: A Deployment with three copies', gu: 'ઉદાહરણ 2: ત્રણ copies વાળું Deployment' } },
    {
      type: 'p',
      text: {
        en: 'The `selector` must match the labels in the template. The rolling update setting replaces Pods one at a time.',
        gu: '`selector` template ના labels સાથે મેળ ખાવો જોઈએ. Rolling update setting Pods ને એક પછી એક બદલે છે.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 3
  selector:
    matchLabels:
      app: orders
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1
  template:
    metadata:
      labels:
        app: orders
    spec:
      containers:
        - name: api
          image: registry.example.com/orders-api:1.0
          ports:
            - containerPort: 8080`,
    },
    {
      type: 'p',
      text: {
        en: 'Apply a file with `kubectl apply -f orders.yaml` and watch with `kubectl get pods -w`.',
        gu: '`kubectl apply -f orders.yaml` થી file apply કરો અને `kubectl get pods -w` થી નજર રાખો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A Service', gu: 'ઉદાહરણ 3: Service' } },
    {
      type: 'p',
      text: {
        en: 'Other services call `http://orders` and the traffic is shared among the ready Pods with the label `app: orders`.',
        gu: 'બીજી services `http://orders` call કરે છે અને traffic `app: orders` label વાળા ready Pods વચ્ચે વહેંચાય છે.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: v1
kind: Service
metadata:
  name: orders
spec:
  type: ClusterIP
  selector:
    app: orders
  ports:
    - port: 80
      targetPort: 8080`,
    },
    { type: 'h', text: { en: 'Example 4: ConfigMap and Secret', gu: 'ઉદાહરણ 4: ConfigMap અને Secret' } },
    {
      type: 'p',
      text: {
        en: 'Settings reach the container as environment variables. Never commit a file that holds a real secret value. The value below is only a placeholder.',
        gu: 'Settings container માં environment variables તરીકે પહોંચે છે. સાચી secret value વાળી file કદી commit ન કરો. નીચેની value ફક્ત placeholder છે.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: orders-config
data:
  Stock__BaseUrl: "http://stock"
  Logging__LogLevel__Default: "Information"
---
apiVersion: v1
kind: Secret
metadata:
  name: orders-secret
type: Opaque
stringData:
  ConnectionStrings__Orders: "<your-connection-string>"
---
apiVersion: v1
kind: Pod
metadata:
  name: orders-config-demo
spec:
  containers:
    - name: api
      image: registry.example.com/orders-api:1.0
      envFrom:
        - configMapRef:
            name: orders-config
        - secretRef:
            name: orders-secret`,
    },
    { type: 'h', text: { en: 'Example 5: Probes, limits and autoscaling', gu: 'ઉદાહરણ 5: Probes, limits અને autoscaling' } },
    {
      type: 'p',
      text: {
        en: 'A production-like setup. **Readiness** decides whether a Pod receives traffic. **Liveness** decides whether it must be restarted. The autoscaler adds Pods when CPU use is high and needs a metrics server in the cluster.',
        gu: 'Production જેવી ગોઠવણ. **Readiness** નક્કી કરે છે કે Pod ને traffic મળે કે નહીં. **Liveness** નક્કી કરે છે કે તેને restart કરવો કે નહીં. Autoscaler CPU વપરાશ વધે ત્યારે Pods ઉમેરે છે અને તેને cluster માં metrics server જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  selector:
    matchLabels:
      app: orders
  template:
    metadata:
      labels:
        app: orders
    spec:
      containers:
        - name: api
          image: registry.example.com/orders-api:1.1
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              memory: 256Mi
          readinessProbe:
            httpGet:
              path: /health/ready
              port: 8080
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /health/live
              port: 8080
            initialDelaySeconds: 10
            periodSeconds: 10
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: orders
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: orders
  minReplicas: 2
  maxReplicas: 8
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70`,
    },
    {
      type: 'tip',
      text: {
        en: 'For a small application with one or two services, a simple host or Docker Compose may be enough. Kubernetes is powerful but has a real learning and running cost.',
        gu: 'એક-બે services વાળી નાની application માટે સાદું host કે Docker Compose પૂરતું હોઈ શકે. Kubernetes શક્તિશાળી છે, પણ શીખવા અને ચલાવવાનો ખરો ખર્ચ છે.',
      },
    },
  ],
  questions: [],
};
