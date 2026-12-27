param($Part)
$ErrorActionPreference = 'Continue'
function Show($t) { Write-Host "`n=== $t" }
function Tree { Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages","$env:LOCALAPPDATA\Microsoft\WinGet\Links" -Recurse -Depth 2 -ErrorAction SilentlyContinue | Where-Object FullName -Match 'otaman' | ForEach-Object { "$($_.FullName) $($_.LinkType) $($_.Length)" } }
function Run($path) {
  $i = [Diagnostics.ProcessStartInfo]::new($path); $i.UseShellExecute = $false
  $p = [Diagnostics.Process]::Start($i); Start-Sleep 12
  "exited: $($p.HasExited)"; try { "module: $($p.MainModule.FileName)" } catch { "$_" }
  $p.Kill($true); Start-Sleep 2
}
$a = '--accept-package-agreements','--accept-source-agreements','--disable-interactivity'
$old = 'winget-test\0.1.98'; $new = 'winget-test\0.1.100'
$pkg = "$env:LOCALAPPDATA\Microsoft\WinGet\Packages\DIYApp.Otaman__DefaultSource"
$link = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\otaman.exe"
winget settings --enable LocalManifestFiles
if ($Part -eq 'validate') { winget --version; winget validate --manifest $new; "exit $LASTEXITCODE"; exit 0 }
winget install --manifest $old @a | Select-Object -Last 3; "install exit $LASTEXITCODE"; Tree
if ($Part -eq 'start') {
  Show 'old: run directly'; Run "$pkg\otaman.exe"
  Set-Content "$pkg\otaman-data\marker.txt" 'keep'; Tree
  Show 'clean upgrade'; winget upgrade --manifest $new @a | Select-Object -Last 4; "upgrade exit $LASTEXITCODE"
  (Get-Item "$pkg\otaman.exe").VersionInfo.FileVersion; "marker: $(Get-Content "$pkg\otaman-data\marker.txt")"
  $before = (Get-Item "$pkg\otaman-data\session.json").LastWriteTime
  Show 'new: run through the link'; Run $link; Tree
  "session.json written again: $((Get-Item "$pkg\otaman-data\session.json").LastWriteTime -gt $before)"
  Show 'uninstall'; winget uninstall --manifest $new --disable-interactivity | Select-Object -Last 4; "uninstall exit $LASTEXITCODE"; Tree
}
if ($Part -eq 'fresh') {
  winget uninstall --manifest $old --disable-interactivity | Select-Object -Last 1
  winget install --manifest $new @a | Select-Object -Last 3; "install exit $LASTEXITCODE"
  Show 'new: first run through the link'; Run $link; Tree
}
exit 0
