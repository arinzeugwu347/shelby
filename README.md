# Shelby DApp - Decentralized File Hosting

[![Aptos Network](https://img.shields.io/badge/Network-Aptos-blue?style=flat-square&logo=aptos)](https://aptoslabs.com/)
[![Protocol](https://img.shields.io/badge/Protocol-Shelby-indigo?style=flat-square)](https://shelby.xyz)
[![Built with Vite](https://img.shields.io/badge/Built%20with-Vite-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)

A premium decentralized file hosting application built on the **Aptos Network** using the **Shelby Protocol**. Seamlessly upload, store, and manage your files with the security of blockchain-backed decentralized storage.

## ✨ Features

- 🌐 **True Decentralization**: Powered by Shelby Protocol blobs on the Aptos Network.
- 📁 **Multi-File Support**: Upload multiple files simultaneously with ease.
- 🕒 **Temporary Storage**: Automatic 7-day expiration for uploaded blobs (configurable).
- 🔐 **Wallet Integration**: Seamless connection with Aptos wallets (Petra, Pontem, etc.).
- 📜 **Persistent History**: Local tracking of recent uploads for quick access to Shelby Explorer links.
- 🎨 **Premium UI**: Modern, responsive dark-mode interface built with Tailwind CSS and Framer-like aesthetics.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Blockchain**: [Aptos](https://aptoslabs.com/)
- **Protocol**: [@shelby-protocol/sdk](https://www.npmjs.com/package/@shelby-protocol/sdk) & [@shelby-protocol/react](https://www.npmjs.com/package/@shelby-protocol/react)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Notifications**: [Sonner](https://sonner.stevenly.me/)
- **Data Fetching**: [TanStack React Query](https://tanstack.com/query/latest)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Aptos Wallet Extension](https://aptos.dev/guides/install-petra-wallet/) (e.g., Petra Wallet)

### Environment Setup

Create a `.env.local` file in the root directory and add your Shelby API key:

```env
VITE_SHELBYNET_API_KEY=your_aptoslabs_api_key_here
```

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd shelby
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

```text
shelby/
├── public/          # Static assets
├── src/
│   ├── components/  # Core UI components
│   │   ├── FileUpload.tsx      # Main upload logic & history UI
│   │   ├── WalletConnection.tsx # Aptos wallet adapter integration
│   │   └── AppProviders.tsx    # Context/Query providers
│   ├── lib/         # Configuration & utilities
│   │   └── shelby.ts # Shelby client initialization
│   ├── App.tsx      # Main application layout
│   └── main.tsx     # Application entry point
├── .env.local       # Environment variables
└── package.json     # Project dependencies & scripts
```

## 📜 Available Scripts

- `npm run dev`: Runs the app in development mode.
- `npm run build`: Builds the app for production.
- `npm run lint`: Runs ESLint for code quality.
- `npm run preview`: Previews the production build locally.

---

Built with ❤️ using the Shelby React SDK.
