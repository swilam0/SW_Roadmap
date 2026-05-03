const PHASES = [
  {
    id:1, name:"Programming Foundations", days:14, color:"#00ff88",
    focus:"Core programming concepts, TypeScript, Git — the absolute base every developer needs",
    deliverable:"Build a CLI task manager app in TypeScript with full CRUD, pushed to GitHub",
    tasks:[
      {name:"How computers work — CPU, memory, storage, OS basics",tech:"Computer Science",hours:3,type:"theory",critical:false,deliverable:"Can explain what happens when you run a program"},
      {name:"Command line essentials — navigate, create, move, delete files",tech:"Bash / Terminal",hours:4,type:"practical",critical:true,deliverable:"Comfortable doing all file operations without a GUI"},
      {name:"Git & GitHub — init, add, commit, push, pull, branch, merge",tech:"Git",hours:6,type:"practical",critical:true,deliverable:"Project on GitHub with 10+ meaningful commits and branching"},
      {name:"Programming fundamentals — variables, types, conditions, loops",tech:"TypeScript",hours:6,type:"theory+practical",critical:true,deliverable:"Solve 20 beginner exercises on Codewars in TypeScript"},
      {name:"Functions — parameters, return values, arrow functions, callbacks",tech:"TypeScript",hours:5,type:"practical",critical:true,deliverable:"10 reusable utility functions written and tested manually"},
      {name:"Arrays & Objects — CRUD, spread, destructuring, iteration methods",tech:"TypeScript",hours:6,type:"practical",critical:true,deliverable:"Transform a raw data array using map, filter, reduce — no loops"},
      {name:"Object-Oriented Programming — classes, inheritance, interfaces",tech:"TypeScript",hours:6,type:"theory+practical",critical:true,deliverable:"Model a library system with Book, User, Library classes"},
      {name:"Error handling — try/catch, custom errors, defensive coding",tech:"TypeScript",hours:3,type:"practical",critical:false,deliverable:"All functions handle edge cases with proper error messages"},
      {name:"Async JavaScript — callbacks, Promises, async/await",tech:"TypeScript",hours:6,type:"theory+practical",critical:true,deliverable:"Fetch data from a public API and display it in terminal"},
      {name:"Modules — import/export, npm, package.json, node_modules",tech:"Node.js · npm",hours:4,type:"practical",critical:true,deliverable:"Project split into multiple files with proper imports"},
      {name:"CAPSTONE: CLI Task Manager App",tech:"TypeScript · Node.js",hours:8,type:"practical",critical:true,deliverable:"Full CLI app: add/list/complete/delete tasks, data saved to JSON file"},
    ]
  },
  {
    id:2, name:"Web & Frontend Basics", days:14, color:"#4488ff",
    focus:"How the web works, HTML, CSS, then React — the visual layer every fullstack dev needs",
    deliverable:"Build a responsive personal portfolio site in React with 3 pages",
    tasks:[
      {name:"How the web works — HTTP, DNS, browsers, request/response cycle",tech:"Web Concepts",hours:4,type:"theory",critical:true,deliverable:"Can explain what happens when you type a URL and press Enter"},
      {name:"HTML — semantic elements, forms, inputs, accessibility basics",tech:"HTML5",hours:5,type:"practical",critical:true,deliverable:"Build a structured CV page with semantic HTML only"},
      {name:"CSS — box model, flexbox, grid, positioning, responsive design",tech:"CSS3",hours:8,type:"practical",critical:true,deliverable:"Style the CV page — fully responsive on mobile and desktop"},
      {name:"Tailwind CSS — utility classes, responsive prefixes, dark mode",tech:"Tailwind CSS",hours:5,type:"practical",critical:true,deliverable:"Rebuild the CV page using only Tailwind — no custom CSS"},
      {name:"React fundamentals — JSX, components, props, state, hooks",tech:"React",hours:8,type:"theory+practical",critical:true,deliverable:"Build 5 isolated components: Button, Card, Modal, Form, Navbar"},
      {name:"React hooks deep — useState, useEffect, useRef, useMemo, useCallback",tech:"React",hours:6,type:"practical",critical:true,deliverable:"Counter, timer, and debounced search built with correct hooks"},
      {name:"React Router — pages, navigation, URL params, nested routes",tech:"React Router v6",hours:4,type:"practical",critical:true,deliverable:"Multi-page app with Home, About, Projects pages and navigation"},
      {name:"Fetching data in React — useEffect + fetch, loading and error states",tech:"React",hours:4,type:"practical",critical:false,deliverable:"Page that fetches and displays GitHub repos from public API"},
      {name:"Forms in React — controlled inputs, validation, submission",tech:"React · React Hook Form",hours:4,type:"practical",critical:false,deliverable:"Contact form with validation: required, email format, min length"},
      {name:"CAPSTONE: Personal Portfolio in React",tech:"React · Tailwind · Router",hours:8,type:"practical",critical:true,deliverable:"Portfolio site: Home, Projects, Contact — responsive, deployed on Vercel"},
    ]
  },
  {
    id:3, name:"Backend & APIs", days:16, color:"#ffaa00",
    focus:"Node.js, NestJS, REST APIs, PostgreSQL — how servers and databases work",
    deliverable:"Build a full REST API for a blog system with auth, CRUD, and a real database",
    tasks:[
      {name:"How servers work — ports, protocols, HTTP methods, status codes",tech:"HTTP · REST",hours:3,type:"theory",critical:true,deliverable:"Can explain GET vs POST vs PUT vs DELETE with correct status codes"},
      {name:"Node.js fundamentals — runtime, event loop, built-in modules",tech:"Node.js",hours:4,type:"theory+practical",critical:false,deliverable:"Simple HTTP server in plain Node.js — no framework"},
      {name:"NestJS fundamentals — modules, controllers, services, DI",tech:"NestJS",hours:6,type:"theory+practical",critical:true,deliverable:"NestJS project with 2 modules (users, posts) and CRUD endpoints"},
      {name:"TypeScript in NestJS — decorators, DTOs, validation pipes",tech:"NestJS · class-validator",hours:5,type:"practical",critical:true,deliverable:"All request bodies validated with DTOs — bad input returns 400"},
      {name:"PostgreSQL — databases, tables, data types, queries",tech:"PostgreSQL",hours:6,type:"theory+practical",critical:true,deliverable:"Design and query a schema with users, posts, comments tables"},
      {name:"TypeORM — entities, relations, migrations, repository pattern",tech:"TypeORM · NestJS",hours:6,type:"practical",critical:true,deliverable:"All DB operations through TypeORM — no raw SQL"},
      {name:"REST API design — resource naming, pagination, filtering, sorting",tech:"REST",hours:4,type:"theory+practical",critical:true,deliverable:"GET /posts?page=2&limit=10&sort=createdAt returns correct data"},
      {name:"Authentication — JWT, hashing passwords, access + refresh tokens",tech:"JWT · bcrypt · NestJS",hours:7,type:"practical",critical:true,deliverable:"Register, login, refresh token, logout endpoints working correctly"},
      {name:"Authorization — guards, roles, ownership checks",tech:"NestJS Guards",hours:4,type:"practical",critical:true,deliverable:"Only post author can edit or delete their own post"},
      {name:"Environment variables & config — .env, validation, secrets",tech:"NestJS Config",hours:2,type:"practical",critical:false,deliverable:"No hardcoded secrets — all config loaded from .env"},
      {name:"Error handling in NestJS — exception filters, global errors",tech:"NestJS",hours:3,type:"practical",critical:false,deliverable:"All errors return consistent JSON: {statusCode, message, error}"},
      {name:"File uploads — multipart forms, storing files, validating types",tech:"NestJS · Multer",hours:3,type:"practical",critical:false,deliverable:"Upload profile picture endpoint — only images, max 2MB"},
      {name:"API documentation — Swagger auto-generated from decorators",tech:"NestJS Swagger",hours:2,type:"practical",critical:false,deliverable:"All endpoints documented and testable on /api/docs"},
      {name:"CAPSTONE: Blog REST API",tech:"NestJS · PostgreSQL · JWT",hours:10,type:"practical",critical:true,deliverable:"Full blog API: auth, users, posts, comments, file upload, Swagger docs"},
    ]
  },
  {
    id:4, name:"Full Stack & Next.js", days:14, color:"#aa66ff",
    focus:"Connect frontend to backend, Next.js advanced features, real full-stack apps",
    deliverable:"Build a full-stack blog platform — Next.js frontend + NestJS backend + PostgreSQL",
    tasks:[
      {name:"Next.js fundamentals — App Router, file-based routing, layouts",tech:"Next.js 14",hours:5,type:"theory+practical",critical:true,deliverable:"Next.js app with nested layouts and multiple route segments"},
      {name:"Server Components vs Client Components — mental model",tech:"Next.js · React",hours:4,type:"theory+practical",critical:true,deliverable:"Each component in project tagged correctly as server or client"},
      {name:"SSR, SSG, ISR — when and why to use each",tech:"Next.js",hours:4,type:"theory+practical",critical:true,deliverable:"3 pages: static homepage, SSR dashboard, ISR blog posts"},
      {name:"Server Actions — mutations without separate API routes",tech:"Next.js 14",hours:4,type:"practical",critical:false,deliverable:"Create and delete post using Server Actions — no fetch needed"},
      {name:"State management with Zustand — store, actions, selectors",tech:"Zustand",hours:5,type:"practical",critical:true,deliverable:"Auth state, cart or notification state managed globally with Zustand"},
      {name:"Data fetching with TanStack Query — caching, mutations, optimistic UI",tech:"TanStack Query",hours:5,type:"practical",critical:true,deliverable:"All API calls use React Query — loading/error/success states handled"},
      {name:"Forms — React Hook Form + Zod validation",tech:"React Hook Form · Zod",hours:4,type:"practical",critical:true,deliverable:"Post creation form with schema validation on both client and server"},
      {name:"Image optimization, fonts, metadata — Next.js built-ins",tech:"Next.js",hours:3,type:"practical",critical:false,deliverable:"Lighthouse performance score > 85 on the homepage"},
      {name:"Authentication in Next.js — cookies, protected routes, middleware",tech:"Next.js · JWT",hours:5,type:"practical",critical:true,deliverable:"Redirect unauthenticated users to /login via Next.js middleware"},
      {name:"Real-time features — WebSockets with Socket.io",tech:"Socket.io · NestJS",hours:5,type:"practical",critical:false,deliverable:"Live notification bell — new comment appears without page refresh"},
      {name:"CAPSTONE: Full Stack Blog Platform",tech:"Next.js · NestJS · PostgreSQL",hours:12,type:"practical",critical:true,deliverable:"Live blog: auth, write/edit/delete posts, comments, image upload, real-time notifications"},
    ]
  },
  {
    id:5, name:"Testing", days:8, color:"#ff6644",
    focus:"Unit, integration, and E2E testing — write code you can trust and deploy with confidence",
    deliverable:"Add full test suite to the blog platform — 80%+ coverage + E2E critical flows",
    tasks:[
      {name:"Why testing matters — types of tests, testing pyramid",tech:"General",hours:2,type:"theory",critical:false,deliverable:"Written summary: when to use unit vs integration vs E2E tests"},
      {name:"Jest — setup, matchers, mocking, spying",tech:"Jest",hours:4,type:"practical",critical:true,deliverable:"10 unit tests on utility functions with mocked dependencies"},
      {name:"Testing NestJS services — mock repositories, isolate logic",tech:"Jest · NestJS",hours:5,type:"practical",critical:true,deliverable:"80%+ unit test coverage on all service files"},
      {name:"Integration testing — test the full request/response flow",tech:"Jest · Supertest",hours:5,type:"practical",critical:true,deliverable:"Auth endpoints tested end-to-end: register, login, refresh, protected routes"},
      {name:"React Testing Library — render, query, user events",tech:"RTL · Jest",hours:4,type:"practical",critical:true,deliverable:"All reusable components have unit tests — renders, click events, forms"},
      {name:"Playwright — E2E tests, page objects, test isolation",tech:"Playwright",hours:5,type:"practical",critical:true,deliverable:"5 E2E tests: signup, login, create post, comment, logout"},
      {name:"Testing in CI — run tests automatically on every PR",tech:"GitHub Actions",hours:3,type:"practical",critical:true,deliverable:"GitHub Actions workflow: lint + test before any merge is allowed"},
      {name:"CAPSTONE: Full test suite for blog platform",tech:"Jest · RTL · Playwright",hours:8,type:"practical",critical:true,deliverable:"Blog platform: 80% unit+integration coverage, 5 E2E flows passing in CI"},
    ]
  },
  {
    id:6, name:"Docker & Deployment", days:10, color:"#00ff88",
    focus:"Docker, CI/CD with GitHub Actions, deploy to AWS — make your apps live in production",
    deliverable:"Blog platform fully deployed on AWS EC2 with automated CI/CD pipeline",
    tasks:[
      {name:"Docker fundamentals — images, containers, Dockerfile, layers",tech:"Docker",hours:4,type:"theory+practical",critical:true,deliverable:"Dockerfile for NestJS app — runs identically on any machine"},
      {name:"Multi-stage Docker builds — smaller production images",tech:"Docker",hours:3,type:"practical",critical:false,deliverable:"NestJS image size reduced from 800MB to under 150MB"},
      {name:"Docker Compose — multi-container apps, networking, volumes",tech:"Docker Compose",hours:4,type:"practical",critical:true,deliverable:"docker compose up starts: NestJS + PostgreSQL + Redis together"},
      {name:"AWS fundamentals — IAM, EC2, VPC, Security Groups",tech:"AWS",hours:5,type:"theory+practical",critical:true,deliverable:"EC2 instance running, SSH access configured, SG allows only 443 and 22"},
      {name:"AWS S3 — file storage, bucket policies, pre-signed URLs",tech:"AWS S3",hours:4,type:"practical",critical:true,deliverable:"Blog images uploaded to S3, served via public URL"},
      {name:"AWS RDS — managed PostgreSQL, connect from EC2",tech:"AWS RDS",hours:3,type:"practical",critical:true,deliverable:"RDS PostgreSQL in private subnet, NestJS connects via env variable"},
      {name:"Domain + HTTPS — Route 53, ACM certificate, NGINX reverse proxy",tech:"AWS · NGINX",hours:4,type:"practical",critical:false,deliverable:"Blog accessible at https://yourdomain.com with valid SSL"},
      {name:"GitHub Actions — build, test, deploy pipeline",tech:"GitHub Actions",hours:5,type:"practical",critical:true,deliverable:"Push to main → tests run → Docker image built → deployed to EC2"},
      {name:"Environment secrets in CI — GitHub Secrets, .env in production",tech:"GitHub Actions · AWS",hours:2,type:"practical",critical:false,deliverable:"Zero hardcoded secrets in code or CI config"},
      {name:"CAPSTONE: Full deploy of blog platform to AWS",tech:"AWS · Docker · GitHub Actions",hours:8,type:"practical",critical:true,deliverable:"Blog live on AWS: EC2 + RDS + S3 + domain + HTTPS + auto-deploy on push"},
    ]
  },
  {
    id:7, name:"Advanced Backend & System Design", days:16, color:"#aa66ff",
    focus:"Redis, message queues, microservices patterns, scalability — think like a senior engineer",
    deliverable:"Design and implement a scalable notification microservice with Redis + Kafka",
    tasks:[
      {name:"Caching concepts — why, when, cache invalidation strategies",tech:"General",hours:3,type:"theory",critical:false,deliverable:"Written doc: cache-aside vs write-through vs write-behind"},
      {name:"Redis — data structures, TTL, persistence, clustering",tech:"Redis",hours:5,type:"theory+practical",critical:true,deliverable:"5 practical examples: string, list, set, sorted set, hash"},
      {name:"Redis in NestJS — caching responses, session storage, rate limiting",tech:"Redis · NestJS",hours:5,type:"practical",critical:true,deliverable:"API responses cached in Redis, rate limiter 100 req/min per user"},
      {name:"Background jobs — queues, workers, retries, dead letter",tech:"BullMQ · Redis",hours:5,type:"practical",critical:true,deliverable:"Email queue: API enqueues job, worker sends email asynchronously"},
      {name:"Message queues theory — event-driven architecture, guarantees",tech:"General",hours:3,type:"theory",critical:false,deliverable:"Diagram showing sync vs async communication and tradeoffs"},
      {name:"Apache Kafka — topics, partitions, consumer groups, offsets",tech:"Kafka",hours:6,type:"theory+practical",critical:true,deliverable:"Kafka locally: producer sends events, 2 consumers process independently"},
      {name:"Kafka in NestJS — producers, consumers, microservice transport",tech:"Kafka · NestJS",hours:5,type:"practical",critical:true,deliverable:"User registered event → notification-service consumes → sends email"},
      {name:"Microservices patterns — decomposition, API gateway, service mesh",tech:"Architecture",hours:4,type:"theory",critical:true,deliverable:"Architecture diagram: monolith split into 3 services with boundaries"},
      {name:"Database optimization — indexes, explain analyze, N+1 problem",tech:"PostgreSQL",hours:4,type:"practical",critical:true,deliverable:"Slow query identified with EXPLAIN ANALYZE, fixed with index"},
      {name:"Distributed tracing — OpenTelemetry, trace across services",tech:"OpenTelemetry",hours:4,type:"practical",critical:false,deliverable:"Request traced across 2 services — visible in Jaeger UI"},
      {name:"API versioning, deprecation, backward compatibility",tech:"NestJS · REST",hours:2,type:"theory+practical",critical:false,deliverable:"v1 and v2 of an endpoint coexist without breaking old clients"},
      {name:"Security hardening — CORS, helmet, SQL injection, XSS, rate limiting",tech:"NestJS · Security",hours:4,type:"practical",critical:true,deliverable:"Security audit checklist completed on blog API"},
      {name:"CAPSTONE: Notification microservice",tech:"NestJS · Kafka · Redis · BullMQ",hours:10,type:"practical",critical:true,deliverable:"Standalone notification service: Kafka consumer + email/push queue + Redis dedup"},
    ]
  },
  {
    id:8, name:"Kubernetes & Senior Capstone", days:14, color:"#ff4466",
    focus:"Kubernetes, production-grade architecture, monitoring — the final step to senior level",
    deliverable:"Production app on K8s with monitoring, auto-scaling, full CI/CD, and documentation",
    tasks:[
      {name:"Kubernetes fundamentals — pods, nodes, control plane, kubectl",tech:"Kubernetes",hours:5,type:"theory+practical",critical:true,deliverable:"Local K8s cluster (minikube/kind), deploy NestJS app with kubectl"},
      {name:"Deployments, Services, Ingress — expose apps properly",tech:"Kubernetes",hours:4,type:"practical",critical:true,deliverable:"NestJS app accessible via Ingress with NGINX ingress controller"},
      {name:"ConfigMaps & Secrets — inject env without hardcoding",tech:"Kubernetes",hours:2,type:"practical",critical:false,deliverable:"All env vars injected via K8s Secrets — nothing hardcoded"},
      {name:"Persistent Volumes — stateful apps in K8s",tech:"Kubernetes",hours:3,type:"practical",critical:false,deliverable:"PostgreSQL in K8s with PVC — data survives pod restarts"},
      {name:"Horizontal Pod Autoscaler — scale on CPU and memory",tech:"Kubernetes · HPA",hours:3,type:"practical",critical:true,deliverable:"HPA scales from 2 to 8 pods under load test with k6"},
      {name:"Helm — package manager for K8s, install community charts",tech:"Helm",hours:3,type:"practical",critical:false,deliverable:"Redis and PostgreSQL installed in K8s via Helm charts"},
      {name:"AWS EKS — managed K8s, node groups, IAM service accounts",tech:"AWS EKS",hours:6,type:"practical",critical:true,deliverable:"EKS cluster running, app deployed, accessible via AWS Load Balancer"},
      {name:"Monitoring — Prometheus + Grafana, scrape metrics, dashboards",tech:"Prometheus · Grafana",hours:5,type:"practical",critical:true,deliverable:"Grafana dashboard: request rate, p95 latency, error %, pod CPU"},
      {name:"Logging — centralized logs with CloudWatch or Loki",tech:"CloudWatch · NestJS",hours:3,type:"practical",critical:false,deliverable:"All app logs queryable in CloudWatch — filter by level and service"},
      {name:"Alerting — alert on error spikes, high latency, pod crashes",tech:"Prometheus Alertmanager",hours:3,type:"practical",critical:false,deliverable:"Alert fires and Slack message sent when error rate > 5%"},
      {name:"Full CI/CD to EKS — build, push ECR, deploy K8s manifest",tech:"GitHub Actions · EKS",hours:5,type:"practical",critical:true,deliverable:"Push to main → tests → Docker build → ECR push → K8s rolling deploy"},
      {name:"CAPSTONE: Production-grade app on EKS",tech:"Full stack",hours:14,type:"practical",critical:true,deliverable:"Live app on EKS: Next.js + NestJS + PostgreSQL + Redis + Kafka + K8s + CI/CD + monitoring"},
    ]
  }
];

