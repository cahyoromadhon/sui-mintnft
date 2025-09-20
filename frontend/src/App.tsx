import { SuiClientProvider, WalletProvider } from '@mysten/dapp-kit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { networkConfig } from './config/network';
import NFTMinter from './components/NFTMinter';
import MobileDevNotification from './components/MobileDevNotification';
import '@mysten/dapp-kit/dist/index.css';
import './App.css'

// Inisialisasi QueryClient untuk React Query
const queryClient = new QueryClient();

// Konfigurasi untuk mobile wallet support
const walletConfig = {
  // Aktifkan WalletConnect untuk mobile
  preferredWallets: [],
  // Storage key untuk persist wallet selection
  storageKey: 'sui-wallet-preference',
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SuiClientProvider networks={networkConfig} defaultNetwork="testnet">
        <WalletProvider 
          autoConnect={true}
          enableUnsafeBurner={false}
          storageKey={walletConfig.storageKey}
          preferredWallets={walletConfig.preferredWallets}
        >
          <div className="App">
            <NFTMinter />
            <MobileDevNotification />
          </div>
        </WalletProvider>
      </SuiClientProvider>
    </QueryClientProvider>
  );
}

export default App
