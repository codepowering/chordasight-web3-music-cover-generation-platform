import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/app-store';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, ShoppingCart, Shield, LayoutGrid, Loader2, AlertCircle } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
export function MarketplacePage() {
  const marketplaceItems = useAppStore(s => s.marketplaceItems);
  const filters = useAppStore(s => s.filters);
  const searchTerm = filters.searchTerm;
  const activeCategory = filters.category;
  const activeSort = filters.sortBy;
  const setSearchTerm = useAppStore(s => s.setSearchTerm);
  const setCategory = useAppStore(s => s.setCategory);
  const setSortBy = useAppStore(s => s.setSortBy);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);
  const categories = ['All', 'Electronic', 'Jazz', 'Pop', 'Ambient', 'Synth', 'Lo-Fi', 'Acoustic'];
  const handlePurchase = async (id: string, title: string) => {
    setPurchasingId(id);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setPurchasingId(null);
    toast.success(`License for ${title} successfully acquired! Added to library.`);
  };
  const filteredItems = marketplaceItems
    .filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.creator.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (activeSort === 'price-low') return parseFloat(a.price) - parseFloat(b.price);
      if (activeSort === 'price-high') return parseFloat(b.price) - parseFloat(a.price);
      return 0;
    });
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-bold italic tracking-tight">Marketplace</h1>
            <p className="text-muted-foreground italic">Discover and license verified MusicSoon identities.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 rounded-xl h-12 focus:ring-neonPurple/50"
                placeholder="Search titles or artists..."
              />
            </div>
            <Select value={activeSort} onValueChange={(val: any) => setSortBy(val)}>
              <SelectTrigger className="w-full sm:w-48 bg-white/5 border-white/10 rounded-xl h-12">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <div className="flex items-center gap-2 mr-4 text-muted-foreground shrink-0">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Categories</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all border shrink-0",
                activeCategory === cat
                  ? "bg-neonPurple border-neonPurple text-white"
                  : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/20"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {filteredItems.map((item, idx) => {
                const isPurchasing = purchasingId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group glass-panel rounded-3xl overflow-hidden hover:shadow-glow-cyan transition-all flex flex-col"
                  >
                    <div className="aspect-square relative overflow-hidden">
                      <img src={item.imageUrl} alt={item.title} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-deepSpace/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                         <Button
                            onClick={() => handlePurchase(item.id, item.title)}
                            disabled={isPurchasing}
                            className="w-full bg-electricCyan text-deepSpace hover:bg-white font-bold rounded-xl h-11"
                         >
                            {isPurchasing ? <Loader2 className="w-4 h-4 animate-spin" /> : "Buy License"}
                         </Button>
                      </div>
                      {item.isNFT && (
                        <div className="absolute top-3 left-3">
                          <div className="p-1.5 rounded-lg bg-electricCyan/20 backdrop-blur-md border border-electricCyan/30 text-electricCyan">
                            <Shield className="w-4 h-4" />
                          </div>
                        </div>
                      )}
                      <div className="absolute bottom-4 right-4 group-hover:hidden transition-all">
                         <div className="p-2.5 bg-neonPurple/90 rounded-xl">
                            <ShoppingCart className="w-4 h-4" />
                         </div>
                      </div>
                    </div>
                    <div className="p-5 flex-grow">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-display text-lg font-bold truncate pr-2 italic">{item.title}</h3>
                        <span className="text-electricCyan font-mono text-sm shrink-0">{item.price}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-muted-foreground text-xs italic">@{item.creator}</p>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60">{item.category}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <EmptyState
            icon={LayoutGrid}
            title="Silence in the market"
            description="Our curators haven't found any MusicSoon covers matching your filters. Try widening your search."
            actionLabel="Clear All Filters"
            onAction={() => { setSearchTerm(''); setCategory('All'); }}
          />
        )}
        <div className="mt-20 p-8 rounded-3xl bg-white/[0.02] border border-white/5 flex flex-col md:flex-row items-center gap-6">
          <div className="p-4 rounded-2xl bg-orange-500/10 text-orange-400">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="flex-grow space-y-1">
            <h4 className="font-display text-xl font-bold italic text-white">MusicSoon Licensing Protocol</h4>
            <p className="text-muted-foreground text-sm italic">
              All transactions include metadata anchoring to the original AI generation hash. Licensees receive high-res assets and usage rights.
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}