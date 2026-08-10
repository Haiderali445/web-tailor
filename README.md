# 🧵 Bespoke Tailorshop Template — Luxury E-Commerce PWA

[![License: MIT](https://img.shields.io/badge/License-MIT-rose.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12.1-orange.svg)](https://firebase.google.com/)

A premium digital catalog and administrative portal for custom-fitted traditional attire, designed around a luxurious **Rose & Cream** boutique lookbook aesthetic. This production-ready Progressive Web App (PWA) template offers public catalogs with instant WhatsApp chat channels for customers, and a secured, background-optimized administrative portal for tailors.


live Demo [demo](https://mehish-tailors.netlify.app/)
---

## 🏗️ Architectural Layer Design

The system is decoupled into three logical application tiers:

```mermaid
graph TD
    %% Define Theme Colors
    classDef layerClass fill:#fffbf7,stroke:#881337,stroke-width:2px,color:#881337;
    classDef componentClass fill:#fff1f2,stroke:#fecdd3,stroke-width:1px,color:#9f1239;
    classDef serviceClass fill:#fdfbf7,stroke:#fda4af,stroke-width:1px,color:#881337;
    classDef dataClass fill:#f0fdf4,stroke:#bbf7d0,stroke-width:1px,color:#15803d;

    %% Layers
    subgraph PresentationLayer ["1. Presentation Layer (React & Tailwind CSS)"]
        UI_Home["Shop Catalog Feed"]:::componentClass
        UI_Detail["Specs Overlay Modal"]:::componentClass
        UI_Admin["Tailor Portal Panel"]:::componentClass
    end

    subgraph ServiceLayer ["2. Application Services (Firebase SDK Integration)"]
        S_Auth["auth.ts Service"]:::serviceClass
        S_Store["firestore.ts CRUD Engine"]:::serviceClass
        S_Upload["storage.ts Canvas Compressor"]:::serviceClass
    end

    subgraph InfrastructureLayer ["3. Backend Infrastructure (Cloud BaaS)"]
        FB_Auth["Firebase Authentication"]:::dataClass
        FB_DB["Cloud Firestore (Real-Time Db)"]:::dataClass
        FB_Storage["Firebase Cloud Storage"]:::dataClass
    end

    %% Connections
    UI_Home -.->|"Reads catalog data"| S_Store
    UI_Detail -.->|"Reads specifications"| S_Store
    UI_Admin -->|"Validates admin PIN"| S_Auth
    UI_Admin -->|"Submits new design metadata"| S_Store
    UI_Admin -->|"Compresses & uploads media"| S_Upload

    S_Auth -->|"Connects to"| FB_Auth
    S_Store -->|"Connects to"| FB_DB
    S_Upload -->|"Connects to"| FB_Storage
```

---

## ✨ Features & PWA Capabilities

*   **Offline First:** Full Service Worker caching implementation (`bespoke-tailorshop-v1`) to run reliably offline as a standalone mobile application.
*   **Luxury Style Layer:** High-fashion, responsive grid styling with warm cream backgrounds (`#fdfbf7`), elegant rose-tinted border lines (`rose-200/40`), editorial serif headers (`Fraunces`), and subtle image zoom animations.
*   **Direct Inquiry Conversions:** Double-tap safe product grids with floated, circular WhatsApp buttons that redirect customers to prefilled query messages regarding specific design choices.
*   **Performance-Optimized Image Pipeline:**
    *   *Validation:* Automatic rejection of file selections larger than 5MB.
    *   *Canvas Compression:* Resizes large camera pictures (max-width `1200px`) and converts them to JPEGs before uploading, reducing payload sizes by up to 90% for instant uploads.
    *   *UX Feedback:* Immediate local blob preview URLs with loading spinner overlays, ensuring memory resources are freed (`URL.revokeObjectURL`) when network operations conclude.

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory to store your Firebase credentials:

| Key | Description | Example |
| :--- | :--- | :--- |
| `VITE_FIREBASE_API_KEY` | Firebase Web API Key | `AIzaSyA1...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | Auth Domain of Firebase Project | `project-id.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Project Identifier on Google Cloud | `project-id` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Image Cloud Storage Bucket URI | `project-id.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | GCM Sender ID for push notifications | `874521406...` |
| `VITE_FIREBASE_APP_ID` | SDK Application registration ID | `1:87452:web:75...` |
| `VITE_ADMIN_EMAIL` | Admin Login Identifier | `admin@example.com` |
| `VITE_WHATSAPP_NUMBER` | Contact phone number for inquiries | `923001234567` |

---

## 🛠️ Project Folder Structure

```mermaid
graph TD
    classDef folder fill:#faf6f0,stroke:#881337,stroke-width:1px,color:#881337;
    classDef file fill:#fff,stroke:#rose-200,stroke-dasharray: 5 5;

    Root["project-root/"]:::folder
    Root --> Src["src/"]:::folder
    Root --> Public["public/"]:::folder
    
    Src --> Components["components/"]:::folder
    Src --> Context["context/"]:::folder
    Src --> Services["services/"]:::folder
    Src --> Types["types/"]:::folder
    Src --> CSS["index.css"]:::file
    Src --> App["App.tsx"]:::file
    Src --> Main["main.tsx"]:::file
```

---

## 🚀 Quick Start

### 1. Installation
Install core packages and compiler dependencies:
```bash
npm install
```

### 2. Database Seeding
Populate your Cloud Firestore database with demo lookbook designs:
```bash
npm run seed
```

### 3. Local Development
Start the local hot-reloading development server:
```bash
npm run dev
```

### 4. Build Production Bundle
Generate highly optimized build artifacts:
```bash
npm run build
```

---

## 🔒 Security Configuration Recommendations

1. **Firestore Rules:** Secure your collections to allow public `read` access but strictly limit `write` access to authenticated administrators.
2. **Storage Policies:** Configure public read rules on the storage media bucket path while restricting image uploads and deletions to authenticated administrators.

---

## 👥 Contribution & Branching Workflow

To avoid merge conflicts and keep the production branch stable, all contributors should follow this workflow:

### 1. Create a Separate Branch
Before writing any code, pull the latest changes from `main` and check out a new, descriptive branch:
```bash
git checkout main
git pull origin main
git checkout -b feature/your-feature-name
# Or for fixes:
git checkout -b bugfix/description-of-fix
```

### 2. Customizing for Local Development
- **Environment Settings:** Copy `.env.example` to `.env` and fill in your own Firebase project credentials.
- **Custom Branding:** Customize the storefront name, metadata, or contact settings for your own instance:
  - Header branding in [`ShopHeader.tsx`](file:///c:/projects/project-bolt-sb1-y1nu8anx/project/src/components/site/ShopHeader.tsx)
  - Footer copyright in [`ShopFooter.tsx`](file:///c:/projects/project-bolt-sb1-y1nu8anx/project/src/components/site/ShopFooter.tsx)
  - App metadata/titles in [`index.html`](file:///c:/projects/project-bolt-sb1-y1nu8anx/project/index.html) and [`manifest.json`](file:///c:/projects/project-bolt-sb1-y1nu8anx/project/public/manifest.json)
  - Custom WhatsApp phone number in your `.env` under `VITE_WHATSAPP_NUMBER`.

### 3. Pushing Changes & Creating Pull Requests
Once your changes are complete and compile successfully (verify with `npm run typecheck`):
1. Stage and commit your changes:
   ```bash
   git add .
   git commit -m "feat: short description of your changes"
   ```
2. Push your feature branch to the remote repository:
   ```bash
   git push origin feature/your-feature-name
   ```
3. Go to the GitHub repository page and open a **Pull Request (PR)** against the `main` branch. This allows team members to review the changes before merging, keeping the primary repository history clean and conflict-free.

---

License under [MIT License](LICENSE).
