param(
  [string]$SourceDirectory = 'C:\Users\mail\Startovaya-Platforma\materials\diplomas',
  [string]$OutputDirectory = 'C:\Users\mail\Startovaya-Platforma\frontend\public\about-documents'
)

Add-Type -AssemblyName System.Drawing

if (-not (Test-Path -LiteralPath $SourceDirectory)) {
  throw "Source directory not found: $SourceDirectory"
}

New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null

function Add-Redaction {
  param(
    [System.Drawing.Bitmap]$Bitmap,
    [System.Drawing.Rectangle]$Rectangle
  )

  $safeRectangle = [System.Drawing.Rectangle]::Intersect(
    [System.Drawing.Rectangle]::new(0, 0, $Bitmap.Width, $Bitmap.Height),
    $Rectangle
  )

  if ($safeRectangle.Width -le 0 -or $safeRectangle.Height -le 0) {
    return
  }

  $pixelWidth = [Math]::Max(4, [Math]::Floor($safeRectangle.Width / 14))
  $pixelHeight = [Math]::Max(4, [Math]::Floor($safeRectangle.Height / 24))
  $small = [System.Drawing.Bitmap]::new($pixelWidth, $pixelHeight)
  $smallGraphics = [System.Drawing.Graphics]::FromImage($small)
  $smallGraphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBilinear
  $smallGraphics.DrawImage(
    $Bitmap,
    [System.Drawing.Rectangle]::new(0, 0, $pixelWidth, $pixelHeight),
    $safeRectangle,
    [System.Drawing.GraphicsUnit]::Pixel
  )
  $smallGraphics.Dispose()

  $graphics = [System.Drawing.Graphics]::FromImage($Bitmap)
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
  $graphics.DrawImage($small, $safeRectangle)

  $veil = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(72, 244, 239, 225))
  $graphics.FillRectangle($veil, $safeRectangle)
  $veil.Dispose()
  $graphics.Dispose()
  $small.Dispose()
}

function Save-Jpeg {
  param(
    [System.Drawing.Image]$Image,
    [string]$Path,
    [long]$Quality = 86
  )

  $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
    Where-Object { $_.MimeType -eq 'image/jpeg' } |
    Select-Object -First 1
  $parameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
  $parameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
    [System.Drawing.Imaging.Encoder]::Quality,
    $Quality
  )
  $Image.Save($Path, $encoder, $parameters)
  $parameters.Dispose()
}

function Export-Document {
  param(
    [int]$SourceNumber,
    [string]$OutputName,
    [bool]$RotateClockwise,
    [System.Drawing.Rectangle[]]$Redactions = @()
  )

  $sourcePath = Join-Path $SourceDirectory "$SourceNumber.png"
  $outputPath = Join-Path $OutputDirectory "$OutputName.jpg"
  $source = [System.Drawing.Image]::FromFile($sourcePath)
  $bitmap = [System.Drawing.Bitmap]::new($source)
  $source.Dispose()

  foreach ($rectangle in $Redactions) {
    Add-Redaction -Bitmap $bitmap -Rectangle $rectangle
  }

  if ($RotateClockwise) {
    $bitmap.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone)
  }

  Save-Jpeg -Image $bitmap -Path $outputPath
  $bitmap.Dispose()
}

# Обложки. Они не содержат персональных номеров.
Export-Document -SourceNumber 12 -OutputName 'engineering-cover' -RotateClockwise $false
Export-Document -SourceNumber 2 -OutputName 'economics-cover' -RotateClockwise $false
Export-Document -SourceNumber 1 -OutputName 'ux-cover' -RotateClockwise $false
Export-Document -SourceNumber 9 -OutputName 'web-cover' -RotateClockwise $false

# Основные дипломы и относящиеся к деятельности удостоверения.
# Координаты указаны в системе исходных изображений 960 × 1280.
Export-Document -SourceNumber 7 -OutputName 'engineering-diploma' -RotateClockwise $true -Redactions @(
  [System.Drawing.Rectangle]::new(458, 815, 92, 300)
)

Export-Document -SourceNumber 11 -OutputName 'economics-master' -RotateClockwise $true -Redactions @(
  [System.Drawing.Rectangle]::new(300, 190, 88, 450)
)

Export-Document -SourceNumber 5 -OutputName 'ux-diploma' -RotateClockwise $true -Redactions @(
  [System.Drawing.Rectangle]::new(480, 250, 52, 320)
)

Export-Document -SourceNumber 6 -OutputName 'ux-media-design' -RotateClockwise $true -Redactions @(
  [System.Drawing.Rectangle]::new(610, 735, 85, 330),
  [System.Drawing.Rectangle]::new(115, 320, 70, 220)
)

Export-Document -SourceNumber 4 -OutputName 'web-fullstack' -RotateClockwise $true -Redactions @(
  [System.Drawing.Rectangle]::new(480, 250, 52, 320)
)

Export-Document -SourceNumber 3 -OutputName 'web-basics' -RotateClockwise $true -Redactions @(
  [System.Drawing.Rectangle]::new(610, 735, 85, 330),
  [System.Drawing.Rectangle]::new(115, 320, 70, 220)
)

Export-Document -SourceNumber 10 -OutputName 'web-seo' -RotateClockwise $true -Redactions @(
  [System.Drawing.Rectangle]::new(610, 735, 85, 330),
  [System.Drawing.Rectangle]::new(115, 320, 70, 220)
)

Write-Output "Prepared diploma assets: $OutputDirectory"