const LS_KEY = 'fullstack_roadmap_v2';
let currentPhase = 1;
let state = {};

function loadState() {
  try {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      state = JSON.parse(saved);
      PHASES.forEach(p => { if (!state[p.id]) initPhaseState(p.id); });
    } else {
      PHASES.forEach(p => initPhaseState(p.id));
    }
  } catch(e) {
    PHASES.forEach(p => initPhaseState(p.id));
  }
}

function initPhaseState(phaseId) {
  const p = PHASES.find(x => x.id === phaseId);
  state[phaseId] = { todo: p.tasks.map((_,i) => i), inprogress: [], done: [] };
}

function saveState() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    const el = document.getElementById('saveIndicator');
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 1500);
  } catch(e) {}
}

function resetAll() {
  if (!confirm('Reset all progress? This cannot be undone.')) return;
  localStorage.removeItem(LS_KEY);
  PHASES.forEach(p => initPhaseState(p.id));
  render(); renderTabs(); updateStats();
}

function moveTask(phaseId, taskIdx, from, to) {
  state[phaseId][from] = state[phaseId][from].filter(i => i !== taskIdx);
  if (!state[phaseId][to].includes(taskIdx)) state[phaseId][to].push(taskIdx);
  saveState(); render(); renderTabs(); updateStats();
}

