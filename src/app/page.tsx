import Link from "next/link";
import { ArrowRight, Cpu, Save, Box } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 premium-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
              <span className="text-white dark:text-black font-bold text-xl">V</span>
            </div>
            <span className="text-xl font-semibold tracking-tight">Vinjo</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium hover:text-accent transition-colors">Features</a>
            <Link href="/auth/signin" className="text-sm font-medium hover:text-accent transition-colors">Sign In</Link>
            <Link
              href="/auth/signin"
              className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Next Gen Text-to-CAD
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl leading-[1.1]">
            Turn your ideas into <span className="text-accent">3D reality</span> with natural language.
          </h1>
          <p className="text-xl text-muted mb-10 max-w-2xl">
            Vinjo orchestrates complex AI models to generate precise OpenSCAD geometry from simple text prompts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/auth/signin"
              className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full text-lg font-medium hover:opacity-90 transition-all flex items-center gap-2 group"
            >
              Start Creating Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Placeholder for High-quality render */}
          <div className="mt-20 w-full max-w-5xl aspect-video rounded-2xl bg-card border border-border shadow-2xl flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent"></div>
            <div className="relative z-10 flex flex-col items-center gap-4">
              <Box className="w-24 h-24 text-accent/20 group-hover:scale-110 transition-transform duration-700" />
              <p className="text-muted text-sm font-mono tracking-widest uppercase">High-Quality Render Preview</p>
            </div>
            {/* Mock UI Elements */}
            <div className="absolute top-8 left-8 p-4 rounded-xl premium-blur border border-border shadow-lg max-w-[200px] text-left">
              <div className="h-2 w-12 bg-accent rounded mb-2"></div>
              <div className="h-2 w-24 bg-muted/20 rounded mb-4"></div>
              <div className="space-y-2">
                <div className="h-1.5 w-full bg-muted/10 rounded"></div>
                <div className="h-1.5 w-4/5 bg-muted/10 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-black shadow-sm flex items-center justify-center border border-border">
                <Cpu className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold">AI Geometry Engine</h3>
              <p className="text-muted">Analyze complex prompts to determine single or multi-part assemblies with precise constraints.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-black shadow-sm flex items-center justify-center border border-border">
                <Box className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold">OpenSCAD Integration</h3>
              <p className="text-muted">Export clean, parametric code that you can modify directly in your browser or desktop.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-black shadow-sm flex items-center justify-center border border-border">
                <Save className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold">Cloud Project Saving</h3>
              <p className="text-muted">Manage your 3D assets in a centralized dashboard with versioning and assembly previews.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-black dark:bg-white rounded flex items-center justify-center">
              <span className="text-white dark:text-black font-bold text-xs">V</span>
            </div>
            <span className="font-semibold">Vinjo</span>
          </div>
          <div className="flex gap-8 text-sm text-muted">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Open Source</a>
          </div>
          <p className="text-sm text-muted">© 2024 Vinjo CAD. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
