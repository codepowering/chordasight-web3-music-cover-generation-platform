import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/app-store';
import { EditorCanvas, TextNode } from '@/components/workbench/EditorCanvas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Type, Palette, Sliders, Save, Download, ArrowLeft, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';
export function WorkbenchPage() {
  const navigate = useNavigate();
  const assetId = useAppStore(s => s.activeEditAssetId);
  const userAssets = useAppStore(s => s.userAssets);
  const updateAsset = useAppStore(s => s.updateAsset);
  const asset = userAssets.find(a => a.id === assetId);
  const [textNodes, setTextNodes] = useState<TextNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [brightness, setBrightness] = useState(0);
  const canvasRef = useRef<any>(null);
  useEffect(() => {
    if (!assetId) {
      navigate('/library');
      return;
    }
  }, [assetId, navigate]);
  if (!asset) return null;
  const handleAddText = () => {
    const newNode: TextNode = {
      id: `text-${Date.now()}`,
      text: 'New Lyircs',
      x: 100,
      y: 100,
      fontSize: 40,
      fill: '#ffffff',
      fontStyle: 'italic bold',
    };
    setTextNodes([...textNodes, newNode]);
    setSelectedId(newNode.id);
  };
  const handleUpdateNode = (id: string, attrs: Partial<TextNode>) => {
    setTextNodes(textNodes.map(n => n.id === id ? { ...n, ...attrs } : n));
  };
  const handleDeleteNode = () => {
    if (!selectedId) return;
    setTextNodes(textNodes.filter(n => n.id !== selectedId));
    setSelectedId(null);
  };
  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };
  const handleSave = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.exportImage();
      if (dataUrl) {
        updateAsset(asset.id, { imageUrl: dataUrl });
        toast.success('Workbench changes saved to library.');
      }
    }
  };
  const handleDownload = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.exportImage();
      if (dataUrl) {
        const link = document.createElement('a');
        link.download = `chorda-edit-${asset.title}.png`;
        link.href = dataUrl;
        link.click();
      }
    }
  };
  const selectedNode = textNodes.find(n => n.id === selectedId);
  return (
    <AppLayout className="bg-deepSpace/95 overflow-hidden">
      <div className="h-[calc(100vh-64px)] flex flex-col">
        {/* Editor Header */}
        <header className="px-6 py-4 border-b border-white/5 bg-deepSpace/50 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/library')} className="rounded-full hover:bg-white/5">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-display text-xl font-bold italic text-white">{asset.title}</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest italic">Workbench Creative Studio</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={handleSave} variant="outline" className="rounded-xl border-neonPurple/30 text-neonPurple hover:bg-neonPurple/10">
              <Save className="w-4 h-4 mr-2" /> Save Draft
            </Button>
            <Button onClick={handleDownload} className="bg-electricCyan text-deepSpace hover:bg-white rounded-xl shadow-glow-cyan font-bold">
              <Download className="w-4 h-4 mr-2" /> Export High-Res
            </Button>
          </div>
        </header>
        <div className="flex-grow flex overflow-hidden">
          {/* Left Toolbar */}
          <aside className="w-80 border-r border-white/5 bg-deepSpace/30 p-6 flex flex-col gap-8">
            <Tabs defaultValue="text" className="w-full">
              <TabsList className="w-full bg-white/5 mb-6 p-1 rounded-xl">
                <TabsTrigger value="text" className="flex-1 rounded-lg"><Type className="w-4 h-4" /></TabsTrigger>
                <TabsTrigger value="filters" className="flex-1 rounded-lg"><Sliders className="w-4 h-4" /></TabsTrigger>
                <TabsTrigger value="styles" className="flex-1 rounded-lg"><Palette className="w-4 h-4" /></TabsTrigger>
              </TabsList>
              <TabsContent value="text" className="space-y-6">
                <Button onClick={handleAddText} className="w-full bg-white/5 border border-dashed border-white/20 hover:border-neonPurple/50 hover:bg-neonPurple/10 rounded-xl h-12">
                  <Plus className="w-4 h-4 mr-2" /> Add Lyrics Overlay
                </Button>
                {selectedNode && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 pt-4 border-t border-white/5">
                    <label className="text-[10px] font-bold uppercase text-muted-foreground">Text Content</label>
                    <Input 
                      value={selectedNode.text} 
                      onChange={(e) => handleUpdateNode(selectedId!, { text: e.target.value })}
                      className="bg-white/5 border-white/10 rounded-xl"
                    />
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold uppercase text-muted-foreground">Font Size: {Math.round(selectedNode.fontSize)}px</label>
                      <Slider 
                        value={[selectedNode.fontSize]} 
                        min={10} max={200} step={1}
                        onValueChange={(val) => handleUpdateNode(selectedId!, { fontSize: val[0] })}
                      />
                    </div>
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex gap-2">
                        {['#ffffff', '#00FFFF', '#8A2BE2', '#ff4d4d'].map(color => (
                          <button 
                            key={color}
                            onClick={() => handleUpdateNode(selectedId!, { fill: color })}
                            className={`w-6 h-6 rounded-full border border-white/20 ${selectedNode.fill === color ? 'ring-2 ring-white ring-offset-2 ring-offset-deepSpace' : ''}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <Button onClick={handleDeleteNode} variant="ghost" size="icon" className="text-red-400 hover:text-red-300 hover:bg-red-500/10">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </TabsContent>
              <TabsContent value="filters" className="space-y-6">
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase text-muted-foreground">Color Grading</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Grayscale', 'Sepia', 'Invert'].map(filter => (
                      <Button 
                        key={filter}
                        variant={activeFilters.includes(filter) ? 'default' : 'outline'}
                        onClick={() => toggleFilter(filter)}
                        className={`rounded-xl border-white/10 ${activeFilters.includes(filter) ? 'bg-neonPurple' : 'hover:bg-white/5'}`}
                      >
                        {filter}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4 pt-6 border-t border-white/5">
                  <label className="text-[10px] font-bold uppercase text-muted-foreground">Brightness</label>
                  <Slider 
                    value={[brightness]} 
                    min={-1} max={1} step={0.1}
                    onValueChange={(val) => setBrightness(val[0])}
                  />
                </div>
              </TabsContent>
              <TabsContent value="styles" className="text-center py-10">
                <p className="text-xs text-muted-foreground italic">Templates and Advanced Overlays coming in next phase.</p>
              </TabsContent>
            </Tabs>
          </aside>
          {/* Canvas Viewport */}
          <main className="flex-grow bg-black/20 p-8 flex items-center justify-center overflow-auto scrollbar-hide">
             <div className="relative shadow-2xl">
                <EditorCanvas 
                  ref={canvasRef}
                  imageUrl={asset.imageUrl}
                  width={600}
                  height={600}
                  textNodes={textNodes}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  onChange={handleUpdateNode}
                  filters={activeFilters}
                  brightness={brightness}
                />
             </div>
          </main>
        </div>
      </div>
    </AppLayout>
  );
}