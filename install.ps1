# Script de Instalación de OmniGuard OS

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Instalando OmniGuard OS (Edge Gateway)  " -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# Comprobar Node.js
if (!(Get-Command "node" -ErrorAction SilentlyContinue)) {
    Write-Host "Error: Node.js no está instalado." -ForegroundColor Red
    exit 1
}

# Instalar dependencias locales
Write-Host "`n[1/2] Instalando dependencias del proyecto..." -ForegroundColor Yellow
npm install

# Instalar CLI globalmente
Write-Host "`n[2/2] Instalando el ejecutable global 'omniguard'..." -ForegroundColor Yellow
npm link

Write-Host "`n==========================================" -ForegroundColor Green
Write-Host " Instalación completada con éxito." -ForegroundColor Green
Write-Host " Puedes iniciar el ecosistema ejecutando:" -ForegroundColor White
Write-Host "   omniguard start" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Green
