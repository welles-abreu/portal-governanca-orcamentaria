/**
 * Curadoria Científica Diária sobre Governança Orçamentária no Setor Público.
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
    verificado_em: "Crossref API (HTTP 200)"
  },
  historico: []
};

function formatPtDate(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function renderCuradoria(data) {
  const todayContainer = document.getElementById("curadoriaHoje");
  const historyContainer = document.getElementById("curadoriaHistorico");
  const countBadge = document.getElementById("curadoriaCount");

  const hoje = data?.hoje;
  const historico = Array.isArray(data?.historico) ? data.historico : [];

  if (todayContainer && hoje) {
    todayContainer.innerHTML = `
      <div class="curadoria-today-top">
        <span class="curadoria-date-badge">Sugestão de Hoje • ${formatPtDate(hoje.data)}</span>
        <span class="curadoria-verified-badge">✓ ${hoje.verificado_em || "DOI Verificado"}</span>
      </div>
      <h3>${hoje.titulo}</h3>
      <p class="curadoria-meta">
        <strong>Autores:</strong> ${hoje.autores} • <strong>Periódico:</strong> <em>${hoje.periodico}</em> (${hoje.ano}) • <strong>DOI:</strong> <code>${hoje.doi}</code>
      </p>
      <p class="curadoria-summary">${hoje.resumo}</p>
      <div class="curadoria-actions">
        <a class="btn btn-primary btn-sm" href="${hoje.url}" target="_blank" rel="noopener noreferrer">
          Acessar Artigo Científico ↗
        </a>
      </div>
    `;
  }

  if (countBadge) {
    countBadge.textContent =
      historico.length === 1
        ? "1 leitura anterior"
        : `${historico.length} leituras anteriores`;
  }

  if (historyContainer) {
    if (historico.length === 0) {
      historyContainer.innerHTML = `
        <li class="curadoria-empty">
          <strong>Acervo em construção:</strong> a partir da próxima atualização diária, a leitura recomendada de hoje será arquivada automaticamente nesta lista para consulta contínua, garantindo que nenhum artigo seja repetido.
        </li>
      `;
    } else {
      historyContainer.innerHTML = historico
        .map(
          (item) => `
            <li class="curadoria-history-item">
              <div class="curadoria-history-main">
                <span class="curadoria-history-date">${formatPtDate(item.data)}</span>
                <h4>${item.titulo}</h4>
                <p class="curadoria-history-meta">${item.autores} • <em>${item.periodico}</em> (${item.ano})</p>
                <p class="curadoria-history-summary">${item.resumo}</p>
              </div>
              <a class="link-chip" href="${item.url}" target="_blank" rel="noopener noreferrer">
                Ler artigo ↗
              </a>
            </li>
          `
        )
        .join("");
    }
  }
}

async function initCuradoria() {
  try {
    const resp = await fetch("data/curadoria.json", { cache: "no-store" });
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const data = await resp.json();
    renderCuradoria(data);
  } catch {
    renderCuradoria(CURADORIA_FALLBACK);
  }
}

document.addEventListener("DOMContentLoaded", initCuradoria);
