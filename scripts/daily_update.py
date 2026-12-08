#!/usr/bin/env python3
"""
Rotina diária automática de atualização do Portal de Governança Orçamentária:
1. Curadoria Científica Diária (OpenAlex + verificação estrita Crossref API, sem repetições).
2. Monitoramento diário de status e última atualização dos 7 projetos vinculados no GitHub.
Usa apenas biblioteca padrão do Python (zero dependências externas).
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CURADORIA_PATH = ROOT / "data" / "curadoria.json"
STATUS_PATH = ROOT / "data" / "status_projetos.json"

BRT = dt.timezone(dt.timedelta(hours=-3))
HEADERS = {"User-Agent": "PortalGovernancaOrcamentaria/1.0 (https://welles-abreu.github.io/portal-governanca-orcamentaria/)"}

OPENALEX_QUERIES = [
    "budgetary governance public sector",
    "public budgeting governance accountability",
    "fiscal transparency open budget governance",
    "public sector budget performance governance",
]

LINKED_REPOS = [
    {
        "id": "pagina-profissional",
        "repo": "welles-abreu/welles-abreu.github.io",
        "url": "https://welles-abreu.github.io/",
    },
    {
        "id": "eco-sof",
        "repo": "welles-abreu/eco-sof-premio-sof",
        "url": "https://welles-abreu.github.io/eco-sof-premio-sof/dashboard/index.html",
    },
    {
        "id": "operacao-carro-pipa",
        "repo": "welles-abreu/operacao-carro-pipa-transicao-hidrica",
        "url": "https://welles-abreu.github.io/operacao-carro-pipa-transicao-hidrica/",
    },
    {
        "id": "painel-irrigacao",
        "repo": "welles-abreu/painel-irrigacao-midr-2026",
        "url": "https://welles-abreu.github.io/painel-irrigacao-midr-2026/",
    },
    {
        "id": "observatorio-orcamento-cidadao",
        "repo": "welles-abreu/observatorio-orcamento-cidadao",
        "url": "https://welles-abreu.github.io/observatorio-orcamento-cidadao/",
    },
    {
        "id": "painel-ana-fonte1016",
        "repo": "welles-abreu/painel-ana-fonte1016",
        "url": "https://welles-abreu.github.io/painel-ana-fonte1016/",
    },
    {
        "id": "painel-cfurh-fonte1066",
        "repo": "welles-abreu/painel-cfurh-fonte1066/",
        "url": "https://welles-abreu.github.io/painel-cfurh-fonte1066/",
    },
]


def fetch_json(url: str, timeout: int = 20) -> dict | list:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def check_http_status(url: str, timeout: int = 15) -> int:
    req = urllib.request.Request(url, headers=HEADERS, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return int(resp.status)
    except urllib.error.HTTPError as exc:
        return int(exc.code)
    except Exception:
        return 0


def reconstruct_abstract(inverted_index: dict | None, max_len: int = 320) -> str | None:
    if not inverted_index:
        return None
    words: dict[int, str] = {}
    for word, positions in inverted_index.items():
        for pos in positions:
            words[int(pos)] = word
    text = " ".join(words[k] for k in sorted(words))
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) < 40:
        return None
    if len(text) > max_len:
        text = text[: max_len - 3].rstrip() + "..."
    return text


def update_curadoria(today_str: str, now_iso: str, force: bool = False) -> bool:
    data = json.loads(CURADORIA_PATH.read_text(encoding="utf-8"))
    hoje = data.get("hoje") or {}
    historico = data.get("historico") or []

    if hoje.get("data") == today_str and not force:
        print(f"[curadoria] Já atualizada para {today_str}: {hoje.get('doi')}")
        return False

    used_dois = set()
    used_titles = set()
    for item in [hoje, *historico]:
        if isinstance(item, dict):
            if item.get("doi"):
                used_dois.add(item["doi"].strip().lower())
            if item.get("titulo"):
                used_titles.add(item["titulo"].strip().lower())

    selected = None
    for q in OPENALEX_QUERIES:
        if selected:
            break
        oa_url = (
            "https://api.openalex.org/works?"
            f"search={urllib.parse.quote(q)}&filter=type:article,has_doi:true&sort=cited_by_count:desc&per-page=30"
        )
        try:
            oa = fetch_json(oa_url)
        except Exception:
            continue

        for work in oa.get("results", []):
            raw_doi = work.get("doi")
            if not raw_doi:
                continue
            doi_clean = re.sub(r"^https?://doi\.org/", "", raw_doi).strip()
            if doi_clean.lower() in used_dois:
                continue

            try:
                cr = fetch_json(f"https://api.crossref.org/works/{urllib.parse.quote(doi_clean)}")
                msg = cr.get("message", {})
                titles = msg.get("title") or []
                containers = msg.get("container-title") or []
                if not titles or not containers:
                    continue

                title = re.sub(r"\s+", " ", titles[0]).strip()
                journal = re.sub(r"\s+", " ", containers[0]).strip()
                if title.lower() in used_titles:
                    continue

                date_parts = ((msg.get("published") or {}).get("date-parts") or [[work.get("publication_year") or 0]])[0]
                year = int(date_parts[0]) if date_parts else int(work.get("publication_year") or 0)

                authors_list = [
                    f"{a.get('given', '')} {a.get('family', '')}".strip()
                    for a in (msg.get("author") or [])
                ]
                authors_list = [a for a in authors_list if a]
                authors = ", ".join(authors_list) if authors_list else "Institutional authorship"

                abs_text = reconstruct_abstract(work.get("abstract_inverted_index"))
                if abs_text:
                    resumo_pt = f"Resumo (original): {abs_text}"
                    resumo_en = abs_text
                else:
                    resumo_pt = (
                        f"Estudo científico publicado em {journal} ({year}) sobre governança orçamentária, "
                        "accountability e gestão fiscal no setor público. Consulte o texto integral pelo link oficial do DOI."
                    )
                    resumo_en = (
                        f"Peer-reviewed study published in {journal} ({year}) examining budgetary governance, "
                        "accountability, and fiscal management in the public sector. Access the full text via the official DOI link."
                    )

                selected = {
                    "data": today_str,
                    "titulo": title,
                    "autores": authors,
                    "periodico": journal,
                    "ano": year,
                    "doi": doi_clean,
                    "url": f"https://doi.org/{doi_clean}",
                    "resumo": resumo_pt,
                    "resumo_en": resumo_en,
                    "verificado_em": "Crossref API & OpenAlex (HTTP 200)",
                }
                break
            except Exception:
                continue

    if not selected:
        raise RuntimeError("Nenhum artigo inédito verificado foi encontrado hoje.")

    new_history = ([hoje] if hoje else []) + historico
    new_payload = {
        "ultima_atualizacao": now_iso,
        "fonte_verificacao": "Crossref REST API & OpenAlex",
        "hoje": selected,
        "historico": new_history,
    }
    CURADORIA_PATH.write_text(json.dumps(new_payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[curadoria] Nova recomendação ({today_str}): {selected['titulo']} ({selected['doi']})")
    return True


def update_project_status(now_iso: str) -> None:
    items = []
    for proj in LINKED_REPOS:
        http_code = check_http_status(proj["url"])
        last_commit = None
        try:
            commits = fetch_json(f"https://api.github.com/repos/{proj['repo']}/commits?per_page=1")
            if isinstance(commits, list) and commits:
                last_commit = commits[0]["commit"]["committer"]["date"]
        except Exception:
            pass

        items.append(
            {
                "id": proj["id"],
                "repo": proj["repo"],
                "url": proj["url"],
                "http_status": http_code,
                "ultimo_commit_github": last_commit,
            }
        )

    status_payload = {
        "ultima_verificacao": now_iso,
        "projetos": items,
    }
    STATUS_PATH.write_text(json.dumps(status_payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[status] Verificados {len(items)} projetos vinculados em {now_iso}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Força seleção de novo artigo mesmo que a data seja hoje.")
    args = parser.parse_args()

    now_brt = dt.datetime.now(BRT)
    today_str = now_brt.strftime("%Y-%m-%d")
    now_iso = now_brt.isoformat(timespec="seconds")

    update_curadoria(today_str, now_iso, force=args.force)
    update_project_status(now_iso)


if __name__ == "__main__":
    main()
