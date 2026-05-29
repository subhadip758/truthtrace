# 🔍 TruthTrace

TruthTrace is a premium, futuristic, AI-powered academic plagiarism checker, AI content footprint detector, and document integrity scanner. Built on a modern glassmorphic interface, it combines real-time Google Search grounding via the Gemini API, high-performance client-side document extraction, and interactive paragraph comparisons.

---

## 🚀 Key Features

- **Real-Time Web Plagiarism Scanning**: Powered by live **Google Search Grounding** via the Gemini API to verify text against index matches, articles, and scientific journals.
- **Dynamic Content Similarity Calibration**: Turnitin-style plagiarism score calculations based on matched content density and average sentence similarities across the entire document.
- **Client-Side PDF & Word DOCX Parsing**: Offloads binary extraction to the browser using Mammoth.js and PDF.js. Includes character map (CMap) support to prevent font-decoding errors and box characters (`□`).
- **Interactive Diff Comparison (Red/Green)**: Side-by-side comparative visualization highlighting exactly what words were added, removed, or paraphrased in matching sources.
- **AI Rephrase & Originality Boost**: 3-tier academic sentence restructuring tool utilizing Gemini to help restructure copy-pasted blocks.
- **Academic Bibliography Citation Builder**: Automatically generates APA, MLA, and Chicago format citations for any matched sources.
- **Immutable Blockchain proof**: Cryptographically secures and signs reports with a simulated blockchain hash for academic integrity verification.
- **Export Academic PDF**: Supports downloading report analytics, tone matrices, and highlighting feeds in a clean, print-friendly PDF format.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Recharts, Motion (AnimatePresence), Tailwind CSS, Lucide icons.
- **Backend**: Node.js, Express, tsx (TypeScript execute).
- **LLM/Search API**: Gemini API SDK (`@google/genai`) with Google Search grounding.
- **Document Extractors**: Mammoth.js (Word Docs), PDF.js (PDF documents).

---

## ⚙️ Installation & Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### 1. Clone & Setup
```bash
# Clone the repository
git clone https://github.com/subhadip758/truthtrace.git
cd truthtrace

# Install dependencies
npm install
```

### 2. Configure Environment
Create a `.env` file in the root directory (or rename `.env.example`):
```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
```
*Note: Users can also input their own Gemini API Key dynamically from the Navbar Settings modal directly within the UI, which will be safely stored in the browser's `localStorage` and sent with scans.*

### 3. Run the App
To start the development backend server and frontend Vite builder:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Scripts Guide

- `npm run dev`: Runs the Node.js Express server using `tsx` (which mounts the frontend Vite middleware in development mode).
- `npm run build`: Bundles the production frontend build via Vite and compiles the backend server using `esbuild` into `dist/server.cjs`.
- `npm run start`: Runs the compiled production build server in CJS format.
- `npm run lint`: Triggers the TypeScript compiler check (`tsc --noEmit`).

---

## 🔒 Security & Privacy
TruthTrace is built with academic privacy in mind:
- API Keys stored on the client side never leave the browser except inside safe headers (`x-gemini-key`) directed to the scanning backend.
- Uploaded files are processed client-side inside the browser memory; only raw text payloads are sent to the scan endpoints for analysis.