function updateStats() {
  let todo=0,prog=0,done=0,total=0;
  PHASES.forEach(p => {
    todo += state[p.id].todo.length;
    prog += state[p.id].inprogress.length;
    done += state[p.id].done.length;
    total += p.tasks.length;
  });
  document.getElementById('sTodo').textContent = todo;
  document.getElementById('sProgress').textContent = prog;
  document.getElementById('sDone').textContent = done;
  const pct = total > 0 ? Math.round((done/total)*100) : 0;
  document.getElementById('sPct').textContent = pct + '%';
  document.getElementById('opPct').textContent = pct + '%';
  document.getElementById('opFill').style.width = pct + '%';
}

function taskCard(phaseId, taskIdx, col) {
  const t = PHASES[phaseId-1].tasks[taskIdx];
  const typeTag = t.type.includes('practical') ? 'PRACTICAL' : 'THEORY';
  const typeClass = t.type.includes('practical') ? 'tag-practical' : 'tag-theory';
  let btns = '';
  if(col==='todo') btns=`<button class="move-btn start" onclick="moveTask(${phaseId},${taskIdx},'todo','inprogress')">→ start</button>`;
  if(col==='inprogress') btns=`<button class="move-btn done-btn" onclick="moveTask(${phaseId},${taskIdx},'inprogress','done')">✓ done</button><button class="move-btn" onclick="moveTask(${phaseId},${taskIdx},'inprogress','todo')">← back</button>`;
  if(col==='done') btns=`<button class="move-btn" onclick="moveTask(${phaseId},${taskIdx},'done','inprogress')">↩ reopen</button>`;
  return `<div class="task">
    <div class="task-tags">
      ${t.critical?'<span class="tag tag-critical">CRITICAL</span>':''}
      <span class="tag ${typeClass}">${typeTag}</span>
      <span class="tag tag-hours">${t.hours}h</span>
    </div>
    <div class="task-name">${t.name}</div>
    <div class="task-tech">${t.tech}</div>
    <div class="task-deliverable">↳ ${t.deliverable}</div>
    <div class="task-actions">${btns}</div>
  </div>`;
}

