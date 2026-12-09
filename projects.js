/**
 * Catálogo central bilíngue (PT/EN) do Portal de Governança Orçamentária.
 * Para incorporar novos projetos futuramente, basta adicionar um novo objeto ao array PROJECTS.
 */

window.PORTAL_LANG = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "pt";

const UI_I18N = {
  pt: {
    "nav.projects": "Menu de Projetos",
    "nav.concepts": "Conceitos & Pesquisa",
    "nav.curation": "Curadoria Científica",
    "nav.sources": "Dados & Fontes",
    "nav.infographic": "Infográfico",
    "nav.video": "Vídeo Tutorial",
    "nav.author": "Autor & Links",
    "header.profPage": "Página Profissional ↗",
    "hero.authorship": "Autoria do Portal",
    "hero.role": "APO (SOF/MPO) • Assessor DIORF/MIDR • Pós-Doutor (FGV) • Doutor (UnB)",
    "hero.eyebrow": "Portal Centralizado • Dados Abertos & Ciência do Orçamento",
    "hero.title": "Governança Orçamentária na Prática e na Pesquisa",
    "hero.lead":
      "Hub de acesso direto aos painéis interativos, soluções de inteligência orçamentária, diagnósticos de políticas públicas e produção acadêmica de Welles Matias de Abreu — unindo 28+ anos de atuação no orçamento federal à pesquisa científica em transparência fiscal, planejamento plurianual e governança pública humanizada.",
    "hero.ctaProjects": "Explorar Menu de Projetos ↓",
    "hero.ctaInfographic": "Infográfico Agêntico",
    "hero.ctaVideo": "▶ Vídeo Tutorial",
    "hero.profilesLabel": "Perfis & Produção:",
    "quickMenu.badge": "Menu Rápido",
    "quickMenu.note":
      "Portal em evolução contínua: novos painéis, estudos e ferramentas serão incorporados diretamente neste menu.",
    "metrics.openData": "Dados Públicos Abertos (SIOP, SICONFI, PNCP, Compras.gov, ANA, ANEEL, IBGE)",
    "metrics.pillarsTitle": "4 Pilares",
    "metrics.pillarsDesc":
      "Orçamento Aberto, Transparência, Estratégia e Liderança visando melhorar a Governança Pública",
    "metrics.lgpdDesc": "Conformidade estrita com LGPD, LAI e auditabilidade pública",
    "metrics.agentsTitle": "Multi-Agente",
    "metrics.agentsDesc": "Arquitetura analítica com validação e separação de papéis",
    "projects.kicker": "Menu Centralizado no GitHub",
    "projects.title": "Projetos, Painéis e Soluções Disponíveis",
    "projects.desc":
      "Cada card sintetiza o objetivo, a base empírica de dados, os mecanismos de governança orçamentária aplicados e os destaques visuais de cada iniciativa.",
    "projects.searchLabel": "Buscar projeto",
    "projects.searchPlaceholder": "Filtrar por tema, dado ou tecnologia...",
    "future.title": "Espaço Reservado para Novas Incorporações",
    "future.desc":
      "Este portal foi estruturado com catálogo modular em projects.js para receber novos painéis, notas técnicas, observatórios fiscais e projetos do GitHub sob demanda.",
    "concepts.kicker": "Base Científica & Conceitual",
    "concepts.title": "Conceitos de Governança Orçamentária",
    "concepts.desc":
      "Síntese teórica e aplicada fundamentada nas pesquisas de doutorado, pós-doutorado, artigos científicos, livros e estudos técnicos publicados por Welles Matias de Abreu.",
    "framework.title": "Da Teoria à Decisão Pública: O Modelo Integrado",
    "framework.desc":
      "Na perspectiva desenvolvida pelo autor, a governança orçamentária supera a visão meramente contábil ou punitiva de controle. Ela articula abertura institucional, transparência democrática, realismo no planejamento plurianual e qualidade do gasto para converter recursos públicos em bem-estar social mensurável.",
    "framework.b1":
      "Tríade da Integridade & Controle Equilibrado: transparência fiscal potencializada por democracia e engajamento social (Shackling the Leviathan, PMR 2021).",
    "framework.b2":
      "Planejamento e Orçamento Complementares: PPA e LOA integrados com foco em autonomia fiscal e redução de assimetrias federativas (IPEA, RSP/ENAP).",
    "framework.b3":
      "Governança Pública Humanizada: liderança, estratégia e controle orientados a resultados para o cidadão, protegendo políticas finalísticas (ReGOV 2022).",
    "svg.p1Title": "Orçamento Aberto",
    "svg.p1Sub": "Participação & Dados",
    "svg.p2Title": "Transparência & Integridade",
    "svg.p2Sub": "Democracia & Accountability",
    "svg.p3Title": "PPA & Autonomia Fiscal",
    "svg.p3Sub": "Realismo & Federalismo",
    "svg.p4Title": "Estratégia & Liderança",
    "svg.p4Sub": "Governança Pública",
    "svg.center1": "Governança",
    "svg.center2": "Orçamentária",
    "author.kicker": "Autoria & Trajetória",
    "author.role":
      "Analista de Planejamento e Orçamento (SOF/MPO) • Assessor na DIORF/MIDR • Pós-Doutor em Administração Pública e Governo (FGV EAESP) • Doutor e Mestre em Administração (UnB) • Professor de Pós-Graduação (Grupo IBMEC)",
    "author.bio":
      "Servidor público federal de carreira desde 1998, com atuação estratégica em mais de oito órgãos federais (SOF, MIDR, MMA, IBAMA, ANA, ANEEL, Trabalho e Previdência). Coordena voluntariamente o Comitê de Governança na Prática da Rede Governança Brasil (RGB) e colaborou como representante do Governo Brasileiro na iniciativa global GIFT (Global Initiative for Fiscal Transparency).",
    "author.t1": "Orçamento Público",
    "author.t3": "Transparência Fiscal",
    "author.t4": "Planejamento Plurianual",
    "author.t5": "Federalismo Fiscal",
    "author.t6": "Dados Abertos & IA",
    "author.connectTitle": "Conecte-se e Acesse a Produção Completa",
    "ai.title": "Transparência sobre Inteligência Artificial & Verificação de Conteúdo",
    "ai.desc":
      "Todo o conteúdo deste portal (textos, resumos dos projetos, infográfico e vídeo tutorial) foi elaborado por Inteligência Artificial sob a supervisão do autor, Welles Matias de Abreu. Para eventuais dúvidas, sugestões, esclarecimentos ou verificação de conteúdo, utilize o contato via LinkedIn do autor.",
    "ai.cta": "Contato no LinkedIn ↗",
    "curadoria.kicker": "Curadoria Científica Diária • Anti-Alucinação (Crossref & OpenAlex)",
    "curadoria.title": "Leitura Científica Recomendada sobre Governança Orçamentária",
    "curadoria.desc":
      "Atualização diária automática com um artigo científico inédito e verificado diretamente nas bases Crossref/OpenAlex — sem repetições. As sugestões anteriores permanecem listadas abaixo para consulta contínua.",
    "curadoria.archiveTitle": "Arquivo de Leituras Anteriores",
    "sources.kicker": "Transparência Máxima • Dados Abertos & Código Fonte",
    "sources.title": "Consulta aos Dados e Fontes Oficiais (Auditabilidade Completa)",
    "sources.portalTitle": "Dados & Código deste Portal",
    "sources.curationTitle": "Fontes da Curadoria Científica",
    "sources.govTitle": "Fontes Oficiais dos Painéis (SIOP, SICONFI, PNCP, ANA, ANEEL, IBGE)",
    "sources.reposTitle": "Bases Tratadas dos Projetos Vinculados",
    "lgpd.kicker": "Lei nº 13.709/2018 • Privacy by Design",
    "lgpd.title": "Aviso de Privacidade e Conformidade com a LGPD",
    "lgpd.c1Title": "Controlador e Finalidade (Art. 9º, I–III)",
    "lgpd.c1Desc":
      "Este portal é mantido por Welles Matias de Abreu para divulgação científica, transparência fiscal e acesso a projetos em dados públicos abertos (Lei nº 12.527/2011 — LAI e Art. 7º, §§ 3º–4º da LGPD).",
    "lgpd.c2Title": "Zero Cookies e Zero Rastreamento",
    "lgpd.c2Desc":
      "Não utilizamos cookies, Google Analytics, pixels de rastreamento, formulários de captura ou armazenamento local (localStorage/sessionStorage). Filtros e reprodução de áudio ocorrem exclusivamente no navegador.",
    "lgpd.c3Title": "Infraestrutura e Links Externos (Art. 33)",
    "lgpd.c3Desc":
      "A hospedagem estática no GitHub Pages e o carregamento de tipografia (Google Fonts) podem registrar logs técnicos de IP pelos respectivos provedores. Todos os links externos utilizam proteção rel=\"noopener noreferrer\".",
    "lgpd.c4Title": "Direitos do Titular e Contato (Arts. 18 e 41)",
    "lgpd.c4Desc":
      "Para solicitação de confirmação, acesso, retificação, eliminação ou esclarecimentos sobre tratamento de dados, contate o responsável pelo LinkedIn ou por e-mail (wellesmatias@gmail.com).",
    "footer.brand": "Portal de Governança Orçamentária",
    "footer.author": "Autoria de Welles Matias de Abreu.",
    "footer.sub": "Consolidando transparência fiscal, ciência de dados e políticas públicas baseadas em evidências.",
    "footer.updatable": "Atualizável continuamente via projects.js",
    "footer.top": "Voltar ao topo ↑"
  },
  en: {
    "nav.projects": "Projects Menu",
    "nav.concepts": "Concepts & Research",
    "nav.curation": "Scientific Curation",
    "nav.sources": "Data & Sources",
    "nav.infographic": "Infographic",
    "nav.video": "Video Tutorial",
    "nav.author": "Author & Links",
    "header.profPage": "Professional Page ↗",
    "hero.authorship": "Portal Authorship",
    "hero.role": "Federal Budget Analyst (SOF/MPO) • Advisor DIORF/MIDR • Postdoc (FGV) • PhD (UnB)",
    "hero.eyebrow": "Centralized Hub • Open Data & Budget Science",
    "hero.title": "Budgetary Governance in Practice and Research",
    "hero.lead":
      "Direct access hub to interactive dashboards, budget intelligence solutions, public policy diagnostics, and academic research by Welles Matias de Abreu — uniting 28+ years of federal budget leadership with scientific research on fiscal transparency, multi-year planning, and humanized public governance.",
    "hero.ctaProjects": "Explore Projects Menu ↓",
    "hero.ctaInfographic": "Agentic Infographic",
    "hero.ctaVideo": "▶ Video Tutorial",
    "hero.profilesLabel": "Profiles & Research:",
    "quickMenu.badge": "Quick Menu",
    "quickMenu.note":
      "Continuously evolving portal: new dashboards, studies, and tools will be incorporated directly into this menu.",
    "metrics.openData": "Open Public Data (SIOP, SICONFI, PNCP, Compras.gov, ANA, ANEEL, IBGE)",
    "metrics.pillarsTitle": "4 Pillars",
    "metrics.pillarsDesc":
      "Open Budgeting, Transparency, Strategy and Leadership aimed at improving Public Governance",
    "metrics.lgpdDesc": "Strict compliance with LGPD (Brazil's GDPR), FOIA (LAI), and public auditability",
    "metrics.agentsTitle": "Multi-Agent",
    "metrics.agentsDesc": "Analytical architecture with validation and role separation",
    "projects.kicker": "Centralized GitHub Menu",
    "projects.title": "Available Projects, Dashboards & Solutions",
    "projects.desc":
      "Each card summarizes the objective, empirical data foundation, applied budgetary governance mechanisms, and visual highlights of each initiative.",
    "projects.searchLabel": "Search project",
    "projects.searchPlaceholder": "Filter by topic, data, or technology...",
    "future.title": "Reserved Space for Future Additions",
    "future.desc":
      "This portal was built with a modular catalog in projects.js to seamlessly incorporate new dashboards, technical notes, fiscal observatories, and GitHub projects on demand.",
    "concepts.kicker": "Scientific & Conceptual Foundation",
    "concepts.title": "Budgetary Governance Concepts",
    "concepts.desc":
      "Theoretical and applied synthesis grounded in doctoral and postdoctoral research, peer-reviewed articles, books, and technical studies published by Welles Matias de Abreu.",
    "framework.title": "From Theory to Public Decision: The Integrated Model",
    "framework.desc":
      "In the author's perspective, budgetary governance goes beyond purely accounting or punitive control. It articulates institutional openness, democratic transparency, realistic multi-year planning, and spending quality to convert public resources into measurable social well-being.",
    "framework.b1":
      "Integrity Triad & Balanced Control: fiscal transparency amplified by democracy and civic engagement (Shackling the Leviathan, PMR 2021).",
    "framework.b2":
      "Complementary Planning & Budgeting: integrated multi-year planning (PPA) and annual budget (LOA) focused on fiscal autonomy and reducing regional asymmetries (IPEA, RSP/ENAP).",
    "framework.b3":
      "Humanized Public Governance: strategy, leadership, and control oriented toward citizen outcomes while protecting core public policies (ReGOV 2022).",
    "svg.p1Title": "Open Budgeting",
    "svg.p1Sub": "Participation & Data",
    "svg.p2Title": "Transparency & Integrity",
    "svg.p2Sub": "Democracy & Accountability",
    "svg.p3Title": "PPA & Fiscal Autonomy",
    "svg.p3Sub": "Realism & Federalism",
    "svg.p4Title": "Strategy & Leadership",
    "svg.p4Sub": "Public Governance",
    "svg.center1": "Budgetary",
    "svg.center2": "Governance",
    "author.kicker": "Authorship & Career",
    "author.role":
      "Federal Planning & Budget Analyst (SOF/MPO) • Advisor at DIORF/MIDR • Postdoc in Public Administration & Government (FGV EAESP) • PhD & MSc in Administration (UnB) • Graduate Professor (IBMEC)",
    "author.bio":
      "Career Brazilian federal civil servant since 1998, with strategic roles across more than eight federal agencies (SOF, MIDR, MMA, IBAMA, ANA, ANEEL, Labor, and Social Security). Voluntarily coordinates the Governance in Practice Committee at Rede Governança Brasil (RGB) and served as Brazilian Government representative at GIFT (Global Initiative for Fiscal Transparency).",
    "author.t1": "Public Budgeting",
    "author.t3": "Fiscal Transparency",
    "author.t4": "Multi-Year Planning",
    "author.t5": "Fiscal Federalism",
    "author.t6": "Open Data & AI",
    "author.connectTitle": "Connect & Access Full Research",
    "ai.title": "Artificial Intelligence Transparency & Content Verification",
    "ai.desc":
      "All content on this portal (texts, project summaries, infographic, and video tutorial) was drafted by Artificial Intelligence under the supervision of the author, Welles Matias de Abreu. For questions, suggestions, clarifications, or content verification, please contact the author via LinkedIn.",
    "ai.cta": "Contact on LinkedIn ↗",
    "curadoria.kicker": "Daily Scientific Curation • Anti-Hallucination (Crossref & OpenAlex)",
    "curadoria.title": "Recommended Scientific Reading on Budgetary Governance",
    "curadoria.desc":
      "Automated daily update featuring a new peer-reviewed article verified directly via Crossref/OpenAlex — never repeated. Previous recommendations remain listed below for ongoing consultation.",
    "curadoria.archiveTitle": "Archive of Previous Readings",
    "sources.kicker": "Maximum Transparency • Open Data & Source Code",
    "sources.title": "Data & Official Sources Consultation (Full Auditability)",
    "sources.portalTitle": "Portal Data & Code",
    "sources.curationTitle": "Scientific Curation Sources",
    "sources.govTitle": "Official Government Data Sources (SIOP, SICONFI, PNCP, ANA, ANEEL, IBGE)",
    "sources.reposTitle": "Processed Datasets of Linked Projects",
    "lgpd.kicker": "Law No. 13,709/2018 (LGPD) • Privacy by Design",
    "lgpd.title": "Privacy Notice & LGPD Compliance",
    "lgpd.c1Title": "Controller & Purpose (Art. 9, I–III)",
    "lgpd.c1Desc":
      "This portal is maintained by Welles Matias de Abreu for scientific outreach, fiscal transparency, and access to open public-data projects (FOIA Law No. 12,527/2011 and Art. 7, §§ 3–4 of LGPD).",
    "lgpd.c2Title": "Zero Cookies & Zero Tracking",
    "lgpd.c2Desc":
      "We do not use cookies, Google Analytics, tracking pixels, data-capture forms, or browser storage (localStorage/sessionStorage). Filtering and audio playback run strictly client-side.",
    "lgpd.c3Title": "Infrastructure & External Links (Art. 33)",
    "lgpd.c3Desc":
      "Static hosting on GitHub Pages and typography loading (Google Fonts) may log technical IP metadata under their respective policies. All external links use rel=\"noopener noreferrer\" protection.",
    "lgpd.c4Title": "Data Subject Rights & Contact (Arts. 18 & 41)",
    "lgpd.c4Desc":
      "To request confirmation, access, rectification, deletion, or clarifications regarding data processing, contact the controller via LinkedIn or email (wellesmatias@gmail.com).",
    "footer.brand": "Budgetary Governance Portal",
    "footer.author": "Authored by Welles Matias de Abreu.",
    "footer.sub": "Advancing fiscal transparency, data science, and evidence-based public policy.",
    "footer.updatable": "Continuously updated via projects.js",
    "footer.top": "Back to top ↑"
  }
};

