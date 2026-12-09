# Portal de Governança Orçamentária — Welles Matias de Abreu

Portal centralizado para acesso aos projetos de dados abertos, inovação orçamentária, políticas públicas, curadoria científica diária e produção acadêmica de **Welles Matias de Abreu**.

- **URL ao vivo:** https://welles-abreu.github.io/portal-governanca-orcamentaria/
- **Infográfico:** https://welles-abreu.github.io/portal-governanca-orcamentaria/infografico.html
- **Vídeo Tutorial:** https://welles-abreu.github.io/portal-governanca-orcamentaria/video_tutorial.html
- **Repositório:** https://github.com/welles-abreu/portal-governanca-orcamentaria

## Recursos do Portal

- **Catálogo bilíngue (PT/EN)** com busca e filtro por categoria (`projects.js`).
- **Curadoria Científica Diária** verificada via Crossref REST API e OpenAlex (`curadoria.js` + `data/curadoria.json`), sem repetições.
- **Infográfico de Arquitetura Agêntica** (`infografico.html`) e **Vídeo Tutorial interativo narrado** (`video_tutorial.html`).
- **Acessibilidade e SEO:** skip-links, `:focus-visible`, Open Graph, Twitter Cards, `robots.txt`, `sitemap.xml` e `favicon.svg`.

## Stack

- HTML5 semântico, CSS3 responsivo (`styles.css`), JavaScript Vanilla ES6+ (`projects.js`, `curadoria.js`)
- Automação diária via PowerShell (`update_curadoria_diaria.ps1`) / GitHub Actions e APIs OpenAlex & Crossref
- Hospedagem estática no GitHub Pages

## Estrutura do Projeto

```text
.
├── assets/                     # Retrato e ativos visuais
├── data/curadoria.json         # Base da curadoria científica diária
├── scripts/                    # Scripts auxiliares de atualização
├── index.html                  # Portal principal bilíngue
├── infografico.html            # Infográfico da arquitetura agêntica
├── video_tutorial.html         # Tutorial narrado em pt-BR
├── projects.js                 # Catálogo PROJECTS, conceitos e i18n
├── curadoria.js                # Renderização segura da curadoria diária
├── styles.css                  # Design system e responsividade
├── update_curadoria_diaria.ps1 # Rotina de atualização diária (Crossref/OpenAlex)
├── favicon.svg                 # Ícone SVG do portal
├── robots.txt                  # Regras de indexação
├── sitemap.xml                 # Mapa do site
├── LICENSE                     # Licença MIT (2026 Welles Matias de Abreu)
└── README.md                   # Documentação
```

## Como Adicionar Novos Projetos

Edite `projects.js` e adicione um novo objeto ao array `PROJECTS` seguindo o modelo bilíngue existente (`id`, `accent`, `primaryUrl`, `secondaryLinks`, `pt`, `en`).

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
