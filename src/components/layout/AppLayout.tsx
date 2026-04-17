import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Music, Layout, ShoppingBag, BookOpen, AlertCircle, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/app-store";
interface AppLayoutProps {
  children: React.ReactNode;
  className?: string;
}
export function AppLayout({ children, className }: AppLayoutProps) {
  const location = useLocation();
  const isLoggedIn = useAppStore(s => s.userSession.isLoggedIn);
  const walletAddress = useAppStore(s => s.userSession.walletAddress);
  const connectWallet = useAppStore(s => s.connectWallet);
  const navItems = [
    { name: "Studio", path: "/studio", icon: Music },
    { name: "Marketplace", path: "/marketplace", icon: ShoppingBag },
    { name: "Library", path: "/library", icon: Layout },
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
                  "text-sm font-medium transition-colors hover:text-electricCyan flex items-center gap-2",
                  location.pathname === item.path ? "text-electricCyan" : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  {walletAddress}
                </div>
                <Link to="/library">
                  <div className="w-10 h-10 rounded-xl bg-neonPurple/20 border border-neonPurple/40 flex items-center justify-center text-neonPurple hover:bg-neonPurple/30 transition-colors">
                    <Layout className="w-5 h-5" />
                  </div>
                </Link>
              </div>
            ) : (
              <>
                <Button 
                  onClick={connectWallet}
                  variant="outline" 
                  className="hidden sm:flex border-neonPurple/50 hover:bg-neonPurple/10 hover:text-white rounded-xl"
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Connect Wallet
                </Button>
                <Button asChild className="bg-neonPurple hover:bg-neonPurple/80 text-white rounded-xl shadow-glow">
                  <Link to="/studio">Get Started</Link>
                </Button>
              </>
            )}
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
              <h3 className="font-display text-xl font-bold mb-4 italic text-white">ChordaSight</h3>
              <p className="text-muted-foreground text-sm leading-relaxed italic">
                The bridge between AI music creation and decentralized ownership.
                Visualizing the future of audio through artistic covers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white uppercase tracking-widest text-xs">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/studio" className="hover:text-electricCyan transition-colors">Generator Studio</Link></li>
                <li><Link to="/marketplace" className="hover:text-electricCyan transition-colors">Marketplace</Link></li>
                <li><Link to="/library" className="hover:text-electricCyan transition-colors">Personal Library</Link></li>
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
          <div className="pt-8 border-t border-white/5 text-center text-xs text-muted-foreground italic">
            © {new Date().getFullYear()} ChordaSight. Powered by Cloudflare Agents & MCP.
          </div>
        </div>
      </footer>
    </div>
  );
}