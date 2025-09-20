import { 
  useCurrentAccount, 
  useConnectWallet, 
  useDisconnectWallet,
  ConnectButton,
  useWallets
} from '@mysten/dapp-kit';
import { useEffect, useState } from 'react';

const WalletConnection = () => {
  const currentAccount = useCurrentAccount();
  const { mutate: connect } = useConnectWallet();
  const { mutate: disconnect } = useDisconnectWallet();
  const wallets = useWallets();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect if user is on mobile device
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const mobileKeywords = ['android', 'iphone', 'ipad', 'mobile', 'blackberry', 'windows phone'];
      const isMobileDevice = mobileKeywords.some(keyword => userAgent.includes(keyword));
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth <= 768;
      
      return isMobileDevice || (isTouchDevice && isSmallScreen);
    };

    setIsMobile(checkMobile());

    // Listen for window resize to update mobile detection
    const handleResize = () => {
      setIsMobile(checkMobile());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="wallet-section">
      <h2>Koneksi Wallet</h2>
      
      {!currentAccount ? (
        <div className="wallet-connect">
          {isMobile ? (
            <div className="mobile-wallet-section">
              <p className="mobile-wallet-instruction">
                Untuk menghubungkan wallet di mobile:
              </p>
              <ol className="mobile-wallet-steps">
                <li>Pastikan Anda memiliki aplikasi Sui Wallet terinstall</li>
                <li>Tap tombol "Connect Wallet" di bawah</li>
                <li>Pilih "WalletConnect" atau "Continue in Browser"</li>
                <li>Approve koneksi di aplikasi wallet Anda</li>
              </ol>
            </div>
          ) : (
            <p>Silahkan connect wallet Sui untuk melanjutkan</p>
          )}
          
          {/* Tombol connect otomatis dari dapp-kit */}
          <ConnectButton />
          
          {isMobile && (
            <div className="mobile-wallet-links">
              <p className="wallet-download-text">Belum punya Sui wallet?</p>
              <div className="wallet-download-links">
                <a 
                  href="https://suiwallet.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wallet-download-link"
                >
                  Download Sui Wallet
                </a>
              </div>
              <p className="wallet-note">
                💡 Tips: Setelah install wallet, refresh halaman ini dan tap "Connect Wallet"
              </p>
            </div>
          )}
          
          {/* Manual wallet selection - show all available wallets */}
          {!isMobile && wallets.length > 0 && (
            <div className="manual-connect" style={{ marginTop: '10px' }}>
              <p>Atau pilih wallet secara manual:</p>
              {wallets.map((wallet) => (
                <button
                  key={wallet.name}
                  onClick={() => connect({ wallet })}
                  className="wallet-button"
                  style={{ 
                    margin: '5px',
                    padding: '10px 15px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Connect {wallet.name}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="wallet-connected">
          <p>✅ Wallet terhubung!</p>
          <div className="account-info">
            <p><strong>Address:</strong></p>
            <code style={{ 
              backgroundColor: '#f5f5f5', 
              padding: '5px',
              borderRadius: '3px',
              fontSize: '14px',
              wordBreak: 'break-all'
            }}>
              {currentAccount.address}
            </code>
          </div>
          
          <button
            onClick={() => disconnect()}
            className="disconnect-button"
            style={{
              marginTop: '10px',
              padding: '10px 15px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Disconnect Wallet
          </button>
        </div>
      )}
    </div>
  );
};

export default WalletConnection;