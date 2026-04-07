# Mysteller - Stellar Business Listing dApp


![screenshot](./public/Screenshot1.png)
![screenshot](./public/Screenshot2.png)
![screenshot](./public/Screenshot3.png)

 Contract address= "CCMWSNZGJGXPN6AGLYOXSXT6CUDABXRPWY54OOY3GTSEKNDBYNU6YDPK"


A decentralized application for creating, managing, and verifying business listings on the Stellar blockchain. Built with React, Vite, and Soroban smart contracts.

## 🌟 Features

- **Create Listings**: Submit new business listings to the blockchain with details like name, category, location, and contact info
- **Manage Listings**: Update or deactivate your business listings
- **Verify Listings**: Mark listings as verified to build trust
- **Browse & Search**: Discover all registered businesses with verified status
- **Rating System**: Rate and review businesses on the platform
- **Wallet Integration**: Seamless Stellar Freighter wallet connection
- **Beautiful UI**: Animated starfield background and responsive design

## 🏗️ Project Structure

```
my-stellar-app/
├── src/                          # React frontend
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # React entry point
│   ├── App.css                   # Styling
│   └── index.css
├── lib/
│   └── stellar.js                # Stellar SDK wrapper & blockchain interactions
├── contract/                     # Soroban smart contract (Rust)
│   ├── contracts/
│   │   └── hello-world/          # Smart contract for business listings
│   │       └── src/
│   │           ├── lib.rs        # Contract logic
│   │           └── test.rs       # Contract tests
│   └── Cargo.toml
├── public/                       # Static assets
├── package.json                  # Node dependencies
├── vite.config.js               # Vite configuration
└── eslint.config.js             # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Stellar Freighter wallet (browser extension)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-stellar-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Stellar Network**
   - Update the `CONTRACT_ID` in `lib/stellar.js` with your deployed contract address
   - Set the `DEMO_ADDR` to your test account address
   Contract address= "CCMWSNZGJGXPN6AGLYOXSXT6CUDABXRPWY54OOY3GTSEKNDBYNU6YDPK"

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

## 📦 Available Commands

- `npm run dev` - Start the development server with hot module reloading
- `npm run build` - Build for production (output in `dist/`)
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint to check code quality

## 🧠 How It Works

### Frontend (React + Vite)
The frontend provides three main tabs:

1. **Create Tab**: Form to submit a new business listing
2. **Manage Tab**: View and update existing listings
3. **Browse Tab**: Search and view all registered businesses

### Blockchain Integration (Stellar SDK)
`lib/stellar.js` handles all blockchain interactions:
- Connect to Stellar Freighter wallet
- Call smart contract methods for CRUD operations
- Sign and submit transactions to Soroban testnet
- Handle transaction confirmation and error handling

### Smart Contract (Soroban/Rust)
Located in `contract/contracts/hello-world/`, manages:
- Business listing data storage
- Owner verification
- Verification status
- Rating aggregation

## 🔗 Stellar Network Configuration

- **Network**: Stellar Testnet
- **RPC Endpoint**: `https://soroban-testnet.stellar.org`
- **Wallet**: Freighter API integration

## 📝 Environment Setup

To deploy the smart contract:

```bash
cd contract/contracts/hello-world
make build    # Build the Rust contract
make test     # Run contract tests
```

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 8
- **Blockchain**: Stellar SDK, Freighter API
- **Smart Contracts**: Soroban (Rust)
- **Build**: Vite
- **Linting**: ESLint 9
- **Styling**: CSS3 with animations

## 📚 Dependencies

### Core
- `@stellar/stellar-sdk` - Stellar blockchain SDK
- `@stellar/freighter-api` - Wallet integration
- `react` - UI framework
- `react-dom` - React renderer

### Development
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React optimization
- `eslint` - Code linting

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## ⚠️ Known Issues

- High severity npm vulnerability detected - run `npm audit fix` to address

## 📖 Resources

- [Stellar Documentation](https://developers.stellar.org)
- [Soroban Smart Contracts](https://soroban.stellar.org)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

## 📄 License

This project is open source and available under the MIT License.
