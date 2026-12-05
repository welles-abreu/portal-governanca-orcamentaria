/**
 * Catálogo central do Portal de Governança Orçamentária.
 * Para incorporar novos projetos futuramente, basta adicionar um novo objeto ao array PROJECTS.
 */

const AUTHOR_LINKS = [
  {
    label: "LinkedIn",
    subtitle: "Rede profissional",
    url: "https://www.linkedin.com/in/welles-abreu"
  },
  {
    label: "CV Lattes",
    subtitle: "Currículo CNPq",
    url: "https://busca-cv-lattes.cnpq.br/curriculo/4517474555485897"
  },
  {
    label: "ORCID",
    subtitle: "0000-0001-9612-5905",
    url: "https://orcid.org/0000-0001-9612-5905"
  },
  {
    label: "Google Scholar",
    subtitle: "Citações & artigos",
    url: "https://scholar.google.com/scholar?q=%22Welles+Matias+de+Abreu%22"
  },
  {
    label: "GitHub",
    subtitle: "@welles-abreu",
    url: "https://github.com/welles-abreu"
  },
  {
    label: "E-mail",
    subtitle: "wellesmatias@gmail.com",
    url: "mailto:wellesmatias@gmail.com"
  }
];

const PROJECTS = [
  {
    id: "pagina-profissional",
    title: "Minha Página Profissional e Acadêmica",
    shortLabel: "Página Profissional & Pesquisa",
    category: "Perfil & Pesquisa",
    status: "Ativo • Bilíngue (PT/EN)",
    accent: "#12283C",
    primaryUrl: "https://welles-abreu.github.io/",
    primaryCta: "Acessar Página",
    secondaryLinks: [
      { label: "GitHub", url: "https://github.com/welles-abreu/welles-abreu.github.io" },
      { label: "CV Lattes", url: "https://busca-cv-lattes.cnpq.br/curriculo/4517474555485897" }
    ],
    summary:
      "Portfólio institucional e acadêmico de Welles Matias de Abreu, reunindo 28+ anos de trajetória no setor público federal, docência e um catálogo pesquisável de artigos científicos, livros, capítulos e colunas na imprensa.",
    dataHighlight:
      "Catálogo estruturado de publicações (EBAP, PMR, RAP/FGV, RSP/ENAP, IPEA, Emerald, Routledge) com busca instantânea e filtros por categoria.",
    governanceHighlight:
      "Traduz pesquisas em Orçamento Aberto, Transparência Fiscal, Planejamento Plurianual e Governança Humanizada para linguagem prática ('Na prática').",
    designHighlight:
      "Tipografia editorial (Source Serif 4 + Plus Jakarta Sans), alternância PT/EN em tempo real e exportação executiva em PDF via @media print."
  },
  {
    id: "eco-sof",
    title: "ECO-SOF — Radar Inteligente de Eficiência do Custeio",
    shortLabel: "Projeto Inovador (ECO-SOF)",
    category: "Inovação & Eficiência",
    status: "Prêmio SOF • Multi-Agente",
    accent: "#0F766E",
    primaryUrl: "https://welles-abreu.github.io/eco-sof-premio-sof/dashboard/index.html",
    primaryCta: "Abrir Painel ECO-SOF",
    secondaryLinks: [
      { label: "Apresentação", url: "https://welles-abreu.github.io/eco-sof-premio-sof/presentation/slides_5min.html" },
      { label: "Repositório GitHub", url: "https://github.com/welles-abreu/eco-sof-premio-sof" }
    ],
    summary:
      "Solução inovadora de Spending Review que cruza execução orçamentária do SIOP (Ação 2000 / GND 3) com preços reais de compras no Compras.gov.br (CATMAT) para identificar espaço fiscal realocável com 0% de corte em políticas finalísticas.",
    dataHighlight:
      "1.422 compras homogêneas analisadas (R$ 101,35 mi), potencial de economia de R$ 4,03–6,51 mi e R$ 66,86 mi em créditos ociosos recorrentes em 14 UOs (universo GND 3 de R$ 12,55 bi).",
    governanceHighlight:
      "Estratificação rigorosa em 5 chaves, IA explicável (Isolation Forest + IQR/MAD), segregação de Restos a Pagar e saneamento LGPD Privacy by Design (204 MEIs e 1 CPF bloqueados).",
    designHighlight:
      "Dashboard HTML5 autônomo em 7 abas, gráficos 300 DPI, infográfico de arquitetura em 6 agentes especialistas e deck executivo com timer integrado."
  },
  {
    id: "operacao-carro-pipa",
    title: "Dados da Operação Carro-Pipa — Transição Hídrica",
    shortLabel: "Operação Carro-Pipa (2016–2026)",
    category: "Dados & Políticas Públicas",
    status: "Ativo • 828 Municípios",
    accent: "#0284C7",
    primaryUrl: "https://welles-abreu.github.io/operacao-carro-pipa-transicao-hidrica/",
    primaryCta: "Acessar Portal OCP",
    secondaryLinks: [
      { label: "Programa Interativo", url: "https://welles-abreu.github.io/operacao-carro-pipa-transicao-hidrica/programa.html" },
      { label: "Repositório GitHub", url: "https://github.com/welles-abreu/operacao-carro-pipa-transicao-hidrica" }
    ],
    summary:
      "Diagnóstico georreferenciado e plano de transição estruturante para reduzir a dependência crônica da Operação Carro-Pipa no Semiárido, substituindo gasto emergencial contínuo por infraestrutura hídrica permanente.",
    dataHighlight:
      "Integra SIOP (R$ 5,97 bi empenhados em 10 anos), ANA/SNIRH (828 municípios), SISAGUA (1.612 registros) e IBGE; projeta CAPEX de R$ 2,12 bi com redução de 57,3%/ano e payback em 5,33 anos.",
    governanceHighlight:
      "Índice objetivo 0–100 de priorização municipal (P1–P4) sem subjetividade política, matriz 5W2H para o MIDR e distinção transparente entre dados observados e estimados.",
    designHighlight:
      "Mapa georreferenciado em HTML5 Canvas (EPSG:4326), simulador financeiro em tempo real, gráficos SVG sem CDN e 7 CSVs auditáveis."
  },
  {
    id: "painel-irrigacao",
    title: "Painel de Irrigação — LOA 2026 (MIDR / Subfunção 607)",
    shortLabel: "Painel de Irrigação 2026",
    category: "Dados & Políticas Públicas",
    status: "Atualização Diária • SIOP",
    accent: "#1D4ED8",
    primaryUrl: "https://welles-abreu.github.io/painel-irrigacao-midr-2026/",
    primaryCta: "Abrir Painel 2026",
    secondaryLinks: [
      { label: "Infográfico", url: "https://welles-abreu.github.io/painel-irrigacao-midr-2026/infografico.html" },
      { label: "Repositório GitHub", url: "https://github.com/welles-abreu/painel-irrigacao-midr-2026" }
    ],
    summary:
      "Painel cidadão voltado ao acompanhamento diário do orçamento federal de irrigação (Subfunção 607, 100% concentrada no MIDR e suas vinculadas CODEVASF, DNOCS e SUDECO) com auditoria constitucional automática.",
    dataHighlight:
      "Extração automatizada via endpoint SPARQL do SIOP (PLOA R$ 25,56 mi, LOA Inicial R$ 56,31 mi, Atualizada R$ 164,48 mi, Empenhado R$ 111,42 mi, Pago R$ 76,26 mi).",
    governanceHighlight:
      "Auditoria em tempo real dos pisos constitucionais do Art. 42 do ADCT (50% Nordeste e 20% Centro-Oeste), com alternância explícita de denominador (Total Geral vs. Somente Regionalizado).",
    designHighlight:
      "Zero dependências externas, resumo executivo em linguagem simples ('glossário em 1 minuto'), barras de meta constitucional e gráfico SVG comparativo de estágios."
  },
  {
    id: "observatorio-orcamento-cidadao",
    title: "Observatório Orçamentário Cidadão — Transparência Multi-Esfera",
    shortLabel: "Observatório Orçamentário",
    category: "Dados & Políticas Públicas",
    status: "Atualização Diária • Federal, Estadual & Municipal",
    accent: "#0B4F6C",
    primaryUrl: "https://welles-abreu.github.io/observatorio-orcamento-cidadao/",
    primaryCta: "Acessar Observatório",
    secondaryLinks: [
      { label: "Relatório Diário", url: "https://welles-abreu.github.io/observatorio-orcamento-cidadao/#relatorios" },
      { label: "Repositório GitHub", url: "https://github.com/welles-abreu/observatorio-orcamento-cidadao" }
    ],
    summary:
      "Painel integrado de transparência orçamentária nas esferas Federal, Estadual e Municipal, cruzando execução orçamentária, contratações públicas e emendas parlamentares com foco estritamente técnico e apartidário.",
    dataHighlight:
      "Integra diariamente SICONFI/Tesouro Nacional (órgãos, UOs e ações), PNCP (contratações e favorecidos) e Emendas Parlamentares (RP6/RP7/RP8), com checagem automática de inconsistências.",
    governanceHighlight:
      "Tradução simplificada para a sociedade civil, glossário cidadão e repositório histórico de relatórios executivos diários com links permanentes para accountability local e nacional.",
    designHighlight:
      "Painel interativo em 5 visões (Orçamento, Contratações, Emendas, Análises Cruzadas e Repositório Diário), filtros por esfera/UF/município e exportação CSV."
  }
];

