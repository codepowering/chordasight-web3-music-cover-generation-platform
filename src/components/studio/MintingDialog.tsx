import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { 
  Box, 
  CloudUpload, 
  ShieldCheck, 
  Globe, 
  CheckCircle2, 
  ArrowRight,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/app-store";
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
interface MintingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assetTitle: string;
}
export function MintingDialog({ open, onOpenChange, assetTitle }: MintingDialogProps) {
  const mintingStep = useAppStore(s => s.mintingStep);
  const resetMinting = useAppStore(s => s.resetMinting);
  const steps = [
    { id: 1, label: "Asset Prep", icon: Box, desc: "Packaging visual metadata..." },
    { id: 2, label: "IPFS Upload", icon: CloudUpload, desc: "Storing cover on decentralized edge..." },
    { id: 3, label: "Signature", icon: ShieldCheck, desc: "Awaiting wallet authorization..." },
    { id: 4, label: "Confirmed", icon: Globe, desc: "Minting on ChordaSight chain..." }
  ];
  const handleClose = () => {
    resetMinting();
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={(val) => !val && handleClose()}>
      <DialogContent className="sm:max-w-md bg-deepSpace/95 border-white/10 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-neonPurple via-electricCyan to-neonPurple animate-pulse" />
        <DialogHeader className="space-y-4 pt-4">
          <DialogTitle className="font-display text-3xl font-bold italic text-center text-white">
            {mintingStep === 4 ? "Identity Authenticated" : "Minting Identity"}
          </DialogTitle>
          <DialogDescription className="text-center italic text-muted-foreground">
            Authenticating &ldquo;{assetTitle}&rdquo; on-chain.
          </DialogDescription>
        </DialogHeader>
        <div className="py-12 space-y-12">
          {/* Progress Visual */}
          <div className="relative flex justify-between px-4">
            <div className="absolute top-6 left-12 right-12 h-[2px] bg-white/5 z-0" />
            <motion.div 
              className="absolute top-6 left-12 h-[2px] bg-electricCyan z-0 origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: (Math.max(0, mintingStep - 1)) / 3 }}
              transition={{ duration: 0.5 }}
            />
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = mintingStep >= step.id;
              const isCurrent = mintingStep === step.id;
              return (
                <div key={step.id} className="relative z-10 flex flex-col items-center gap-3">
                  <motion.div
                    animate={isCurrent ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-500",
                      isActive ? "bg-electricCyan/20 border-electricCyan text-electricCyan shadow-glow-cyan" : "bg-white/5 border-white/10 text-muted-foreground"
                    )}
                  >
                    {isActive && mintingStep > step.id ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Icon className={cn("w-6 h-6", isCurrent && "animate-pulse")} />
                    )}
                  </motion.div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    isActive ? "text-white" : "text-muted-foreground/40"
                  )}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.div 
              key={mintingStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center space-y-2"
            >
              {mintingStep <= 4 && (
                <p className="text-sm font-medium text-electricCyan italic flex items-center justify-center gap-2">
                  {mintingStep < 4 && <Loader2 className="w-4 h-4 animate-spin" />}
                  {steps[Math.min(mintingStep - 1, 3)].desc}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        {mintingStep === 4 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col gap-3"
          >
            <Button asChild className="bg-electricCyan text-deepSpace hover:bg-white font-bold h-12 rounded-2xl">
              <Link to="/library">
                View Certificate <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button variant="ghost" onClick={handleClose} className="text-muted-foreground text-xs hover:text-white">
              Back to Studio
            </Button>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}