"use client";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 20% 50%, #6b728020 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, #4b556315 0%, transparent 50%)"}} />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20" style={{background:"#6b7280"}} />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center anim-fadeUp">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{borderColor:"var(--color-border)",backgroundColor:"var(--color-card-bg)"}}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{backgroundColor:"#6b7280"}} />
          <span className="text-sm font-medium" style={{color:"#6b7280"}}>fUll stack developer</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight" style={{color:"var(--color-heading)"}}>
          Abdullah<br />
          <span style={{background:"linear-gradient(135deg, #6b7280, #4b5563)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
            AL Noman
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed" style={{color:"var(--color-text-muted)"}}>Crafting digital experiences with code and creativity</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#gallery" className="px-8 py-4 rounded-full font-semibold btn-primary transition-transform hover:scale-105">
            Explore My Work
          </a>
          <a href="#contact" className="px-8 py-4 rounded-full font-semibold border transition-colors hover:bg-white/5" style={{borderColor:"var(--color-border)",color:"var(--color-heading)"}}>
            Learn About My Process
          </a>
        </div>
        <div className="flex items-center justify-center gap-6 mt-12 flex-wrap">
          <a href="https://facebook.com/nomanstine" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:opacity-80"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg><span>Facebook</span></a>
        </div>
      </div>
    </section>
  );
}