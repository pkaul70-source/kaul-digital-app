# Erzeugt die App-Icons (Kamerablende auf dunklem Grund) in public/icons/
# Aufruf: powershell -File werkzeuge/icons-erzeugen.ps1
Add-Type -AssemblyName System.Drawing
$ziel = Join-Path $PSScriptRoot '..\public\icons'
New-Item -ItemType Directory -Force $ziel | Out-Null

function Neues-Icon([int]$s, [string]$datei, [bool]$maskable) {
  $bmp = New-Object System.Drawing.Bitmap $s, $s
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([System.Drawing.Color]::FromArgb(255, 11, 11, 14))
  # Bei "maskable" schneidet das Handy den Rand ab -> Motiv kleiner
  $f = if ($maskable) { 0.30 } else { 0.38 }
  $r = $s * $f; $cx = $s / 2; $cy = $s / 2
  $rect = New-Object System.Drawing.RectangleF ($cx - $r), ($cy - $r), (2 * $r), (2 * $r)
  $grad = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, ([System.Drawing.Color]::FromArgb(255, 255, 107, 139)), ([System.Drawing.Color]::FromArgb(255, 255, 179, 107)), 45
  $g.FillEllipse($grad, $rect)
  # Blendenlamellen: 6 dunkle Linien, die eine sechseckige Oeffnung lassen
  $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(255, 11, 11, 14)), ($s * 0.018)
  $inner = $r * 0.42
  for ($i = 0; $i -lt 6; $i++) {
    $a = [Math]::PI / 3 * $i
    $x1 = $cx + $inner * [Math]::Cos($a); $y1 = $cy + $inner * [Math]::Sin($a)
    $a2 = $a + [Math]::PI / 3
    $x2 = $cx + $inner * [Math]::Cos($a2); $y2 = $cy + $inner * [Math]::Sin($a2)
    # Linie von Ecke des Sechsecks tangential nach aussen
    $dx = $x2 - $x1; $dy = $y2 - $y1; $len = [Math]::Sqrt($dx * $dx + $dy * $dy)
    $ex = $x1 - $dx / $len * $r * 1.2; $ey = $y1 - $dy / $len * $r * 1.2
    $g.DrawLine($pen, [float]$x2, [float]$y2, [float]$ex, [float]$ey)
  }
  $hex = New-Object 'System.Drawing.PointF[]' 6
  for ($i = 0; $i -lt 6; $i++) { $a = [Math]::PI / 3 * $i; $hex[$i] = New-Object System.Drawing.PointF ([float]($cx + $inner * [Math]::Cos($a))), ([float]($cy + $inner * [Math]::Sin($a))) }
  $g.FillPolygon((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 11, 11, 14))), $hex)
  $g.Dispose()
  $bmp.Save((Join-Path $ziel $datei), [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}
Neues-Icon 192 'icon-192.png' $false
Neues-Icon 512 'icon-512.png' $false
Neues-Icon 512 'icon-maskable-512.png' $true
Neues-Icon 180 'apple-touch-icon.png' $false
Neues-Icon 64 'favicon-64.png' $false
Write-Output "Icons in $ziel erzeugt"
