import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";

export default function LegalPage({
  eyebrow,
  title,
  lastUpdated,
  description,
  children,
  seoDescription,
}) {
  return (
    <div className="min-h-screen bg-black text-white">
      <SeoHead
        title={title}
        description={seoDescription || description || `${title} — Bryson Tyler`}
      />
      <Navbar />
      <main className="pt-28 pb-24 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <header className="mb-10">
            {eyebrow && (
              <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 font-black mb-4">
                {eyebrow}
              </p>
            )}
            <h1 className="text-3xl sm:text-5xl font-black leading-tight">
              {title}
            </h1>
            {description && (
              <p className="mt-4 text-zinc-400 leading-8">{description}</p>
            )}
            {lastUpdated && (
              <p className="mt-4 text-xs text-zinc-500 uppercase tracking-widest">
                Last updated: {lastUpdated}
              </p>
            )}
          </header>
          <article className="legal-prose text-zinc-300 leading-8 space-y-6 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-black [&_h3]:text-white [&_h3]:mt-8 [&_h3]:mb-3 [&_a]:text-yellow-400 [&_a:hover]:underline [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:space-y-2 [&_p]:mb-4">
            {children}
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
