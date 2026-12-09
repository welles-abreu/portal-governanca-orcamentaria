<#
.SYNOPSIS
Rotina diária de curadoria científica do Portal de Governança Orçamentária.
- Seleciona 1 artigo científico inédito sobre governança orçamentária no setor público via OpenAlex API.
- Verifica DOI, título, autores, periódico e ano diretamente na Crossref API (anti-alucinação).
- Move a recomendação do dia anterior para o histórico (sem repetições).
- Atualiza data/curadoria.json e publica no GitHub Pages.
#>

param(
    [switch]$ForceNewDay
)

$ErrorActionPreference = "Continue"
$root = $PSScriptRoot
$jsonPath = Join-Path $root "data\curadoria.json"
$ghCmd = Get-Command gh -ErrorAction SilentlyContinue
if (-not $ghCmd) {
    throw "GitHub CLI ('gh') não encontrado no PATH."
}
$gh = $ghCmd.Source
$owner = "welles-abreu"
$repo = "portal-governanca-orcamentaria"

$today = (Get-Date).ToString("yyyy-MM-dd")
$nowIso = (Get-Date).ToString("yyyy-MM-ddTHH:mm:sszzz")

if (-not (Test-Path $jsonPath)) {
    throw "Arquivo $jsonPath não encontrado."
}

$curadoria = Get-Content $jsonPath -Raw -Encoding UTF8 | ConvertFrom-Json

if ($curadoria.hoje.data -eq $today -and -not $ForceNewDay) {
    Write-Output "Curadoria de hoje ($today) já está atualizada: $($curadoria.hoje.doi)"
    exit 0
}

# Conjunto de DOIs e títulos já sugeridos (nunca repetir)
$usedDois = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
$usedTitles = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)

if ($curadoria.hoje) {
    if ($curadoria.hoje.doi) { [void]$usedDois.Add($curadoria.hoje.doi.Trim()) }
    if ($curadoria.hoje.titulo) { [void]$usedTitles.Add($curadoria.hoje.titulo.Trim()) }
}
foreach ($item in $curadoria.historico) {
    if ($item.doi) { [void]$usedDois.Add($item.doi.Trim()) }
    if ($item.titulo) { [void]$usedTitles.Add($item.titulo.Trim()) }
}

# Busca candidatos reais na OpenAlex API
$queries = @(
    "budgetary governance public sector",
    "public budgeting governance accountability",
    "fiscal transparency open budget governance",
    "public sector budget performance governance"
)

$selected = $null

