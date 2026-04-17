import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Sparkles, Zap, Shield, ArrowRight, TrendingUp, Music } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';
import { Link } from 'react-router-dom';
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};
const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0, scale: 0.95 },
  show: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100 }
  }
};
export function HomePage() {
  const trending = useAppStore(s => s.trendingCovers);
  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative pt-24 pb-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neonPurple/10 border border-neonPurple/30 text-neonPurple text-sm font-bold uppercase tracking-widest"
            >
              <Zap className="w-4 h-4 fill-neonPurple" />
              <span>Next Gen Music Visualization</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-display text-6xl md:text-9xl font-bold leading-tight text-white tracking-tighter"
            >
              Identity you can <br />
              <span className="text-gradient-purple italic">See & Own</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto italic leading-relaxed font-display"
            >
              MusicSoon bridges AI music generation with decentralized authentication.
              Prompt, generate, and mint your musical soul.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
            >
              <Button asChild size="lg" className="bg-neonPurple hover:bg-neonPurple/80 h-16 px-12 text-xl font-bold rounded-2xl shadow-glow active:scale-95 transition-all">
                <Link to="/studio">Start Creating <ArrowRight className="ml-2 w-6 h-6" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-16 px-12 text-xl font-bold rounded-2xl glass-panel hover:bg-white/5 border-white/10 transition-all">
                <Link to="/marketplace">Explore Market</Link>
              </Button>
            </motion.div>
          </div>
        </div>
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-neonPurple/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-electricCyan/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '-3s' }} />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none" />
      </section>
      {/* Trending Section */}
      <section className="py-32 relative bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="p-4 rounded-3xl bg-neonPurple/10 text-neonPurple sketch-border border-neonPurple/20 rotate-3">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold italic text-white">Trending Covers</h2>
                <p className="text-muted-foreground italic text-lg">Top generated identities this week.</p>
              </div>
            </div>
            <Button asChild variant="ghost" className="text-electricCyan hover:bg-electricCyan/10 rounded-xl px-8 h-12 text-lg">
              <Link to="/marketplace">View Full Market</Link>
            </Button>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {trending.map((cover) => (
              <motion.div
                key={cover.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative glass-panel rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-glow"
              >
                <div className="aspect-square relative overflow-hidden p-3">
                  <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
                    <img src={cover.imageUrl} alt={cover.title} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-deepSpace/80 via-transparent to-transparent opacity-60" />
                  </div>
                  {cover.isNFT && (
                    <div className="absolute top-8 right-8 px-4 py-1.5 rounded-full bg-electricCyan text-deepSpace text-[10px] font-bold shadow-lg uppercase tracking-widest border border-white/20">
                      On-Chain Auth
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-display text-2xl font-bold italic text-white truncate pr-4">{cover.title}</h3>
                    <span className="text-electricCyan font-mono font-bold text-lg">{cover.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm italic font-display flex items-center gap-2">
                    <Music className="w-4 h-4 text-neonPurple/50" />
                    by {cover.creator}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* How it Works */}
      <section className="py-40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24 space-y-6">
            <h2 className="font-display text-5xl font-bold italic text-white tracking-tight">The Creative Cycle</h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-neonPurple via-electricCyan to-neonPurple mx-auto rounded-full blur-[1px]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {[
              { icon: Sparkles, title: "Prompt AI", desc: "Craft your musical vision. Our agents orchestrate Suno and Udio to generate high-fidelity concepts." },
              { icon: Zap, title: "Visualize", desc: "Get custom-tailored cover art that captures the soul of your generation instantly at the edge." },
              { icon: Shield, title: "Authenticate", desc: "Own your IP. Verify your cover on-chain and gain a tamper-proof visual certificate of ownership." }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-28 h-28 sketch-border flex items-center justify-center text-electricCyan transition-all cursor-pointer bg-white/5 mb-8 relative"
                >
                  <div className="absolute inset-0 bg-electricCyan/5 rounded-full blur-2xl group-hover:bg-electricCyan/20 transition-all" />
                  <step.icon className="w-12 h-12 relative z-10" />
                </motion.div>
                <h3 className="font-display text-3xl font-bold italic text-white mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed italic text-lg px-6 font-display opacity-80 group-hover:opacity-100 transition-opacity">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 mb-32 relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-neonPurple/20 to-electricCyan/20 rounded-[3rem] blur-xl opacity-50" />
        <div className="relative p-16 md:p-24 rounded-[3rem] bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 text-center space-y-10 backdrop-blur-xl overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-white/5">
            <Music className="w-64 h-64 -mr-20 -mt-20 rotate-12" />
          </div>
          <div className="space-y-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-display font-bold italic text-white tracking-tighter">Ready to claim <br/>your identity?</h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto italic font-display">
              Join the elite creators bridging the gap between <br className="hidden md:block"/>sound and MusicSoon ownership.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 relative z-10">
            <Button asChild size="lg" className="bg-white text-deepSpace hover:bg-white/90 rounded-[1.25rem] font-bold px-12 h-16 text-xl shadow-glow">
              <Link to="/studio">Enter Studio</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-[1.25rem] border-white/20 hover:bg-white/10 px-12 h-16 text-xl font-bold backdrop-blur-md">
              <Link to="/library">Your Library</Link>
            </Button>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}