# Regenerate data.js from the game-rolnuk git repo.
# Usage: powershell -ExecutionPolicy Bypass -File update-data.ps1 [-Repo path]
param([string]$Repo = "$PSScriptRoot\..\game-rolnuk")

Push-Location $Repo
git fetch --all --prune --quiet 2>$null
git pull --quiet 2>$null

$commits = @()
$raw = git log --all --date=short --pretty=format:"@@%h|%ad|%aI|%an|%s" --shortstat
$cur = $null
foreach ($line in $raw) {
  if ($line.StartsWith("@@")) {
    if ($cur) { $commits += $cur }
    $p = $line.Substring(2).Split("|", 5)
    $cur = [ordered]@{ hash = $p[0]; date = $p[1]; ts = $p[2]; author = $p[3]; msg = $p[4]; add = 0; del = 0 }
  } elseif ($cur -and $line -match "changed") {
    if ($line -match "(\d+) insertion") { $cur.add = [int]$matches[1] }
    if ($line -match "(\d+) deletion") { $cur.del = [int]$matches[1] }
  }
}
if ($cur) { $commits += $cur }

$files = Get-ChildItem src -Recurse -File -Filter *.luau
$loc = ($files | ForEach-Object { (Get-Content $_.FullName | Measure-Object -Line).Lines } | Measure-Object -Sum).Sum
$branches = git branch -r | Where-Object { $_ -notmatch "HEAD" } | ForEach-Object { $_.Trim().Replace("origin/", "") }

# Commits on feature branches that are not merged into main yet = work in progress
$pending = [ordered]@{}
foreach ($b in $branches) {
  if ($b -eq "main") { continue }
  $h = @(git log "origin/main..origin/$b" --pretty=format:"%h")
  if ($h.Count -gt 0 -and $h[0]) { $pending[$b] = $h }
}

# Media files (.png/.jpg/.webp/.gif/.svg) across main and unmerged branches
$mediaMap = [ordered]@{}
$imgRe = '\.(png|jpe?g|webp|gif|svg)$'
foreach ($p in (git ls-tree -r --name-only origin/main | Where-Object { $_ -match $imgRe })) {
  $mediaMap[$p] = [ordered]@{ path = $p; branch = "main"; wip = $false }
}
foreach ($b in $pending.Keys) {
  foreach ($p in (git ls-tree -r --name-only "origin/$b" | Where-Object { $_ -match $imgRe })) {
    if (-not $mediaMap.Contains($p)) {
      $mediaMap[$p] = [ordered]@{ path = $p; branch = $b; wip = $true }
    }
  }
}

# Prompt timeline entries from prompt-timeline.jsonl across main and unmerged branches
$promptMap = [ordered]@{}
function Add-PromptsFromRef([string]$ref, [string]$branchName, [bool]$isWip) {
  $content = git show "${ref}:prompt-timeline.jsonl" 2>$null
  if ($LASTEXITCODE -ne 0 -or -not $content) { return }
  foreach ($line in $content) {
    $t = $line.Trim()
    if (-not $t) { continue }
    try {
      $obj = $t | ConvertFrom-Json
      $key = "$($obj.ts)|$($obj.prompt)"
      if (-not $promptMap.Contains($key)) {
        $promptMap[$key] = [ordered]@{
          ts      = [string]$obj.ts
          date    = if ($obj.ts -and $obj.ts.Length -ge 10) { $obj.ts.Substring(0, 10) } else { "" }
          author  = [string]$obj.author
          branch  = if ($obj.branch) { [string]$obj.branch } else { $branchName }
          prompt  = [string]$obj.prompt
          summary = [string]$obj.summary
          tags    = @($obj.tags)
          wip     = $isWip
        }
      }
    } catch {}
  }
}
Add-PromptsFromRef "origin/main" "main" $false
foreach ($b in $pending.Keys) { Add-PromptsFromRef "origin/$b" $b $true }
$prompts = @($promptMap.Values | Sort-Object -Property ts -Descending)

# Lightweight Luau catalog snapshot (for instant first paint before live API sync)
function Read-LuauField([string]$file, [string]$field) {
  $p = "$Repo\src\shared\$file"
  if (-not (Test-Path $p)) { return @() }
  return @([regex]::Matches((Get-Content $p -Raw), "(?m)^\s*$field\s*=\s*""([^""]+)""") | ForEach-Object { $_.Groups[1].Value })
}
$plannedEnemies = @()
$wzPath = "$Repo\src\shared\WorldZones.luau"
if (Test-Path $wzPath) {
  $plannedEnemies = @([regex]::Matches((Get-Content $wzPath -Raw), 'plannedEnemies\s*=\s*\{([^}]+)\}') |
    ForEach-Object { [regex]::Matches($_.Groups[1].Value, '"([^"]+)"') | ForEach-Object { $_.Groups[1].Value } } |
    Select-Object -Unique)
}
$catalog = [ordered]@{
  weapons        = Read-LuauField "WeaponCatalog.luau" "displayName"
  enemies        = Read-LuauField "EnemyConfig.luau" "displayName"
  quests         = Read-LuauField "QuestDefs.luau" "title"
  skills         = Read-LuauField "SkillCatalog.luau" "name"
  shopItems      = Read-LuauField "ShopCatalog.luau" "name"
  plannedEnemies = $plannedEnemies
}

$data = [ordered]@{
  generated = (Get-Date -Format "yyyy-MM-dd HH:mm")
  repo      = "https://github.com/Aldebaran-Alif/game-rolnuk"
  luauFiles = $files.Count
  loc       = $loc
  branches  = @($branches)
  pending   = $pending
  media     = @($mediaMap.Values)
  prompts   = $prompts
  catalog   = $catalog
  commits   = $commits
}
Pop-Location

# Desktop notification for commits we have not seen before
$dataFile = "$PSScriptRoot\data.js"
$oldHashes = @()
if (Test-Path $dataFile) {
  $oldHashes = [regex]::Matches((Get-Content $dataFile -Raw), '"hash":\s*"(\w+)"') | ForEach-Object { $_.Groups[1].Value }
}
$fresh = @($commits | Where-Object { $oldHashes.Count -gt 0 -and $oldHashes -notcontains $_.hash })
if ($fresh.Count -gt 0) {
  try {
    [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
    [Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime] | Out-Null
    $sec = [System.Security.SecurityElement]
    $title = $sec::Escape("Rolnuk: $($fresh.Count) commit baru")
    $body = $sec::Escape((($fresh | Select-Object -First 3 | ForEach-Object { "$($_.author): $($_.msg)" }) -join "`n"))
    $xml = New-Object Windows.Data.Xml.Dom.XmlDocument
    $xml.LoadXml("<toast launch=`"file:///$($PSScriptRoot.Replace('\','/'))/index.html`" activationType=`"protocol`"><visual><binding template=`"ToastGeneric`"><text>$title</text><text>$body</text></binding></visual><audio src=`"ms-winsoundevent:Notification.Default`"/></toast>")
    $appId = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\WindowsPowerShell\v1.0\powershell.exe'
    [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($appId).Show([Windows.UI.Notifications.ToastNotification]::new($xml))
  } catch { Write-Host "Toast gagal: $($_.Exception.Message)" }
}

"window.REPO_DATA = " + ($data | ConvertTo-Json -Depth 5) + ";" |
  Set-Content -Encoding UTF8 $dataFile
Write-Host "data.js updated: $($commits.Count) commits ($($fresh.Count) baru), $loc lines of Luau."
