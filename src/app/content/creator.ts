import { Text } from './models';

const site = 'https://cv-project-eosin-mu.vercel.app';

export const profile = {
  name: 'Jaimin Patel',
  role: { en: 'Senior .NET Full Stack Developer', gu: 'Senior .NET Full Stack Developer' },
  photo: 'about/about-1.jpg',
  place: { en: 'Ahmedabad, Gujarat. Available remotely.', gu: 'અમદાવાદ, ગુજરાત. Remote કામ માટે ઉપલબ્ધ.' },
  intro: {
    en: 'I build full-stack web applications end to end: architecture, APIs, database and UI. No loose handoffs. 3 years in, all of them shipping production .NET systems.',
    gu: 'હું full-stack web application શરૂઆતથી અંત સુધી બનાવું છું: architecture, API, database અને UI. કામ અધૂરું કે વેરવિખેર સોંપાતું નથી. 3 વર્ષનો અનુભવ, અને આ બધો સમય production .NET system બનાવવામાં.',
  },
  email: 'pateljaimin047@gmail.com',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jaiminpatel074/' },
    { label: 'GitHub', url: 'https://github.com/jaiminpatel047' },
    { label: 'Portfolio', url: site },
    { label: 'CV (PDF)', url: `${site}/document/Dot-Net-Core-Developer-Jaimin.pdf` },
  ],
};

export const story: Text[] = [
  {
    en: 'I studied Electrical Engineering, then trained in web development because software is where I wanted to build. My early years were front-end: HTML, CSS and JavaScript, picking up how interfaces actually work before I ever touched a back end.',
    gu: 'મેં Electrical Engineering ભણ્યું, પછી web development ની training લીધી, કારણ કે મારે software માં કંઈક બનાવવું હતું. શરૂઆતનાં વર્ષો front-end માં ગયાં: HTML, CSS અને JavaScript. Back-end ને અડતા પહેલાં interface ખરેખર કેવી રીતે કામ કરે છે તે શીખવા મળ્યું.',
  },
  {
    en: 'That foundation pulled me into full-stack work. Three years of ASP.NET Core, C#, SQL Server and Entity Framework, building systems people depend on daily: ERP platforms, insurance tools, e-commerce back ends and REST APIs used by mobile and web clients.',
    gu: 'એ પાયો મને full-stack કામ તરફ લઈ ગયો. ત્રણ વર્ષ ASP.NET Core, C#, SQL Server અને Entity Framework સાથે, લોકો રોજ જેના પર આધાર રાખે એવી system બનાવી: ERP platform, insurance tool, e-commerce back-end અને mobile તથા web માટે REST API.',
  },
  {
    en: 'What I care about is clean architecture. Not just code that works, but code that is readable, testable and maintainable six months later by someone who was not there when it was written. Repository pattern, LINQ optimisation and proper stored procedures are the details that keep systems healthy.',
    gu: 'મારા માટે clean architecture મહત્વનું છે. Code ફક્ત ચાલે એટલું પૂરતું નથી; છ મહિના પછી, લખતી વખતે હાજર ન હોય એવી વ્યક્તિ પણ તેને વાંચી, test કરી અને સુધારી શકવી જોઈએ. Repository pattern, LINQ optimisation અને યોગ્ય stored procedure જેવી વિગતો system ને તંદુરસ્ત રાખે છે.',
  },
  {
    en: 'Outside of work I write technical articles on Hashnode and C# Corner. It is how I process what I learn and give something back to the community that taught me.',
    gu: 'કામ સિવાય હું Hashnode અને C# Corner પર technical article લખું છું. આ રીતે શીખેલું પાકું થાય છે અને જે community પાસેથી શીખવા મળ્યું તેને કંઈક પાછું આપી શકાય છે.',
  },
  {
    en: 'I want to work on products where the back end really matters, where a bad query or a weak API design creates real problems. That is where I do my best work.',
    gu: 'મારે એવી product પર કામ કરવું છે જ્યાં back-end ખરેખર મહત્વનું હોય, જ્યાં ખરાબ query કે નબળી API design થી સાચી મુશ્કેલી થાય. ત્યાં જ મારું શ્રેષ્ઠ કામ બહાર આવે છે.',
  },
];

export const gallery = ['about/about-2.jpg', 'about/about-3.jpg', 'about/about-4.jpg'];

