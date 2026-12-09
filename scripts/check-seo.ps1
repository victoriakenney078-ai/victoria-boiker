# Smoke-check robots, sitemap, and Open Graph tags on a deployed site.
param(
  [Parameter(Mandatory = $true)]
  [string]$BaseUrl
)

$ErrorActionPreference = 'Stop'
$base = $BaseUrl.TrimEnd('/')

function Get-Html($url) {
  try {
    return Invoke-WebRequest -Uri $url -UseBasicParsing -MaximumRedirection 5
  } catch {
    if ($_.Exception.Response) {
      return $_.Exception.Response
    }
    throw
  }
}

function Test-MetaTag($html, $property, $name) {
  if ($html -match "property=`"$([regex]::Escape($property))`"[^>]+content=`"([^`"]+)`"") {
    return $Matches[1]
  }
  if ($html -match "name=`"$([regex]::Escape($name))`"[^>]+content=`"([^`"]+)`"") {
    return $Matches[1]
  }
  return $null
}

Write-Output "Base: $base"
$fail = 0

foreach ($path in @('/robots.txt', '/sitemap.xml')) {
  $url = "$base$path"
  $r = Get-Html $url
  $ok = $r.StatusCode -eq 200
  Write-Output ("{0} {1} ({2})" -f $(if ($ok) { '[OK]' } else { '[FAIL]' }), $path, $r.StatusCode)
  if (-not $ok) { $fail++ }
  if ($path -eq '/robots.txt' -and $ok -and $r.Content -notmatch 'Sitemap:') {
    Write-Output '  [WARN] robots.txt has no Sitemap line (set NEXT_PUBLIC_SITE_URL on build)'
  }
  if ($path -eq '/sitemap.xml' -and $ok -and $r.Content -notmatch '<url>') {
    Write-Output '  [FAIL] sitemap.xml looks empty'
    $fail++
  }
}

$pages = @(
  @{ Path = '/'; Label = 'home' },
  @{ Path = '/works/golden-descent'; Label = 'work' }
)

foreach ($p in $pages) {
  $url = "$base$($p.Path)"
  $r = Get-Html $url
  if ($r.StatusCode -ne 200) {
    Write-Output "[FAIL] $($p.Label) HTTP $($r.StatusCode)"
    $fail++
    continue
  }
  $html = [string]$r.Content
  $ogTitle = Test-MetaTag $html 'og:title' 'og:title'
  $ogImage = Test-MetaTag $html 'og:image' 'og:image'
  $ogUrl = Test-MetaTag $html 'og:url' 'og:url'
  Write-Output "--- $($p.Label) ($url) ---"
  foreach ($pair in @(
      @('og:title', $ogTitle),
      @('og:image', $ogImage),
      @('og:url', $ogUrl)
    )) {
    $label = $pair[0]
    $val = $pair[1]
    if ([string]::IsNullOrWhiteSpace($val)) {
      Write-Output "  [FAIL] missing $label"
      $fail++
    } elseif ($label -eq 'og:image' -or $label -eq 'og:url') {
      if ($val -notmatch '^https?://') {
        Write-Output "  [FAIL] $label not absolute: $val"
        $fail++
      } else {
        Write-Output "  [OK] $label = $val"
      }
    } else {
      Write-Output "  [OK] $label = $val"
    }
  }
}

if ($fail -gt 0) {
  Write-Output "`n$fail check(s) failed."
  exit 1
}
Write-Output "`nAll checks passed."