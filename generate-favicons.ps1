Add-Type -AssemblyName System.Drawing

$srcPath = Join-Path $PSScriptRoot "public\logo-premium.png"
$img = [System.Drawing.Image]::FromFile($srcPath)

function Resize-And-Save([int]$width, [int]$height, [string]$destPath) {
    $target = New-Object System.Drawing.Bitmap $width, $height
    $graphics = [System.Drawing.Graphics]::FromImage($target)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.DrawImage($img, 0, 0, $width, $height)
    $target.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose()
    $target.Dispose()
}

$fav16 = Join-Path $PSScriptRoot "public\favicon-16x16.png"
$fav32 = Join-Path $PSScriptRoot "public\favicon-32x32.png"
$apple180 = Join-Path $PSScriptRoot "public\apple-touch-icon.png"
$favIco = Join-Path $PSScriptRoot "public\favicon.ico"

Resize-And-Save 16 16 $fav16
Resize-And-Save 32 32 $fav32
Resize-And-Save 180 180 $apple180
Resize-And-Save 32 32 $favIco

$img.Dispose()
Write-Host "Favicons generated successfully in public/"
