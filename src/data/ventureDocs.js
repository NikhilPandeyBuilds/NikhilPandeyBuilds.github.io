/**
 * Procure Agentic — Official 8-Document Venture Documentation Dossier
 * Grounded verbatim in the 8 master PDF documents stored under:
 * /public/docs/ventures/procure-agentic/
 *
 * Notice on factual integrity:
 * - Zero fabricated metrics, pilot users, revenue, or production-LLM claims.
 * - Explicitly distinguishes AUDIT-REPORTED implementation from PLANNED / HYPOTHESIS scope.
 */

export const procureAgenticMeta = {
  projectId: 'procure-agentic',
  projectTitle: 'Procure Agentic',
  seriesTitle: 'ProcureAgentic Master Venture Documentation Series',
  subtitle:
    'Eight interconnected strategy, product, technical, market, financial, legal, and execution documents governing an unincorporated B2B industrial procurement workflow venture.',
  liveUrl: 'https://agentic-b2-b-commerce.vercel.app/',
  totalDocs: 8,
  stageLabel: 'Pre-Incorporation · Pre-Customer-Validation · Deployed Prototype',
  initialBeachhead: 'Industrial Bearings (SKF 6205 demo seed) · Mumbai/Navi Mumbai & Pune/Chakan',
};

export const procureAgenticVentureDocs = [
  {
    id: 'doc-01',
    slug: 'venture-and-problem-dossier',
    docNumber: '01',
    title: 'Venture & Problem Dossier',
    categoryTag: 'VENTURE',
    categoryStyle: { bg: '#DBEAFE', text: '#1E40AF' },
    version: 'Version 3.0 — Expanded Master Edition',
    updatedDate: '7 December 2026',
    pages: 32,
    fileSizeLabel: '572 KB',
    fileUrl: '/docs/ventures/procure-agentic/01-venture-and-problem-dossier.pdf',
    fileType: 'pdf',
    summary:
      'Establishes the foundational thesis, 14-step B2B procurement lifecycle, 5 RBAC personas, audit baseline (Next.js 16.3.7 + FastAPI + rule-based logic), and claim-verification discipline.',
    highlights: [
      'Solo-founder, unincorporated pre-customer-validation project with live Vercel UI preview',
      'Maps 14 procurement workflow stages from requirement intake through payment authorization',
      'Enforces strict separation between audit-reported rule logic and future AI/LLM automation',
    ],
    sections: [
      {
        heading: 'Executive Baseline & Stage Classification',
        paragraphs: [
          'ProcureAgentic is structured as a B2B industrial procurement workflow and coordination workspace targeting recurring buyer-supplier sourcing, RFQ management, quote comparison, purchase order execution, and reconciliation.',
          'Document 01 serves as the single baseline for truthful internal and external claims: the venture is currently unincorporated, solo-founder led, pre-revenue, and in the pre-customer-validation prototype stage, with a deployed frontend preview at agentic-b2-b-commerce.vercel.app.',
        ],
        bullets: [
          'Initial category hypothesis: Industrial bearings (using illustrative SKF 6205 demo data; intentionally excluding real commercial commitments).',
          'Initial geography hypothesis: Mumbai / Navi Mumbai and Pune / Chakan industrial belts.',
          'Audit baseline stack: Next.js 16.3.7, React 19.2.8, TypeScript 5.9, Ant Design 6.6.8, Tailwind v4, FastAPI, Python 3.12+, SQLAlchemy 2.0, Alembic, SQLite local dev, Supabase JWT auth, ReportLab PDFs.',
        ],
      },
      {
        heading: '14-Step End-to-End Procurement Lifecycle',
        paragraphs: [
          'Unlike shallow product catalogues or fragmented spreadsheet/WhatsApp exchanges, the conceptual system models a traceable operational chain across five backend RBAC roles (admin, finance, procurement_manager, procurement_buyer, and supplier):',
        ],
        bullets: [
          'Steps 1–4: Requirement Intake → Specification Handling → Supplier Discovery → Structured RFQ Issuance.',
          'Steps 5–8: Quote Collection → Comparison & Commercial Normalisation → Bounded Negotiation → Internal Approval.',
          'Steps 9–14: Purchase Order (PO) Generation → Supplier Acknowledgement → Delivery Milestones → Goods Receipt Note (GRN) → 3-Way Invoice Reconciliation → Internal Payment Authorization.',
        ],
      },
      {
        heading: 'Claim Discipline & First Pilot Charter',
        paragraphs: [
          'Audit inspection established that current automated scoring, quote comparisons, and negotiation state transitions operate via deterministic rule-based calculations rather than production LLM agents. Live GSTIN verification APIs, real bank settlement rails, and external ERP sync remain unimplemented.',
          'Document 01 closes with a First Pilot Charter defining bounded design-partner scope (manual fallback support, NDA/pilot boundaries, and explicit success thresholds) before any paid commercial claim is made.',
        ],
      },
    ],
  },
  {
    id: 'doc-02',
    slug: 'product-strategy-and-prd',
    docNumber: '02',
    title: 'Product Strategy & Product Requirements Document (PRD)',
    categoryTag: 'PRODUCT',
    categoryStyle: { bg: '#DCFCE7', text: '#166534' },
    version: 'Version 1.0 (Doc 02 of 08)',
    updatedDate: '7 December 2026',
    pages: 82,
    fileSizeLabel: '1.12 MB',
    fileUrl: '/docs/ventures/procure-agentic/02-product-strategy-and-prd.pdf',
    fileType: 'pdf',
    summary:
      'Translates venture scope into 10 modular workflow domains, a role-by-role permission matrix, 52 catalogued features (F-001–F-052), functional/NFR specifications, and MVP release boundaries.',
    highlights: [
      '10 structured product modules paired with Buyer, Finance, Admin, and Supplier RBAC matrices',
      'Complete 52-item feature catalogue with priority, dependency, and verification tags',
      '6 critical end-to-end use cases (UC-01–UC-06) and a 12-item defect/decision register',
    ],
    sections: [
      {
        heading: '10 Conceptual Product Modules',
        paragraphs: [
          'The PRD decomposes the 14-step lifecycle into ten coherent software modules engineered to replace unstructured phone, PDF, and spreadsheet procurement threads:',
        ],
        bullets: [
          '01. Requisition & Requirement Intake · 02. Specification Intelligence · 03. Supplier Discovery · 04. RFQ Management.',
          '05. Supplier Quotation Management · 06. Quote Intelligence & Commercial Comparison · 07. Bounded Negotiation & Approval.',
          '08. Purchase Order Management · 09. Delivery & Goods Receipt (GRN) · 10. Invoice Reconciliation & Payment Records.',
        ],
      },
      {
        heading: 'Requirements Framework & Feature Catalogue (F-001 to F-052)',
        paragraphs: [
          'Every capability is mapped across Functional Requirements (FR-REQ, FR-SPEC, FR-SUP, FR-RFQ, FR-QUO, FR-CMP, FR-NEG, FR-APR, FR-PO, FR-GRN, FR-FIN, FR-CROSS) and Non-Functional Requirements covering security, tenant isolation, auditability, reliability, and p95 latency budgets.',
        ],
        bullets: [
          'Bounded negotiation state machine limits manual/rule-guided counter-offers and preserves an immutable commercial audit log.',
          'Three-way match engine validates PO line quantities, GRN received counts, and supplier invoice line totals before finance sign-off.',
          'Strict scoping excludes full ERP accounting, tax filing, credit underwriting, and autonomous unattended ordering from v1.',
        ],
      },
    ],
  },
  {
    id: 'doc-03',
    slug: 'technical-architecture-and-engineering-blueprint',
    docNumber: '03',
    title: 'Technical Architecture & Engineering Blueprint',
    categoryTag: 'ARCHITECTURE',
    categoryStyle: { bg: '#F3E8FF', text: '#6B21A8' },
    version: 'Version 1.0 (Doc 03 of 08)',
    updatedDate: '7 December 2026',
    pages: 114,
    fileSizeLabel: '1.24 MB',
    fileUrl: '/docs/ventures/procure-agentic/03-technical-architecture-and-engineering-blueprint.pdf',
    fileType: 'pdf',
    summary:
      'Audits the ~79-route Next.js frontend and 28-model FastAPI backend, establishing target PostgreSQL multi-tenant isolation, transactional outbox jobs, 7 ADRs, 18 TD items, and a 6-phase engineering plan.',
    highlights: [
      'Audited inventory: ~2,735-line FastAPI router, 28 SQLAlchemy ORM models, 11 services, 48 unit test checkpoints',
      'Addresses migration from SQLite baseline to modular PostgreSQL monolith with tenant isolation',
      'Documents 7 Architecture Decision Records (ADR-001–ADR-007) and 18 technical debt remediations',
    ],
    sections: [
      {
        heading: 'Audit-Reported System Baseline',
        paragraphs: [
          'Document 03 draws a strict dividing line between code observed in the existing repository audit and the hardened target production architecture.',
        ],
        bullets: [
          'Frontend: Next.js App Router (~79 route files, ~26 active views), React 19, TypeScript 5.9 (clean tsc --noEmit verification), Ant Design + Tailwind.',
          'Backend: Python 3.12+, FastAPI (~2,735 lines in endpoints.py), 28 ORM models, 11 service modules, ReportLab PO PDF generation, Brave/Tavily search hooks, SMTP mail.',
          'Quality Baseline: 48 backend unittest checkpoints passing across 5 test suites on local SQLite state.',
        ],
      },
      {
        heading: 'Target Modular Monolith & Hardening Architecture',
        paragraphs: [
          'Rather than prematurely splitting into distributed microservices, ADR-001 adopts a domain-modular FastAPI monolith backed by managed PostgreSQL and Redis/transactional outbox workers:',
        ],
        bullets: [
          'Strict tenant-ID query scoping, Supabase JWT verification, and RBAC guards across all internal and supplier-portal routes.',
          'Transactional outbox table guaranteeing reliable asynchronous SMTP RFQ dispatches and ReportLab PO PDF storage writes.',
          'Private object storage signed URLs replacing ephemeral local disk file writes, paired with OpenTelemetry tracing and SLO alerts.',
          'Six-phase execution sequence (Phase 0 Secrets/Auth Hygiene → Phase 5 Pilot Telemetry & Load Readiness) tracked via TD-001 to TD-018.',
        ],
      },
    ],
  },
  {
    id: 'doc-04',
    slug: 'industry-market-and-competitive-intelligence',
    docNumber: '04',
    title: 'Industry, Market & Competitive Intelligence',
    categoryTag: 'MARKET',
    categoryStyle: { bg: '#E0F2FE', text: '#0369A1' },
    version: 'Version 1.1 — Expanded Market Intelligence Edition',
    updatedDate: '7 December 2026',
    pages: 64,
    fileSizeLabel: '908 KB',
    fileUrl: '/docs/ventures/procure-agentic/04-industry-market-and-competitive-intelligence.pdf',
    fileType: 'pdf',
    summary:
      'Frames India manufacturing MSME baselines (2,18,543 ASI factories), provisional bottom-up TAM/SAM/SOM planning bands, and competitive analysis across B2B marketplaces and procurement suites.',
    highlights: [
      'Bottom-up planning estimates: India TAM ₹300–1,800 Cr/yr (base ₹900 Cr), Maharashtra SAM ₹18–96 Cr/yr',
      '3-year SOM planning band of ₹0.60–3.00 Cr ARR (base ₹1.575 Cr ARR) framed strictly as hypotheses',
      'Benchmarks Moglix, IndiaMART, OfBusiness, Zetwerk, SAP Ariba, GeM & manual WhatsApp/Excel workflows',
    ],
    sections: [
      {
        heading: 'Provisional Bottom-Up Market Sizing (Planning Hypotheses)',
        paragraphs: [
          'Document 04 explicitly treats all market sizing figures as bottom-up working estimates anchored in published ASI factory counts (2,18,543 factories) and MSME Udyam registration context, pending primary interview validation:',
        ],
        bullets: [
          'TAM (India industrial SMB procurement workflow software): ₹300–1,800 crore/year range (base ₹900 crore/year).',
          'SAM (Maharashtra industrial buyer belt): ₹18–96 crore/year range (base ₹49.5 crore/year).',
          '3-Year SOM (target serviceable capture): ₹0.60–3.00 crore ARR (base ₹1.575 crore ARR).',
        ],
      },
      {
        heading: 'Competitive & Behavioural Substitute Landscape',
        paragraphs: [
          'The dominant day-to-day competitor for mid-sized industrial factories is not another enterprise SaaS suite, but informal procurement stitched across WhatsApp, phone calls, fragmented Excel tabs, and email PDFs.',
        ],
        bullets: [
          'Directories & Marketplaces (IndiaMART, TradeIndia): generate discovery leads without structured multi-round quote comparison, GRN, or 3-way reconciliation.',
          'Managed Supply & Commerce Platforms (Moglix, OfBusiness, Zetwerk): act as merchant/fulfilment intermediaries rather than neutral buyer-controlled RFQ workflow tools.',
          'Enterprise Suites (SAP Ariba, Coupa, GeM): heavy implementation overhead, public-sector mandate focus, or enterprise pricing unsuitable for ₹10–250 Cr regional industrial buyers.',
        ],
      },
    ],
  },
  {
    id: 'doc-05',
    slug: 'business-model-gtm-sales-and-growth-strategy',
    docNumber: '05',
    title: 'Business Model, Go-To-Market, Sales & Growth Strategy',
    categoryTag: 'GROWTH',
    categoryStyle: { bg: '#FEF3C7', text: '#92400E' },
    version: 'Version 1.0 — Rebuilt Strategic Edition',
    updatedDate: '7 December 2026',
    pages: 47,
    fileSizeLabel: '642 KB',
    fileUrl: '/docs/ventures/procure-agentic/05-business-model-gtm-sales-and-growth-strategy.pdf',
    fileType: 'pdf',
    summary:
      'Defines the buyer-paid B2B SaaS subscription model with frictionless zero-fee supplier quoting, illustrative INR pricing tiers, founder-led regional outreach, a 12-stage sales pipeline, and 7 GTM experiments.',
    highlights: [
      'Buyer-side SaaS model with free supplier RFQ portal participation to eliminate onboarding friction',
      'Illustrative planning tiers: Starter ₹2,999/mo, Growth ₹7,499/mo, Business ₹12,999/mo, Enterprise Custom',
      'North-star metric: Completed buyer-accepted procurement workflows per active paying organisation per month',
    ],
    sections: [
      {
        heading: 'Monetisation Architecture & Commercial Wedge',
        paragraphs: [
          'ProcureAgentic intentionally avoids charging supplier listing fees or take-rate commissions in its core SaaS model so buyers can invite existing trusted vendors into structured RFQs with zero supplier registration paywalls.',
        ],
        bullets: [
          'Commercial Wedge: RFQ coordination and apples-to-apples commercial quote comparison for recurring MRO/industrial parts (e.g., bearings, fasteners, pneumatics).',
          'Illustrative Pricing Tiers (pre-validation hypotheses): Starter ₹2,999/mo · Growth ₹7,499/mo · Business ₹12,999/mo · Enterprise Custom.',
          'Primary North-Star Metric: Monthly completed buyer-accepted procurement workflows per active paying organisation.',
        ],
      },
      {
        heading: 'Founder-Led Sales Motion & 7 Growth Experiments',
        paragraphs: [
          'Early customer acquisition relies on founder-led field discovery and direct walkthroughs across Navi Mumbai, Thane-Belapur, Taloja, and Pune/Chakan industrial estates, moving prospects along a structured 12-stage sales pipeline from pain discovery to 30-day pilot conversion.',
        ],
        bullets: [
          'Requires zero false scarcity or fabricated urgency during enterprise pilot outreach.',
          'Tracks RFQ turnaround compression, supplier response rates, and multi-user buyer-to-finance seat expansion.',
        ],
      },
    ],
  },
  {
    id: 'doc-06',
    slug: 'financial-planning-funding-and-investment-requirements',
    docNumber: '06',
    title: 'Financial Planning, Funding & Investment Requirements',
    categoryTag: 'FINANCIALS',
    categoryStyle: { bg: '#FEF08A', text: '#854D0E' },
    version: 'Version 1.1 — Recalculated Financial Planning Edition',
    updatedDate: '7 December 2026',
    pages: 39,
    fileSizeLabel: '521 KB',
    fileUrl: '/docs/ventures/procure-agentic/06-financial-planning-funding-and-investment-requirements.pdf',
    fileType: 'pdf',
    summary:
      'Models a lean 12-month INR operating budget of ₹15,90,000 (₹18,90,000 with optional founder support), break-even thresholds (23–27 Growth accounts), 3 revenue scenarios, and non-dilutive grant eligibility.',
    highlights: [
      '12-month lean operating plan: ₹15,90,000 (₹1,32,500/mo); ₹18,90,000 incl. ₹3,00,000 founder support',
      'Break-even threshold modeled at 23 paying accounts lean (27 w/ founder support) at ₹7,499/mo & 80% GM',
      'Non-dilutive capital screening (bootstrapping, campus incubators, TIDE 2.0, MSInS) with deadline realism',
    ],
    sections: [
      {
        heading: '12-Month Cost Structure & Milestone Tranches',
        paragraphs: [
          'Financial planning uses conservative INR unit figures aligned to solo/small-team execution before premature hiring or heavy ad spend:',
        ],
        bullets: [
          'Lean 12-month budget: ₹15,90,000 (₹1,32,500/month average) covering infrastructure, incorporation/legal setup, contractor hardening sprints, and field GTM travel.',
          'Optional founder subsistence line: ₹3,00,000/year (₹25,000/month), bringing the total planning envelope to ₹18,90,000.',
          '5-Stage Tranche Release Schedule: 25% / 20% / 25% / 20% / 10% tied strictly to shipped engineering and pilot validation gates.',
        ],
      },
      {
        heading: 'Break-Even Analysis & Grant Verification Discipline',
        paragraphs: [
          'Three illustrative 12-month scenarios (Conservative, Base, and Upside) stress-test runway sensitivity against churn and pilot-to-paid conversion timing.',
        ],
        bullets: [
          'Operating break-even (model assumption: ₹7,499/mo ARPU, 80% gross margin): 23 paying organisations lean, or 27 with founder compensation included.',
          'Explicit scheme status tracking: focuses on active college incubators, MeitY TIDE 2.0, and MSInS while noting closed windows (such as Startup India Seed Fund Scheme’s extended 31 May 2026 deadline and GENESIS Cohort 3 closure).',
        ],
      },
    ],
  },
  {
    id: 'doc-07',
    slug: 'legal-governance-operations-and-risk',
    docNumber: '07',
    title: 'Legal, Governance, Operations & Risk',
    categoryTag: 'GOVERNANCE',
    categoryStyle: { bg: '#FFE4E6', text: '#9F1239' },
    version: 'Version 1.0 — Legal, Governance & Operational Framework',
    updatedDate: '7 December 2026',
    pages: 67,
    fileSizeLabel: '900 KB',
    fileUrl: '/docs/ventures/procure-agentic/07-legal-governance-operations-and-risk.pdf',
    fileType: 'pdf',
    summary:
      'Evaluates India entity formation (Private Limited via MCA SPICe+), DPIIT checklist, DPDP Act 2023 & CERT-In 6-hour/180-day compliance planning, 25 contract templates, 10 SOPs, and a 25-item risk register.',
    highlights: [
      'Incorporation comparison conditionally recommends Private Limited Company (MCA SPICe+) upon commercial launch',
      'Maps India DPDP Act 2023 / Rules 2025, CERT-In 180-day logging, and cross-tenant security isolation controls',
      'Catalogues 25 contract agreements, claim truthfulness matrix, 10 SOPs, and risk register (R01–R25)',
    ],
    sections: [
      {
        heading: 'Corporate Formation & Statutory Compliance Planning',
        paragraphs: [
          'Document 07 establishes clear pre-incorporation boundaries so experimental software never misrepresents corporate status, bank custody, or regulatory certifications prior to formal entity registration:',
        ],
        bullets: [
          'Entity Roadmap: Conditional recommendation of Private Limited Company incorporation via MCA SPICe+ triggered by validated customer pull or institutional grant requirements, followed by DPIIT Startup India recognition.',
          'Data Protection & Security: Architecture alignment for Digital Personal Data Protection (DPDP) Act 2023 & Rules 2025, CERT-In 6-hour incident reporting readiness, and 180-day security log retention.',
          'Open-Source & IP Hygiene: Clean repository SBOM/license checks and founder IP assignment upon entity formation.',
        ],
      },
      {
        heading: 'Standard Operating Procedures & Master Risk Register (R01–R25)',
        paragraphs: [
          'Operational governance pairs a commercial Claim Truthfulness Matrix with 10 executable SOPs (SOP 01–SOP 10 spanning incident response, backup restore, tenant onboarding, and pilot exit) and 25 rated technical, commercial, and regulatory risks (R01–R25).',
        ],
        bullets: [
          '25 contract framework templates drafted for legal counsel review: Pilot Agreement, SaaS Subscription Terms, Mutual NDA, Data Processing Addendum (DPA), and Supplier Portal Terms.',
          'Strict tenant-boundary regression tests mandated before multi-customer production onboarding.',
        ],
      },
    ],
  },
  {
    id: 'doc-08',
    slug: 'execution-roadmap-experiments-milestones-and-evidence-register',
    docNumber: '08',
    title: 'Execution Roadmap, Experiments, Milestones & Evidence Register',
    categoryTag: 'EXECUTION',
    categoryStyle: { bg: '#E0E7FF', text: '#3730A3' },
    version: 'Version 1.0 — Integrated Execution & Validation Framework',
    updatedDate: '7 December 2026',
    pages: 75,
    fileSizeLabel: '989 KB',
    fileUrl: '/docs/ventures/procure-agentic/08-execution-roadmap-experiments-milestones-and-evidence-register.pdf',
    fileType: 'pdf',
    summary:
      'Synthesizes Docs 01–07 into 3 parallel execution tracks, 10 falsifiable experiments (E01–E10), a 12-month milestone sequence (M01–M16), 25 evidence logs (EV01–EV25), and 7 Go/No-Go decision gates (G0–G6).',
    highlights: [
      'Balances 3 tracks: Product/Engineering, Customer/Market Validation, and Venture Readiness',
      '10 structured validation experiments (E01–E10) with falsifiable pass/fail criteria before scaling',
      '7 Go/No-Go gates (G0–G6) and an auditable 25-row Evidence Register classifying facts vs hypotheses',
    ],
    sections: [
      {
        heading: 'Integrated Three-Track Execution & 10 Core Experiments',
        paragraphs: [
          'Document 08 binds product engineering directly to empirical customer discovery so engineering never outruns real buyer demand:',
        ],
        bullets: [
          '3 Execution Tracks across 11 Workstreams (WS01–WS11): Track A (Product & Security Hardening), Track B (Buyer Discovery & Design-Partner Pilots), Track C (Governance, Financial Control & Funding).',
          '10 Experiments (E01–E10): Testing industrial buyer pain frequency, RFQ-to-quote time savings, supplier portal completion without signup friction, willingness-to-pay tiers, and 3-way reconciliation accuracy.',
          'Phases 0–6 spanning 12 months with 16 explicit deliverables (M01–M16) and weekly/monthly review cadences.',
        ],
      },
      {
        heading: 'Evidence Classification & 7 Go/No-Go Decision Gates (G0–G6)',
        paragraphs: [
          'Every assertion across the eight-document corpus is tagged inside the Evidence Register (EV01–EV25) using a deterministic evidence taxonomy distinguishing verified codebase artifacts from unvalidated market hypotheses:',
        ],
        bullets: [
          'Gates G0 through G6 enforce objective evidence thresholds before committing incorporation fees, multi-tenant production rollouts, paid acquisition spend, or external fundraises.',
          'Evidence taxonomy codes track repository verification, live runtime checks, interview transcripts, signed pilot agreements, and audited financial receipts.',
        ],
      },
    ],
  },
];

export default procureAgenticVentureDocs;
