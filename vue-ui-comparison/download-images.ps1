# Script para descargar las imágenes de productos
$ErrorActionPreference = "Stop"

# Crear directorio si no existe
$imageDir = "src/assets/images/products"
if (-not (Test-Path -Path $imageDir)) {
    New-Item -ItemType Directory -Path $imageDir -Force
}

# Lista de productos con sus respectivas imágenes
$products = @(
    @{Id=1; Name="smartphone"; Title="Smartphone X"},
    @{Id=2; Name="laptop"; Title="Laptop Pro"},
    @{Id=3; Name="shoes"; Title="Zapatillas Deportivas"},
    @{Id=4; Name="headphones"; Title="Auriculares Inalámbricos"},
    @{Id=5; Name="tshirt"; Title="Camiseta Básica"},
    @{Id=6; Name="boardgame"; Title="Juego de Mesa"},
    @{Id=7; Name="sofa"; Title="Sofá de Tela"},
    @{Id=8; Name="camera"; Title="Cámara Digital"},
    @{Id=9; Name="soccerball"; Title="Balón de Fútbol"}
)

# Descargar cada imagen
foreach ($product in $products) {
    $imageUrl = "https://picsum.photos/seed/$($product.Name)/400/300"
    $outputPath = "$imageDir/$($product.Name).jpg"
    
    Write-Host "Descargando imagen para $($product.Title)..."
    try {
        Invoke-WebRequest -Uri $imageUrl -OutFile $outputPath
        Write-Host "  ✓ $($product.Name).jpg descargado correctamente" -ForegroundColor Green
    }
    catch {
        Write-Host "  ✗ Error al descargar $($product.Name).jpg: $_" -ForegroundColor Red
    }
}

Write-Host "`n¡Proceso completado! Las imágenes se han guardado en: $((Resolve-Path $imageDir).Path)" -ForegroundColor Cyan
