import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { BookOpen, ShieldCheck, Scale, AlertCircle } from 'lucide-react';
export function TermsPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16 space-y-4">
          <div className="center mx-auto w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-electricCyan mb-6">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="font-display text-5xl font-bold italic">Legal & Terms</h1>
          <p className="text-muted-foreground italic">The rules of the ChordaSight ecosystem.</p>
        </div>
        <div className="prose prose-invert max-w-none space-y-12">
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-neonPurple mb-2">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="text-2xl font-display font-bold italic m-0">1. Music Generation & Copyright</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed italic">
              All music generated through ChordaSight utilizes third-party AI models (Suno, Udio, Google MusicLM). 
              Users are granted a limited, personal license to the resulting visual covers. 
              Ownership of the AI-generated audio is subject to the terms of the specific model provider used. 
              ChordaSight does not claim ownership of user-generated prompts but retains the right to display generated covers in the public gallery.
            </p>
          </section>
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-neonPurple mb-2">
              <Scale className="w-5 h-5" />
              <h2 className="text-2xl font-display font-bold italic m-0">2. Blockchain Authentication</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed italic">
              Minting a cover as an NFT provides a verifiable visual certificate on the blockchain. 
              This process records the generation hash, prompt metadata, and creator identity. 
              Users are responsible for ensuring they have the rights to any custom inputs used in the prompt process. 
              Minting fees are determined by the underlying network congestion.
            </p>
          </section>
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-neonPurple mb-2">
              <AlertCircle className="w-5 h-5" />
              <h2 className="text-2xl font-display font-bold italic m-0">3. AI Service Limitations</h2>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 italic">
              <p className="text-sm text-muted-foreground leading-relaxed m-0">
                ChordaSight relies on external AI APIs. Users acknowledge that:
                <br /><br />
                • There is a shared global limit on requests. Excessive use may lead to temporary cooldowns.
                <br />
                • AI output is unpredictable. We do not guarantee specific artistic quality.
                <br />
                • Service availability depends on upstream providers and Cloudflare edge network status.
              </p>
            </div>
          </section>
          <section className="space-y-4">
             <div className="flex items-center gap-3 text-neonPurple mb-2">
              <BookOpen className="w-5 h-5" />
              <h2 className="text-2xl font-display font-bold italic m-0">4. Marketplace Trading</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed italic">
              Sellers on the ChordaSight marketplace warrant that their listed covers do not infringe on third-party intellectual property. 
              ChordaSight takes a 2.5% platform fee on all successful secondary sales to maintain the infrastructure and AI compute costs.
            </p>
          </section>
          <div className="pt-12 border-t border-white/5 text-center text-xs text-muted-foreground italic">
            Last Updated: May 20, 2024. Contact legal@chordasight.app for inquiries.
          </div>
        </div>
      </div>
    </AppLayout>
  );
}