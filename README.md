<div align="center">
  <img src="assets/logo.png" alt="BizDir Logo" width="200"/>
  <h1>BizDir - Decentralized Business Directory</h1>
  <p>A Web3 application built on the Nero Chain for permanently recording and retrieving business listings on the blockchain.</p>
</div>

---

## 📖 Overview
**BizDir** is a fully decentralized, unstoppable business directory. It allows anyone to register a business, claim their namespace, and make their organization discoverable without relying on centralized gatekeepers. By utilizing **EVM Smart Contracts on the Nero Chain**, every business listing is immutable, transparent, and globally accessible.

## ✨ Features
- **Decentralized Registration**: Create new business listings directly on the blockchain.
- **Immutable Records**: Data such as Name, Category, Location, and Contact info is stored permanently.
- **Verification System**: Businesses can earn a verified status (badge) on-chain.
- **Rating Mechanism**: Community-driven ratings (1-5 scale) mapped to individual listings.
- **Web3 Integration**: Seamless connection with MetaMask for signing transactions.
- **Rich Aesthetics**: A modern, dark-themed, highly responsive UI with glassmorphism effects.

---

## 🎥 Application Demo
See the application in action!

![Application Demo](assets/demo.webp)

*(The above recording shows the initial load and the sleek UI of the decentralized directory).*

---

## 🛠 Tech Stack
- **Frontend**: React (Vite), Vanilla CSS (Custom modern UI).
- **Web3 Integration**: `ethers.js` (v6) for blockchain interactions.
- **Smart Contracts**: Solidity (`^0.8.24`).
- **Development Environment**: Hardhat & Hardhat Ignition.
- **Network**: Nero Chain (Testnet & Local Node).

---

## 🚀 Getting Started

Follow these steps to set up the project locally for development and testing.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MetaMask](https://metamask.io/) browser extension

### 1. Clone & Install
Clone the repository and install the dependencies:
```bash
git clone https://github.com/PRATYAYCHATTERJEE/steller_project.git
cd steller_project
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory and add your wallet's private key (do **NOT** use your mainnet wallet, use a test wallet):
```env
PRIVATE_KEY="your_wallet_private_key_here"
```

### 3. Local Blockchain (Optional but recommended)
If you don't have testnet funds, you can run a local blockchain:
```bash
# Start the local Hardhat node in a separate terminal
npx hardhat node
```

### 4. Deploying the Smart Contract
Deploy the contract to your desired network.

**Deploy to Localhost:**
```bash
npx hardhat ignition deploy ignition/modules/DirectoryListing.cjs --network localhost
```

**Deploy to Nero Testnet:**
*(Ensure your wallet has Testnet NERO funds first)*
```bash
npx hardhat ignition deploy ignition/modules/DirectoryListing.cjs --network neroTestnet
```

**Update the Frontend:**
Copy the deployed contract address output from the terminal and update `src/App.jsx` (around line 5):
```javascript
const contractAddress = "0xYourDeployedContractAddressHere";
```

### 5. Run the Application
Start the Vite development server:
```bash
npm run dev
```
Navigate to `http://localhost:5173/` in your browser.

---

## 📚 How to Use
1. **Connect Wallet**: Click the "Connect Wallet" or "Launch App" button to link your MetaMask. Ensure you are on the correct network (Localhost 8545 or Nero Testnet).
2. **Create a Listing**: Go to the "Create" tab, fill out your business details, and click "Create Listing". Approve the transaction in MetaMask.
3. **View Listings**: Go to the "Browse" tab to see all registered businesses pulled directly from the smart contract.
4. **Manage**: Use the "Manage" tab to search for a specific listing ID and perform updates or rate the business.

---

## 📝 License
This project is open-source and available under the MIT License.