const AUTHOR_LINKS = [
  {
    label: "LinkedIn",
    subtitle: { pt: "Rede profissional", en: "Professional network" },
    url: "https://www.linkedin.com/in/welles-abreu"
  },
  {
    label: "LinkedIn • Governança Orçamentária",
    subtitle: { pt: "Página sob gestão do autor", en: "Page managed by the author" },
    url: "https://www.linkedin.com/company/governanca-orcamentaria/"
  },
  {
    label: "CV Lattes",
    subtitle: { pt: "Currículo CNPq", en: "CNPq Academic CV" },
    url: "https://busca-cv-lattes.cnpq.br/curriculo/4517474555485897"
  },
  {
    label: "ORCID",
    subtitle: { pt: "0000-0001-9612-5905", en: "0000-0001-9612-5905" },
    url: "https://orcid.org/0000-0001-9612-5905"
  },
  {
    label: "Google Scholar",
    subtitle: { pt: "Citações & artigos", en: "Citations & papers" },
    url: "https://scholar.google.com/scholar?q=%22Welles+Matias+de+Abreu%22"
  },
  {
    label: "GitHub",
    subtitle: { pt: "@welles-abreu", en: "@welles-abreu" },
    url: "https://github.com/welles-abreu"
  },
  {
    label: "E-mail",
    subtitle: { pt: "wellesmatias@gmail.com", en: "wellesmatias@gmail.com" },
    url: "mailto:wellesmatias@gmail.com"
  }
];

