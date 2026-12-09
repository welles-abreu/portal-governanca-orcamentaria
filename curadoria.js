/**
 * Curadoria Científica Diária bilíngue (PT/EN) sobre Governança Orçamentária no Setor Público.
 * Lê data/curadoria.json (atualizado diariamente com verificação Crossref/OpenAlex).
 */

const CURADORIA_FALLBACK = {
  ultima_atualizacao: "2026-12-05T10:26:31-03:00",
  fonte_verificacao: "Crossref REST API & OpenAlex",
  hoje: {
    data: "2026-12-05",
    titulo:
      "Budgetary governance and accountability in public sector organisations: An institutional and critical realism approach",
    autores: "Jean Claude Mutiganda",
    periodico: "Critical Perspectives on Accounting",
    ano: 2013,
    doi: "10.1016/j.cpa.2013.08.003",
    url: "https://doi.org/10.1016/j.cpa.2013.08.003",
    resumo:
      "O artigo analisa como mecanismos institucionalizados de governança orçamentária e políticas fiscais moldam a accountability entre gestores e atores políticos em organizações do setor público, utilizando uma abordagem institucional e de realismo crítico.",
    resumo_en:
      "This paper examines how institutionalized budgetary governance mechanisms and fiscal policies shape accountability among managers and political actors in public sector organizations, using an institutional and critical realism approach.",
    verificado_em: "Crossref API (HTTP 200)"
  },
  historico: []
};

let latestCuradoriaData = CURADORIA_FALLBACK;

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url) {
  const s = String(url ?? "").trim();
  return /^https?:\/\//i.test(s) ? esc(s) : "#";
}

function formatCuradoriaDate(isoDate, lang) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return lang === "en"
    ? `${parts[0]}-${parts[1]}-${parts[2]}`
    : `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function renderCuradoria(data) {
  latestCuradoriaData = data || CURADORIA_FALLBACK;
  const lang = window.PORTAL_LANG === "en" ? "en" : "pt";
  const todayContainer = document.getElementById("curadoriaHoje");
  const historyContainer = document.getElementById("curadoriaHistorico");
  const countBadge = document.getElementById("curadoriaCount");

  const labels =
    lang === "en"
      ? {
          today: "Today's Pick",
          authors: "Authors:",
          journal: "Journal:",
          readCta: "Access Scientific Article ↗",
          readPrev: "Read article ↗",
          emptyTitle: "Archive in progress:",
          emptyBody:
            "Starting with the next daily update, today's recommended reading will be automatically archived in this list for ongoing consultation, ensuring no article is ever repeated."
        }
      : {
          today: "Sugestão de Hoje",
          authors: "Autores:",
          journal: "Periódico:",
          readCta: "Acessar Artigo Científico ↗",
          readPrev: "Ler artigo ↗",
          emptyTitle: "Acervo em construção:",
          emptyBody:
            "a partir da próxima atualização diária, a leitura recomendada de hoje será arquivada automaticamente nesta lista para consulta contínua, garantindo que nenhum artigo seja repetido."
        };

  const hoje = latestCuradoriaData?.hoje;
  const historico = Array.isArray(latestCuradoriaData?.historico)
    ? latestCuradoriaData.historico
    : [];

  if (todayContainer && hoje) {
    const summaryText =
      lang === "en" && hoje.resumo_en ? hoje.resumo_en : hoje.resumo;
    todayContainer.innerHTML = `
      <div class="curadoria-today-top">
        <span class="curadoria-date-badge">${esc(labels.today)} • ${esc(formatCuradoriaDate(hoje.data, lang))}</span>
        <span class="curadoria-verified-badge">✓ ${esc(hoje.verificado_em || "DOI Verified")}</span>
      </div>
      <h3>${esc(hoje.titulo)}</h3>
      <p class="curadoria-meta">
        <strong>${esc(labels.authors)}</strong> ${esc(hoje.autores)} • <strong>${esc(labels.journal)}</strong> <em>${esc(hoje.periodico)}</em> (${esc(hoje.ano)}) • <strong>DOI:</strong> <code>${esc(hoje.doi)}</code>
      </p>
      <p class="curadoria-summary">${esc(summaryText)}</p>
      <div class="curadoria-actions">
        <a class="btn btn-primary btn-sm" href="${safeUrl(hoje.url)}" target="_blank" rel="noopener noreferrer">
          ${esc(labels.readCta)}
        </a>
      </div>
    `;
  }

  if (countBadge) {
    if (lang === "en") {
      countBadge.textContent =
        historico.length === 1
          ? "1 previous reading"
          : `${historico.length} previous readings`;
    } else {
      countBadge.textContent =
        historico.length === 1
          ? "1 leitura anterior"
          : `${historico.length} leituras anteriores`;
    }
  }

  if (historyContainer) {
    if (historico.length === 0) {
      historyContainer.innerHTML = `
        <li class="curadoria-empty">
          <strong>${esc(labels.emptyTitle)}</strong> ${esc(labels.emptyBody)}
        </li>
      `;
    } else {
      historyContainer.innerHTML = historico
        .map((item) => {
          const itemSummary =
            lang === "en" && item.resumo_en ? item.resumo_en : item.resumo;
          return `
            <li class="curadoria-history-item">
              <div class="curadoria-history-main">
                <span class="curadoria-history-date">${esc(formatCuradoriaDate(item.data, lang))}</span>
                <h4>${esc(item.titulo)}</h4>
                <p class="curadoria-history-meta">${esc(item.autores)} • <em>${esc(item.periodico)}</em> (${esc(item.ano)})</p>
                <p class="curadoria-history-summary">${esc(itemSummary)}</p>
              </div>
              <a class="link-chip" href="${safeUrl(item.url)}" target="_blank" rel="noopener noreferrer">
                ${esc(labels.readPrev)}
              </a>
            </li>
          `;
        })
        .join("");
    }
  }
}

window.rerenderCuradoria = () => renderCuradoria(latestCuradoriaData);

async function initCuradoria() {
  try {
    const resp = await fetch("data/curadoria.json", { cache: "no-store" });
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const data = await resp.json();
    renderCuradoria(data);
  } catch (err) {
    console.warn("Falha ao carregar data/curadoria.json; utilizando fallback local:", err);
    renderCuradoria(CURADORIA_FALLBACK);
  }
}

document.addEventListener("DOMContentLoaded", initCuradoria);
