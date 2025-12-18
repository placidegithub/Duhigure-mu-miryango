# PowerShell script to start the web server
# DUHIGURE MU MIRYANGO - Local Development Server

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "DUHIGURE MU MIRYANGO" -ForegroundColor Green
Write-Host "Performance Contract System" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Python is installed
$pythonCmd = Get-Command python -ErrorAction SilentlyContinue
if (-not $pythonCmd) {
    $pythonCmd = Get-Command python3 -ErrorAction SilentlyContinue
}

if ($pythonCmd) {
    Write-Host "Starting web server on http://localhost:8000" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Access the application at:" -ForegroundColor Green
    Write-Host "  - Home Page: http://localhost:8000/index.html" -ForegroundColor White
    Write-Host "  - System: http://localhost:8000/system.html" -ForegroundColor White
    Write-Host "  - Guide: http://localhost:8000/guide.html" -ForegroundColor White
    Write-Host ""
    Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
    Write-Host ""
    
    # Start the server
    python -m http.server 8000
} else {
    Write-Host "Python is not installed or not in PATH." -ForegroundColor Red
    Write-Host ""
    Write-Host "Alternative options:" -ForegroundColor Yellow
    Write-Host "1. Install Python from https://www.python.org/downloads/" -ForegroundColor White
    Write-Host "2. Use Node.js: npx http-server -p 8000" -ForegroundColor White
    Write-Host "3. Open index.html directly in your browser" -ForegroundColor White
    Write-Host ""
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}