const PROJECTS = [
  {
    id: "pagina-profissional",
    accent: "#12283C",
    primaryUrl: "https://welles-abreu.github.io/",
    secondaryLinks: [
      { label: { pt: "GitHub", en: "GitHub" }, url: "https://github.com/welles-abreu/welles-abreu.github.io" },
      { label: { pt: "CV Lattes", en: "Lattes CV" }, url: "https://busca-cv-lattes.cnpq.br/curriculo/4517474555485897" }
    ],
    pt: {
      title: "Minha Página Profissional e Acadêmica",
      shortLabel: "Página Profissional & Pesquisa",
      category: "Perfil & Pesquisa",
      status: "Ativo • Bilíngue (PT/EN)",
      primaryCta: "Acessar Página",
      summary:
        "Portfólio institucional e acadêmico de Welles Matias de Abreu, reunindo 28+ anos de trajetória no setor público federal, docência e um catálogo pesquisável de artigos científicos, livros, capítulos e colunas na imprensa.",
      dataHighlight:
        "Catálogo estruturado de publicações (EBAP, PMR, RAP/FGV, RSP/ENAP, IPEA, Emerald, Routledge) com busca instantânea e filtros por categoria.",
      governanceHighlight:
        "Traduz pesquisas em Orçamento Aberto, Transparência Fiscal, Planejamento Plurianual e Governança Humanizada para linguagem prática ('Na prática').",
      designHighlight:
        "Tipografia editorial (Source Serif 4 + Plus Jakarta Sans), alternância PT/EN em tempo real e exportação executiva em PDF via @media print."
    },
    en: {
      title: "My Professional & Academic Page",
      shortLabel: "Professional & Research Page",
      category: "Profile & Research",
      status: "Live • Bilingual (PT/EN)",
      primaryCta: "Visit Page",
      summary:
        "Institutional and academic portfolio of Welles Matias de Abreu, bringing together 28+ years of federal public-sector leadership, graduate teaching, and a searchable catalog of peer-reviewed articles, books, chapters, and press columns.",
      dataHighlight:
        "Structured catalog of publications (EBAP, PMR, RAP/FGV, RSP/ENAP, IPEA, Emerald, Routledge) with instant search and category filters.",
      governanceHighlight:
        "Translates research on Open Budgeting, Fiscal Transparency, Multi-Year Planning, and Humanized Governance into practical takeaways ('In practice').",
      designHighlight:
        "Editorial typography (Source Serif 4 + Plus Jakarta Sans), real-time PT/EN toggle, and executive PDF export via @media print."
    }
  },
  {
    id: "eco-sof",
    accent: "#0F766E",
    primaryUrl: "https://welles-abreu.github.io/eco-sof-premio-sof/dashboard/index.html",
    secondaryLinks: [
      { label: { pt: "Apresentação", en: "Presentation" }, url: "https://welles-abreu.github.io/eco-sof-premio-sof/presentation/slides_5min.html" },
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/eco-sof-premio-sof" }
    ],
    pt: {
      title: "ECO-SOF — Radar Inteligente de Eficiência do Custeio",
      shortLabel: "Projeto Inovador (ECO-SOF)",
      category: "Inovação & Eficiência",
      status: "Prêmio SOF • Multi-Agente",
      primaryCta: "Abrir Painel ECO-SOF",
      summary:
        "Solução inovadora de Spending Review que cruza execução orçamentária do SIOP (Ação 2000 / GND 3) com preços reais de compras no Compras.gov.br (CATMAT) para identificar espaço fiscal realocável com 0% de corte em políticas finalísticas.",
      dataHighlight:
        "1.422 compras homogêneas analisadas (R$ 101,35 mi), potencial de economia de R$ 4,03–6,51 mi e R$ 66,86 mi em créditos ociosos recorrentes em 14 UOs (universo GND 3 de R$ 12,55 bi).",
      governanceHighlight:
        "Estratificação rigorosa em 5 chaves, IA explicável (Isolation Forest + IQR/MAD), segregação de Restos a Pagar e saneamento LGPD Privacy by Design (204 MEIs e 1 CPF bloqueados).",
      designHighlight:
        "Dashboard HTML5 autônomo em 7 abas, gráficos 300 DPI, infográfico de arquitetura em 6 agentes especialistas e deck executivo com timer integrado."
    },
    en: {
      title: "ECO-SOF — Smart Administrative Spending Efficiency Radar",
      shortLabel: "Innovation Project (ECO-SOF)",
      category: "Innovation & Efficiency",
      status: "SOF Award • Multi-Agent",
      primaryCta: "Open ECO-SOF Dashboard",
      summary:
        "Innovative Spending Review solution cross-referencing federal budget execution (SIOP Ação 2000 / GND 3) with actual procurement prices (Compras.gov.br / CATMAT) to uncover reallocatable fiscal space with 0% cuts to citizen-facing public policies.",
      dataHighlight:
        "1,422 homogeneous purchases analyzed (R$ 101.35M), R$ 4.03–6.51M in price/scale savings potential, and R$ 66.86M in recurrent idle credits across 14 agencies (R$ 12.55B GND 3 universe).",
      governanceHighlight:
        "Strict 5-key stratification, explainable AI (Isolation Forest + IQR/MAD), carryover (Restos a Pagar) protection, and Privacy by Design LGPD sanitization (204 MEIs and 1 CPF purged).",
      designHighlight:
        "Self-contained 7-tab HTML5 dashboard, 300 DPI charts, 6-agent architecture infographic, and interactive executive deck with countdown timer."
    }
  },
  {
    id: "operacao-carro-pipa",
    accent: "#0284C7",
    primaryUrl: "https://welles-abreu.github.io/operacao-carro-pipa-transicao-hidrica/",
    secondaryLinks: [
      { label: { pt: "Programa Interativo", en: "Interactive App" }, url: "https://welles-abreu.github.io/operacao-carro-pipa-transicao-hidrica/programa.html" },
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/operacao-carro-pipa-transicao-hidrica" }
    ],
    pt: {
      title: "Dados da Operação Carro-Pipa — Transição Hídrica",
      shortLabel: "Operação Carro-Pipa (2016–2026)",
      category: "Dados & Políticas Públicas",
      status: "Ativo • 828 Municípios",
      primaryCta: "Acessar Portal OCP",
      summary:
        "Diagnóstico georreferenciado e plano de transição estruturante para reduzir a dependência crônica da Operação Carro-Pipa no Semiárido, substituindo gasto emergencial contínuo por infraestrutura hídrica permanente.",
      dataHighlight:
        "Integra SIOP (R$ 5,97 bi empenhados em 10 anos), ANA/SNIRH (828 municípios), SISAGUA (1.612 registros) e IBGE; projeta CAPEX de R$ 2,12 bi com redução de 57,3%/ano e payback em 5,33 anos.",
      governanceHighlight:
        "Índice objetivo 0–100 de priorização municipal (P1–P4) sem subjetividade política, matriz 5W2H para o MIDR e distinção transparente entre dados observados e estimados.",
      designHighlight:
        "Mapa georreferenciado em HTML5 Canvas (EPSG:4326), simulador financeiro em tempo real, gráficos SVG sem CDN e 7 CSVs auditáveis."
    },
    en: {
      title: "Operação Carro-Pipa Data — Water Transition Program",
      shortLabel: "Operação Carro-Pipa (2016–2026)",
      category: "Data & Public Policy",
      status: "Live • 828 Municipalities",
      primaryCta: "Open OCP Portal",
      summary:
        "Georeferenced diagnostic and structural transition plan addressing chronic dependence on emergency water trucks in Brazil's Semiárido, replacing recurring emergency spending with permanent water infrastructure.",
      dataHighlight:
        "Integrates SIOP (R$ 5.97B committed over 10 years), ANA/SNIRH (828 municipalities), SISAGUA (1,612 records), and IBGE; models R$ 2.12B CAPEX with 57.3%/yr spending reduction and 5.33-year payback.",
      governanceHighlight:
        "Objective 0–100 municipal prioritization index (P1–P4) free of political subjectivity, 5W2H action matrix for MIDR, and transparent observed vs. estimated split.",
      designHighlight:
        "HTML5 Canvas georeferenced map (EPSG:4326), live financial simulator, zero-CDN SVG charts, and 7 auditable CSV datasets."
    }
  },
  {
    id: "painel-irrigacao",
    accent: "#1D4ED8",
    primaryUrl: "https://welles-abreu.github.io/painel-irrigacao-midr-2026/",
    secondaryLinks: [
      { label: { pt: "Infográfico", en: "Infographic" }, url: "https://welles-abreu.github.io/painel-irrigacao-midr-2026/infografico.html" },
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/painel-irrigacao-midr-2026" }
    ],
    pt: {
      title: "Painel de Irrigação — LOA 2026 (MIDR / Subfunção 607)",
      shortLabel: "Painel de Irrigação 2026",
      category: "Dados & Políticas Públicas",
      status: "Atualização Diária • SIOP",
      primaryCta: "Abrir Painel 2026",
      summary:
        "Painel cidadão voltado ao acompanhamento diário do orçamento federal de irrigação (Subfunção 607, 100% concentrada no MIDR e suas vinculadas CODEVASF, DNOCS e SUDECO) com auditoria constitucional automática.",
      dataHighlight:
        "Extração automatizada via endpoint SPARQL do SIOP (PLOA R$ 25,56 mi, LOA Inicial R$ 56,31 mi, Atualizada R$ 164,48 mi, Empenhado R$ 111,42 mi, Pago R$ 76,26 mi).",
      governanceHighlight:
        "Auditoria em tempo real dos pisos constitucionais do Art. 42 do ADCT (50% Nordeste e 20% Centro-Oeste), com alternância explícita de denominador (Total Geral vs. Somente Regionalizado).",
      designHighlight:
        "Zero dependências externas, resumo executivo em linguagem simples ('glossário em 1 minuto'), barras de meta constitucional e gráfico SVG comparativo de estágios."
    },
    en: {
      title: "Irrigation Budget Dashboard — 2026 LOA (MIDR / Subfunction 607)",
      shortLabel: "Irrigation Dashboard 2026",
      category: "Data & Public Policy",
      status: "Daily Update • SIOP",
      primaryCta: "Open 2026 Dashboard",
      summary:
        "Citizen-facing dashboard for daily tracking of Brazil's federal irrigation budget (Subfunction 607, 100% under MIDR and its agencies CODEVASF, DNOCS, and SUDECO) with automated constitutional compliance auditing.",
      dataHighlight:
        "Automated extraction via SIOP SPARQL endpoint (PLOA R$ 25.56M, Initial LOA R$ 56.31M, Updated R$ 164.48M, Committed R$ 111.42M, Paid R$ 76.26M).",
      governanceHighlight:
        "Real-time audit of Art. 42 ADCT constitutional floors (50% Northeast and 20% Center-West), with explicit denominator toggle (Total vs. Regionalized Only).",
      designHighlight:
        "Zero external dependencies, plain-language executive summary ('1-minute glossary'), constitutional threshold gauge bars, and grouped SVG stage chart."
    }
  },
  {
    id: "observatorio-orcamento-cidadao",
    accent: "#0D9488",
    primaryUrl: "https://welles-abreu.github.io/observatorio-orcamento-cidadao/",
    secondaryLinks: [
      { label: { pt: "Infográfico", en: "Infographic" }, url: "https://welles-abreu.github.io/observatorio-orcamento-cidadao/infografico.html" },
      { label: { pt: "Vídeo Tutorial", en: "Video Tutorial" }, url: "https://welles-abreu.github.io/observatorio-orcamento-cidadao/tutorial.html" },
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/observatorio-orcamento-cidadao" }
    ],
    pt: {
      title: "Painel de Transparência Orçamentária — Observatório Cidadão",
      shortLabel: "Transparência Orçamentária Federal",
      category: "Dados & Políticas Públicas",
      status: "Atualização Diária • 2020–2026",
      primaryCta: "Abrir Observatório",
      summary:
        "Painel público e apartidário de transparência orçamentária com dados exclusivamente do orçamento federal (União), com cruzamento diário de execução fiscal, contratações públicas e emendas parlamentares.",
      dataHighlight:
        "Integra SICONFI/Tesouro (RREO), PNCP (pregões, dispensas e inexigibilidades), emendas (RP6, RP7, RP8, Transferência Especial), convênios, diárias, consultorias e 13 despesas temáticas (2020–2026).",
      governanceHighlight:
        "Análise cruzada automática de baixa liquidação (Liquidado/Empenhado), concentração de contratações diretas e geração de relatórios executivos diários permanentes (#relatorio/YYYY-MM-DD).",
      designHighlight:
        "Filtros por ano, UF, município, temática e instrumento, gráficos Chart.js, glossário integrado, infográfico de IA Agêntica e automação diária via GitHub Actions."
    },
    en: {
      title: "Budget Transparency Dashboard — Citizen Observatory",
      shortLabel: "Federal Budget Transparency",
      category: "Data & Public Policy",
      status: "Daily Update • 2020–2026",
      primaryCta: "Open Observatory",
      summary:
        "Public, non-partisan budget transparency dashboard with data exclusively from the Brazilian federal budget, cross-referencing fiscal execution, public procurement, and parliamentary earmarks daily.",
      dataHighlight:
        "Integrates SICONFI/Treasury (RREO), PNCP (tenders and direct contracts), parliamentary earmarks (RP6–RP8, Special Transfers), grants, per diems, consultancies, and 13 thematic spending areas (2020–2026).",
      governanceHighlight:
        "Automated cross-source checks for low execution ratios (Liquidated/Committed), direct-contracting concentration, and permanent daily executive reports (#relatorio/YYYY-MM-DD).",
      designHighlight:
        "Multi-dimensional filters (year, state, municipality, theme, instrument), Chart.js visualizations, built-in glossary, Agentic AI infographic, and daily GitHub Actions automation."
    }
  },
  {
    id: "painel-ana-fonte1016",
    accent: "#0369A1",
    primaryUrl: "https://welles-abreu.github.io/painel-ana-fonte1016/",
    secondaryLinks: [
      { label: { pt: "Dados Abertos", en: "Open Data" }, url: "https://github.com/welles-abreu/painel-ana-fonte1016/tree/main/data" },
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/painel-ana-fonte1016" }
    ],
    pt: {
      title: "Observatório da Fonte 1016 — Cobrança pelo Uso da Água (ANA)",
      shortLabel: "Fonte 1016 — Cobrança / ANA (2017–2026)",
      category: "Dados & Políticas Públicas",
      status: "Atualização Diária • SIOP",
      primaryCta: "Abrir Painel Fonte 1016",
      summary:
        "Painel interativo, auditoria de 10 anos e simulador cidadão sobre a Fonte Orçamentária 1016 (antiga 116) e os repasses da Cobrança pelo Uso de Recursos Hídricos às Entidades Delegatárias, sob gestão da ANA.",
      dataHighlight:
        "Série histórica 2017–2026 da Ação 00LX no SIOP SPARQL (R$ 1,104 bi em dotação atual, 95,86% empenhados), expansão de 4 para 8 bacias federais e fluxo do superávit (Fonte 316 → 3016).",
      governanceHighlight:
        "Auditoria matemática ao centavo (R$ 0,00 de divergência) do corte de 30,00% pela EC nº 135/2024 (DRU) na LOA 2025 (-R$ 46,97 mi) e verificação de ausência de retenção em Reserva 0Z00.",
      designHighlight:
        "6 abas interativas (Painel, Auditoria, Infográfico Multiagêntico, Relatório PDF, Guia Visual e Dados Abertos), gráficos Chart.js, simulador R$ 100 e rotina diária no GitHub Actions."
    },
    en: {
      title: "Source 1016 Observatory — Water Use Charges (ANA)",
      shortLabel: "Source 1016 — Water Charges / ANA (2017–2026)",
      category: "Data & Public Policy",
      status: "Daily Update • SIOP",
      primaryCta: "Open Source 1016 Dashboard",
      summary:
        "Interactive dashboard, 10-year audit, and citizen simulator tracking Federal Budget Source 1016 (formerly 116) and Water Use Charge transfers to Basin Agencies under ANA management.",
      dataHighlight:
        "2017–2026 historical series for Action 00LX via SIOP SPARQL (R$ 1.104B updated budget, 95.86% committed), expansion from 4 to 8 federal river basins, and surplus tracking (Source 316 → 3016).",
      governanceHighlight:
        "Cent-level mathematical audit (R$ 0.00 discrepancy) of the 30.00% EC 135/2024 (DRU) cut in 2025 LOA (-R$ 46.97M) and confirmation of zero immobilization in Reserve 0Z00.",
      designHighlight:
        "6 interactive tabs (Dashboard, Technical Audit, Multi-Agent Infographic, PDF Executive Report, Visual Guide, and Open Data), Chart.js charts, R$ 100 simulator, and daily GitHub Actions updates."
    }
  },
  {
    id: "painel-cfurh-fonte1066",
    accent: "#0E7490",
    primaryUrl: "https://welles-abreu.github.io/painel-cfurh-fonte1066/",
    secondaryLinks: [
      { label: { pt: "Vídeo Tutorial", en: "Video Tutorial" }, url: "https://github.com/welles-abreu/painel-cfurh-fonte1066/blob/main/assets/tutorial_painel_fonte1066.mp4" },
      { label: { pt: "Dados Abertos", en: "Open Data" }, url: "https://github.com/welles-abreu/painel-cfurh-fonte1066/tree/main/data" },
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/painel-cfurh-fonte1066" }
    ],
    pt: {
      title: "Observatório da Fonte 1066 & CFURH (2017–2026)",
      shortLabel: "Fonte 1066 & CFURH (2017–2026)",
      category: "Dados & Políticas Públicas",
      status: "Atualização Diária • SIOP & ANEEL",
      primaryCta: "Abrir Painel Fonte 1066",
      summary:
        "Painel interativo, auditoria técnica de 10 anos e simulador cidadão sobre a Compensação Financeira pela Utilização de Recursos Hídricos (CFURH) e a execução da Fonte Orçamentária 1066 no Orçamento Federal.",
      dataHighlight:
        "Cruza dados abertos da ANEEL (arrecadação de R$ 2,62 bi na LOA 2026) com SIOP SPARQL (Ação 20VS — PNRH e Reserva 0Z00 na UO 53101) de 2017 a 2026 + PLOA 2027.",
      governanceHighlight:
        "Auditoria ao centavo do rateio legal da CFURH, impacto da DRU de 30% (EC nº 135/2024) e diagnóstico da retenção de 99,18% na Reserva 0Z00 em 2026 (99,75% no PLOA 2027) sob a LC nº 200/2023.",
      designHighlight:
        "6 abas interativas (Painel, Auditoria, Infográfico Multiagêntico, Relatório PDF, Vídeo Tutorial em HD e Dados Abertos), simulador R$ 100 e atualização diária automática."
    },
    en: {
      title: "Source 1066 & CFURH Observatory (2017–2026)",
      shortLabel: "Source 1066 & CFURH (2017–2026)",
      category: "Data & Public Policy",
      status: "Daily Update • SIOP & ANEEL",
      primaryCta: "Open Source 1066 Dashboard",
      summary:
        "Interactive dashboard, 10-year technical audit, and citizen simulator tracking Hydropower Water Compensation (CFURH) and Federal Budget Source 1066 execution.",
      dataHighlight:
        "Cross-references ANEEL open data (R$ 2.62B collection in 2026 LOA) with SIOP SPARQL (Action 20VS — PNRH and Reserve 0Z00 in UO 53101) across 2017–2026 + 2027 PLOA.",
      governanceHighlight:
        "Cent-level audit of CFURH legal revenue-sharing, 30% DRU impact (EC 135/2024), and diagnosis of 99.18% immobilization in Reserve 0Z00 in 2026 (99.75% in 2027 PLOA) under LC 200/2023.",
      designHighlight:
        "6 interactive tabs (Dashboard, Technical Audit, Multi-Agent Infographic, PDF Executive Report, HD Video Tutorial, and Open Data), R$ 100 simulator, and automated daily updates."
    }
  },
  {
    id: "00sx_2026_Alteracoes",
    accent: "#1D4ED8",
    primaryUrl: "https://welles-abreu.github.io/00sx_2026_Alteracoes/",
    secondaryLinks: [
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/00sx_2026_Alteracoes" }
    ],
    pt: {
      title: "Painel 00SX — Alterações Orçamentárias (LOA 2026)",
      shortLabel: "00SX Alterações 2026",
      category: "Dados & Políticas Públicas",
      status: "Publicado • SIOP & SIAFI",
      primaryCta: "Abrir Painel 00SX",
      summary:
        "Monitoramento interativo das alterações orçamentárias e créditos adicionais da Ação 00SX no exercício de 2026, com filtros por órgão, unidade orçamentária e modalidade.",
      dataHighlight:
        "Consolida registros oficiais do SIOP e SIAFI para a Ação 00SX no exercício financeiro de 2026, com detalhamento por ato legal e dotação atualizada.",
      governanceHighlight:
        "Amplia a transparência sobre remanejamentos e suplementações orçamentárias, permitindo rastreabilidade cidadã e análise técnica de alterações na LOA.",
      designHighlight:
        "Tabela ordenável, busca instantânea, indicadores consolidados e interface responsiva estática de carregamento rápido."
    },
    en: {
      title: "00SX Dashboard — Budget Amendments (2026 LOA)",
      shortLabel: "00SX Amendments 2026",
      category: "Data & Public Policy",
      status: "Published • SIOP & SIAFI",
      primaryCta: "Open 00SX Dashboard",
      summary:
        "Interactive monitoring of budget amendments and supplementary credits for Action 00SX in FY 2026, with filters by agency, budget unit, and modality.",
      dataHighlight:
        "Consolidates official SIOP and SIAFI records for Action 00SX in FY 2026, detailing legal instruments and updated appropriations.",
      governanceHighlight:
        "Enhances transparency over budget reallocations and supplementary credits, enabling citizen traceability and technical analysis of LOA changes.",
      designHighlight:
        "Sortable table, instant search, consolidated KPIs, and fast-loading responsive static interface."
    }
  },
  {
    id: "midr-governanca-apresentacao",
    accent: "#0F766E",
    primaryUrl: "https://welles-abreu.github.io/midr-governanca-apresentacao/",
    secondaryLinks: [
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/midr-governanca-apresentacao" }
    ],
    pt: {
      title: "Governança Orçamentária no MIDR — Apresentação Executiva",
      shortLabel: "MIDR Governança",
      category: "Gestão & Governança",
      status: "Publicado • Apresentação",
      primaryCta: "Ver Apresentação",
      summary:
        "Apresentação executiva interativa sobre governança orçamentária, alinhamento estratégico e monitoramento da execução no Ministério da Integração e do Desenvolvimento Regional (MIDR).",
      dataHighlight:
        "Estrutura indicadores de execução, governança de programas finalísticos e diagnóstico institucional do ciclo orçamentário no âmbito do MIDR.",
      governanceHighlight:
        "Sintetiza práticas de governança pública voltadas à efetividade do gasto, coordenação interinstitucional e prestação de contas.",
      designHighlight:
        "Slides web interativos com navegação por teclado, síntese visual e foco executivo."
    },
    en: {
      title: "Budget Governance at MIDR — Executive Presentation",
      shortLabel: "MIDR Governance",
      category: "Management & Governance",
      status: "Published • Presentation",
      primaryCta: "Open Presentation",
      summary:
        "Interactive executive presentation on budget governance, strategic alignment, and execution monitoring at the Ministry of Integration and Regional Development (MIDR).",
      dataHighlight:
        "Structures execution indicators, program governance, and institutional diagnostics of the budget cycle within MIDR.",
      governanceHighlight:
        "Synthesizes public governance practices aimed at spending effectiveness, inter-institutional coordination, and accountability.",
      designHighlight:
        "Interactive web slides with keyboard navigation, visual synthesis, and executive focus."
    }
  },
  {
    id: "midr-relatorio-setorial-ploa2027",
    accent: "#B45309",
    primaryUrl: "https://welles-abreu.github.io/midr-relatorio-setorial-ploa2027/",
    secondaryLinks: [
      { label: { pt: "Repositório GitHub", en: "GitHub Repo" }, url: "https://github.com/welles-abreu/midr-relatorio-setorial-ploa2027" }
    ],
    pt: {
      title: "Relatório Setorial MIDR — PLOA 2027",
      shortLabel: "MIDR PLOA 2027",
      category: "Dados & Políticas Públicas",
      status: "Publicado • PLOA 2027",
      primaryCta: "Abrir Relatório",
      summary:
        "Análise técnica setorial do Projeto de Lei Orçamentária Anual (PLOA) 2027 para o Ministério da Integração e do Desenvolvimento Regional, com foco em prioridades e restrições fiscais.",
      dataHighlight:
        "Examina dotações propostas no PLOA 2027 por programa, ação e unidade orçamentária do MIDR em comparação à série recente.",
      governanceHighlight:
        "Apoia o planejamento setorial e o debate legislativo qualificado sobre investimentos regionais, segurança hídrica e defesa civil.",
      designHighlight:
        "Relatório web navegável com quadros analíticos, indicadores comparativos e layout preparado para leitura e impressão."
    },
    en: {
      title: "MIDR Sectoral Report — 2027 PLOA",
      shortLabel: "MIDR 2027 PLOA",
      category: "Data & Public Policy",
      status: "Published • 2027 PLOA",
      primaryCta: "Open Report",
      summary:
        "Sectoral technical analysis of the 2027 Annual Budget Bill (PLOA) for the Ministry of Integration and Regional Development, focusing on priorities and fiscal constraints.",
      dataHighlight:
        "Examines proposed 2027 PLOA appropriations by program, action, and budget unit within MIDR compared to recent fiscal years.",
      governanceHighlight:
        "Supports sectoral planning and informed legislative debate on regional investments, water security, and civil defense.",
      designHighlight:
        "Navigable web report with analytical tables, comparative indicators, and print-ready layout."
    }
  }
];

