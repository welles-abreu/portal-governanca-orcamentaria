#!/usr/bin/env python3
"""
Rotina Diária de Verificação de Atualização do Portal de Governança Orçamentária.
Verifica disponibilidade HTTP (GitHub Pages) e frescor dos repositórios/workflows diários.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
from pathlib import Path
from typing import Any

import requests

ROOT_DIR = Path(__file__).resolve().parent.parent
PROJECTS_JS = ROOT_DIR / "projects.js"
STATUS_JSON = ROOT_DIR / "portal_status.json"
REPORT_MD = ROOT_DIR / "VERIFICATION_REPORT.md"

NOW_BRT = dt.datetime.now(dt.timezone(dt.timedelta(hours=-3)))
TODAY = NOW_BRT.strftime("%Y-%m-%d")

GH_TOKEN = os.environ.get("GITHUB_TOKEN", "").strip()
GH_HEADERS = {"Accept": "application/vnd.github+json"}
if GH_TOKEN:
    GH_HEADERS["Authorization"] = f"Bearer {GH_TOKEN}"


def extract_projects_urls(js_text: str) -> list[dict[str, Any]]:
    """Extrai blocos básicos dos projetos em projects.js sem depender de runtime JS."""
    pattern = re.compile(
        r'id:\s*"([^"]+)".*?title:\s*"([^"]+)".*?status:\s*"([^"]+)".*?primaryUrl:\s*"([^"]+)"',
        re.DOTALL,
    )
    items = []
    for match in pattern.finditer(js_text):
        pid, title, status, url = match.groups()
        # Tenta localizar o repositório GitHub associado no bloco seguinte
        slice_after = js_text[match.start():match.start() + 900]
        repo_match = re.search(r'https://github\.com/([^/]+/[^/"\s]+)', slice_after)
        items.append({
            "id": pid,
            "title": title,
            "declared_status": status,
            "primary_url": url,
            "github_repo": repo_match.group(1) if repo_match else None,
            "daily_expected": "Atualização Diária" in status,
        })
    return items


def check_http(url: str) -> dict[str, Any]:
    try:
        resp = requests.get(url, timeout=15, allow_redirects=True)
        return {"ok": resp.status_code == 200, "status_code": resp.status_code}
    except requests.RequestException as exc:
        return {"ok": False, "status_code": f"erro_{type(exc).__name__}"}


def check_github_repo(repo_slug: str) -> dict[str, Any]:
    info: dict[str, Any] = {"repo": repo_slug, "last_commit_at": None, "hours_since_commit": None, "last_workflow": None}
    try:
        c_resp = requests.get(
            f"https://api.github.com/repos/{repo_slug}/commits",
            params={"per_page": 1},
            headers=GH_HEADERS,
            timeout=15,
        )
        if c_resp.status_code == 200 and c_resp.json():
            commit_date_str = c_resp.json()[0]["commit"]["committer"]["date"]
            commit_dt = dt.datetime.fromisoformat(commit_date_str.replace("Z", "+00:00"))
            hours = round((dt.datetime.now(dt.timezone.utc) - commit_dt).total_seconds() / 3600, 1)
            info["last_commit_at"] = commit_date_str
            info["hours_since_commit"] = hours
    except requests.RequestException:
        pass

    try:
        w_resp = requests.get(
            f"https://api.github.com/repos/{repo_slug}/actions/runs",
            params={"per_page": 1},
            headers=GH_HEADERS,
            timeout=15,
        )
        if w_resp.status_code == 200:
            runs = w_resp.json().get("workflow_runs", [])
            if runs:
                info["last_workflow"] = {
                    "name": runs[0].get("name"),
                    "status": runs[0].get("status"),
                    "conclusion": runs[0].get("conclusion"),
                    "updated_at": runs[0].get("updated_at"),
                }
    except requests.RequestException:
        pass

    return info


def main() -> None:
    js_text = PROJECTS_JS.read_text(encoding="utf-8")
    projects = extract_projects_urls(js_text)
    results = []
    alerts = []

    for proj in projects:
        http_res = check_http(proj["primary_url"])
        gh_res = check_github_repo(proj["github_repo"]) if proj["github_repo"] else {}

        fresh_ok = True
        if proj["daily_expected"] and gh_res.get("hours_since_commit") is not None:
            if gh_res["hours_since_commit"] > 48:
                fresh_ok = False
                alerts.append(f"{proj['id']}: sem atualização há {gh_res['hours_since_commit']}h (>48h)")

        if not http_res["ok"]:
            alerts.append(f"{proj['id']}: URL indisponível ({http_res['status_code']})")

        results.append({
            **proj,
            "http": http_res,
            "github": gh_res,
            "fresh_ok": fresh_ok,
        })

    payload = {
        "verified_at": NOW_BRT.isoformat(timespec="seconds"),
        "date": TODAY,
        "total_projects": len(results),
        "alerts_count": len(alerts),
        "alerts": alerts,
        "projects": results,
    }
    STATUS_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    md = [
        f"# Relatório Diário de Verificação do Portal — {TODAY}",
        "",
        f"**Verificado em:** {NOW_BRT.isoformat(timespec='seconds')}  ",
        f"**Projetos monitorados:** {len(results)} · **Alertas:** {len(alerts)}",
        "",
        "| Projeto | URL | HTTP | Último Commit | Atualização Diária |",
        "|---|---|---|---|---|",
    ]
    for r in results:
        http_txt = "✅ 200" if r["http"]["ok"] else f"⚠️ {r['http']['status_code']}"
        hrs = r["github"].get("hours_since_commit")
        commit_txt = f"{hrs}h atrás" if hrs is not None else "N/D"
        daily_txt = "✅ Em dia" if (not r["daily_expected"] or r["fresh_ok"]) else "⚠️ Atrasado (>48h)"
        md.append(f"| {r['title']} | {r['primary_url']} | {http_txt} | {commit_txt} | {daily_txt} |")

    if alerts:
        md.extend(["", "## Alertas Detectados", ""])
        for a in alerts:
            md.append(f"- ⚠️ {a}")

    REPORT_MD.write_text("\n".join(md), encoding="utf-8")
    print(f"Verificação concluída: {len(results)} projetos, {len(alerts)} alertas.")


if __name__ == "__main__":
    main()
