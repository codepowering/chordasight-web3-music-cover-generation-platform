import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}
export function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction, 
  className 
}: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-20 px-6 text-center", className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        className="relative mb-8"
      >
        <div className="w-32 h-32 sketch-border border-white/10 flex items-center justify-center bg-white/[0.02] text-muted-foreground/20">
          <Icon className="w-16 h-16" />
        </div>
        <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-neonPurple/50 blur-sm animate-pulse" />
      </motion.div>
      <div className="max-w-xs space-y-2 mb-8">
        <h3 className="font-display text-2xl font-bold italic text-white">{title}</h3>
        <p className="text-muted-foreground italic text-sm leading-relaxed">
          {description}
        </p>
      </div>
      {actionLabel && onAction && (
        <Button 
          onClick={onAction}
          className="bg-neonPurple hover:bg-neonPurple/80 rounded-xl px-8 shadow-glow"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}