export const technologies = [
  { name: 'C#', icon: 'csharp' },
  { name: '.NET', icon: 'net' },
  { name: '.NET Core', icon: 'net-core' },
  { name: 'Angular', icon: 'angular' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'HTML5', icon: 'html' },
  { name: 'Sass', icon: 'sass' },
  { name: 'Bootstrap', icon: 'bootstrap' },
  { name: 'Tailwind', icon: 'tailwind' },
  { name: 'Material UI', icon: 'material-ui' },
  { name: 'PostgreSQL', icon: 'postgres-sql' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Azure', icon: 'azure' },
  { name: 'Git', icon: 'git' },
  { name: 'Visual Studio', icon: 'visual-studio' },
  { name: 'Postman', icon: 'postman' },
  { name: 'Swagger', icon: 'swagger' },
  { name: 'NuGet', icon: 'nuget' },
  { name: 'npm', icon: 'npm' },
  { name: 'Adobe Commerce', icon: 'adobe-commerce' },
];

export const experience = [
  {
    role: 'Senior .NET Developer',
    company: 'Unique IT Solutions',
    logo: 'about/company/unique.ico',
    period: { en: '2026 - Present', gu: '2026 - હાલ સુધી' },
    work: {
      en: 'Promoted to Senior after showing ownership across complex modules. Architected a multi-module ERP covering HR, payroll, inventory and procurement. Designed and delivered a central REST API platform used by web, mobile and third-party clients.',
      gu: 'Complex module ની જવાબદારી સારી રીતે સંભાળ્યા પછી Senior તરીકે promotion. HR, payroll, inventory અને procurement વાળી multi-module ERP નું architecture બનાવ્યું. Web, mobile અને third-party client માટે central REST API platform design કરીને તૈયાર કર્યું.',
    },
  },
  {
    role: 'Jr. Full Stack Developer',
    company: 'Prowerse Tech LLP',
    logo: 'about/company/prowerse.png',
    period: { en: '2025 - 2026', gu: '2025 - 2026' },
    work: {
      en: 'Built enterprise web apps using ASP.NET Core MVC and C# with clean architecture. Built RESTful APIs with EF Core, LINQ and the Repository Pattern. Managed SQL Server with complex stored procedures, triggers and index tuning.',
      gu: 'ASP.NET Core MVC અને C# વડે clean architecture સાથે enterprise web app બનાવી. EF Core, LINQ અને Repository Pattern થી RESTful API બનાવી. Complex stored procedure, trigger અને index tuning સાથે SQL Server સંભાળ્યું.',
    },
  },
  {
    role: 'Jr. Full Stack Developer',
    company: 'Aavitech Solutions',
    logo: 'about/company/aavitech.png',
    period: { en: '2023 - 2025', gu: '2023 - 2025' },
    work: {
      en: 'First professional role. Delivered full-stack apps for finance, e-commerce, healthcare and order processing. Connected RESTful APIs, built multilingual modules, and shipped secure login, CRUD and role-based access.',
      gu: 'પહેલી professional નોકરી. Finance, e-commerce, healthcare અને order processing માટે full-stack app બનાવી. RESTful API જોડી, multilingual module બનાવ્યા અને secure login, CRUD તથા role-based access તૈયાર કર્યા.',
    },
  },
  {
    role: 'Frontend Developer',
    company: 'Viha Digital Commerce',
    logo: 'about/company/viha.ico',
    period: { en: '2022 - 2023', gu: '2022 - 2023' },
    work: {
      en: 'Built and customised responsive Magento 2 themes from scratch using HTML5, CSS3, JavaScript, jQuery and LESS/SCSS.',
      gu: 'HTML5, CSS3, JavaScript, jQuery અને LESS/SCSS વડે responsive Magento 2 theme શરૂઆતથી બનાવી અને customise કરી.',
    },
  },
];

function project(title: string, image: number, page: string, en: string, gu: string) {
  return { title, image: `about/project-${image}.jpg`, url: `${site}/project-detail/${page}.html`, summary: { en, gu } };
}

export const projects = [
  project('ERP System', 1, 'erp-system', 'Multi-module enterprise resource planning platform.', 'ઘણા module વાળું enterprise resource planning platform.'),
  project('REST API Platform', 4, 'rest-api-platform', 'Central secure API used by web, mobile and third parties.', 'Web, mobile અને third party માટે central secure API.'),
  project('E-Commerce Platform', 3, 'e-commerce-platform', 'Full online store with cart, orders, Razorpay and JWT login.', 'Cart, order, Razorpay અને JWT login વાળો પૂરો online store.'),
  project('Fine Management App', 2, 'fine-management-app', 'Police department tool for traffic violations, payments and reports.', 'Traffic violation, payment અને report માટે police department નું tool.'),
  project('Hospital Appointment System', 5, 'hospital-appointment-system', '500+ daily bookings across 3 branches with Twilio SMS reminders.', '3 branch માં રોજ 500 થી વધુ booking, Twilio SMS reminder સાથે.'),
  project('Insurance System', 6, 'insurance-system', 'Pet insurance platform with renewal reminders and claim tracking.', 'Renewal reminder અને claim tracking વાળું pet insurance platform.'),
  project('Multi-Tenant CRM System', 7, 'multi-tenant-crm', 'CRM for many companies with leads, pipelines and Azure Functions automation.', 'Lead, pipeline અને Azure Functions automation વાળું ઘણી company માટેનું CRM.'),
  project('Inventory and Purchase Order System', 8, 'inventory-purchase-order', 'B2B purchase order flow with SignalR tracking and Stripe, ₹2Cr+ a month.', 'SignalR tracking અને Stripe વાળો B2B purchase order flow, દર મહિને ₹2Cr થી વધુ.'),
];

function article(image: number, title: string, url: string, source: 'Hashnode' | 'C# Corner') {
  return { image: `about/article/article-${image}.webp`, title, url, source };
}

const hashnode = 'https://jaimin047.hashnode.dev';
const corner = 'https://www.c-sharpcorner.com/article';

export const articles = [
  article(1, 'What is Repository Design Pattern, pros and cons', `${hashnode}/what-is-repository-design-pattern-pros-and-cons`, 'Hashnode'),
  article(2, 'Essential concepts to know before building an application', `${hashnode}/mastering-net-core-essential-concepts-you-need-to-know-before-building-an-application`, 'Hashnode'),
  article(3, 'SQL commands that every developer should know', `${hashnode}/sql-commands-that-every-developer-should-know`, 'Hashnode'),
  article(4, 'Creating dynamic dropdown lists in ASP.NET MVC using AJAX', `${corner}/creating-dynamic-dropdown-lists-in-asp-net-mvc-using-ajax/`, 'C# Corner'),
  article(5, 'User authentication with Forms Authentication in ASP.NET MVC', `${corner}/user-authentication-with-forms-authentication-in-asp-net-mvc/`, 'C# Corner'),
  article(6, 'Display a loading message inside a DataTable', `${corner}/display-loading-or-processing-message-inside-datatable/`, 'C# Corner'),
];
