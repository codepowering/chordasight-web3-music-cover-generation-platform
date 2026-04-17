import { create } from 'zustand';
export interface CoverAsset {
  id: string;
  title: string;
  creator: string;
  imageUrl: string;
  price: string;
  isNFT: boolean;
  category: string;
  status?: 'Draft' | 'Minted' | 'On-Chain';
  createdAt?: number;
  lastModified?: number;
}
interface AppState {
  trendingCovers: CoverAsset[];
  marketplaceItems: CoverAsset[];
  userAssets: CoverAsset[];
  activeEditAssetId: string | null;
  filters: {
    searchTerm: string;
    category: string;
    nftOnly: boolean;
    sortBy: 'newest' | 'price-low' | 'price-high';
  };
  userSession: {
    isLoggedIn: boolean;
    username: string | null;
    balance: string;
    walletAddress: string | null;
  };
  // Actions
  addAsset: (asset: Omit<CoverAsset, 'id' | 'createdAt'>) => void;
  updateAsset: (id: string, updates: Partial<CoverAsset>) => void;
  setActiveEditAssetId: (id: string | null) => void;
  setSearchTerm: (term: string) => void;
  setCategory: (category: string) => void;
  setSortBy: (sort: 'newest' | 'price-low' | 'price-high') => void;
  toggleNftOnly: () => void;
  connectWallet: () => void;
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
  userAssets: [
    { id: 'u1', title: 'Initial Beat', creator: 'You', imageUrl: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=800', price: '0 ETH', isNFT: true, category: 'Lo-Fi', status: 'On-Chain', createdAt: Date.now() - 86400000 },
    { id: 'u2', title: 'Rainy Day Draft', creator: 'You', imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=800', price: '0 ETH', isNFT: false, category: 'Acoustic', status: 'Draft', createdAt: Date.now() - 3600000 },
  ],
  activeEditAssetId: null,
  filters: {
    searchTerm: '',
    category: 'All',
    nftOnly: false,
    sortBy: 'newest'
  },
  userSession: {
    isLoggedIn: false,
    username: null,
    balance: '0.00 ETH',
    walletAddress: null
  },
  addAsset: (asset) => set((state) => ({
    userAssets: [
      { ...asset, id: crypto.randomUUID(), createdAt: Date.now() },
      ...state.userAssets
    ]
  })),
  updateAsset: (id, updates) => set((state) => ({
    userAssets: state.userAssets.map(asset => 
      asset.id === id ? { ...asset, ...updates, lastModified: Date.now() } : asset
    )
  })),
  setActiveEditAssetId: (id) => set({ activeEditAssetId: id }),
  setSearchTerm: (term) => set((state) => ({
    filters: { ...state.filters, searchTerm: term }
  })),
  setCategory: (category) => set((state) => ({
    filters: { ...state.filters, category }
  })),
  setSortBy: (sortBy) => set((state) => ({
    filters: { ...state.filters, sortBy }
  })),
  toggleNftOnly: () => set((state) => ({
    filters: { ...state.filters, nftOnly: !state.filters.nftOnly }
  })),
  connectWallet: () => set((state) => ({
    userSession: {
      ...state.userSession,
      isLoggedIn: true,
      username: 'Web3Creator',
      walletAddress: '0x71C...3f9E',
      balance: '1.25 ETH'
    }
  }))
}));