const GOVERNANCE_CONCEPTS = [
  {
    tag: "Pilar 1 • Abertura & Sociedade",
    title: "Orçamento Aberto e Desenvolvimento Social",
    description:
      "O orçamento público não é apenas peça contábil: quando estruturado com transparência ativa, participação e engajamento colaborativo de stakeholders, torna-se vetor de desenvolvimento humano e emancipação social.",
    evidence: "Base: Tese de Doutorado UnB (2017); Emerald Publishing (2023); RAP/FGV (2018); CGG/UnB (2016)."
  },
  {
    tag: "Pilar 2 • Integridade & Controle",
    title: "Transparência Fiscal, Democracia e Integridade",
    description:
      "A transparência fiscal reduz a percepção de corrupção, mas seu efeito transformador depende da solidez democrática e do equilíbrio de poderes entre Estado e sociedade ('Shackling the Leviathan' e Tríade da Integridade).",
    evidence: "Base: Public Management Review (2021); RCO/FEA-USP (2021); O Estado de S. Paulo (2025)."
  },
  {
    tag: "Pilar 3 • Estratégia & Federalismo",
    title: "Planejamento Plurianual e Autonomia Fiscal",
    description:
      "PPA e LOA precisam operar como mecanismos complementares e realistas. Superar a rigidez orçamentária e as assimetrias territoriais exige fortalecer a autonomia fiscal local e a alocação baseada em evidências.",
    evidence: "Base: IPEA TD 2674 / BAPI 28 / BRUA 22; RSP/ENAP (2024); EBAP (2026)."
  },
  {
    tag: "Pilar 4 • Pessoas & Eficiência",
    title: "Governança Pública Humanizada e Qualidade do Gasto",
    description:
      "Para além do foco exclusivo no controle formal, a governança humanizada articula estratégia, liderança e revisão de gastos (Spending Review) para ampliar o bem-estar social sem sacrificar políticas finalísticas.",
    evidence: "Base: ReGOV (2022); Código de Boas Práticas RGB (2021); Veja / INAC (2026)."
  }
];

