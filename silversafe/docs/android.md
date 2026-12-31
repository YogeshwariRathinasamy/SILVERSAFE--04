# SilverSafe Android Build Guide

SilverSafe is configured as an installable **Progressive Web App (PWA)** using `manifest.json` and `service-worker.js`.

## Option 1: Install Directly on Android
1. Open the hosted SilverSafe URL in Chrome on Android.
2. Tap **Menu (⋮) → Install app / Add to Home screen**.

## Option 2: Package as a Native APK (Capacitor)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init SilverSafe com.silversafe.app --web-dir .
npx cap add android
npx cap open android
```
Then build the APK inside Android Studio (**Build → Build Bundle(s) / APK(s) → Build APK(s)**).
