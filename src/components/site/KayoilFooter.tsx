import Link from "next/link";

export function KayoilFooter() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="max-w-[1400px] mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <p className="font-black text-xl uppercase tracking-tight mb-4">Kay&apos;Oil</p>
          <p className="text-white/60 text-sm leading-relaxed">
            L&apos;huile capillaire naturelle qui stimule la pousse de vos cheveux. Formulée avec amour.
          </p>
        </div>
        <div>
          <p className="font-bold uppercase tracking-widest text-xs text-white/40 mb-4">Navigation</p>
          <ul className="space-y-3">
            {[["Accueil", "/"], ["Kay'Oil", "/collections"], ["Mon Histoire", "/la-maison"]].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-sm text-white/70 hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold uppercase tracking-widest text-xs text-white/40 mb-4">Légal</p>
          <ul className="space-y-3">
            {[["Mentions légales", "/mentions-legales"], ["Confidentialité", "/confidentialite"]].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-sm text-white/70 hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 px-6 text-center text-xs text-white/30">
        © {new Date().getFullYear()} Kay&apos;Oil — Tous droits réservés
      </div>
    </footer>
  );
}