const GOVERNANCE_CONCEPTS = [
  {
    pt: {
      tag: "Pilar 1 • Abertura & Sociedade",
      title: "Orçamento Aberto e Desenvolvimento Social",
      description:
        "O orçamento público não é apenas peça contábil: quando estruturado com transparência ativa, participação e engajamento colaborativo de stakeholders, torna-se vetor de desenvolvimento humano e emancipação social.",
      evidence: "Base: Tese de Doutorado UnB (2017); Emerald Publishing (2023); RAP/FGV (2018); CGG/UnB (2016)."
    },
    en: {
      tag: "Pillar 1 • Openness & Society",
      title: "Open Budgeting & Social Development",
      description:
        "The public budget is not merely an accounting instrument: when structured with active transparency, participation, and collaborative stakeholder engagement, it becomes a driver of human development and social emancipation.",
      evidence: "Source: PhD Thesis UnB (2017); Emerald Publishing (2023); RAP/FGV (2018); CGG/UnB (2016)."
    }
  },
  {
    pt: {
      tag: "Pilar 2 • Integridade & Controle",
      title: "Transparência Fiscal, Democracia e Integridade",
      description:
        "A transparência fiscal reduz a percepção de corrupção, mas seu efeito transformador depende da solidez democrática e do equilíbrio de poderes entre Estado e sociedade ('Shackling the Leviathan' e Tríade da Integridade).",
      evidence: "Base: Public Management Review (2021); RCO/FEA-USP (2021); O Estado de S. Paulo (2025)."
    },
    en: {
      tag: "Pillar 2 • Integrity & Control",
      title: "Fiscal Transparency, Democracy & Integrity",
      description:
        "Fiscal transparency reduces perceived corruption, but its transformative impact depends on democratic strength and balanced state-society powers ('Shackling the Leviathan' and Integrity Triad).",
      evidence: "Source: Public Management Review (2021); RCO/FEA-USP (2021); O Estado de S. Paulo (2025)."
    }
  },
  {
    pt: {
      tag: "Pilar 3 • Estratégia & Federalismo",
      title: "Planejamento Plurianual e Autonomia Fiscal",
      description:
        "PPA e LOA precisam operar como mecanismos complementares e realistas. Superar a rigidez orçamentária e as assimetrias territoriais exige fortalecer a autonomia fiscal local e a alocação baseada em evidências.",
      evidence: "Base: IPEA TD 2674 / BAPI 28 / BRUA 22; RSP/ENAP (2024); EBAP (2026)."
    },
    en: {
      tag: "Pillar 3 • Strategy & Federalism",
      title: "Multi-Year Planning & Fiscal Autonomy",
      description:
        "Multi-year plans (PPA) and annual budgets (LOA) must work as complementary, realistic tools. Overcoming budget rigidity and territorial asymmetries requires strengthening local fiscal autonomy and evidence-based allocation.",
      evidence: "Source: IPEA TD 2674 / BAPI 28 / BRUA 22; RSP/ENAP (2024); EBAP (2026)."
    }
  },
  {
    pt: {
      tag: "Pilar 4 • Pessoas & Eficiência",
      title: "Estratégia e Liderança visando melhorar a Governança Pública",
      description:
        "Para além do foco exclusivo no controle formal, a governança pública humanizada articula estratégia, liderança e revisão de gastos (Spending Review) para ampliar o bem-estar social sem sacrificar políticas finalísticas.",
      evidence: "Base: ReGOV (2022); Código de Boas Práticas RGB (2021); Veja / INAC (2026)."
    },
    en: {
      tag: "Pillar 4 • People & Efficiency",
      title: "Strategy & Leadership to Improve Public Governance",
      description:
        "Beyond an exclusive focus on formal compliance, humanized public governance aligns strategy, leadership, and Spending Review to expand social well-being without cutting citizen-facing policies.",
      evidence: "Source: ReGOV (2022); RGB Good Governance Code (2021); Veja / INAC (2026)."
    }
  }
];

