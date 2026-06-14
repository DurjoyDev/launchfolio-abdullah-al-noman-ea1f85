"use client";

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-6">
          <span className="font-bold text-lg" style={{color:"var(--color-heading)"}}>Abdullah AL Noman<span style={{color:"#6b7280"}}>.</span></span>
          <div className="flex flex-wrap gap-5 justify-center">
            <a href="#hero" className="text-sm text-gray-500 hover:text-white transition-colors">Hero</a>
            <a href="#about" className="text-sm text-gray-500 hover:text-white transition-colors">About</a>
            <a href="#gallery" className="text-sm text-gray-500 hover:text-white transition-colors">Gallery</a>
            <a href="#education" className="text-sm text-gray-500 hover:text-white transition-colors">Education</a>
            <a href="#contact" className="text-sm text-gray-500 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 justify-center mb-6">
          <a href="https://facebook.com/nomanstine" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg><span>Facebook</span></a>
        </div>
        <p className="text-xs text-center text-gray-700">© 2026 Abdullah AL Noman — Built with LaunchFolio</p>
      </div>
    </footer>
  );
}