param(
  [string]$ProjectRoot = 'C:\Users\mail\Startovaya-Platforma'
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$documents = Join-Path $ProjectRoot 'frontend\public\about-documents'
$coverSources = Join-Path $ProjectRoot 'materials\diplomas\clean-cover-sources'
$background = [System.Drawing.ColorTranslator]::FromHtml('#F7F4EC')

function Save-Jpeg {
  param(
    [System.Drawing.Bitmap]$Bitmap,
    [string]$Path,
    [long]$Quality = 92
  )

  $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
    Where-Object MimeType -eq 'image/jpeg'
  $parameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
  $parameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
    [System.Drawing.Imaging.Encoder]::Quality,
    $Quality
  )
  $Bitmap.Save($Path, $encoder, $parameters)
  $parameters.Dispose()
}

function Convert-CleanCover {
  param(
    [string]$Source,
    [string]$Output
  )

  $image = [System.Drawing.Image]::FromFile($Source)
  $canvas = [System.Drawing.Bitmap]::new(960, 1280)
  $graphics = [System.Drawing.Graphics]::FromImage($canvas)
  $graphics.Clear($background)
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

  $scale = [Math]::Min(960 / $image.Width, 1280 / $image.Height)
  $width = [int][Math]::Round($image.Width * $scale)
  $height = [int][Math]::Round($image.Height * $scale)
  $left = [int][Math]::Round((960 - $width) / 2)
  $top = [int][Math]::Round((1280 - $height) / 2)
  $graphics.DrawImage($image, $left, $top, $width, $height)

  Save-Jpeg -Bitmap $canvas -Path $Output -Quality 89
  $graphics.Dispose()
  $canvas.Dispose()
  $image.Dispose()
}

function Remove-OuterBackground {
  param(
    [string]$Source,
    [string]$Output,
    [object[]]$Regions
  )

  $image = [System.Drawing.Image]::FromFile($Source)
  $canvas = [System.Drawing.Bitmap]::new($image.Width, $image.Height)
  $graphics = [System.Drawing.Graphics]::FromImage($canvas)
  $graphics.Clear($background)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  foreach ($region in $Regions) {
    $polygon = [System.Drawing.Point[]]($region.Split(';') | ForEach-Object {
        $coordinates = $_.Split(',')
        [System.Drawing.Point]::new([int]$coordinates[0], [int]$coordinates[1])
      })
    $path.AddPolygon($polygon)
  }
  $graphics.SetClip($path)
  $graphics.DrawImageUnscaled($image, 0, 0)
  $graphics.ResetClip()

  Save-Jpeg -Bitmap $canvas -Path $Output -Quality 92
  $path.Dispose()
  $graphics.Dispose()
  $canvas.Dispose()
  $image.Dispose()
}

$covers = @('engineering', 'economics', 'ux', 'web')
foreach ($cover in $covers) {
  Convert-CleanCover `
    -Source (Join-Path $coverSources "$cover-cover-clean.png") `
    -Output (Join-Path $documents "$cover-cover-clean.jpg")
}

$pageSets = @(
  @{
    Name = 'economics-master'
    Regions = @(
      '48,28;600,47;604,938;0,930',
      '610,48;1237,33;1260,930;620,944',
      '580,38;638,38;642,950;578,950'
    )
  },
  @{
    Name = 'engineering-diploma'
    Regions = @(
      '0,65;570,71;590,925;0,922',
      '632,76;1215,81;1242,950;620,934',
      '555,58;647,63;649,945;572,941'
    )
  },
  @{
    Name = 'ux-diploma'
    Regions = @(
      '76,82;656,108;655,844;76,823',
      '676,108;1120,117;1114,842;679,856',
      '640,96;692,101;697,862;638,856'
    )
  },
  @{
    Name = 'ux-media-design'
    Regions = @(
      '50,45;620,48;620,920;35,910',
      '637,50;1215,50;1230,930;637,922',
      '607,38;651,38;656,932;606,932'
    )
  },
  @{
    Name = 'web-basics'
    Regions = @(
      '42,70;625,51;630,923;37,926',
      '640,52;1215,49;1240,930;642,923',
      '612,43;653,43;658,933;611,933'
    )
  },
  @{
    Name = 'web-fullstack'
    Regions = @(
      '120,75;726,70;714,856;160,847',
      '776,88;1240,105;1220,857;775,868',
      '700,60;790,75;792,875;699,865'
    )
  },
  @{
    Name = 'web-seo'
    Regions = @(
      '38,45;635,35;651,920;30,910',
      '650,35;1270,45;1279,930;652,922',
      '623,28;664,28;667,933;622,933'
    )
  }
)

foreach ($page in $pageSets) {
  Remove-OuterBackground `
    -Source (Join-Path $documents "$($page.Name).jpg") `
    -Output (Join-Path $documents "$($page.Name)-clean.jpg") `
    -Regions $page.Regions
}

Write-Output "Clean diploma images saved to $documents"
