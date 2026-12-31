# SilverSafe - Gradle Android Build Script
# Requires Node.js, Java 17+, and Android SDK (ANDROID_HOME).

Set-Location $PSScriptRoot

Write-Host "1/4 Preparing web assets in www/ ..."
if (Test-Path "www") { Remove-Item -Recurse -Force "www" }
New-Item -ItemType Directory -Path "www" | Out-Null
Copy-Item -Recurse -Force "index.html", "manifest.json", "service-worker.js", "src", "public", "data" "www\"

Write-Host "2/4 Installing Capacitor packages ..."
npm.cmd install --no-audit --no-fund @capacitor/core @capacitor/cli @capacitor/android

Write-Host "3/4 Syncing Android Gradle project ..."
if (-not (Test-Path "android")) {
    npx.cmd cap add android
}
npx.cmd cap sync android

Write-Host "4/4 Building APK with Gradle ..."
Set-Location "android"
.\gradlew.bat assembleDebug

Write-Host ""
Write-Host "Done! APK path:"
Write-Host "$PSScriptRoot\android\app\build\outputs\apk\debug\app-debug.apk"
