import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Music, Layout, ShoppingBag, BookOpen, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
interface AppLayoutProps {
  children: React.ReactNode;
  className?: string;
}
export function AppLayout({ children, className }: AppLayoutProps) {
  const location = useLocation();
  const navItems = [
    { name: "Studio", path: "/studio", icon: Music },
    { name: "Marketplace", path: "/marketplace", icon: ShoppingBag },
    { name: "Legal", path: "/terms", icon: BookOpen },
  ];
  return (
    <div className="min-h-screen flex flex-col bg-deepSpace selection:bg-neonPurple/30">
      <header className="sticky top-0 z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-neonPurple to-electricCyan group-hover:scale-110 transition-transform">
              <Music className="w-5 h-5 text-deepSpace" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight text-white italic">ChordaSight</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-electricCyan",
                  location.pathname === item.path ? "text-electricCyan" : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="hidden sm:flex border-neonPurple/50 hover:bg-neonPurple/10 hover:text-white">
              Connect Wallet
            </Button>
            <Button className="bg-neonPurple hover:bg-neonPurple/80 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </header>
      <main className={cn("flex-grow", className)}>
        {children}
      </main>
      <footer className="glass-panel border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-display text-xl font-bold mb-4 italic">ChordaSight</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The bridge between AI music creation and decentralized ownership. 
                Visualizing the future of audio through artistic covers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/studio" className="hover:text-electricCyan transition-colors">Generator Studio</Link></li>
                <li><Link to="/marketplace" className="hover:text-electricCyan transition-colors">Marketplace</Link></li>
                <li><Link to="/terms" className="hover:text-electricCyan transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-2 text-neonPurple">
                <AlertCircle className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">AI Usage Notice</span>
              </div>
              <p className="text-[10px] sm:text-xs text-muted-foreground leading-snug italic">
                IMPORTANT: Although this project has AI capabilities, there is a limit on the number of requests that can be made to the AI servers across all user apps in a given time period. Use prompts wisely.
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} ChordaSight. Powered by Cloudflare Agents & MCP.
          </div>
        </div>
      </footer>
    </div>
  );
}