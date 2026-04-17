import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Shield, ArrowRight, TrendingUp } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';
import { Link } from 'react-router-dom';
export function HomePage() {
  const trending = useAppStore(s => s.trendingCovers);
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };
  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neonPurple/10 border border-neonPurple/30 text-neonPurple text-sm font-medium"
            >
              <Zap className="w-4 h-4" />
              <span>Next Gen Music Visualization</span>
            </motion.div>
            <h1 className="text-display text-5xl md:text-8xl font-bold leading-tight">
              Music you can <br />
              <span className="text-gradient-purple italic">See & Own</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              ChordaSight bridges AI music generation with decentralized authentication. 
              Prompt, generate, and mint your musical identity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-neonPurple hover:bg-neonPurple/80 h-14 px-8 text-lg rounded-2xl shadow-glow">
                <Link to="/studio">Start Creating <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg rounded-2xl glass-panel">
                <Link to="/marketplace">Explore Market</Link>
              </Button>
            </div>
          </div>
        </div>
        {/* Floating Illustrative Shapes */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-neonPurple/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-electricCyan/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
      </section>
      {/* Trending Section */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-neonPurple/10 text-neonPurple">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h2 className="font-display text-3xl font-bold italic">Trending Covers</h2>
            </div>
            <Button variant="ghost" className="text-electricCyan hover:bg-electricCyan/10">View All</Button>
          </div>
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {trending.map((cover) => (
              <motion.div key={cover.id} variants={item} className="group relative glass-panel rounded-3xl overflow-hidden hover:scale-[1.02] transition-all">
                <div className="aspect-square relative overflow-hidden">
                  <img src={cover.imageUrl} alt={cover.title} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deepSpace to-transparent opacity-60" />
                  {cover.isNFT && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-electricCyan/90 text-deepSpace text-xs font-bold shadow-lg">
                      NFT AUTHENTICATED
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-xl font-bold">{cover.title}</h3>
                    <span className="text-electricCyan font-mono text-sm">{cover.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm italic">by {cover.creator}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* How it Works - Illustrative Style */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl font-bold italic mb-4">The Creative Cycle</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neonPurple to-electricCyan mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { icon: Sparkles, title: "Prompt AI", desc: "Craft your musical vision. Our AI models Suno and Udio generate high-fidelity concepts." },
              { icon: Zap, title: "Visualize", desc: "Get custom-tailored cover art that captures the soul of your generation instantly." },
              { icon: Shield, title: "Mint", desc: "Own your IP. Authenticate your cover on-chain and gain a verifiable certificate." }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 sketch-border flex items-center justify-center text-electricCyan hover:rotate-12 transition-transform cursor-pointer">
                  <step.icon className="w-10 h-10" />
                </div>
                <h3 className="font-display text-2xl font-bold italic">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed italic">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* AI Usage Alert */}
      <section className="max-w-4xl mx-auto px-4 mb-24">
        <div className="p-8 rounded-3xl bg-neonPurple/5 border border-neonPurple/20 flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-neonPurple/10 text-neonPurple shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-lg">AI Resource Notice</h4>
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              Please be aware: There is a global request limit for our AI generation servers. 
              To ensure all creators have access, we limit concurrent requests. 
              If the generator is busy, please wait a moment before trying again.
            </p>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
import { AlertCircle } from 'lucide-react';