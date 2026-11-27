param(
    [string]$Sdk = 'D:\TwinDesk-main\.tmp\android-vi-build\sdk',
    [string]$Jdk = 'D:\TwinDesk-main\.tmp\android-vi-build\jdk-21.0.13.1+2'
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $env:TEMP 'minna-android-apk'
$tools = Join-Path $Sdk 'build-tools\36.0.0'
$platform = Join-Path $Sdk 'platforms\android-37.0\android.jar'
$env:JAVA_HOME = $Jdk
$env:PATH = (Join-Path $Jdk 'bin') + ';' + $env:PATH
New-Item -ItemType Directory -Force "$out\assets\web", "$out\classes", "$out\dex", "$out\res\drawable" | Out-Null
Copy-Item -LiteralPath "$PSScriptRoot\AndroidManifest.xml" -Destination "$out\AndroidManifest.xml" -Force
Copy-Item -LiteralPath "$PSScriptRoot\src\vn\minna\study\MainActivity.java" -Destination "$out\MainActivity.java" -Force
foreach ($name in @('audio', 'data', 'src', 'icons')) {
    Copy-Item -Path (Join-Path $root $name) -Destination "$out\assets\web" -Recurse -Force
}
foreach ($name in @('index.html', 'style.css', 'app.js', 'manifest.json', 'sw.js', 'de_thi_jlpt_n5_n4.html', 'favicon.svg')) {
    Copy-Item -LiteralPath (Join-Path $root $name) -Destination "$out\assets\web" -Force
}
Copy-Item -LiteralPath (Join-Path $root 'icons\shiba-192.png') -Destination "$out\res\drawable\icon.png" -Force
& "$tools\aapt.exe" package -f -M "$out\AndroidManifest.xml" -S "$out\res" -A "$out\assets" -I $platform -F "$out\unsigned.apk"
if ($LASTEXITCODE -ne 0) { throw 'aapt failed' }
& "$Jdk\bin\javac.exe" -encoding UTF-8 -source 8 -target 8 -bootclasspath $platform -d "$out\classes" "$out\MainActivity.java"
if ($LASTEXITCODE -ne 0) { throw 'javac failed' }
& "$Jdk\bin\jar.exe" cf "$out\classes.jar" -C "$out\classes" .
if ($LASTEXITCODE -ne 0) { throw 'jar failed' }
& "$tools\d8.bat" --min-api 24 --lib $platform --output "$out\dex" "$out\classes.jar"
if ($LASTEXITCODE -ne 0) { throw 'd8 failed' }
Push-Location "$out\dex"
try { & "$tools\aapt.exe" add "$out\unsigned.apk" classes.dex; if ($LASTEXITCODE -ne 0) { throw 'aapt add failed' } } finally { Pop-Location }
& "$tools\zipalign.exe" -f 4 "$out\unsigned.apk" "$out\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw 'zipalign failed' }
$storedKey = Join-Path $PSScriptRoot 'local-debug.keystore'
$key = Join-Path $out 'local-debug.keystore'
if (Test-Path -LiteralPath $storedKey) { Copy-Item -LiteralPath $storedKey -Destination $key -Force }
if (!(Test-Path -LiteralPath $key)) {
    & "$Jdk\bin\keytool.exe" -genkeypair -keystore $key -storepass android -keypass android -alias androiddebugkey -dname 'CN=Android Debug,O=Android,C=US' -keyalg RSA -keysize 2048 -validity 10000
    if ($LASTEXITCODE -ne 0) { throw 'keytool failed' }
    Copy-Item -LiteralPath $key -Destination $storedKey -Force
}
$apk = Join-Path $root 'Minna-N5-N4.apk'
& "$tools\apksigner.bat" sign --ks $key --ks-pass pass:android --key-pass pass:android --out "$out\signed.apk" "$out\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw 'apksigner failed' }
& "$tools\apksigner.bat" verify --verbose "$out\signed.apk"
if ($LASTEXITCODE -ne 0) { throw 'signature verification failed' }
Copy-Item -LiteralPath "$out\signed.apk" -Destination $apk -Force
Write-Host "APK: $apk"
