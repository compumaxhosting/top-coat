export default function BlogPostHero() {
  return (
    <section className="relative w-full border-b border-white/10 bg-linear-to-b from-[#1a1d23] to-[#0D0F12] py-8 md:py-12">
      <div className="container mx-auto px-4 pt-10 md:px-8 md:pt-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-3 text-center md:space-y-4">
          <p className="pt-8 text-sm uppercase tracking-[0.3em] text-white/70">
            Epoxy Flooring Guide
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-white/95 md:text-5xl lg:text-6xl">
            Is Epoxy Flooring Worth It in New Jersey?
          </h1>
          <p className="max-w-3xl text-lg text-white/70">
            Benefits, costs, installation details, and the best applications for homes and businesses.
          </p>
          <div className="pt-1 text-sm text-white/60">
            Published 15 December 2026 · 10 min read
          </div>
        </div>
      </div>
    </section>
  );
}
