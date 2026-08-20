# Compare left-half target vs render-new silhouettes
Add-Type -AssemblyName System.Drawing

function Get-Silhouette([string]$path, [int]$cols = 48, [int]$rows = 56) {
  $bmp = [System.Drawing.Bitmap]::FromFile((Resolve-Path $path))
  $minX = 9999; $minY = 9999; $maxX = 0; $maxY = 0
  for ($y = 0; $y -lt $bmp.Height; $y += 2) {
    for ($x = 0; $x -lt $bmp.Width; $x += 2) {
      $c = $bmp.GetPixel($x, $y)
      if ($c.R -gt 170 -and $c.G -gt 150 -and ($c.R - $c.B) -gt 20 -and $c.B -lt 200) {
        if ($x -lt $minX) { $minX = $x }
        if ($y -lt $minY) { $minY = $y }
        if ($x -gt $maxX) { $maxX = $x }
        if ($y -gt $maxY) { $maxY = $y }
      }
    }
  }
  $bw = $maxX - $minX + 1
  $bh = $maxY - $minY + 1
  Write-Host ("{0}: {1}x{2} at ({3},{4})" -f ([IO.Path]::GetFileName($path)), $bw, $bh, $minX, $minY)
  $grid = New-Object System.Collections.Generic.List[string]
  for ($r = 0; $r -lt $rows; $r++) {
    $chars = New-Object char[] $cols
    for ($c = 0; $c -lt $cols; $c++) {
      $tan = 0; $n = 0
      $x0 = [int]($minX + $c * $bw / $cols)
      $y0 = [int]($minY + $r * $bh / $rows)
      $x1 = [int]($minX + ($c + 1) * $bw / $cols)
      $y1 = [int]($minY + ($r + 1) * $bh / $rows)
      for ($yy = $y0; $yy -lt $y1; $yy += 2) {
        for ($xx = $x0; $xx -lt $x1; $xx += 2) {
          if ($xx -ge $bmp.Width -or $yy -ge $bmp.Height) { continue }
          $p = $bmp.GetPixel($xx, $yy)
          $n++
          if ($p.R -gt 170 -and $p.G -gt 150 -and ($p.R - $p.B) -gt 20 -and $p.B -lt 200) { $tan++ }
        }
      }
      $chars[$c] = if ($n -gt 0 -and ($tan / $n) -gt 0.22) { [char]'#' } else { [char]'.' }
    }
    $grid.Add([string]::new($chars))
  }
  $bmp.Dispose()
  return $grid
}

function Get-Score($a, $b) {
  $m = 0; $tot = 0
  $lim = [Math]::Min($a.Count, $b.Count)
  for ($i = 0; $i -lt $lim; $i++) {
    $la = $a[$i]; $lb = $b[$i]
    $cl = [Math]::Min($la.Length, $lb.Length)
    for ($j = 0; $j -lt $cl; $j++) {
      $tot++
      if ($la[$j] -eq $lb[$j]) { $m++ }
    }
  }
  return [math]::Round(100.0 * $m / $tot, 1)
}

$t = Get-Silhouette 'tmp-map-compare\left-half.png'
$n = Get-Silhouette 'tmp-map-compare\render-new.png'
$score = Get-Score $t $n
Write-Host "`nSimilarity: $score%"
Write-Host "`nHigh-diff rows:"
$lim = [Math]::Min($t.Count, $n.Count)
for ($i = 0; $i -lt $lim; $i++) {
  $d = 0
  $cl = [Math]::Min($t[$i].Length, $n[$i].Length)
  for ($j = 0; $j -lt $cl; $j++) { if ($t[$i][$j] -ne $n[$i][$j]) { $d++ } }
  if ($d -gt 5) {
    Write-Host ("r{0,2} d={1,2}" -f $i, $d)
    Write-Host ("  T {0}" -f $t[$i])
    Write-Host ("  N {0}" -f $n[$i])
  }
}
Write-Host "`nTARGET:"
$t | ForEach-Object { Write-Host $_ }
Write-Host "`nNEW:"
$n | ForEach-Object { Write-Host $_ }
Write-Host "`nSCORE=$score"
