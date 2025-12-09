import { getFullnodeUrl } from '@mysten/sui/client';
import { createNetworkConfig } from '@mysten/dapp-kit';

// Konfigurasi networks yang tersedia 
const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    localnet: {
      url: getFullnodeUrl('localnet'),
      variables: {
        packageId: '0x0', // Ganti dengan package ID setelah deploy
      },
    },
    devnet: {
      url: getFullnodeUrl('devnet'),
      variables: {
        packageId: '0x0', // Ganti dengan package ID setelah deploy
      },
    },
    testnet: {
      url: getFullnodeUrl('testnet'),
      variables: {
        packageId: '0x4bea485c1d0e2a9955f692eeea7409bc00e3fa15500f8a5e42241db91567f5c3', // Ganti dengan package ID setelah deploy
      },
    },
    mainnet: {
      url: getFullnodeUrl('mainnet'),
      variables: {
        packageId: '0x0', // Ganti dengan package ID setelah deploy
      },
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };