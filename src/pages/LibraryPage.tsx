import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Music, Shield, Clock, ExternalLink, Plus, Paintbrush, FileText } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { MintingDialog } from '@/components/studio/MintingDialog';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { VisualCertificate } from '@/components/certificate/VisualCertificate';
export function LibraryPage() {
  const navigate = useNavigate();
  const userAssets = useAppStore(s => s.userAssets);
  const setActiveEditAssetId = useAppStore(s => s.setActiveEditAssetId);
  const mintAsset = useAppStore(s => s.mintAsset);
  const [filter, setFilter] = useState('all');
  const [isMintDialogOpen, setIsMintDialogOpen] = useState(false);
  const [selectedAssetForMint, setSelectedAssetForMint] = useState<any>(null);
  const [certAsset, setCertAsset] = useState<any>(null);
  const filteredAssets = userAssets.filter(asset => {
    if (filter === 'minted') return asset.status === 'On-Chain' || asset.status === 'Minted';
    if (filter === 'drafts') return asset.status === 'Draft';
    if (filter === 'modified') return !!asset.lastModified;
    return true;
  });
  const stats = {
    total: userAssets.length,
    minted: userAssets.filter(a => a.status === 'On-Chain' || a.status === 'Minted').length,
    drafts: userAssets.filter(a => a.status === 'Draft').length
  };
  const handleEdit = (id: string) => {
    setActiveEditAssetId(id);
    navigate('/workbench');
  };
  const handleMint = async (asset: any) => {
    setSelectedAssetForMint(asset);
    setIsMintDialogOpen(true);
    await mintAsset(asset.id);
  };
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-bold italic tracking-tight text-white">Personal Library</h1>
            <p className="text-muted-foreground italic">Manage your generated sounds and visual identities.</p>
          </div>
          <div className="grid grid-cols-3 gap-4 w-full md:w-auto">
            {[
              { label: 'Generated', val: stats.total },
              { label: 'On-Chain', val: stats.minted },
              { label: 'Drafts', val: stats.drafts },
            ].map((stat, i) => (
              <div key={i} className="glass-panel px-4 py-3 rounded-2xl text-center min-w-[100px]">
                <div className="text-2xl font-bold text-electricCyan font-mono">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-10">
          <Tabs defaultValue="all" className="w-full sm:w-auto" onValueChange={setFilter}>
            <TabsList className="bg-white/5 border border-white/10 rounded-xl p-1">
              <TabsTrigger value="all" className="rounded-lg px-6 data-[state=active]:bg-neonPurple">All</TabsTrigger>
              <TabsTrigger value="minted" className="rounded-lg px-6 data-[state=active]:bg-neonPurple">On-Chain</TabsTrigger>
              <TabsTrigger value="drafts" className="rounded-lg px-6 data-[state=active]:bg-neonPurple">Drafts</TabsTrigger>
              <TabsTrigger value="modified" className="rounded-lg px-6 data-[state=active]:bg-neonPurple">Recent Edits</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button asChild className="w-full sm:w-auto bg-electricCyan text-deepSpace hover:bg-white rounded-xl h-12 px-6">
            <Link to="/studio"><Plus className="mr-2 w-5 h-5" /> Generate New</Link>
          </Button>
        </div>
        {filteredAssets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredAssets.map((asset) => (
                <motion.div
                  key={asset.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-panel group rounded-3xl overflow-hidden hover:shadow-glow transition-all flex flex-col"
                >
                  <div className="aspect-square relative overflow-hidden">
                    <img src={asset.imageUrl} alt={asset.title} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className={asset.status === 'Draft' ? 'bg-orange-500 text-white' : 'bg-electricCyan text-deepSpace'}>
                        {asset.status}
                      </Badge>
                      {asset.lastModified && (
                        <Badge variant="outline" className="bg-neonPurple/20 border-neonPurple/40 text-neonPurple backdrop-blur-sm">Edited</Badge>
                      )}
                    </div>
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold mb-1 italic truncate text-white">{asset.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 italic">
                        <Clock className="w-3 h-3" />
                        {asset.createdAt ? new Date(asset.createdAt).toLocaleDateString() : 'N/A'}
                        <span className="mx-1">•</span>
                        {asset.category}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => handleEdit(asset.id)}
                        className="flex-1 rounded-xl border-white/10 text-xs h-9 hover:bg-neonPurple/10 hover:text-white"
                      >
                        <Paintbrush className="w-3 h-3 mr-1" /> Edit
                      </Button>
                      {asset.status === 'Draft' ? (
                        <Button 
                          onClick={() => handleMint(asset)}
                          className="flex-1 bg-neonPurple rounded-xl text-xs h-9 font-bold shadow-glow"
                        >
                          Mint
                        </Button>
                      ) : (
                        <Button 
                          variant="secondary" 
                          onClick={() => setCertAsset(asset)}
                          className="flex-1 rounded-xl text-xs h-9"
                        >
                          <FileText className="w-3 h-3 mr-1" /> Cert
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <EmptyState 
            icon={Music}
            title="Silence in the library"
            description="You haven't archived any music identities in this category yet. Start generating now."
            actionLabel="Generate New"
            onAction={() => navigate('/studio')}
          />
        )}
      </div>
      <MintingDialog 
        open={isMintDialogOpen} 
        onOpenChange={setIsMintDialogOpen} 
        assetTitle={selectedAssetForMint?.title || ""} 
      />
      <Dialog open={!!certAsset} onOpenChange={() => setCertAsset(null)}>
        <DialogContent className="max-w-4xl bg-transparent border-none p-0 shadow-none">
          {certAsset && <VisualCertificate asset={certAsset} />}
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}