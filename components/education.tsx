"use client";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-sm font-mono mb-12 uppercase tracking-widest" style={{ color: "#6b7280" }}>[ Education ]</h2>
        <div className="border-t" style={{borderColor:"var(--color-border)"}}>
          
        <div key={0} className="flex flex-col md:flex-row md:items-start justify-between py-8 border-b last:border-0" style={{borderColor:"var(--color-border)"}}>
          <div className="md:w-1/4 mb-4 md:mb-0">
             <span className="text-sm font-mono px-3 py-1 rounded" style={{background:"var(--color-border)", color:"var(--color-text-muted)"}}>2022 — 2026</span>
          </div>
          <div className="md:w-3/4">
            <h3 className="text-2xl font-semibold mb-2" style={{color:"var(--color-heading)"}}>BSC in CSE</h3>
            <p className="text-lg mb-4" style={{ color: "#6b7280" }}>Jessore University of Science and Technology</p>
            
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}