foreach ($q in $queries) {
    if ($selected) { break }
    $encoded = [System.Uri]::EscapeDataString($q)
    $openAlexUrl = "https://api.openalex.org/works?search=$encoded&filter=type:article,has_doi:true&sort=cited_by_count:desc&per-page=30"
    try {
        $oa = Invoke-RestMethod -Uri $openAlexUrl -TimeoutSec 20 -Headers @{ "User-Agent" = "PortalGovernancaOrcamentaria/1.0 (mailto:wellesmatias@gmail.com)" }
    } catch {
        continue
    }

    foreach ($work in $oa.results) {
        if (-not $work.doi) { continue }
        $doiClean = ($work.doi -replace "^https?://doi\.org/", "").Trim()
        if ($usedDois.Contains($doiClean)) { continue }

        # Verificação estrita na Crossref API (anti-alucinação)
        try {
            $cr = Invoke-RestMethod -Uri "https://api.crossref.org/works/$doiClean" -TimeoutSec 15
            $m = $cr.message
            $title = if ($m.title -and $m.title.Count -gt 0) { ($m.title[0] -replace "\s+", " ").Trim() } else { $null }
            $journal = if ($m.'container-title' -and $m.'container-title'.Count -gt 0) { $m.'container-title'[0] } else { $null }
            $year = if ($m.published.'date-parts') { $m.published.'date-parts'[0][0] } else { $work.publication_year }
            $authorsList = @()
            if ($m.author) {
                $authorsList = $m.author | ForEach-Object { ("$($_.given) $($_.family)").Trim() } | Where-Object { $_ }
            }
            $authors = if ($authorsList.Count -gt 0) { $authorsList -join ", " } else { "Autoria institucional" }

            if (-not $title -or -not $journal -or $usedTitles.Contains($title)) { continue }

            $resumo = "Estudo científico publicado em $journal ($year) sobre governança orçamentária, accountability e gestão fiscal no setor público. Consulte o texto integral pelo link oficial do DOI."
            if ($work.abstract_inverted_index) {
                $wordsMap = @{}
                foreach ($prop in $work.abstract_inverted_index.PSObject.Properties) {
                    foreach ($pos in $prop.Value) {
                        $wordsMap[[int]$pos] = $prop.Name
                    }
                }
                $ordered = $wordsMap.Keys | Sort-Object | ForEach-Object { $wordsMap[$_] }
                $absText = ($ordered -join " ") -replace "\s+", " "
                if ($absText.Length -gt 320) {
                    $absText = $absText.Substring(0, 317).TrimEnd() + "..."
                }
                if ($absText.Length -gt 40) {
                    $resumo = "Resumo (original): $absText"
                }
            }

            $selected = [PSCustomObject]@{
                data          = $today
                titulo        = $title
                autores       = $authors
                periodico     = $journal
                ano           = [int]$year
                doi           = $doiClean
                url           = "https://doi.org/$doiClean"
                resumo        = $resumo
                verificado_em = "Crossref API & OpenAlex (HTTP 200)"
            }
            break
        } catch {
            continue
        }
    }
}

if (-not $selected) {
    throw "Nenhum artigo inédito verificado encontrado hoje."
}

# Move a sugestão anterior para o topo do histórico
$novoHistorico = [System.Collections.ArrayList]::new()
if ($curadoria.hoje) {
    [void]$novoHistorico.Add($curadoria.hoje)
}
foreach ($old in $curadoria.historico) {
    [void]$novoHistorico.Add($old)
}

$novoObj = [PSCustomObject]@{
    ultima_atualizacao = $nowIso
    fonte_verificacao  = "Crossref REST API & OpenAlex"
    hoje               = $selected
    historico          = $novoHistorico.ToArray()
}

$outJson = $novoObj | ConvertTo-Json -Depth 6
[System.IO.File]::WriteAllText($jsonPath, $outJson, [System.Text.UTF8Encoding]::new($false))
Write-Output "Nova sugestão salva para ${today}: $($selected.titulo) ($($selected.doi))"

# Publica data/curadoria.json no GitHub
$tmpJson = Join-Path $env:TEMP "portal_curadoria_gh_payload.json"
$bytes = [System.IO.File]::ReadAllBytes($jsonPath)
$b64 = [System.Convert]::ToBase64String($bytes)

$sha = $null
$existingRaw = & $gh api "/repos/$owner/$repo/contents/data/curadoria.json" 2>$null
if ($LASTEXITCODE -eq 0 -and $existingRaw) {
    $sha = ($existingRaw | ConvertFrom-Json).sha
}

$payload = @{
    message = "Curadoria científica diária ($today): $($selected.doi)"
    content = $b64
    branch  = "main"
}
if ($sha) { $payload.sha = $sha }

$payloadJson = $payload | ConvertTo-Json -Compress
[System.IO.File]::WriteAllText($tmpJson, $payloadJson, [System.Text.UTF8Encoding]::new($false))
& $gh api -X PUT "/repos/$owner/$repo/contents/data/curadoria.json" --input $tmpJson | Out-Null
Remove-Item -Path $tmpJson -ErrorAction SilentlyContinue

if ($LASTEXITCODE -ne 0) {
    throw "Falha ao publicar data/curadoria.json no GitHub."
}

Write-Output "Curadoria diária publicada com sucesso!"