let activeCategory = "ALL";
let searchQuery = "";

function getLang() {
  return window.PORTAL_LANG === "en" ? "en" : "pt";
}

function applyStaticTranslations() {
  const lang = getLang();
  const dict = UI_I18N[lang];
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  const btn = document.getElementById("langToggle");
  const btnMob = document.getElementById("langToggleMobile");
  const nextLabel = lang === "pt" ? "EN" : "PT";
  if (btn) btn.textContent = nextLabel;
  if (btnMob) btnMob.textContent = nextLabel;
}

function renderAuthorLinks() {
  const lang = getLang();
  const quickContainer = document.getElementById("authorQuickLinks");
  const gridContainer = document.getElementById("authorLinksGrid");

  if (quickContainer) {
    quickContainer.innerHTML = AUTHOR_LINKS.map(
      (item) =>
        `<a class="quick-pill" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label} ↗</a>`
    ).join("");
  }

  if (gridContainer) {
    gridContainer.innerHTML = AUTHOR_LINKS.map(
      (item) => `
        <a class="author-link-card" href="${item.url}" target="_blank" rel="noopener noreferrer">
          <strong>${item.label} ↗</strong>
          <span>${item.subtitle[lang]}</span>
        </a>
      `
    ).join("");
  }
}

function renderQuickMenu() {
  const lang = getLang();
  const list = document.getElementById("quickMenuList");
  const countBadge = document.getElementById("projectCountBadge");
  if (!list) return;

  const quickProjects = PROJECTS.filter((p) => p.id !== "pagina-profissional");

  if (countBadge) {
    countBadge.textContent =
      lang === "en"
        ? `${quickProjects.length} featured projects`
        : `${quickProjects.length} projetos em destaque`;
  }

  list.innerHTML = quickProjects
    .map((project) => {
      const t = project[lang];
      return `
        <li class="quick-menu-item">
          <a href="${project.primaryUrl}" target="_blank" rel="noopener noreferrer">
            <span>
              <span class="quick-menu-title">${t.shortLabel}</span>
              <span class="quick-menu-sub">${t.category} • ${t.status}</span>
            </span>
            <span class="quick-menu-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      `;
    })
    .join("");
}

