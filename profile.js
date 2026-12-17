// Each pair contains the English copy followed by the Persian copy.
const profile = {
  services: [
    {
      name: ['APIs & integrations', 'ساخت و اتصال API'],
      title: ['You need a backend for a new feature.', 'قابلیت جدید محصول شما به بک‌اند نیاز دارد.'],
      body: [
        'I start with what the user needs to do. I define the requests, responses and failure cases with your team, then build REST endpoints in Node.js and TypeScript. I connect them to your relational database and any services the feature depends on.',
        'از کاری شروع می‌کنم که کاربر باید انجام بدهد. همراه تیم شما ورودی، خروجی و حالت‌های خطا را مشخص می‌کنم. سپس با Node.js و TypeScript مسیرهای REST را می‌سازم و به پایگاه دادهٔ رابطه‌ای و سرویس‌های موردنیاز وصل می‌کنم.',
      ],
      outcome: [
        'A working API with tests for successful and failed requests.',
        'یک API قابل استفاده، همراه با تست درخواست‌های موفق و ناموفق.',
      ],
      stack: ['Node.js', 'TypeScript', 'REST', 'SQL'],
      link: '#experience',
      cta: ['My production experience', 'تجربهٔ کاری من'],
    },
    {
      name: ['Debugging & monitoring', 'عیب‌یابی و پایش'],
      title: ['Something fails only in production.', 'مشکلی که فقط در محیط عملیاتی رخ می‌دهد.'],
      body: [
        'I trace a failing request through logs and service metrics, reproduce the issue and test the fix. At Part, I built OpenSearch and SigNoz dashboards to help the team investigate these failures. I also use Grafana to monitor services.',
        'مسیر درخواست ناموفق را در لاگ‌ها و شاخص‌های سرویس دنبال می‌کنم، خطا را بازسازی می‌کنم و راه‌حل را می‌آزمایم. در پارت برای بررسی این خطاها در OpenSearch و SigNoz داشبورد ساختم. برای پایش سرویس‌ها از Grafana هم استفاده می‌کنم.',
      ],
      outcome: [
        'A tested fix and a way to spot the same problem if it returns.',
        'رفع خطا همراه با تست و روشی برای تشخیص تکرار آن.',
      ],
      stack: ['OpenSearch', 'SigNoz', 'Grafana'],
      link: '#contact',
      cta: ['Describe the issue', 'شرح مشکل'],
    },
    {
      name: ['Refactoring & testing', 'بازآرایی و تست کد'],
      title: ['A change in one place breaks another.', 'تغییر یک بخش، بخش دیگری را خراب می‌کند.'],
      body: [
        'I capture the existing behavior in Mocha tests before changing the code. I’ve worked with layered, clean and service-based architectures, so I can follow your project’s conventions and separate tangled responsibilities in small, reviewable changes.',
        'قبل از تغییر، رفتار فعلی کد را با تست‌های Mocha ثبت می‌کنم. تجربهٔ کار با معماری لایه‌ای، Clean و سرویس‌محور کمک می‌کند ساختار پروژه را بشناسم و مسئولیت‌های درهم‌تنیده را در تغییرات کوچک و قابل بازبینی از هم جدا کنم.',
      ],
      outcome: [
        'Smaller changes backed by unit, API, functional and integration tests.',
        'تغییرات کوچک با پوشش تست‌های واحد، API، عملکردی و یکپارچه.',
      ],
      stack: ['JavaScript', 'TypeScript', 'Mocha', 'Git'],
      link: '#contact',
      cta: ['Discuss your codebase', 'گفت‌وگو دربارهٔ کد پروژه'],
    },
    {
      name: ['Delivery & CI/CD', 'انتشار و CI/CD'],
      title: [
        'Your team repeats the same release steps.',
        'تیم شما برای هر انتشار کارهای تکراری انجام می‌دهد.',
      ],
      body: [
        'I write and maintain GitLab CI/CD pipelines and Bash scripts for Linux deployments. In my team, I follow an issue from development through merge request review, merge and release. I also review other developers’ changes.',
        'برای انتشار سرویس‌ها روی لینوکس، فرایندهای GitLab CI/CD و اسکریپت‌های Bash را می‌نویسم و نگهداری می‌کنم. در تیم، کار را از ثبت مسئله و توسعه تا بازبینی کد، ادغام و انتشار دنبال می‌کنم و تغییرات هم‌تیمی‌ها را هم بررسی می‌کنم.',
      ],
      outcome: [
        'A repeatable deployment process that your team can review in Git.',
        'فرایند انتشار تکرارپذیر که تیمتان می‌تواند مراحلش را در Git بازبینی کند.',
      ],
      stack: ['GitLab CI/CD', 'Bash', 'Linux'],
      link: '#lab',
      cta: ['Try the release demo', 'دیدن دموی انتشار'],
    },
    {
      name: ['Web apps & prototypes', 'وب‌اپ و نمونهٔ اولیه'],
      title: [
        'You want to try the workflow before committing to it.',
        'می‌خواهید قبل از توسعه، مسیر کاربر را امتحان کنید.',
      ],
      body: [
        'I use AI coding agents to build interactive React and Next.js interfaces. I work through the screens and data together so you can try a sales pipeline, a checkout or a search flow before deciding what to build next.',
        'با کمک ایجنت‌های برنامه‌نویسی، رابط‌های تعاملی React و Next.js می‌سازم. صفحه‌ها و داده‌ها را کنار هم پیش می‌برم تا بتوانید فرایند فروش، ثبت سفارش یا جست‌وجو را امتحان کنید و برای ادامهٔ توسعه تصمیم بگیرید.',
      ],
      outcome: [
        'A working prototype your team can click through on desktop and mobile.',
        'نمونهٔ اولیه‌ای که اعضای تیمتان روی موبایل و دسکتاپ امتحان می‌کنند.',
      ],
      stack: ['React', 'Next.js', 'TypeScript'],
      link: '#work',
      cta: ['Explore my web apps', 'مشاهدهٔ وب‌اپ‌ها'],
    },
  ],
  learning: [
    {
      name: ['AI agents & language models', 'ایجنت‌ها و مدل‌های زبانی'],
      body: [
        'I build AI agent prototypes with Google Agent Development Kit (ADK), experimenting with tool/function calling, prompt engineering, system prompts, and agent workflows. I’ve connected different LLM providers through OpenAI-compatible APIs and explored embeddings, retrieval-augmented generation (RAG), and Model Context Protocol (MCP) — including projects like Agentic Research Intelligence Platform and NotebookAI on GitHub.',
        'با Google Agent Development Kit (ADK) ایجنت‌های هوش مصنوعی می‌سازم و فراخوانی ابزار (tool/function calling)، مهندسی پرامپت، دستورهای سیستمی و جریان‌های کاری ایجنت‌ها را پیاده‌سازی می‌کنم. مدل‌های چند ارائه‌دهندهٔ LLM را با APIهای سازگار با OpenAI متصل کرده‌ام و روی embeddings، بازیابی اطلاعات (RAG) و پروتکل MCP کار کرده‌ام — از جمله در پروژه‌های Agentic Research Intelligence Platform و NotebookAI در گیت‌هاب.',
      ],
    },
    {
      name: ['Go, databases & backend architecture', 'زبان Go، پایگاه داده و معماری'],
      body: [
        'I’ve taught myself Go to an intermediate level and build personal backend services with NestJS, Express.js, PostgreSQL, and Docker. I study SOLID principles, design patterns, and event-driven messaging (such as NestJS with NATS) to design cleaner, maintainable services.',
        'زبان Go را به‌صورت خودآموز تا سطح متوسط یاد گرفته‌ام و در پروژه‌های شخصی با NestJS، Express.js، PostgreSQL و Docker سرویس‌های بک‌اند می‌سازم. اصول SOLID، الگوهای طراحی و ارتباط رویدادمحور بین سرویس‌ها (مثل NestJS با NATS) را برای طراحی ساختار تمیزتر مطالعه و تمرین می‌کنم.',
      ],
    },
    {
      name: ['Distributed systems & autonomous workflows', 'سیستم‌های توزیع‌شده و خودکارسازی'],
      body: [
        'I explore how distributed services share state reliably across instances and how AI-assisted development workflows (like HelpDesk and open-factory on GitHub) can automate parts of planning, coding, and verification.',
        'روی نحوهٔ اشتراک مطمئن وضعیت بین سرویس‌های توزیع‌شده تمرکز دارم و جریان‌های توسعهٔ خودکار مبتنی بر هوش مصنوعی (مانند پروژه‌های HelpDesk و open-factory در گیت‌هاب) را برای تسریع طراحی، پیاده‌سازی و بررسی کد آزمایش می‌کنم.',
      ],
    },
  ],
}

