export type ProjectCategory =
  | 'Web & Platforms'
  | 'AI & Research'
  | 'Developer Tools'
  | 'Mobile & Systems';
export type Project = {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  img?: string;
  liveUrl?: string;
  repoUrl?: string;
  packageUrl?: string;
  docsUrl?: string;
  status: 'Live site' | 'Source available' | 'npm package';
  overview: string;
  sections: { title: string; items: string[] }[];
  workflow: string[];
  note: string;
  commands?: string[];
  demoAccess?: {
    loginUrl: string;
    password: string;
    accounts: { role: string; phone: string; dashboardPath: string; description: string }[];
  };
};

// Descriptions come from the project READMEs, manifests, and implemented modules.
// A deployment link is not a claim that every optional integration is configured.
export const projects: Project[] = [
  {
    id: 1,
    slug: 'flash-delivery',
    title: 'Flash Delivery',
    category: 'Web & Platforms',
    description:
      'A delivery ecosystem connecting customers, businesses, and drivers through a web platform, mobile app, and Telegram bot.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Hono',
      'PostgreSQL',
      'Drizzle ORM',
      'Expo',
      'React Native',
      'Cloudinary',
      'Leaflet',
      'grammY',
      'Tailwind CSS',
    ],
    img: '/flash_delivery.png',
    liveUrl:
      'https://flash-go-delivery-production-d061e46f.up.railway.app/',
    repoUrl:
      'https://github.com/Eyobhailu24/Flash-Go-Delivery',
    status: 'Live site',
    // Intentionally public credentials for the owner's synthetic demo environment.
    demoAccess: {
      loginUrl: 'https://flash-go-delivery-production-d061e46f.up.railway.app/login',
      password: '12345678',
      accounts: [
        { role: 'Customer', phone: '+251911111111', dashboardPath: '/', description: 'Explore the storefront, cart, order history, and customer account.' },
        { role: 'Business', phone: '+251900000006', dashboardPath: '/business', description: 'Review business orders, menu categories, products, and account screens.' },
        { role: 'Driver', phone: '+251940404040', dashboardPath: '/delivery-man', description: 'See the driver dashboard, delivery offers, route map, and trip workflow.' },
        { role: 'Admin', phone: '+251900000005', dashboardPath: '/admin', description: 'Explore administration dashboards for users, businesses, drivers, and orders.' },
      ],
    },
    overview:
      'Flash Delivery brings ordering, business operations, and driver fulfillment into one connected product. I work across its Next.js website, Hono API, PostgreSQL data model, and Expo mobile application, with Telegram as another entry point into the service.',
    sections: [
      {
        title: 'Customer ordering',
        items: [
          'Browse business profiles, categories, and menu items with uploaded product imagery.',
          'Manage a cart, place orders, and track order progress through the fulfillment workflow.',
          'Support package delivery with pickup/drop-off locations and delivery instructions.',
        ],
      },
      {
        title: 'Dispatch and fulfillment',
        items: [
          'Capture driver locations and issue time-limited delivery offers with accept/reject actions.',
          'Manage assigned orders, start delivery trips, and confirm completion with a delivery code.',
          'Provide business, customer, driver, and administrator profiles with role-specific API access.',
        ],
      },
      {
        title: 'Payments and communication',
        items: [
          'Implement Telebirr checkout through Chapa, with server-side transaction verification and mobile return handling.',
          'Deliver in-app notifications and mobile push notifications through a background worker.',
          'Offer Telegram conversations and translation support alongside the website and mobile app.',
        ],
      },
      {
        title: 'Web and mobile engineering',
        items: [
          'Build the web interface with Next.js, Tailwind CSS, shadcn/ui, maps, and installable-web-app support.',
          'Build mobile flows with Expo Router, TanStack Query, location services, secure session storage, and notification support.',
          'Model orders, catalog data, dispatch offers, payments, and sessions using PostgreSQL and Drizzle; store media through Cloudinary.',
        ],
      },
    ],
    workflow: [
      'A customer selects items or submits a package request.',
      'The business/order workflow prepares the request and a driver receives an offer.',
      'The assigned driver starts the trip and completes delivery using the confirmation flow.',
    ],
    note: 'The website has a supplied deployment link. Payment, bot, push, and mobile behavior depend on their configured services; the repository covers more than the public storefront.',
  },
  {
    id: 15,
    slug: 'yehager-bahil-libs',
    title: 'Yehager Bahil Libs',
    category: 'Web & Platforms',
    description:
      'An Ethiopian traditional-clothing platform with regional collections, custom tailoring, design uploads, and coordinated family and event orders.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Hono',
      'PostgreSQL',
      'Drizzle ORM',
      'Kysely',
      'TanStack Query',
      'NextAuth',
      'Stripe',
      'Cloudinary',
      'Tailwind CSS',
      'shadcn/ui',
    ],
    img: '/image.png',
    repoUrl:
      'https://github.com/Ebenezer-seyoum/-Yehager-Bahil-Libs',
    status: 'Source available',
    overview:
      'Yehager Bahil Libs brings Ethiopian cultural clothing and made-to-measure shopping into a connected storefront. The application combines a Next.js frontend with a separate Hono API for catalog browsing, measurements, custom designs, group coordination, checkout, and order operations.',
    sections: [
      {
        title: 'Regional collections and personal fit',
        items: [
          'Browse traditional clothing by region, subcategory, and gender, then review individual product details.',
          'Save and manage measurement profiles for made-to-measure garments.',
          'Submit a custom design with front, side, and back reference images, fabric and embroidery preferences, colors, and a measurement snapshot.',
          'Follow personal orders and tailoring progress through account and status pages.',
        ],
      },
      {
        title: 'Family and event ordering',
        items: [
          'Create and join events with shared order context and shipping information.',
          'Create family groups, add members, and assign garment selections to individual participants.',
          'Move coordinated selections into a cart for checkout, with support for consolidated shipping workflows.',
        ],
      },
      {
        title: 'Checkout and fulfillment',
        items: [
          'Maintain carts and create checkout intents with server-calculated totals and shipping.',
          'Implement Stripe checkout for USD and an ETB bank-transfer flow with exchange rates and payment-proof handling.',
          'Track order states including tailoring, quality checks, shipping, delivery, and pickup.',
          'Handle payment updates with webhook verification and idempotency mechanisms.',
        ],
      },
      {
        title: 'Operations and architecture',
        items: [
          'Provide administrator and employee workspaces for products, orders, payments, users, permissions, alerts, and support.',
          'Use PostgreSQL with Drizzle schemas and Kysely queries behind versioned Hono routes.',
          'Connect NextAuth sessions to the backend with verified tokens and role/permission checks.',
          'Use Cloudinary for signed media uploads; include reporting and audit records for operational workflows.',
          'Include language switching and installable-web-app support in the shared frontend shell.',
        ],
      },
    ],
    workflow: [
      'Browse regional collections or upload a custom design, then provide the relevant measurements.',
      'Build an individual cart or coordinate garment choices with a family group or event.',
      'Complete the configured checkout flow and follow tailoring, fulfillment, and delivery updates.',
    ],
    note: 'The repository contains separate frontend and backend services. Payment providers, production cutover, and shipping operations depend on their configured services and operational setup.',
  },
  {
    id: 2,
    slug: 'agr-survey',
    title: 'AGR Survey',
    category: 'AI & Research',
    description:
      'A research workspace I use to collect agricultural measurements, organize observations, share findings, and explore data with an AI assistant.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'AI SDK',
      'Transformers.js',
      'NextAuth',
      'Google APIs',
      'TanStack Table',
      'Tiptap',
      'Recharts',
      'Tailwind CSS',
    ],
    img: '/agri.png',
    liveUrl: 'https://agr-survey.vercel.app/',
    repoUrl: 'https://github.com/Eyobhailu24/AGR-SURVEY',
    status: 'Live site',
    overview:
      'Built for my graduate assistantship work at Lincoln University, AGR Survey connects day-to-day data collection with research analysis. It keeps structured measurements, dated observations, reference documents, reporting, and AI assistance in one web workspace.',
    sections: [
      {
        title: 'Collect and organize research data',
        items: [
          'Create configurable research tabs with measurement columns, sample identifiers, groups, and dated findings.',
          'Record individual or replicate measurement readings alongside per-row notes.',
          'Maintain rich-text, dated observations and notes-only workspaces with a Tiptap editor.',
          'Search, sort, filter, select, and manage records using a tabular interface; archive research tabs without treating them as new datasets.',
        ],
      },
      {
        title: 'Import existing observations',
        items: [
          'Import CSV records with column mapping and validation.',
          'Extract structured rows from images of research notebooks through an AI-assisted import workflow.',
          'Review imported findings and organize them with the same schema as manually collected measurements.',
        ],
      },
      {
        title: 'Analyze and report',
        items: [
          'Review dashboards, summary reports, and visualizations of recorded findings.',
          'Filter analysis by research tab, sample, measurement group, and date range.',
          'Calculate averages, minimums, maximums, sums, counts, and standard deviations, accounting for replicate readings.',
          'Compare groups and review changes over dates while retaining access to original recorded values.',
        ],
      },
      {
        title: 'AI grounded in research records',
        items: [
          'Stream answers through an AI SDK assistant connected to bounded research tools.',
          'Inspect dataset structure before querying measurements, retrieve individual records, and search written observations.',
          'Upload PDF, plain-text, and Markdown references; extract text, chunk documents, and generate embeddings.',
          'Search the document library using semantic and keyword retrieval, with document titles and page references.',
          'Keep experimental measurements distinct from published literature when answering research questions.',
        ],
      },
      {
        title: 'Export and share',
        items: [
          'Export findings as CSV or Excel, using the current filtered view or the full table.',
          'Export dated text records as Word documents.',
          'Create Google Sheets and Google Docs in a linked Google account, then share those files using Google’s sharing controls.',
          'Use downloadable datasets and documents to discuss findings with research collaborators.',
        ],
      },
      {
        title: 'Access and accountability',
        items: [
          'Use Google/NextAuth sign-in, administrator approval, and database-backed access roles.',
          'Manage user access and preserve an audit trail of edits, imports, exports, and AI activity.',
          'Keep AI requests bounded with conversation limits, rate limits, and tool-step limits.',
        ],
      },
    ],
    workflow: [
      'Collect measurements and observations manually, from CSV, or from notebook images.',
      'Organize records by sample, group, and date; use reports and the assistant to inspect the evidence.',
      'Export findings or create Google documents/spreadsheets to share with collaborators.',
    ],
    note: 'This is an active research application. Sensor ingestion and deeper connections with computer-vision systems are ongoing directions, not claims of an already deployed sensor pipeline. AI image extraction and generated answers require review.',
  },
  {
    id: 3,
    slug: 'yolo26-vision-studio',
    title: 'YOLO26 Vision Studio',
    category: 'AI & Research',
    description:
      'A computer-vision workbench for comparing object-detection models, inspecting predictions, and evaluating accuracy and inference speed.',
    stack: [
      'Python',
      'FastAPI',
      'Ultralytics',
      'PyTorch',
      'React',
      'TypeScript',
      'Vite',
      'SQLite',
      'Cloudinary',
      'Tailwind CSS',
      'shadcn/ui',
    ],
    repoUrl: 'https://github.com/Eyobhailu24/YOLO26',
    status: 'Source available',
    overview:
      'Vision Studio makes model experimentation visible and repeatable. A React dashboard talks to a local FastAPI inference service, while companion command-line tools handle image, video, webcam, labeled evaluation, and warmed-up benchmarking workflows.',
    sections: [
      {
        title: 'Interactive model comparison',
        items: [
          'Select among YOLO26 Nano, Small, Medium, Large, and XLarge, YOLO11 Large, and RT-DETR Large.',
          'Adjust confidence and input resolution, compare the original image with annotated predictions, and inspect classes, bounding boxes, and confidence scores.',
          'Download annotated images and JSON reports; search persistent SQLite history by filename or model and reopen tests with new settings.',
          'Use light, dark, and system appearance settings in the dashboard.',
        ],
      },
      {
        title: 'Inference and media handling',
        items: [
          'Accept signed Cloudinary image uploads and provide a sample-image workflow for local testing.',
          'Load models on demand and evict the previous checkpoint to bound memory use.',
          'Serialize inference and retry on CPU after CUDA out-of-memory errors, reporting the actual execution device.',
          'Store normalized images, annotations, reports, and test history locally.',
        ],
      },
      {
        title: 'Evaluation and benchmarking',
        items: [
          'Run object detection on individual images, image folders, recorded video, or a webcam through CLI tools.',
          'Evaluate labeled datasets and export precision, recall, mAP50, and mAP50–95 with settings and environment metadata.',
          'Benchmark warmed-up predictions and export mean, median, p95, maximum latency, and prediction throughput as JSON/CSV.',
          'Save machine-readable detections and annotated media for later review.',
        ],
      },
    ],
    workflow: [
      'Choose an image and detector, then set confidence and resolution.',
      'Inspect detections, compare models, and reopen saved runs to test different settings.',
      'Use held-out labeled data and repeatable benchmarks when assessing model quality and speed.',
    ],
    note: 'A local computer-vision research tool using pretrained COCO detectors. It is not a deployed crop-specific detector or sensor service; custom agricultural classes require suitable data and training.',
  },
  {
    id: 4,
    slug: 'eyoben',
    title: 'Eyoben',
    category: 'Developer Tools',
    description:
      'A TypeScript package ecosystem for reusable UI, self-hosted authentication, and AI experiences, with an interactive npm/npx workflow.',
    stack: [
      'TypeScript',
      'React',
      'Next.js',
      'Hono',
      'Tailwind CSS',
      'Radix UI',
      'Drizzle ORM',
      'PostgreSQL',
      'SQLite',
      'Cloudflare D1',
      'Turborepo',
      'Changesets',
      'Vitest',
    ],
    repoUrl: 'https://github.com/Ebenezer-seyoum/eyoben-ui',
    packageUrl: 'https://www.npmjs.com/package/@eyoben/ui',
    status: 'npm package',
    overview:
      'Eyoben packages shared application foundations into reusable libraries. It includes a versioned component library, an installer that configures a consuming project, authentication with portable storage adapters, and provider-neutral AI integrations. The monorepo also contains web demonstrations and documentation.',
    sections: [
      {
        title: 'UI library and command-line tools',
        items: [
          'Provide a documented set of 61 accessible, Tailwind-themed components built on Radix primitives.',
          'Include data tables, charts, comboboxes, rich inputs, a rich-text editor, application-shell blocks, motion helpers, and reusable hooks.',
          'Use the npx CLI to initialize a project, install component-specific dependencies, list components, or eject selected component source for customization.',
          'Expose optional heavier features through separate package subpaths, and provide a shadcn-compatible component registry.',
        ],
      },
      {
        title: 'Self-hosted authentication',
        items: [
          'Provide @eyoben/auth with email or phone identities, OTP verification, passwords, OAuth, passkeys/WebAuthn, and TOTP two-factor authentication.',
          'Support sessions, device revocation, tenants, memberships, invitations, identity linking, roles, and account status controls.',
          'Offer React bindings, ready-made authentication UI, and a Hono integration.',
          'Separate authentication behavior from persistence through SQLite, PostgreSQL/Neon, and Cloudflare D1 adapters.',
        ],
      },
      {
        title: 'AI and shared contracts',
        items: [
          'Provide @eyoben/ai-react with an AI provider, streaming chat primitives, and structured-generation forms.',
          'Provide @eyoben/ai-hono with provider-neutral routes and OpenAI/OpenRouter-compatible structured generation.',
          'Share browser/Worker-safe permissions, validation, localization, logging, and entity-list contracts through @eyoben/common.',
        ],
      },
      {
        title: 'Package engineering',
        items: [
          'Organize web, API, docs, and library workspaces with npm workspaces and Turborepo.',
          'Use Vitest, type checking, compatibility audits, and package builds to verify consumer-facing exports.',
          'Manage versioned packages and changelogs with Changesets.',
        ],
      },
    ],
    workflow: [
      'Install the package families needed by an application.',
      'Initialize UI dependencies and connect authentication/storage and optional AI adapters.',
      'Import maintained package components, eject individual sources when needed, and keep application-specific business logic in the consuming app.',
    ],
    commands: [
      'npm install @eyoben/ui',
      'npx @eyoben/ui init',
      'npx @eyoben/ui add data-table',
      'npx @eyoben/ui eject button',
    ],
    note: 'An actively developed package ecosystem. The npm link is for @eyoben/ui; other package families are described from their source and workspace documentation.',
  },
  {
    id: 6,
    slug: 'eyob-biruh-foundation',
    title: 'Eyob & Biruh Foundation',
    category: 'Web & Platforms',
    description:
      'A foundation website sharing food, medical care, clothing, and education programs for street children in Addis Ababa.',
    stack: [
      'Next.js',
      'React',
      'Tailwind CSS',
      'shadcn/ui',
    ],
    img: '/charity.png',
    liveUrl: 'https://eandbfoundation.org/',
    status: 'Live site',
    overview:
      'A public-facing foundation website that explains the organization’s mission and makes its programs and contact information accessible.',
    sections: [
      {
        title: 'Mission-driven communication',
        items: [
          'Introduce the foundation’s work supporting street children in Addis Ababa.',
          'Present programs covering food, healthcare, clothing, and education.',
          'Provide responsive program information and ways for visitors to get in touch.',
        ],
      },
    ],
    workflow: [
      'Learn about the foundation and its mission.',
      'Explore the programs and contact the organization.',
    ],
    note: 'A public website for exploring the foundation?s programs and contacting the organization.',
  },
  {
    id: 5,
    slug: 'wild-oasis',
    title: 'The Wild Oasis',
    category: 'Web & Platforms',
    description:
      'A responsive demonstration website for a luxury cabin retreat, with a polished hospitality experience and authenticated access.',
    stack: ['Next.js', 'React', 'NextAuth'],
    img: '/wild.jpg',
    liveUrl:
      'https://the-wild-oasis-website-demo-roan.vercel.app/',
    status: 'Live site',
    overview:
      'A hospitality demo focused on presenting a cabin retreat through a clear, visually engaging web experience.',
    sections: [
      {
        title: 'Experience and implementation',
        items: [
          'Present the retreat through a responsive Next.js and React website.',
          'Integrate NextAuth authentication into the experience.',
          'Focus on clear navigation, polished imagery, and responsive layouts.',
        ],
      },
    ],
    workflow: [
      'Explore the retreat and its cabin offering.',
      'Use the authenticated areas of the demonstration website.',
    ],
    note: 'Presented as a demonstration project rather than a claim of a live hospitality business.',
  },
  {
    id: 7,
    slug: 'school-transport',
    title: 'School Transport Platform',
    category: 'Mobile & Systems',
    description:
      'A school transportation marketplace with family and staff workspaces, an Expo app, and a shared Hono/PostgreSQL backend.',
    stack: [
      'Next.js',
      'React',
      'Expo',
      'React Native',
      'Hono',
      'PostgreSQL',
      'Drizzle ORM',
      'Better Auth',
      'TanStack Query',
    ],
    repoUrl:
      'https://github.com/Ebenezer-seyoum/-Child-Transport-School-Shuttle-Matching-System',
    status: 'Source available',
    overview:
      'A development platform for coordinating school transportation in Ethiopia. Web, mobile, and Telegram integration share one API and data model, with distinct family and scoped administration experiences.',
    sections: [
      {
        title: 'Families and operations',
        items: [
          'Provide public information, authentication, family request intake, and staff administration.',
          'Model service calendars, routes, assignments, pricing, and operating-day reporting.',
          'Include driver/partner verification workflows, staff escalation, resource holds, and unused-plan cancellation.',
        ],
      },
      {
        title: 'Connected clients and support',
        items: [
          'Share transport data across the Next.js website, Expo mobile app, and Telegram integration.',
          'Include configurable AI support with reviewed knowledge management.',
          'Provide staff pilot-readiness and sponsor publication/drafting workflows in the local source.',
        ],
      },
    ],
    workflow: [
      'A family submits a transportation request.',
      'Staff review requests and manage service, route, and operational records.',
      'Web and native clients consume the shared API.',
    ],
    note: 'A development platform. Live transport, merchant/payment activation, device checks, and production acceptance remain dependent on policy, provider setup, and deployment work.',
  },
  {
    id: 8,
    slug: 'b-ride',
    title: 'B-Ride',
    category: 'Mobile & Systems',
    description:
      'A ride-service application with driver matching, trip lifecycle management, realtime updates, and a web administration workspace.',
    stack: [
      'Expo',
      'React Native',
      'Next.js',
      'Hono',
      'PostgreSQL',
      'Drizzle ORM',
      'Socket.IO',
      'Redis',
      'Firebase',
      'NativeWind',
      'Zustand',
    ],
    repoUrl: 'https://github.com/Eyobhailu24/B-Ride',
    status: 'Source available',
    overview:
      'B-Ride connects a mobile ride experience with administration and backend services for matching, trip progression, and communication.',
    sections: [
      {
        title: 'Ride lifecycle',
        items: [
          'Implement driver matching and trip offers with explicit trip-lifecycle services.',
          'Handle fare configuration and calculations, routing through OSRM, and payment integration through Chapa.',
          'Provide authentication, OTP/SMS services, user and driver APIs, and administration routes.',
        ],
      },
      {
        title: 'Mobile and realtime',
        items: [
          'Use maps, location, secure session storage, localization, and notification support in the Expo app.',
          'Connect trip events through Socket.IO and use Redis/Firebase services in the backend architecture.',
          'Provide a separate Next.js administration application.',
        ],
      },
    ],
    workflow: [
      'A rider initiates a trip request.',
      'The matching service offers the trip to a driver.',
      'The clients follow trip events and completion through the shared backend.',
    ],
    note: 'Source-code project; a public production deployment has not been supplied. External routing, SMS, push, and payment services require configuration.',
  },
  {
    id: 9,
    slug: 'jiret-erp',
    title: 'Jiret ERP Platform',
    category: 'Web & Platforms',
    description:
      'A modular enterprise workspace spanning CRM, jobs, payroll, learning, performance, and workflow services in a multi-app monorepo.',
    stack: [
      'React',
      'TypeScript',
      'TanStack Start',
      'Vite',
      'Hono',
      'Cloudflare Workers',
      'Expo',
      'Turborepo',
      'pnpm',
      'Biome',
    ],
    repoUrl:
      'https://github.com/Ebenezer-seyoum/ERP-platform',
    status: 'Source available',
    overview:
      'An enterprise platform contribution organized around separate applications and API domains, with shared packages for frontend, backend, and common contracts.',
    sections: [
      {
        title: 'Enterprise domains',
        items: [
          'Organize workspace, CRM, lead, job, management, learning, payroll, performance, tracking, and workflow API services.',
          'Separate public website and management/workspace interfaces.',
          'Keep mobile and desktop application domains alongside the web platform.',
        ],
      },
      {
        title: 'Monorepo engineering',
        items: [
          'Use React with Vite and TanStack Start in frontend applications.',
          'Structure Hono APIs for Cloudflare Workers with shared backend packages.',
          'Coordinate packages and developer tooling using pnpm, Turborepo, and Biome.',
        ],
      },
    ],
    workflow: [
      'Users enter the workspace or relevant business application.',
      'Each application communicates with its API domain.',
      'Shared packages keep common contracts and functionality consistent.',
    ],
    note: 'A collaborative codebase. Listed modules describe the repository architecture, not a claim of sole authorship or production acceptance for every module.',
  },
  {
    id: 10,
    slug: 'kaf-medical-center',
    title: 'KAF Medical Center',
    category: 'Web & Platforms',
    description:
      'A Django medical-center portal organized around patient records, encounters, clinical workflows, billing, and account administration.',
    stack: [
      'Python',
      'Django',
      'PostgreSQL',
      'Django Jazzmin',
    ],
    repoUrl:
      'https://github.com/Hajinaser/Kaf_Medical_center',
    status: 'Source available',
    overview:
      'A medical-center portal contribution with separate Django applications for the core record and administrative workflows.',
    sections: [
      {
        title: 'Portal structure',
        items: [
          'Separate patient, encounter, clinical, billing, and account domains into Django applications.',
          'Use forms, views, and models for portal workflows, with administrative interfaces.',
          'Use PostgreSQL connectivity and Jazzmin styling for the Django administration experience.',
        ],
      },
    ],
    workflow: [
      'Authorized staff access the portal.',
      'Patient, encounter, clinical, and billing records are handled in their respective modules.',
    ],
    note: 'Source project for medical-center record workflows; the link opens its repository.',
  },
  {
    id: 11,
    slug: 'offerme',
    title: 'OFFERME',
    category: 'Mobile & Systems',
    description:
      'An Addis Ababa secondhand marketplace with buyer/seller apps, messaging, local meetups, reputation, and moderation tools.',
    stack: [
      'Next.js',
      'React',
      'Expo',
      'React Native',
      'NestJS',
      'PostgreSQL',
      'Drizzle ORM',
      'Better Auth',
      'Socket.IO',
      'AWS S3',
      'Cloudinary',
    ],
    repoUrl: 'https://github.com/Eyobhailu24/OfferMe',
    status: 'Source available',
    overview:
      'OFFERME supports local secondhand exchanges through independent web and native clients backed by a NestJS API. Buyers inspect items and pay sellers directly during local meetups.',
    sections: [
      {
        title: 'Marketplace and trust',
        items: [
          'Provide buyer, seller, and administrator experiences with listings and media handling.',
          'Support offers, reservations, local meetup arrangements, reviews, reports, and moderation.',
          'Include exchange/reputation workflows and a notification worker.',
        ],
      },
      {
        title: 'Connected web and native clients',
        items: [
          'Build a responsive Next.js website and Expo Android/iOS clients.',
          'Use Socket.IO messaging, durable drafts/pending messages, and retry identifiers for recovery.',
          'Provide secure authentication, push support, media adapters for S3/Cloudinary, and generated API definitions.',
        ],
      },
    ],
    workflow: [
      'A seller publishes a listing and a buyer makes contact or an offer.',
      'The parties coordinate a local meetup through the application.',
      'The buyer inspects the item and pays the seller directly; reputation and moderation support the community.',
    ],
    note: 'An undeployed source project. OFFERME does not collect purchase money, operate escrow, or provide delivery/riders.',
  },
  {
    id: 12,
    slug: 'portfi',
    title: 'Portfi',
    category: 'Developer Tools',
    description:
      'A no-code portfolio builder with a multi-page editor, device-specific controls, version history, portable exports, and publishing integrations.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Puck',
      'Hono',
      'TanStack Query',
      'PostgreSQL',
      'Better Auth',
      'Stripe',
      'Supabase',
      'Sharp',
    ],
    repoUrl: 'https://github.com/Eyobhailu24/portfi',
    status: 'Source available',
    overview:
      'Portfi turns portfolio creation into an editable application workflow: start with a template, compose pages, preview devices, and export portable source. Connected publishing and subscriptions are implemented as configurable integrations.',
    sections: [
      {
        title: 'Visual authoring',
        items: [
          'Start from four templates and compose thirteen section types across multiple pages.',
          'Drag/reorder sections, use keyboard ordering/resizing, edit rich text, crop images, and configure custom fonts and reusable themes.',
          'Control responsive overrides, device previews, entrances, timing, stagger, and hover behavior.',
        ],
      },
      {
        title: 'Project lifecycle and portability',
        items: [
          'Rename, duplicate, archive, trash, restore, and import portfolios.',
          'Use serialized autosave, stale-write protection, local recovery, immutable history, and named versions.',
          'Export concrete Next.js source ZIPs with assets, fonts, static pages, redirects, sitemap, and metadata.',
          'Manage private media with WebP variants, references, quotas, and cleanup.',
        ],
      },
      {
        title: 'Accounts and connected services',
        items: [
          'Use Better Auth, PostgreSQL, and private Supabase storage for account workspaces.',
          'Implement plan limits and Stripe Checkout/Portal with webhook reconciliation.',
          'Connect GitHub App and Vercel publishing through encrypted credentials and durable jobs with retry, cancellation, and recovery.',
        ],
      },
    ],
    workflow: [
      'Choose a template and compose a multi-page portfolio.',
      'Refine device layouts, content, media, and reusable styling.',
      'Download a portable source backup or use configured publishing connections.',
    ],
    note: 'Local editing and export are implemented. Connected publishing, account, and payment services require setup; the source documentation does not establish live-provider verification.',
  },
  {
    id: 13,
    slug: 'smoltrade',
    title: 'SMOLTRADE',
    category: 'Web & Platforms',
    description:
      'A commerce platform codebase with buyer, seller, and administrator interfaces and separate inventory, order, and verification domains.',
    stack: ['Next.js', 'React', 'Python', 'Django'],
    repoUrl: 'https://bitbucket.org/smoltrade/platform-web',
    status: 'Source available',
    overview:
      'A commerce-platform contribution connecting a Next.js frontend with a Django backend organized into focused business domains.',
    sections: [
      {
        title: 'Commerce workspaces',
        items: [
          'Separate buyer, seller, account/profile, and administrator interfaces.',
          'Organize backend applications around accounts, inventory, orders, notifications, and verification.',
          'Maintain public-facing information pages alongside authenticated commerce workflows.',
        ],
      },
    ],
    workflow: [
      'Users enter the appropriate buyer, seller, or administration workspace.',
      'Frontend workflows interact with the backend’s commerce domains.',
    ],
    note: 'Repository access follows the source owner’s permissions. A public deployment has not been supplied.',
  },
  {
    id: 14,
    slug: 'portfolio',
    title: 'Developer Portfolio',
    category: 'Developer Tools',
    description:
      'The portfolio you are exploring: detailed project stories, a grounded AI assistant, accessible themes, and carefully scoped motion.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Radix UI',
      'IntersectionObserver',
      'Web Animations API',
    ],
    repoUrl: 'https://github.com/Eyobhailu24/Portfolio',
    status: 'Source available',
    overview:
      'A personal portfolio presenting my engineering work, research, and professional background. Shared content powers both the visible site and the portfolio assistant.',
    sections: [
      {
        title: 'Presentation and interaction',
        items: [
          'Provide responsive light/dark themes, project filtering, and statically generated case studies.',
          'Use native scrolling, one-time section reveals, and visibility-aware horizontal technology strips.',
          'Present a brief, skippable session introduction and respect reduced motion.',
          'Answer portfolio questions using retrieved public records, with server-side credentials and bounded requests.',
        ],
      },
    ],
    workflow: [
      'Explore the background and project collection.',
      'Open a case study or ask the assistant about recorded work.',
      'Use the contact links or form to start a conversation.',
    ],
    note: 'The assistant answers from recorded portfolio content and acknowledges information that is not documented.',
  },
];
