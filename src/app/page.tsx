import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/shopify";
import { KayoilHeader } from "@/components/site/KayoilHeader";
import { KayoilFooter } from "@/components/site/KayoilFooter";

export const revalidate = 300;

export default async function HomePage() {
  let products: Awaited<ReturnType<typeof getProducts>> = [];
  try {
    products = await getProducts(4);
  } catch {}

  return (
    <>
      <KayoilHeader />

      {/* ANNONCE */}
      <div className="bg-[#1a1a1a] text-white text-center py-2 text-xs tracking-widest uppercase font-semibold">
        🔒 Paiement 100% sécurisé &nbsp;·&nbsp; 🚚 Livraison rapide &nbsp;·&nbsp; 💬 SAV disponible
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-[#1a1a1a]">
        <div className="absolute inset-0">
          <Image
            src="/hero-kayoil.png"
            alt="Kay'Oil — L'huile qui réveille la pousse des cheveux"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pb-20 md:pb-28">
          <h1 className="text-white font-bold leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)", letterSpacing: "-0.03em" }}>
            L&apos;huile qui réveille<br />la pousse des cheveux
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-xl font-normal">
            Formulée avec soin pour nourrir, fortifier et stimuler la pousse de vos cheveux naturellement.
          </p>
          <Link href="/collections"
            className="inline-block bg-[#f0c417] text-[#1a1a1a] font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-white transition-colors">
            Découvrir Kay&apos;Oil
          </Link>
        </div>
      </section>

      {/* PRODUIT VEDETTE */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square bg-[#f0f0f0] overflow-hidden">
            <Image
              src="/product-kayoil.jpg"
              alt="Kay'Oil Huile Capillaire"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6b6b6b] mb-4 font-semibold">Le produit phare</p>
            <h2 className="font-bold text-[#1a1a1a] mb-4 leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-0.02em" }}>
              Kay&apos;Oil<br />Huile Capillaire
            </h2>
            <p className="text-[#6b6b6b] mb-8 leading-relaxed text-lg">
              Notre formule exclusive revitalise le cuir chevelu, nourrit les racines en profondeur et stimule naturellement la pousse de vos cheveux.
            </p>
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-3xl font-bold text-[#1a1a1a]">19,99 €</span>
            </div>
            <Link href="/collections"
              className="inline-block bg-[#1a1a1a] text-white font-bold uppercase tracking-widest text-sm px-10 py-4 hover:bg-[#f0c417] hover:text-[#1a1a1a] transition-colors">
              Commander maintenant
            </Link>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[#f0c417] py-4 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap w-max">
          {Array(8).fill(null).map((_, i) => (
            <span key={i} className="text-[#1a1a1a] font-bold uppercase tracking-widest text-sm">
              Paiement sécurisé &nbsp;·&nbsp; Livraison rapide &nbsp;·&nbsp; Cheveux naturels &nbsp;·&nbsp; Made with love &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* TÉMOIGNAGES */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-bold text-[#1a1a1a] text-center mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}>
            Elles m&apos;ont fait confiance 🥰
          </h2>
          <p className="text-center text-[#6b6b6b] mb-14 text-lg">Des milliers de femmes ont transformé leurs cheveux avec Kay&apos;Oil.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[4, 5, 6, 7, 8, 9, 10].slice(0, 4).map((n) => (
              <div key={n} className="relative aspect-[3/4] bg-[#f0f0f0] overflow-hidden">
                <Image
                  src={`/image_${n}.${n <= 6 ? "png" : "jpg"}`}
                  alt={`Témoignage ${n}`}
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BADGES DE CONFIANCE */}
      <section className="bg-[#f0f0f0] py-16 px-6">
        <div className="max-w-[1000px] mx-auto grid md:grid-cols-3 gap-10 text-center">
          {[
            { icon: "🔒", title: "Paiement sécurisé", desc: "Visa, Mastercard, PayPal — 100% protégé" },
            { icon: "🚚", title: "Livraison rapide", desc: "Expédition sous 24-48h, suivi inclus" },
            { icon: "💬", title: "Service client", desc: "Une question ? On vous répond vite" },
          ].map((b) => (
            <div key={b.title}>
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-bold text-[#1a1a1a] text-lg mb-2">{b.title}</h3>
              <p className="text-[#6b6b6b] text-sm">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MON HISTOIRE */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6b6b6b] mb-4 font-semibold">La fondatrice</p>
            <h2 className="font-bold text-[#1a1a1a] mb-6 leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}>
              Mon Histoire
            </h2>
            <p className="text-[#6b6b6b] leading-relaxed text-lg mb-8">
              Kay&apos;Oil est née d&apos;une passion pour les soins naturels et d&apos;un besoin personnel de retrouver des cheveux forts et sains. Chaque formule est pensée avec amour pour vous aider à révéler la beauté naturelle de vos cheveux.
            </p>
            <Link href="/la-maison"
              className="inline-block border-b-2 border-[#1a1a1a] text-[#1a1a1a] font-bold uppercase tracking-widest text-sm pb-1 hover:border-[#f0c417] transition-colors">
              En savoir plus →
            </Link>
          </div>
          <div className="relative aspect-square bg-[#f0f0f0] overflow-hidden">
            <Image
              src="/hero-kayoil.png"
              alt="Mon Histoire — Kay'Oil"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <KayoilFooter />
    </>
  );
}