const tools = [
    [
      'Node.js',
      'توسعهٔ سرویس‌های مرکز ثبت‌نام (RA) در چارچوب اختصاصی پارت',
      'Production RA services on a custom Node.js-based framework',
    ],
    [
      'TypeScript',
      'توسعه و نگهداری APIهای ثبت‌نام، احراز هویت و اتصال به CA',
      'Registration, verification, and CA-integrated REST APIs',
    ],
    [
      'Redis',
      'مدیریت نشست، اشتراک وضعیت بین سرورها و لایهٔ میانی پیش از ذخیره‌سازی',
      'Session management, load-balanced shared state, and pre-persistence staging',
    ],
    [
      'Mocha',
      'تست‌های واحد، API، عملکردی و یکپارچه برای جلوگیری از خطا',
      'Unit, API, functional, and integration testing',
    ],
    [
      'GitLab',
      'بازبینی کد (MR) و فرایند Issue → Dev → Review → Merge → Release',
      'Merge request reviews and Issue → Dev → Review → Merge → Release',
    ],
    [
      'SigNoz',
      'ساخت داشبورد و پایش عملکرد سرویس‌های عملیاتی',
      'Building dashboards for production observability',
    ],
    [
      'Bash',
      'اسکریپت‌های پایپ‌لاین GitLab CI/CD در محیط لینوکس',
      'GitLab CI/CD deployment scripts on Linux',
    ],
    [
      'OpenSearch',
      'تحلیل لاگ‌ها و ساخت داشبورد برای عیب‌یابی سرویس‌ها',
      'Log investigation and custom troubleshooting dashboards',
    ],
    ['Grafana', 'پایش وضعیت و سلامت سرویس‌های عملیاتی', 'Monitoring production service reliability'],
  ],
  extras = [
    ['Go', 'یادگیری خودآموز زبان Go تا سطح متوسط', 'Self-learned Go (intermediate)'],
    ['NestJS', 'ساخت سرویس‌های ماژولار و رویدادمحور', 'Modular and event-driven services'],
    ['Docker', 'اجرا و بسته‌بندی سرویس‌ها در کانتینر', 'Containerized development and services'],
    ['RAG', 'بازیابی اطلاعات و embeddings برای پاسخ‌گویی', 'Retrieval-augmented generation and embeddings'],
    ['Google ADK', 'ساخت ایجنت‌های هوش مصنوعی و فراخوانی ابزار', 'Building AI agents and tool calling'],
    ['MCP', 'اتصال مدل‌های زبانی به ابزارهای بیرونی', 'Connecting LLMs to external tools'],
    ['SOLID', 'اصول طراحی، الگوها و معماری تمیز', 'SOLID principles and design patterns'],
    ['PostgreSQL', 'طراحی و تمرین با پایگاه دادهٔ رابطه‌ای', 'Relational database modeling'],
    ['Express', 'تمرین ساخت REST API در Node.js', 'REST API development in Node.js'],
  ]
