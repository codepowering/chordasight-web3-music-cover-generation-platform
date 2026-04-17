import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from "sonner";
import { Wand2, Music2, Share2, Download, ShieldCheck, Layout, Paintbrush } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';
export function GeneratorStudio() {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const [lastGenId, setLastGenId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const addAsset = useAppStore(s => s.addAsset);
  const userAssets = useAppStore(s => s.userAssets);
  const setActiveEditAssetId = useAppStore(s => s.setActiveEditAssetId);
  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error("Please enter a creative prompt first.");
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setHasResult(true);
      const newId = crypto.randomUUID();
      setLastGenId(newId);
      addAsset({
        title: prompt.split(' ').slice(0, 3).join(' ') || "New Generation",
        creator: "You",
        imageUrl: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=1200",
        price: "0 ETH",
        isNFT: false,
        category: "Synth",
        status: "Draft"
      });
      toast.success("Generation complete! Cover saved to library drafts.");
    }, 2500);
  };
  const openWorkbench = () => {
    // In a real app, we'd use the actual ID from addAsset, but for this demo 
    // we just grab the most recent one since addAsset prepends to userAssets
    if (userAssets.length > 0) {
      setActiveEditAssetId(userAssets[0].id);
      navigate('/workbench');
    }
  };
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-2">
              <h1 className="font-display text-4xl font-bold italic tracking-tight text-white">Studio</h1>
              <p className="text-muted-foreground italic">Prompt your next musical masterpiece.</p>
            </div>
            <Card className="glass-panel border-white/5 rounded-3xl">
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-4">
                  <label className="text-sm font-semibold text-white">AI Model</label>
                  <Select defaultValue="suno">
                    <SelectTrigger className="bg-white/5 border-white/10 rounded-xl h-12">
                      <SelectValue placeholder="Select Model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="suno">Suno v3.5 (Melodic)</SelectItem>
                      <SelectItem value="udio">Udio (Vocal Focus)</SelectItem>
                      <SelectItem value="musiclm">MusicLM (Atmospheric)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-semibold text-white">Your Prompt</label>
                  <Textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the mood, genre, and instruments... e.g., 'A synthwave journey through a rainy 1980s Tokyo'"
                    className="min-h-[150px] bg-white/5 border-white/10 rounded-2xl focus:ring-neonPurple/50 italic text-sm"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-semibold text-white">Metadata Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {['Lo-Fi', 'Upbeat', 'Cinematic', 'Ethereal'].map(tag => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        onClick={() => setPrompt(p => p + ` #${tag}`)}
                        className="bg-white/5 border-white/10 hover:bg-neonPurple/20 cursor-pointer rounded-lg px-3 py-1"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full bg-neonPurple hover:bg-neonPurple/80 h-14 text-lg font-bold rounded-2xl transition-all shadow-glow"
                >
                  {isGenerating ? (
                    <span className="flex items-center gap-2"><Wand2 className="animate-spin w-5 h-5" /> Generating...</span>
                  ) : (
                    <span className="flex items-center gap-2"><Wand2 className="w-5 h-5" /> Generate Music Cover</span>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-8">
            <div className={cn(
              "relative aspect-square rounded-[2rem] overflow-hidden border-2 border-dashed border-white/10 flex items-center justify-center transition-all duration-700",
              hasResult ? "border-solid border-white/5 shadow-glow" : "bg-white/[0.02]"
            )}>
              {isGenerating ? (
                <div className="flex flex-col items-center space-y-6">
                  <div className="w-32 h-32 rounded-full border-4 border-neonPurple/10 border-t-neonPurple animate-spin" />
                  <p className="text-neonPurple font-display text-2xl animate-pulse italic">Visualizing your sound...</p>
                </div>
              ) : hasResult ? (
                <div className="relative w-full h-full group">
                  <img
                    src="https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=1200"
                    className="object-cover w-full h-full"
                    alt="Generated cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                    <Button onClick={openWorkbench} className="bg-neonPurple text-white hover:bg-neonPurple/80 font-bold px-6 py-3 rounded-full flex items-center gap-2">
                      <Paintbrush className="w-5 h-5" /> Open Workbench
                    </Button>
                    <Button className="bg-electricCyan text-deepSpace hover:bg-white font-bold px-8 py-3 rounded-full flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5" /> Mint NFT
                    </Button>
                  </div>
                  <div className="absolute bottom-8 left-8 right-8 p-8 glass-panel rounded-3xl">
                    <div className="flex justify-between items-end">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-electricCyan">
                          <Music2 className="w-4 h-4" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Metadata Ready</span>
                        </div>
                        <h3 className="text-3xl font-display font-bold italic text-white">Retro Neon Voyage</h3>
                        <p className="text-muted-foreground text-sm italic">Model: Suno v3.5 • 15s Concept Visualization</p>
                      </div>
                      <div className="flex flex-col items-end gap-3">
                        <Badge className="bg-orange-500 text-white rounded-lg">Draft Created</Badge>
                        <Button asChild variant="link" className="text-electricCyan p-0 h-auto italic text-xs">
                          <Link to="/library" className="flex items-center gap-1"><Layout className="w-3 h-3" /> View in Library</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6 max-w-sm px-8">
                  <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10 rotate-3">
                    <Music2 className="w-10 h-10 text-muted-foreground/20" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-display font-bold italic text-white/40">Visualizer Ready</h2>
                    <p className="text-muted-foreground italic text-sm">Enter a prompt on the left to start generating your unique music identity.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}