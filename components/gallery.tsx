"use client";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-6" style={{color:"var(--color-heading)"}}>Gallery</h2>
          <div className="w-24 h-2 mx-auto" style={{background:"#6b7280"}} />
        </div>
        <div>
    <div key={0} className="group rounded-3xl overflow-hidden border mb-12 last:mb-0" style={{borderColor:"var(--color-border)", background:"var(--color-card-bg)"}}>
      <div className="overflow-hidden">
        <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781397555/launchfolio/user-pic/eyh4ausgjh6rw880retn.jpg" alt="a bird" className="w-full h-[60vh] object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-8 text-center"><p className="text-xl font-medium" style={{color:"var(--color-heading)"}}>a bird</p></div>
    </div></div>
      </div>
    </section>
  );
}