import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-eks',
  title: { en: 'Amazon EKS', gu: 'Amazon EKS' },
  summary: { en: 'Run Kubernetes on AWS with the control plane managed for you.', gu: 'AWS પર Kubernetes ચલાવો, જેમાં control plane તમારા માટે AWS સંભાળે.' },
  difficulty: 'Hard',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Amazon EKS** (Elastic Kubernetes Service) is managed **Kubernetes**. AWS runs the **control plane**, which is the brain that stores the desired state and schedules work. Your containers run on **nodes** in your own account. The same `kubectl` and YAML files work as on any other Kubernetes cluster.',
        gu: '**Amazon EKS** (Elastic Kubernetes Service) managed **Kubernetes** છે. AWS **control plane** ચલાવે છે, જે ઇચ્છિત સ્થિતિ સાચવતું અને કામ ગોઠવતું મગજ છે. તમારા containers તમારા account ના **nodes** પર ચાલે છે. બીજા કોઈ પણ Kubernetes cluster ની જેમ જ `kubectl` અને YAML files ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Building your own control plane means keeping several master servers, their database and certificates healthy. EKS does that across multiple Availability Zones. It also connects Kubernetes to AWS load balancers, IAM, storage and logs.',
        gu: 'પોતાનું control plane બનાવવું એટલે ઘણા master servers, તેમનું database અને certificates સ્વસ્થ રાખવા. EKS આ કામ અનેક Availability Zones માં કરે છે. તે Kubernetes ને AWS load balancers, IAM, storage અને logs સાથે પણ જોડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Running a transport company, you could also train and manage the control room that tells every truck where to go. With EKS the control room is staffed by AWS. The trucks and the goods are still your responsibility.',
        gu: 'Transport company ચલાવતાં દરેક truck ને ક્યાં જવું તે કહેતો control room પણ તમે ચલાવી શકો. EKS માં control room AWS સંભાળે છે. Trucks અને માલ હજી તમારી જવાબદારી છે.',
      },
    },
    { type: 'h', text: { en: 'Where do the containers run', gu: 'Containers ક્યાં ચાલે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Compute option', gu: 'Compute વિકલ્પ' },
        { en: 'Who manages the nodes', gu: 'Nodes કોણ સંભાળે' },
      ],
      rows: [
        [{ en: 'EKS Auto Mode', gu: 'EKS Auto Mode' }, { en: 'AWS creates, patches and removes them. There is an extra management fee.', gu: 'AWS તે બનાવે, patch કરે અને કાઢે છે. વધારાની management fee લાગે છે.' }],
        [{ en: 'Managed node groups', gu: 'Managed node groups' }, { en: 'EC2 machines in your account. AWS helps with updates, you start them.', gu: 'તમારા account ના EC2 machines. Updates માં AWS મદદ કરે, શરૂ તમે કરો.' }],
        [{ en: 'Self-managed nodes', gu: 'Self-managed nodes' }, { en: 'You do everything on the EC2 machines.', gu: 'EC2 machines પર બધું કામ તમે કરો.' }],
        [{ en: 'AWS Fargate', gu: 'AWS Fargate' }, { en: 'No nodes to manage. Each Pod gets its own isolated capacity. Some features are not available.', gu: 'કોઈ node સંભાળવાનો નથી. દરેક Pod ને અલગ capacity મળે. અમુક સુવિધાઓ નથી.' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'Use EKS when you have many services, need the Kubernetes ecosystem, or want the same tools on other clouds.', gu: 'ઘણી services હોય, Kubernetes ecosystem જોઈએ કે બીજા clouds પર પણ એ જ tools જોઈએ ત્યારે EKS વાપરો.' },
        { en: 'For one or two containers, Amazon ECS, App-style container services or Lambda are usually easier.', gu: 'એક-બે containers માટે સામાન્ય રીતે Amazon ECS, સાદી container services કે Lambda સહેલાં પડે.' },
        { en: 'Each Kubernetes version gets 14 months of standard support and then 12 months of extended support at extra cost. Plan upgrades.', gu: 'દરેક Kubernetes version ને 14 મહિના standard support અને પછી વધારાના ખર્ચે 12 મહિના extended support મળે છે. Upgrades ની યોજના બનાવો.' },
        { en: 'The cluster itself, the nodes, load balancers and NAT gateways all cost money, even when idle.', gu: 'Cluster, nodes, load balancers અને NAT gateways, બધાના idle હોય તો પણ પૈસા લાગે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting AWS access keys in a Kubernetes Secret. Give the Pod an IAM role instead.', gu: 'AWS access keys ને Kubernetes Secret માં મૂકવી. તેને બદલે Pod ને IAM role આપો.' },
        { en: 'Giving the node role wide permissions, which every Pod on that node may then be able to use.', gu: 'Node role ને વિશાળ permissions આપવી, જે તે node ના દરેક Pod વાપરી શકે.' },
        { en: 'Upgrading the control plane and forgetting the nodes and add-ons.', gu: 'Control plane upgrade કરી nodes અને add-ons ભૂલી જવા.' },
        { en: 'Leaving the cluster API endpoint open to every IP address.', gu: 'Cluster API endpoint દરેક IP address માટે ખુલ્લું રાખવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Describe a cluster in a file', gu: 'ઉદાહરણ 1: File માં cluster નું વર્ણન' } },
    {
      type: 'p',
      text: {
        en: '`eksctl` is a command line tool for EKS. A config file keeps the cluster repeatable. This one asks for two nodes and allows up to four.',
        gu: '`eksctl` એ EKS માટેનું command line tool છે. Config file થી cluster ફરી એ જ રીતે બની શકે છે. આ file બે nodes માંગે છે અને વધુમાં વધુ ચાર થવા દે છે.',
      },
    },
    {
      type: 'code',
      code: `# cluster.yaml
apiVersion: eksctl.io/v1alpha5
kind: ClusterConfig

metadata:
  name: shop
  region: ap-south-1

managedNodeGroups:
  - name: general
    instanceType: t3.medium
    desiredCapacity: 2
    minSize: 2
    maxSize: 4
    privateNetworking: true

addons:
  - name: eks-pod-identity-agent

# create:  eksctl create cluster -f cluster.yaml
# delete:  eksctl delete cluster -f cluster.yaml`,
    },
    { type: 'h', text: { en: 'Example 2: Connect kubectl', gu: 'ઉદાહરણ 2: kubectl ને જોડો' } },
    {
      type: 'p',
      text: {
        en: 'This writes the cluster address into your kubeconfig file. Your IAM identity must also be granted access inside the cluster, through **access entries**.',
        gu: 'આ cluster નું address તમારી kubeconfig file માં લખે છે. તમારી IAM identity ને **access entries** દ્વારા cluster ની અંદર પણ access આપવો પડે.',
      },
    },
    {
      type: 'code',
      code: `aws eks update-kubeconfig --region ap-south-1 --name shop

kubectl get nodes`,
      output: `NAME                                           STATUS   ROLES    AGE   VERSION
ip-10-0-1-23.ap-south-1.compute.internal       Ready    <none>   5m    v1.36.0-eks-0000000
ip-10-0-2-87.ap-south-1.compute.internal       Ready    <none>   5m    v1.36.0-eks-0000000`,
    },
    {
      type: 'p',
      text: {
        en: 'The output is a sample. Your names and version numbers will differ.',
        gu: 'Output માત્ર sample છે. તમારાં નામ અને version numbers અલગ હશે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Put your .NET image in ECR', gu: 'ઉદાહરણ 3: .NET image ને ECR માં મૂકો' } },
    {
      type: 'p',
      text: {
        en: 'Nodes pull images from a registry. **Amazon ECR** is the AWS one. The login command passes a short-lived token straight to Docker, so no password is saved in a script.',
        gu: 'Nodes images registry માંથી લે છે. **Amazon ECR** એ AWS ની registry છે. Login command ટૂંકા સમયનું token સીધું Docker ને આપે છે, એટલે script માં કોઈ password સાચવાતો નથી.',
      },
    },
    {
      type: 'code',
      code: `REGISTRY=111122223333.dkr.ecr.ap-south-1.amazonaws.com

aws ecr create-repository --repository-name shop/orders-api

aws ecr get-login-password --region ap-south-1 \\
  | docker login --username AWS --password-stdin $REGISTRY

docker build -t $REGISTRY/shop/orders-api:1.0 .
docker push $REGISTRY/shop/orders-api:1.0`,
    },
    { type: 'h', text: { en: 'Example 4: Give a Pod an AWS role', gu: 'ઉદાહરણ 4: Pod ને AWS role આપો' } },
    {
      type: 'p',
      text: {
        en: 'With **EKS Pod Identity** you link an IAM role to a Kubernetes service account. The AWS SDK inside the Pod picks up temporary credentials by itself. The role needs a trust policy for `pods.eks.amazonaws.com`, plus its own permission policy. It works on Linux EC2 nodes, not on Fargate, where you use IAM roles for service accounts instead.',
        gu: '**EKS Pod Identity** થી તમે IAM role ને Kubernetes service account સાથે જોડો છો. Pod ની અંદરનો AWS SDK જાતે temporary credentials મેળવી લે છે. Role ને `pods.eks.amazonaws.com` માટે trust policy અને પોતાની permission policy જોઈએ. તે Linux EC2 nodes પર ચાલે છે, Fargate પર નહીં, ત્યાં IAM roles for service accounts વાપરો.',
      },
    },
    {
      type: 'code',
      code: `# trust.json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "pods.eks.amazonaws.com" },
      "Action": ["sts:AssumeRole", "sts:TagSession"]
    }
  ]
}

# commands
aws iam create-role --role-name shop-orders-role \\
  --assume-role-policy-document file://trust.json

kubectl create serviceaccount orders

aws eks create-pod-identity-association \\
  --cluster-name shop --namespace default --service-account orders \\
  --role-arn arn:aws:iam::111122223333:role/shop-orders-role`,
    },
    { type: 'h', text: { en: 'Example 5: Deploy and expose the API', gu: 'ઉદાહરણ 5: API deploy કરી બહાર ખોલો' } },
    {
      type: 'p',
      text: {
        en: 'The Deployment uses the image from ECR and the service account with the role. The Ingress asks for an AWS Application Load Balancer. It needs the **AWS Load Balancer Controller** installed in the cluster, and a real site should also have HTTPS with a certificate.',
        gu: 'Deployment ECR ની image અને role વાળું service account વાપરે છે. Ingress AWS Application Load Balancer માંગે છે. તે માટે cluster માં **AWS Load Balancer Controller** install હોવો જોઈએ, અને ખરી site માં certificate સાથે HTTPS પણ હોવું જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 2
  selector:
    matchLabels:
      app: orders
  template:
    metadata:
      labels:
        app: orders
    spec:
      serviceAccountName: orders
      containers:
        - name: api
          image: 111122223333.dkr.ecr.ap-south-1.amazonaws.com/shop/orders-api:1.0
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              memory: 256Mi
---
apiVersion: v1
kind: Service
metadata:
  name: orders
spec:
  selector:
    app: orders
  ports:
    - port: 80
      targetPort: 8080
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: orders
  annotations:
    alb.ingress.kubernetes.io/scheme: internet-facing
    alb.ingress.kubernetes.io/target-type: ip
    alb.ingress.kubernetes.io/healthcheck-path: /health
spec:
  ingressClassName: alb
  rules:
    - http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: orders
                port:
                  number: 80`,
    },
    {
      type: 'tip',
      text: {
        en: 'When you finish practising, delete the Ingress first so that the load balancer is removed, and then delete the cluster.',
        gu: 'Practice પૂરી થાય ત્યારે પહેલાં Ingress delete કરો જેથી load balancer નીકળી જાય, અને પછી cluster delete કરો.',
      },
    },
  ],
  questions: [],
};
