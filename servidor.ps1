# TV 90 — servidor local mínimo (não precisa de Python nem Node)
param([int]$Porta = 9090)
$ErrorActionPreference = 'Stop'
$raiz = (Resolve-Path (Split-Path -Parent $MyInvocation.MyCommand.Path)).Path
$tipos = @{ '.html' = 'text/html; charset=utf-8'; '.json' = 'application/json; charset=utf-8';
            '.js' = 'text/javascript; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.png' = 'image/png'; '.svg' = 'image/svg+xml'; '.woff2' = 'font/woff2'; '.webmanifest' = 'application/manifest+json'; '.ico' = 'image/x-icon' }

$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Porta/")
try { $l.Start() } catch {
  Write-Host "Nao consegui abrir a porta $Porta (talvez ja esteja em uso): $($_.Exception.Message)" -ForegroundColor Red
  Read-Host 'Enter para sair'; exit 1
}
Write-Host ""
Write-Host "  TV 90 no ar em http://localhost:$Porta" -ForegroundColor Green
Write-Host "  Deixe esta janela aberta. Feche-a para desligar."
Write-Host ""
Start-Process "http://localhost:$Porta/"

while ($l.IsListening) {
  $ctx = $l.GetContext()
  $res = $ctx.Response
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrEmpty($rel)) { $rel = 'index.html' }
    $arq = [IO.Path]::GetFullPath((Join-Path $raiz $rel))
    if ($arq.StartsWith($raiz) -and (Test-Path -LiteralPath $arq -PathType Leaf)) {
      $bytes = [IO.File]::ReadAllBytes($arq)
      $ext = [IO.Path]::GetExtension($arq).ToLower()
      $res.ContentType = $(if ($tipos.ContainsKey($ext)) { $tipos[$ext] } else { 'application/octet-stream' })
      $res.Headers.Add('Cache-Control', 'no-store')
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
    }
    Write-Host ("{0} {1} {2}" -f (Get-Date -Format 'HH:mm:ss'), $res.StatusCode, $rel)
  } catch {
    Write-Host "Erro: $($_.Exception.Message)" -ForegroundColor Yellow
  } finally { $res.Close() }
}
