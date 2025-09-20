# NFT Minter - Sui Blockchain

🎨 **Modern NFT Minting Platform** built with React + TypeScript on Sui blockchain

![Sui](https://img.shields.io/badge/Sui-Blockchain-blue)
![React](https://img.shields.io/badge/React-18.x-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF)

## ✨ Features

- 🔗 **Wallet Integration** - Connect with Sui wallets seamlessly
- 🖼️ **Image Upload Tools** - Convert images to URLs using multiple hosting services
- 🎨 **NFT Minting** - Mint NFTs directly on Sui testnet/mainnet
- 📱 **Responsive Design** - Modern glassmorphism UI design
- 🔄 **Real-time Transactions** - View transactions on SuiVision explorer
- 🛡️ **Multi-service Upload** - Fallback system for reliable image hosting

## 🚀 Live Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/nft-minter-sui)

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Blockchain**: Sui Network (@mysten/dapp-kit)
- **Styling**: CSS3 with Glassmorphism effects
- **Image Hosting**: Catbox.moe, Tmpfiles.org, 0x0.st
- **State Management**: React Hooks
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js 16+ 
- Sui Wallet browser extension
- Git

## ⚡ Quick Start

1. **Clone & Install**
   ```bash
   git clone https://github.com/yourusername/nft-minter-sui.git
   cd nft-minter-sui
   npm install
   ```

2. **Configure Network**
   - Update `src/config/network.ts` with your deployed contract package ID
   - Choose network: `testnet`, `devnet`, `mainnet`

3. **Start Development**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
