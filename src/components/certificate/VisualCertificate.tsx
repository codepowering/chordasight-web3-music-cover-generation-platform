import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Calendar, Hash, Music2, CheckCircle2, QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
interface VisualCertificateProps {
  asset: {
    title: string;
    creator: string;
    imageUrl: string;
    txHash?: string;
    mintDate?: number;
    category?: string;
    modelUsed?: string;
  };
  className?: string;
}
export function VisualCertificate({ asset, className }: VisualCertificateProps) {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    }
  };
  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={cn(
        "glass-panel rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative border-2 border-electricCyan/20",
        className
      )}
    >
      {/* Background Embellishments */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-neonPurple/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-electricCyan/10 rounded-full blur-3xl" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        {/* Visual Identity Side */}
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-electricCyan/10 text-electricCyan">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold italic text-white tracking-tight">On-Chain Certificate</h2>
              <p className="text-muted-foreground text-sm uppercase tracking-widest font-mono">Verifiable Music Identity</p>
            </div>
          </div>
          <div className="relative group rounded-3xl overflow-hidden sketch-border border-white/10 p-2">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img 
                src={asset.imageUrl} 
                alt={asset.title} 
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute bottom-6 right-6 p-3 bg-deepSpace/80 backdrop-blur-md rounded-xl border border-white/10 shadow-glow">
              <QrCode className="w-6 h-6 text-electricCyan" />
            </div>
          </div>
        </div>
        {/* Metadata Side */}
        <div className="flex flex-col justify-between space-y-8 py-4">
          <div className="space-y-6">
            <motion.div variants={itemVariants} className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neonPurple">Asset Name</label>
              <h3 className="text-4xl font-display font-bold italic text-white">{asset.title}</h3>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Original Creator</label>
              <div className="flex items-center gap-2 text-xl font-medium text-white/90">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-neonPurple to-electricCyan" />
                {asset.creator}
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
              <motion.div variants={itemVariants} className="space-y-1">
                <div className="flex items-center gap-2 text-electricCyan mb-1">
                  <Hash className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Tx Hash</span>
                </div>
                <p className="font-mono text-xs text-muted-foreground break-all">{asset.txHash || 'Pending...'}</p>
              </motion.div>
              <motion.div variants={itemVariants} className="space-y-1">
                <div className="flex items-center gap-2 text-electricCyan mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Auth Date</span>
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  {asset.mintDate ? format(asset.mintDate, 'MMM dd, yyyy • HH:mm') : 'N/A'}
                </p>
              </motion.div>
            </div>
            <motion.div variants={itemVariants} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Music2 className="w-5 h-5 text-neonPurple" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">AI Protocol</p>
                  <p className="text-sm font-semibold italic">{asset.modelUsed || 'Suno v3.5 (Verified)'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                <CheckCircle2 className="w-3 h-3" />
                <span className="text-[10px] font-bold uppercase">Authentic</span>
              </div>
            </motion.div>
          </div>
          <motion.p variants={itemVariants} className="text-[9px] leading-relaxed text-muted-foreground/60 italic">
            This digital certificate serves as verifiable proof of ownership and generation metadata for the associated musical concept. Authenticated via ChordaSight Protocol on decentralized edge infrastructure.
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}