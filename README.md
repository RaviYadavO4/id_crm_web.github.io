# 🪪 ID CRM Web — Flutter Web Application

[![Flutter Web](https://img.shields.io/badge/Flutter-Web-02569B?style=for-the-badge&logo=flutter&logoColor=white)](https://docs.flutter.dev/platform-integration/web)
[![Dart](https://img.shields.io/badge/Dart-0175C2?style=for-the-badge&logo=dart&logoColor=white)](https://dart.dev/guides)
[![PWA](https://img.shields.io/badge/PWA-Progressive%20Web%20App-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

A responsive **ID Card & Customer Relationship Management (CRM) Web Application** built with **Flutter Web** and rendered via **CanvasKit**. Designed for managing client/member records, ID profiles, and administrative workflows in a fast, installable Progressive Web App (PWA).

---

## ✨ Key Features

- **🗂 Record & ID Management:** Centralized interface for organizing user profiles, ID details, and CRM entries.
- **⚡ CanvasKit High-FPS Rendering:** Smooth scrolling, crisp typography, and consistent UI rendering across browsers.
- **📲 Progressive Web App (PWA):** Includes `manifest.json` and `flutter_service_worker.js` for offline asset caching and installable web experience.
- **📱 Responsive Web Layout:** Adapts seamlessly across desktop monitors, tablets, and mobile browsers.

---

## 🛠 Tech Stack

- **Framework:** Flutter Web (CanvasKit Renderer)
- **Language:** Dart (Compiled to `main.dart.js`)
- **Hosting & Web Standards:** GitHub Pages, HTML5, Service Worker (`flutter_service_worker.js`), Web App Manifest (`manifest.json`)

---

## 📂 Build & Deployment Structure

```text
id_crm_web.github.io/
├── assets/                     # Compiled fonts, images, and AssetManifest files
├── canvaskit/                  # WebAssembly (Wasm) & JS CanvasKit rendering engine
├── icons/                      # PWA & app launcher icons
├── favicon.png                 # Browser tab icon
├── flutter.js                  # Flutter web engine loader
├── flutter_bootstrap.js        # Web initialization & configuration script
├── flutter_service_worker.js   # Offline caching & PWA service worker
├── index.html                  # Web application entry point
├── main.dart.js                # Compiled Dart application bundle
├── manifest.json               # PWA metadata & display configuration
├── version.json                # Build version & package metadata
└── README.md                   # Project documentation
```

---

## 🚀 Live Hosting & Local Preview

1. **GitHub Pages (One-Click Hosting):**
   - Go to **Repository Settings → Pages**.
   - Select the `master` branch and `/ (root)` folder, then click **Save** to deploy live!

2. **Run Locally:**
   ```bash
   git clone https://github.com/RaviYadavO4/id_crm_web.github.io.git
   cd id_crm_web.github.io
   npx serve .
   ```

---

## 👨‍💻 Author

**Ravi Yadav**
- GitHub: [@RaviYadavO4](https://github.com/RaviYadavO4)

---

<p align="center">
  Built with ❤️ using <b>Flutter Web</b>
</p>