function renderAuthorLinks() {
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
          <span>${item.subtitle}</span>
        </a>
      `
    ).join("");
  }
}

function renderQuickMenu() {
  const list = document.getElementById("quickMenuList");
  const countBadge = document.getElementById("projectCountBadge");
  if (!list) return;

  const quickProjects = PROJECTS.filter((p) => p.id !== "pagina-profissional");

  if (countBadge) {
    countBadge.textContent = `${quickProjects.length} projetos em destaque`;
  }

  list.innerHTML = quickProjects
    .map(
      (project) => `
      <li class="quick-menu-item">
        <a href="${project.primaryUrl}" target="_blank" rel="noopener noreferrer">
          <span>
            <span class="quick-menu-title">${project.shortLabel}</span>
            <span class="quick-menu-sub">${project.category} • ${project.status}</span>
          </span>
          <span class="quick-menu-arrow" aria-hidden="true">↗</span>
        </a>
      </li>
    `
    )
    .join("");
}

let activeCategory = "Todos";
let searchQuery = "";

function renderFilters() {
  const container = document.getElementById("categoryFilters");
  if (!container) return;

  const categories = ["Todos", ...new Set(PROJECTS.map((p) => p.category))];
  container.innerHTML = categories
    .map(
      (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeCategory ? "active" : ""}"
          data-category="${cat}"
        >${cat}</button>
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
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchesCategory = activeCategory === "Todos" || p.category === activeCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [
      p.title,
      p.category,
      p.summary,
      p.dataHighlight,
      p.governanceHighlight,
      p.designHighlight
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
          <h3>Nenhum projeto encontrado para "${searchQuery}"</h3>
          <p>Tente limpar o filtro de busca ou selecionar a categoria "Todos".</p>
        </div>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
        <article class="project-card" style="--card-accent: ${p.accent};">
          <div class="project-top">
            <span class="project-badge">${p.category}</span>
            <span class="project-status">${p.status}</span>
          </div>

          <h3>${p.title}</h3>
          <p class="project-summary">${p.summary}</p>

          <div class="project-pillars">
            <div class="pillar-row">
              <span class="pillar-label">Dados &amp; Escala:</span> ${p.dataHighlight}
            </div>
            <div class="pillar-row">
              <span class="pillar-label">Governança Orçamentária:</span> ${p.governanceHighlight}
            </div>
            <div class="pillar-row">
              <span class="pillar-label">Design &amp; Arquitetura:</span> ${p.designHighlight}
            </div>
          </div>

          <div class="project-actions">
            <a class="btn btn-primary btn-sm" href="${p.primaryUrl}" target="_blank" rel="noopener noreferrer">
              ${p.primaryCta} ↗
            </a>
            <div class="project-secondary-links">
              ${p.secondaryLinks
                .map(
                  (link) =>
                    `<a class="link-chip" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>`
                )
                .join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderConcepts() {
  const grid = document.getElementById("conceptsGrid");
  if (!grid) return;

  grid.innerHTML = GOVERNANCE_CONCEPTS.map(
    (c) => `
      <article class="concept-card">
        <span class="concept-tag">${c.tag}</span>
        <h3>${c.title}</h3>
        <p>${c.description}</p>
        <div class="concept-evidence">
          <strong>Referência:</strong> ${c.evidence}
        </div>
      </article>
    `
  ).join("");
}

function setupControls() {
  const searchInput = document.getElementById("projectSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });
  }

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
  renderAuthorLinks();
  renderQuickMenu();
  renderFilters();
  renderProjects();
  renderConcepts();
  setupControls();
});
