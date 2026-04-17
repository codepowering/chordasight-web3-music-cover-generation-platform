import { create } from 'zustand';
export interface CoverAsset {
  id: string;
  title: string;
  creator: string;
  imageUrl: string;
  price: string;
  isNFT: boolean;
  category: string;
}
interface AppState {
  trendingCovers: CoverAsset[];
  marketplaceItems: CoverAsset[];
  userSession: {
    isLoggedIn: boolean;
    username: string | null;
    balance: string;
  };
}
export const useAppStore = create<AppState>((set) => ({
  trendingCovers: [
    { id: '1', title: 'Neon Symphony', creator: 'SynthWave', imageUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=800', price: '0.5 ETH', isNFT: true, category: 'Electronic' },
    { id: '2', title: 'Acoustic Dreams', creator: 'MelodyMaker', imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800', price: '0.1 ETH', isNFT: false, category: 'Acoustic' },
    { id: '3', title: 'Cyberpunk Beats', creator: 'DataGhost', imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800', price: '0.8 ETH', isNFT: true, category: 'Lo-Fi' },
  ],
  marketplaceItems: [
    { id: '4', title: 'Midnight Jazz', creator: 'BlueNote', imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800', price: '0.3 ETH', isNFT: true, category: 'Jazz' },
    { id: '5', title: 'Solar Flare', creator: 'StarCoder', imageUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800', price: '0.2 ETH', isNFT: true, category: 'Pop' },
    { id: '6', title: 'Deep Forest', creator: 'NatureSound', imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800', price: '0.15 ETH', isNFT: false, category: 'Ambient' },
    { id: '7', title: 'Vaporwave Sunset', creator: 'RetroVibe', imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800', price: '0.4 ETH', isNFT: true, category: 'Synth' },
  ],
  userSession: {
    isLoggedIn: false,
    username: null,
    balance: '0.00 ETH'
  }
}));