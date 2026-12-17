// برای افزودن نمونه، یک مورد را کپی کنید و id یکتا بدهید. راهنما در README.md است.
// اولین عکس جلد است. اگر عکس ندارید، کل فیلد images را حذف کنید.
const projects = [
  {
    id: 'nimbus',
    repo: 'Nimbus-crm',
    title: 'Nimbus CRM',
    category: {fa:'مدیریت مشتریان', en:'Customer management'},
    summary: {
      fa:'معماری بک‌اند و داشبورد مدیریت مشتریان با پیگیری ۷ مرحلهٔ فروش، سوابق مشتری و گزارش‌گیری درآمد.',
      en:'Full-stack CRM with structured customer records, a 7-stage deal pipeline, and revenue analytics.'
    },
    details: {
      fa:'مدل‌سازی داده‌های مشتری، فرصت‌های فروش و تاریخچهٔ تعاملات با TypeScript و Next.js. کارشناس فروش سوابق مشتری را در پنل کناری می‌بیند و فرصت‌ها را بین هفت مرحلهٔ فروش جابه‌جا می‌کند.',
      en:'Built with TypeScript and Next.js around typed customer, deal, and activity models. Sales reps inspect customer history in a side panel, move opportunities across seven pipeline stages, and track lead distribution and revenue trends.'
    },
    stack: ['TypeScript','Next.js','React','Tailwind CSS'],
    color: '#8d86ef', mobile: 'nimbus13.webp',
    images: [
      ['nimbus1.webp','داشبورد فروش','Sales overview'],
      ['nimbus4.webp','مراحل فروش','Deal pipeline'],
      ['nimbus3.webp','پروندهٔ مشتری','Customer record'],
      ['nimbus10.webp','گزارش‌ها','Reports'],
      ['nimbus16.webp','نمای روشن','Light theme'],
      ['nimbus13.webp','سوابق فعالیت در موبایل','Mobile activity log']
    ]
  },
  {
    id: 'nova',
    repo: 'Novacommerce',
    title: 'NovaCommerce',
    category: {fa:'فروشگاه آنلاین', en:'E-commerce'},
    summary: {
      fa:'فروشگاه آنلاین با اعتبارسنجی کد تخفیف و ثبت سفارش سمت سرور روی Prisma و SQLite به همراه پنل فروش.',
      en:'E-commerce platform with server-side coupon validation, persistent order workflows in Prisma/SQLite, and sales analytics.'
    },
    details: {
      fa:'مدیریت سبد خرید با Zustand و ثبت سفارش با بررسی سمت سرور روی Prisma و SQLite (اعتبارسنجی کد تخفیف و ذخیرهٔ سفارش؛ بخش پرداخت شبیه‌سازی شده است). پنل مدیریت وضعیت سفارش‌ها و پرفروش‌ترین کالاها را گزارش می‌دهد.',
      en:'Combines Zustand client state with server-side order endpoints backed by Prisma and SQLite. At checkout, the server validates coupon codes and persists orders (payment is simulated), while the admin view aggregates order status and top-selling items.'
    },
    stack: ['Next.js','TypeScript','Prisma','SQLite','Zustand'],
    color: '#efac45', mobile: 'nova30.webp',
    images: [
      ['nova1.webp','ویترین فروشگاه','Storefront'],
      ['nova6.webp','فیلتر محصولات','Catalog filters'],
      ['nova8.webp','جزئیات و انتخاب مدل','Product variants'],
      ['nova18.webp','مرور سفارش','Order review'],
      ['nova19.webp','گزارش فروش','Sales analytics'],
      ['nova30.webp','ویترین در موبایل','Mobile storefront']
    ]
  },
  {
    id: 'directory',
    repo: 'business-directory-platform',
    title: {fa:'راهنمای کسب‌وکارها', en:'Business Directory'},
    category: {fa:'وب‌اپلیکیشن فارسی', en:'Persian web app'},
    summary: {
      fa:'پلتفرم جست‌وجوی کسب‌وکارها با کوئری‌های فیلترشده، کنترل دسترسی مبتنی بر نقش و پنل مدیریت با Prisma.',
      en:'RTL directory platform featuring filtered city/category queries, role-based access control, and a Prisma-backed admin console.'
    },
    details: {
      fa:'ساخته‌شده با Next.js، TypeScript، Prisma و SQLite برای جست‌وجوی کسب‌وکارها بر اساس شهر و صنف. مدیران با کنترل دسترسی مبتنی بر نقش (RBAC) دسته‌بندی‌ها و اطلاعات تماس کسب‌وکارها را مدیریت می‌کنند.',
      en:'Built with Next.js, TypeScript, Prisma, and SQLite. Visitors filter listings by city and category, while administrators manage categories and business records through role-based access controls.'
    },
    stack: ['Next.js','TypeScript','Prisma','SQLite','Tailwind CSS'],
    color: '#59b6d6', mobile: 'directory10.webp',
    images: [
      ['directory14.webp','جست‌وجوی فارسی','Persian search'],
      ['directory2.webp','نتایج جست‌وجو','Search results'],
      ['directory4.webp','صفحهٔ کسب‌وکار','Business profile'],
      ['directory6.webp','داشبورد مدیر','Admin dashboard'],
      ['directory7.webp','مدیریت کسب‌وکارها','Listing management'],
      ['directory10.webp','جست‌وجو در موبایل','Mobile search']
    ]
  },
  {
    id:'taskflow', repo:'HelpDesk', title:'TaskFlow',
    illustration:'taskflow.svg',
    category:{fa:'بک‌اند و مدیریت پروژه',en:'Backend & Project management'},
    summary:{fa:'API مبتنی بر NestJS، PostgreSQL، Redis و Prisma با کنترل دسترسی مبتنی بر نقش و تاریخچهٔ رویدادها.',en:'NestJS, PostgreSQL, Redis, and Prisma backend with role-based access control, task workflows, and activity logs.'},
    details:{fa:'معماری ماژولار NestJS متصل به PostgreSQL (با Prisma) و Redis که به کلاینت React سرویس می‌دهد؛ شامل مدیریت نقش‌های کاربری، اولویت‌بندی وظایف، مهلت تحویل و ثبت تاریخچهٔ تغییرات.',en:'A modular NestJS API backed by PostgreSQL (Prisma) and Redis serving a React client. Implements role-based permissions, task assignment, priorities, due dates, and persistent activity threads.'},
    stack:['NestJS','PostgreSQL','Redis','Prisma','React']
  },
  {
    id:'notebook', repo:'notebookAI', title:'NotebookAI',
    illustration:'notebook.svg',
    category:{fa:'هوش مصنوعی و RAG',en:'AI & RAG'},
    summary:{fa:'دفترچهٔ پژوهش دوزبانه با پایپ‌لاین RAG برای پرسش از اسناد، ارجاع دقیق به منبع و تولید یادداشت.',en:'Bilingual research notebook using a RAG pipeline for document Q&A, source-grounded citations, and note synthesis.'},
    details:{fa:'کاربر فایل یا نشانی وب را به دفترچه اضافه می‌کند و سیستم با بازیابی اطلاعات مبتنی بر RAG پاسخ‌ها را همراه با ارجاع به متن اصلی و در رابط سه‌ستونه تولید می‌کند.',en:'Ingests documents and web URLs into notebooks, retrieving relevant context via a RAG pipeline to generate grounded answers with inline source citations.'},
    stack:['Next.js','TypeScript','Prisma','RAG']
  },
  {
    id: 'nestjs-nats',
    repo: 'nestjs-nats-example',
    title: 'NestJS NATS Microservices',
    category: {fa:'میکروسرویس و صف پیام', en:'Backend & Microservices'},
    summary: {
      fa:'معماری میکروسرویس با NestJS و NATS شامل API Gateway و سرویس‌های مجزای کاربران و پرداخت در Docker.',
      en:'Event-driven NestJS microservices architecture using NATS messaging, an HTTP API gateway, and Docker Compose.'
    },
    details: {
      fa:'جداسازی سرویس‌ها به سه بخش http-api-gateway، users-microservice و payments-microservice با ارتباط ناهمزمان از طریق NATS و اجرای یکپارچه با Docker Compose.',
      en:'Separates concerns into an HTTP API gateway (http-api-gateway) and isolated users-microservice and payments-microservice workers communicating over NATS, orchestrated with Docker Compose.'
    },
    stack: ['NestJS','NATS','TypeScript','Docker']
  },
  {
    id: 'agentic-research',
    repo: 'Agentic-Research-Intelligence-Platform',
    title: 'Agentic Research Platform',
    category: {fa:'پلتفرم ایجنت و بک‌اند', en:'AI Agents & Backend'},
    summary: {
      fa:'پلتفرم پژوهش مبتنی بر ایجنت‌های هوش مصنوعی با TypeScript، Prisma، mini-services و استقرار Docker/Nginx/Caddy.',
      en:'Agentic research intelligence platform built with TypeScript, Prisma, mini-services, and containerized Nginx/Caddy deployment.'
    },
    details: {
      fa:'ترکیب سرویس‌های کوچک (mini-services)، لایهٔ داده با Prisma و پیکربندی کامل استقرار شامل Dockerfile، docker-compose، Caddyfile و nginx.conf برای اجرای پایدار جریان‌های پژوهشی.',
      en:'Combines modular mini-services, a Prisma persistence layer, and production-ready container orchestration (Dockerfile, docker-compose, Caddy, and Nginx) to run multi-step agentic research workflows.'
    },
    stack: ['TypeScript','Next.js','Prisma','Docker','Nginx']
  },
  {
    id: 'go-todo-cli',
    repo: 'go-todo-cli',
    title: 'Go Todo CLI',
    category: {fa:'ابزار خط فرمان با Go', en:'Go CLI'},
    summary: {
      fa:'ابزار خط فرمان سبک به زبان Go با ساختار ماژولار برای مدیریت وظایف و ذخیره‌سازی محلی در JSON.',
      en:'Lightweight, modular command-line task manager written in Go with structured command parsing and JSON persistence.'
    },
    details: {
      fa:'پیاده‌سازی تفکیک‌شده در فایل‌های main.go، command.go، todo.go و storage.go همراه با Makefile برای کامپایل و مدیریت وظایف از طریق ترمینال.',
      en:'Structured across command parsing, domain logic, and storage layers (main.go, command.go, todo.go, storage.go) with a Makefile and local JSON persistence.'
    },
    stack: ['Go','CLI','JSON']
  }
]