function renderFilters() {
  const lang = getLang();
  const container = document.getElementById("categoryFilters");
  if (!container) return;

  const allLabel = lang === "en" ? "All" : "Todos";
  const categories = ["ALL", ...new Set(PROJECTS.map((p) => p[lang].category))];

  container.innerHTML = categories
    .map(
      (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeCategory ? "active" : ""}"
          data-category="${cat}"
        >${cat === "ALL" ? allLabel : cat}</button>
      `
    )
    .join("");

  container.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const lang = getLang();
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const labels =
    lang === "en"
      ? {
          data: "Data & Scale:",
          gov: "Budgetary Governance:",
          design: "Design & Architecture:",
          emptyTitle: `No project found for "${searchQuery}"`,
          emptyDesc: 'Try clearing the search filter or selecting the "All" category.'
        }
      : {
          data: "Dados & Escala:",
          gov: "Governança Orçamentária:",
          design: "Design & Arquitetura:",
          emptyTitle: `Nenhum projeto encontrado para "${searchQuery}"`,
          emptyDesc: 'Tente limpar o filtro de busca ou selecionar a categoria "Todos".'
        };

  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const t = p[lang];
    const matchesCategory = activeCategory === "ALL" || t.category === activeCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [
      t.title,
      t.category,
      t.summary,
      t.dataHighlight,
      t.governanceHighlight,
      t.designHighlight
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="future-slot" style="grid-column: 1 / -1;">
        <div class="future-slot-icon">?</div>
        <div>
          <h3>${labels.emptyTitle}</h3>
          <p>${labels.emptyDesc}</p>
        </div>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const t = p[lang];
      return `
        <article class="project-card" style="--card-accent: ${p.accent};">
          <div class="project-top">
            <span class="project-badge">${t.category}</span>
            <span class="project-status">${t.status}</span>
          </div>

          <h3>${t.title}</h3>
          <p class="project-summary">${t.summary}</p>

          <div class="project-pillars">
            <div class="pillar-row">
              <span class="pillar-label">${labels.data}</span> ${t.dataHighlight}
            </div>
            <div class="pillar-row">
              <span class="pillar-label">${labels.gov}</span> ${t.governanceHighlight}
            </div>
            <div class="pillar-row">
              <span class="pillar-label">${labels.design}</span> ${t.designHighlight}
            </div>
          </div>

          <div class="project-actions">
            <a class="btn btn-primary btn-sm" href="${p.primaryUrl}" target="_blank" rel="noopener noreferrer">
              ${t.primaryCta} ↗
            </a>
            <div class="project-secondary-links">
              ${p.secondaryLinks
                .map(
                  (link) =>
                    `<a class="link-chip" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label[lang]}</a>`
                )
                .join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderConcepts() {
  const lang = getLang();
  const grid = document.getElementById("conceptsGrid");
  if (!grid) return;

  const refLabel = lang === "en" ? "Reference:" : "Referência:";

  grid.innerHTML = GOVERNANCE_CONCEPTS.map((c) => {
    const t = c[lang];
    return `
      <article class="concept-card">
        <span class="concept-tag">${t.tag}</span>
        <h3>${t.title}</h3>
        <p>${t.description}</p>
        <div class="concept-evidence">
          <strong>${refLabel}</strong> ${t.evidence}
        </div>
      </article>
    `;
  }).join("");
}

function toggleLanguage() {
  window.PORTAL_LANG = getLang() === "pt" ? "en" : "pt";
  activeCategory = "ALL";
  applyStaticTranslations();
  renderAuthorLinks();
  renderQuickMenu();
  renderFilters();
  renderProjects();
  renderConcepts();
  if (typeof window.rerenderCuradoria === "function") {
    window.rerenderCuradoria();
  }
}

function setupControls() {
  const searchInput = document.getElementById("projectSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });
  }

  const langBtn = document.getElementById("langToggle");
  const langBtnMob = document.getElementById("langToggleMobile");
  if (langBtn) langBtn.addEventListener("click", toggleLanguage);
  if (langBtnMob) langBtnMob.addEventListener("click", toggleLanguage);

  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const isHidden = drawer.hasAttribute("hidden");
      if (isHidden) {
        drawer.removeAttribute("hidden");
        toggle.setAttribute("aria-expanded", "true");
      } else {
        drawer.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyStaticTranslations();
  renderAuthorLinks();
  renderQuickMenu();
  renderFilters();
  renderProjects();
  renderConcepts();
  setupControls();
});