function colHTML(phaseId, col, label, cls) {
  const tasks = state[phaseId][col];
  return `<div class="${cls}">
    <div class="col-header">${label}<span class="col-count">${tasks.length}</span></div>
    <div class="col-body">
      ${tasks.length===0?'<div class="empty-col">empty</div>':tasks.map(i=>taskCard(phaseId,i,col)).join('')}
    </div>
  </div>`;
}

function render() {
  const ph = PHASES[currentPhase-1];
  const done = state[ph.id].done.length;
  const total = ph.tasks.length;
  const pct = total > 0 ? Math.round((done/total)*100) : 0;
  document.getElementById('phaseHeader').innerHTML = `
    <div class="phase-meta">
      <span class="phase-badge" style="background:${ph.color}">PHASE ${ph.id}</span>
      <span class="phase-title">${ph.name}</span>
      <span class="phase-days">${ph.days} days</span>
    </div>
    <div class="phase-focus">${ph.focus}</div>
    <div class="phase-deliverable">↳ ${ph.deliverable}</div>
    <div class="phase-bar"><div class="phase-fill" style="width:${pct}%;background:${ph.color}"></div></div>
    <div class="phase-pct-label">${pct}% · ${done}/${total} tasks done</div>
  `;
  document.getElementById('kanban').innerHTML =
    colHTML(ph.id,'todo','TODO','col-todo') +
    colHTML(ph.id,'inprogress','IN PROGRESS','col-inprogress') +
    colHTML(ph.id,'done','DONE','col-done');
}

function renderTabs() {
  document.getElementById('phaseTabs').innerHTML = PHASES.map(p => {
    const done = state[p.id].done.length;
    const total = p.tasks.length;
    const pct = Math.round((done/total)*100);
    const isActive = p.id === currentPhase;
    return `<button class="tab ${isActive?'active':''}"
      style="${isActive?`background:${p.color};border-color:${p.color}`:''}"
      onclick="selectPhase(${p.id})">P${p.id}·${p.name.split(' ').slice(0,2).join(' ')}<span class="tab-pct">${pct}%</span></button>`;
  }).join('');
}

function selectPhase(id) {
  currentPhase = id;
  renderTabs();
  render();
}

loadState();
renderTabs();
render();
updateStats();
