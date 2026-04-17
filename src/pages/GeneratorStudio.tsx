import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Wand2, Music2, Share2, Download, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
export function GeneratorStudio() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setHasResult(true);
    }, 2000);
  };
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-2">
              <h1 className="font-display text-4xl font-bold italic tracking-tight">Studio</h1>
              <p className="text-muted-foreground">Prompt your next musical masterpiece.</p>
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
                    placeholder="Describe the mood, genre, and instruments... e.g., 'A synthwave journey through a rainy 1980s Tokyo'"
                    className="min-h-[150px] bg-white/5 border-white/10 rounded-2xl focus:ring-neonPurple/50"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-semibold text-white">Metadata Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {['Lo-Fi', 'Upbeat', 'Cinematic', 'Ethereal'].map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-white/5 border-white/10 hover:bg-neonPurple/20 cursor-pointer">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full bg-neonPurple hover:bg-neonPurple/80 h-14 text-lg font-bold rounded-2xl transition-all"
                >
                  {isGenerating ? (
                    <span className="flex items-center gap-2"><Wand2 className="animate-spin" /> Generating...</span>
                  ) : (
                    <span className="flex items-center gap-2"><Wand2 /> Generate Music Cover</span>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
          {/* Result Canvas Area */}
          <div className="lg:col-span-8">
            <div className={cn(
              "relative aspect-square rounded-[2rem] overflow-hidden border-2 border-dashed border-white/10 flex items-center justify-center transition-all duration-700",
              hasResult ? "border-solid border-white/5 shadow-glow" : "bg-white/[0.02]"
            )}>
              {isGenerating ? (
                <div className="center-col space-y-4">
                  <div className="w-24 h-24 rounded-full border-4 border-neonPurple/20 border-t-neonPurple animate-spin" />
                  <p className="text-neonPurple font-display text-xl animate-pulse italic">Visualizing your sound...</p>
                </div>
              ) : hasResult ? (
                <div className="relative w-full h-full group">
                  <img 
                    src="https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=1200" 
                    className="object-cover w-full h-full"
                    alt="Generated cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity center space-x-4">
                    <Button variant="secondary" className="rounded-full w-12 h-12 p-0"><Download /></Button>
                    <Button variant="secondary" className="rounded-full w-12 h-12 p-0"><Share2 /></Button>
                    <Button className="bg-electricCyan text-deepSpace hover:bg-white font-bold px-6 py-2 rounded-full flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" /> Mint NFT
                    </Button>
                  </div>
                  <div className="absolute bottom-8 left-8 right-8 p-6 glass-panel rounded-2xl">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="flex items-center gap-2 text-electricCyan mb-2">
                          <Music2 className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-widest">Metadata Ready</span>
                        </div>
                        <h3 className="text-2xl font-display font-bold italic">Retro Neon Voyage</h3>
                        <p className="text-muted-foreground text-sm italic">Model: Suno v3.5 • 15s Concept Visualization</p>
                      </div>
                      <Badge className="bg-neonPurple">Pending Blockchain Auth</Badge>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4 max-w-sm px-8">
                  <div className="w-20 h-20 bg-white/5 rounded-full center mx-auto mb-4 border border-white/10">
                    <Music2 className="w-10 h-10 text-muted-foreground/30" />
                  </div>
                  <h2 className="text-2xl font-display font-bold italic text-white/40">Visualizer Ready</h2>
                  <p className="text-muted-foreground italic">Enter a prompt on the left to start generating your music visualization.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}