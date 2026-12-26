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
$old = 'winget-test\0.1.92'; $new = 'winget-test\0.1.94'
$pkg = "$env:LOCALAPPDATA\Microsoft\WinGet\Packages\Otaman.Otaman__DefaultSource"
$link = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\otaman.exe"
winget settings --enable LocalManifestFiles
if ($Part -eq 'validate') { winget --version; winget validate --manifest $new; "exit $LASTEXITCODE"; exit 0 }
winget install --manifest $old @a | Select-Object -Last 3; "install exit $LASTEXITCODE"; Tree
if ($Part -eq 'start') {
  Show 'web mark'; Get-Content "$pkg\otaman.exe" -Stream Zone.Identifier -ErrorAction Continue
  Show 'start menu'; Get-ChildItem "$env:APPDATA\Microsoft\Windows\Start Menu","$env:ProgramData\Microsoft\Windows\Start Menu" -Recurse -Filter '*taman*' | Select-Object -Expand FullName
  Show 'run through the link'; Run $link; Tree
  Show 'run directly'; Run "$pkg\otaman.exe"; Tree
  Show 'clean upgrade'; winget upgrade --manifest $new @a | Select-Object -Last 4; "upgrade exit $LASTEXITCODE"; Tree
  (Get-Item "$pkg\otaman.exe").VersionInfo.FileVersion
  Show 'uninstall'; winget uninstall --manifest $new --disable-interactivity | Select-Object -Last 4; "uninstall exit $LASTEXITCODE"; Tree
}
if ($Part -eq 'replaced') {
  [IO.File]::AppendAllText("$pkg\otaman.exe", 'x')
  Show 'upgrade after replacement'; winget upgrade --manifest $new @a | Select-Object -Last 4; "upgrade exit $LASTEXITCODE"
  Show 'uninstall after replacement'; winget uninstall --manifest $old --disable-interactivity | Select-Object -Last 4; "uninstall exit $LASTEXITCODE"
  Show 'upgrade --force'; winget upgrade --manifest $new --force @a | Select-Object -Last 4; "force exit $LASTEXITCODE"
}
exit 0
