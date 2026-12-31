import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "motion/react";
import { AnimatedButton, FadeOnScroll } from "@/components/landing/AnimatedSections";
import { HeroSection } from "@/components/landing/HeroSection";
import { BentoGrid } from "@/components/landing/home/BentoGrid";
import { HowItWorks } from "@/components/landing/home/HowItWorks";
import { SiteNav } from "@/components/landing/home/SiteNav";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
    <main className="flex min-h-screen flex-col items-center relative bg-ivory-medium dark:bg-[#0a0a0a] overflow-clip z-0 transition-colors duration-500">
      <SiteNav />
      <HeroSection />
      <BentoGrid />
      <HowItWorks />

      {/* 5. Footer Section - Million Bucks Tier */}
      <footer className="w-full bg-[#0a0a09] pt-[160px] pb-0 mt-12 relative z-10 overflow-hidden rounded-t-[40px] md:rounded-t-[80px]">
        {/* Arjuna Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/arjuna-footer.webp"
            alt=""
            fill
            className="object-cover object-top opacity-30 dark:opacity-[0.25] saturate-50 mix-blend-lighten"
            sizes="100vw"
          />
          {/* Fades only the bottom and sides, leaving the top fully visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09] via-[#0a0a09]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a09] via-transparent to-[#0a0a09]" />
        </div>

        {/* Ambient Underglow & Light beams */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(230,120,90,0.15)_0%,rgba(0,0,0,0)_60%)] pointer-events-none z-10" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(ellipse_at_bottom,rgba(200,200,200,0.05)_0%,rgba(0,0,0,0)_70%)] pointer-events-none z-10" />

        <FadeOnScroll className="w-full max-w-[1280px] mx-auto relative z-10 flex flex-col items-center text-center mb-[160px] px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="font-anthropic-mono text-[10px] font-bold uppercase tracking-widest text-white/60">
              Get Started
            </span>
          </div>
          <h2 className="font-anthropic-serif text-[52px] md:text-[120px] leading-[1.1] tracking-tighter text-white mb-12">
            Ready to win <br/> 
            <em className="italic font-medium text-white">every deal?</em>
          </h2>
          <p className="font-anthropic-sans text-[18px] md:text-[22px] text-white/70 max-w-[600px] mb-20">
            Stop writing things down on sticky notes. Let the robots do the administrative heavy lifting.
          </p>
          <AnimatedButton>
            <Link
              href="/register"
              className="relative group overflow-hidden inline-flex items-center justify-center font-anthropic-sans font-semibold text-[18px] bg-white text-slate-dark px-9 py-5 md:px-14 md:py-6 rounded-full transition-all shadow-[0_0_80px_rgba(255,255,255,0.15)] hover:shadow-[0_0_120px_rgba(255,255,255,0.3)] hover:-translate-y-1 hover:scale-105"
            >
              <span className="relative z-10 flex items-center tracking-wide">
                Start building for free
                <svg className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-dark/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </Link>
          </AnimatedButton>
        </FadeOnScroll>

        {/* Links Grid */}
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 relative z-10 px-6 border-t border-white/10 pt-20">
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                 <div className="font-anthropic-sans font-black text-[24px] uppercase tracking-[0.2em] text-white">
                   SMRITI
                 </div>
              </div>
              <p className="font-anthropic-sans text-[16px] leading-[1.6] text-white/65 max-w-[340px]">
                The AI platform that finally makes taking meeting notes a thing of the past.
              </p>
            </div>
            <div className="flex gap-4 mt-12 md:mt-16">
              <a aria-label="Aman Mishra on X" href="https://x.com/batmanmishra007" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/65 hover:text-white hover:bg-white/10 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a aria-label="Aman Mishra on LinkedIn" href="https://www.linkedin.com/in/amanmishra232005/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/65 hover:text-white hover:bg-white/10 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            <h4 className="font-anthropic-sans font-bold text-[12px] tracking-[0.15em] text-white/60 mb-4 uppercase">
              Platform
            </h4>
            <Link href="#capabilities" className="font-anthropic-sans py-1 text-[15px] text-white/65 hover:text-white transition-colors">Features</Link>
            <Link href="#how" className="font-anthropic-sans py-1 text-[15px] text-white/65 hover:text-white transition-colors">How it works</Link>
            <Link href="/pricing" className="font-anthropic-sans py-1 text-[15px] text-white/65 hover:text-white transition-colors">Pricing</Link>
          </div>
          
          <div className="flex flex-col gap-3">
            <h4 className="font-anthropic-sans font-bold text-[12px] tracking-[0.15em] text-white/60 mb-4 uppercase">
              Company
            </h4>
            <Link href="/about" className="font-anthropic-sans py-1 text-[15px] text-white/65 hover:text-white transition-colors">About Us</Link>
            <Link href="/careers" className="font-anthropic-sans py-1 text-[15px] text-white/65 hover:text-white transition-colors">Careers</Link>
            <Link href="/security" className="font-anthropic-sans py-1 text-[15px] text-white/65 hover:text-white transition-colors">Security</Link>
          </div>
        </div>
        
        {/* Massive Typography & Bottom Bar */}
        <div className="w-full mt-24 relative flex flex-col items-center pb-[80px] md:pb-[100px]">
          <div className="font-anthropic-sans font-bold text-[22vw] leading-none tracking-tighter text-white/[0.03] select-none pointer-events-none w-full text-center">
            SMRITI
          </div>
          
          <div className="absolute bottom-0 w-full px-6 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-4 max-w-[1280px] text-white/60 font-anthropic-sans text-[13px] font-medium border-t border-white/10 backdrop-blur-md">
            <div>© 2026 Smriti Inc. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </main>
    </MotionConfig>
  );
}


