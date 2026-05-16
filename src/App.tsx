/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="bg-[#F5ECDC] text-[#1A2638] min-h-screen flex flex-col selection:bg-[#F5C76A]" style={{ fontFamily: "'Fraunces', serif" }}>

      {/* Navigation */}
      <nav className="border-b-2 rainbow-border bg-[#F5ECDC]/95 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <a href="/" className="flex items-center space-x-3 group focus:outline-none">
            <svg className="w-8 h-10 transition-transform group-hover:scale-105" viewBox="0 0 100 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M40 20 L60 20 L65 40 L35 40 Z" fill="#1A2638"/>
              <circle cx="50" cy="30" r="8" fill="#F5C76A"/>
              <path d="M36 40 L64 40 L62 55 L38 55 Z" fill="#C95A3E"/>
              <path d="M38 55 L62 55 L60 70 L40 70 Z" fill="#E8A93A"/>
              <path d="M40 70 L60 70 L58 85 L42 85 Z" fill="#5C7A3A"/>
              <path d="M42 85 L58 85 L56 100 L44 100 Z" fill="#285D7A"/>
              <path d="M44 100 L56 100 L54 115 L46 115 Z" fill="#6B3E7A"/>
              <path d="M30 115 L70 115 L75 125 L25 125 Z" fill="#1A2638"/>
            </svg>
            <div>
              <span className="block text-xl font-black tracking-tight leading-none text-[#1A2638]">
                Common Tides <span className="font-normal italic">Books</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-[#1A2638]/70 mt-1" style={{ fontFamily: "'DM Mono', monospace" }}>
                Hilton Head Island • Est. 2026
              </span>
            </div>
          </a>

          <div className="flex items-center space-x-6 text-sm font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>
            <a href="/" className="relative py-1 text-[#1A2638] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#C95A3E]">
              Home
            </a>
            <a href="/about" className="text-[#1A2638]/70 hover:text-[#1A2638] transition-colors py-1">About</a>
            <a href="/pricing" className="text-[#1A2638]/70 hover:text-[#1A2638] transition-colors py-1">Book Boxes</a>
            <a href="/contact" className="text-[#1A2638]/70 hover:text-[#1A2638] transition-colors py-1">Contact</a>
          </div>
        </div>
      </nav>

      <main className="flex-grow">

        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-6">
            <div
              className="inline-block text-xs uppercase tracking-widest bg-[#1A2638] text-[#F5ECDC] px-3 py-1 rounded"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Indie • Inclusive • Right by the Water
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[#1A2638] tracking-tight leading-none">
              A beacon for <br />
              <span className="italic font-normal text-[#C95A3E]">every</span> reader.
            </h1>
            <p className="text-xl text-[#1A2638]/80 max-w-xl leading-relaxed">
              Pull up a chair. Stay a while. Common Tides Books brings uncommon stories to Hilton Head Island.
              Explore shelves curated with open hearts and wide perspectives.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="/pricing"
                className="text-sm font-bold text-white rainbow-gradient px-6 py-3 rounded shadow-md hover:opacity-90 transition-opacity flex items-center gap-2"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Browse Book Boxes <span>→</span>
              </a>
              <a
                href="/about"
                className="text-sm font-bold text-[#1A2638] border-2 border-[#1A2638] px-6 py-3 rounded hover:bg-[#1A2638] hover:text-[#F5ECDC] transition-all"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Meet Our Team
              </a>
            </div>
          </div>

          <div className="md:col-span-5 relative">
            <div className="absolute inset-0 rainbow-gradient rounded-2xl rotate-3 opacity-10 blur-xl"></div>
            <div className="bg-[#1A2638] text-[#F5ECDC] p-8 rounded-2xl shadow-xl space-y-6 relative rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="w-12 h-12 bg-[#F5C76A] rounded-full flex items-center justify-center text-[#1A2638] text-2xl">
                ☀️
              </div>
              <blockquote className="text-2xl italic border-l-4 border-[#F5C76A] pl-4" style={{ fontFamily: 'serif' }}>
                "Small shop. Wide shelves. Open hearts."
              </blockquote>
              <div
                className="text-xs text-[#F5ECDC]/60 tracking-wider"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                VISIT US IN SOUTH CAROLINA
              </div>
            </div>
          </div>
        </section>

        {/* Island Life */}
        <section className="bg-[#1A2638] text-[#F5ECDC] py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
              <span
                className="text-xs uppercase tracking-widest text-[#F5C76A]"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Island Life
              </span>
              <h2 className="text-3xl md:text-4xl font-bold">Where the island reads.</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { num: "01", color: "#F5C76A", text: "Bright, sun-drenched coastal browsing nooks" },
                { num: "02", color: "#D96C8B", text: "Curated inclusive titles across all genres" },
                { num: "03", color: "#285D7A", text: "Warm coffee, sea breezes, and fresh pages" },
              ].map((item) => (
                <div
                  key={item.num}
                  className="aspect-square bg-[#F5ECDC]/10 rounded-xl overflow-hidden border border-[#F5ECDC]/20 flex items-center justify-center p-6 text-center relative transition-all"
                  style={{ borderColor: undefined }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = item.color)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = '')}
                >
                  <span
                    className="absolute top-4 left-4 text-xs"
                    style={{ fontFamily: "'DM Mono', monospace", color: item.color }}
                  >
                    {item.num}
                  </span>
                  <p className="italic text-lg text-[#F5ECDC]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="bg-[#1A2638] text-[#F5ECDC]/80 text-xs py-8 border-t border-[#F5ECDC]/10"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>&copy; 2026 Common Tides Books. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="mailto:help@cg.com" className="hover:text-[#F5C76A] transition-colors">
              help@cg.com
            </a>
            <span className="text-[#F5ECDC]/30">|</span>
            <span className="text-[#F5ECDC]">Phone: 01456789</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
