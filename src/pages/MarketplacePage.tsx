import React from 'react';
import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/app-store';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, ShoppingCart, Shield } from 'lucide-react';
export function MarketplacePage() {
  const marketplaceItems = useAppStore(s => s.marketplaceItems);
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-bold italic tracking-tight">Marketplace</h1>
            <p className="text-muted-foreground">Discover and license verified music covers.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-10 bg-white/5 border-white/10 rounded-xl" placeholder="Search covers..." />
            </div>
            <Button variant="outline" className="rounded-xl border-white/10 glass-panel">
              <Filter className="mr-2 w-4 h-4" /> Filters
            </Button>
          </div>
        </div>
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {marketplaceItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group glass-panel rounded-3xl overflow-hidden hover:shadow-glow-cyan transition-all"
            >
              <div className="aspect-square relative overflow-hidden">
                <img src={item.imageUrl} alt={item.title} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-deepSpace/80 via-transparent to-transparent opacity-60" />
                {item.isNFT && (
                  <div className="absolute top-3 left-3">
                    <div className="p-1.5 rounded-lg bg-electricCyan/20 backdrop-blur-md border border-electricCyan/30 text-electricCyan">
                      <Shield className="w-4 h-4" />
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 right-4">
                   <Button size="icon" className="bg-neonPurple hover:scale-110 transition-transform rounded-full">
                      <ShoppingCart className="w-4 h-4" />
                   </Button>
                </div>
              </div>
              <div className="p-5">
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
          ))}
        </div>
      </div>
    </AppLayout>
  );
}