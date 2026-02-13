# PowerShell Static Web Server v2
$port = 8092
$basePath = Resolve-Path "."
$url = "http://localhost:$port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)

try {
    $listener.Start()
    Write-Host "`n>>> [OK] Serveur lancé sur : $url" -ForegroundColor Green
    Write-Host ">>> Dossier : $basePath"
    Write-Host ">>> Attente de requêtes... (Appuyez sur CTRL+C pour arrêter)`n"
    
    # Auto-open
    Start-Process $url

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $path = $request.Url.LocalPath
        if ($path -eq "/") { $path = "/index.html" }
        
        $filePath = Join-Path $basePath $path.Replace("/", "\").TrimStart("\")

        Write-Host "$(Get-Date -Format 'HH:mm:ss') - REQ: $($request.HttpMethod) $path" -NoNewline
        
        if (Test-Path $filePath -PathType Leaf) {
            $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = switch ($extension) {
                ".html" { "text/html; charset=utf-8" }
                ".css" { "text/css" }
                ".js" { "application/javascript" }
                ".png" { "image/png" }
                ".jpg" { "image/jpeg" }
                ".webp" { "image/webp" }
                ".svg" { "image/svg+xml" }
                default { "application/octet-stream" }
            }
            
            $response.ContentType = $contentType
            $buffer = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $buffer.Length
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
            Write-Host " [200 OK]" -ForegroundColor Cyan
        }
        else {
            $response.StatusCode = 404
            $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 - Fichier introuvable : $path")
            $response.ContentLength64 = $buffer.Length
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
            Write-Host " [404 Not Found]" -ForegroundColor Yellow
        }
        $response.Close()
    }
}
catch {
    Write-Host "`n[ERREUR] Impossible de lancer le serveur : $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Message -like "*Accès refusé*") {
        Write-Host "CONSEIL : Essayez de lancer VS Code en mode Administrateur ou changez de port.`n" -ForegroundColor Yellow
    }
}
finally {
    if ($null -ne $listener) {
        $listener.Stop()
    }
}
