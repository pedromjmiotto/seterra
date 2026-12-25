# Fundo do mapa realista: Natural Earth I com relevo (NE1_50M_SR_W.tif, dominio publico) reduzido,
# com as areas urbanas (ne_50m_urban_areas) pintadas em cinza. Imagem equiretangular.
# Depois dele, rode: node scripts/dados/estender-terra-relevo.mjs
# Uso: powershell -File scripts/dados/build-relevo.ps1 <caminho do NE1_50M_SR_W.tif>
param([Parameter(Mandatory)][string]$Tif)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$L = 4096; $A = 2048
$origem = [System.Drawing.Image]::FromFile($Tif)
$img = New-Object System.Drawing.Bitmap $L, $A
$g = [System.Drawing.Graphics]::FromImage($img)
$g.InterpolationMode = 'HighQualityBicubic'
# O original e muito claro: mais saturacao (1.8) e um pouco mais de contraste (1.15).
$s = 1.8; $c = 1.15; $d = -0.12
$r = 0.3086 * (1 - $s); $v = 0.6094 * (1 - $s); $a_ = 0.0820 * (1 - $s)
$m = New-Object System.Drawing.Imaging.ColorMatrix
$m.Matrix00 = ($r + $s) * $c; $m.Matrix01 = $r * $c; $m.Matrix02 = $r * $c
$m.Matrix10 = $v * $c; $m.Matrix11 = ($v + $s) * $c; $m.Matrix12 = $v * $c
$m.Matrix20 = $a_ * $c; $m.Matrix21 = $a_ * $c; $m.Matrix22 = ($a_ + $s) * $c
$m.Matrix40 = $d; $m.Matrix41 = $d; $m.Matrix42 = $d
$ajuste = New-Object System.Drawing.Imaging.ImageAttributes
$ajuste.SetColorMatrix($m)
$g.DrawImage($origem, (New-Object System.Drawing.Rectangle 0, 0, $L, $A), 0, 0, $origem.Width, $origem.Height, [System.Drawing.GraphicsUnit]::Pixel, $ajuste)
$g.SmoothingMode = 'AntiAlias'
$cinza = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(210, 112, 112, 120))
$urbano = Get-Content -Raw "$PSScriptRoot/../data/fontes/ne_50m_urban_areas.geojson" | ConvertFrom-Json
foreach ($f in $urbano.features) {
  # Atribuicao dentro do if: como saida de bloco, o PowerShell desmontaria o array de um so poligono.
  if ($f.geometry.type -eq 'Polygon') { $poligonos = , $f.geometry.coordinates } else { $poligonos = $f.geometry.coordinates }
  foreach ($p in $poligonos) {
    $caminho = New-Object System.Drawing.Drawing2D.GraphicsPath
    foreach ($anel in $p) {
      $pontos = foreach ($c in $anel) { New-Object System.Drawing.PointF (($c[0] + 180) / 360 * $L), ((90 - $c[1]) / 180 * $A) }
      if (@($pontos).Count -ge 3) { $caminho.AddPolygon([System.Drawing.PointF[]]$pontos) }
    }
    $g.FillPath($cinza, $caminho)
  }
}
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$opcoes = New-Object System.Drawing.Imaging.EncoderParameters 1
$opcoes.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 80L
$img.Save("$PSScriptRoot/../src/assets/relevo.jpg", $jpeg, $opcoes)
