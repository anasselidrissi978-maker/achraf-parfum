import Image from "next/image";
import { CONTACT } from "@/lib/nav";
import { IconInstagram } from "@/components/ui/Icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const POSTS = [
  { img: "/img/products/samah-ruby/card.jpg", caption: "Samah Ruby · le rouge qui ne s'excuse pas" },
  { img: "/img/products/prive-gold/card.jpg", caption: "Privé Gold sous la lumière du matin" },
  { img: "/img/products/ana-al-awwal-rose/card.jpg", caption: "Nouvelle arrivée · Ana Al Awwal Rose" },
  { img: "/img/products/imperial-noir/card.jpg", caption: "Imperial Noir · notre best-seller homme" },
  { img: "/img/products/shanaya/card.jpg", caption: "L'été en flacon" },
  { img: "/img/products/goodness-oud-roses/card.jpg", caption: "Coulisses · séance photo Goodness Oud" },
];

export function Instagram() {
  return (
    <section className="section bg-cream/45">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">@achrafparfum</p>
          <h2 className="mt-4 text-d3">
            Le parfum, <span className="display-italic text-gold-dark">au quotidien</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-muted">
            Arrivages, conseils et coulisses de la boutique — rejoignez la communauté.
          </p>
        </Reveal>
      </div>

      <Stagger
        className="mt-14 grid grid-cols-2 gap-px bg-forest/10 sm:grid-cols-3 lg:grid-cols-6"
        step={0.05}
      >
        {POSTS.map((p) => (
          <StaggerItem key={p.img}>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden bg-cream"
              aria-label={p.caption}
            >
              <Image
                src={p.img}
                alt=""
                width={500}
                height={500}
                sizes="(max-width: 640px) 50vw, 17vw"
                className="ratio-square w-full object-cover transition-transform duration-[1.5s] ease-[var(--ease-expo)] group-hover:scale-[1.08]"
              />
              <span className="absolute inset-0 flex items-end bg-forest-deep/0 p-4 transition-colors duration-600 group-hover:bg-forest-deep/55">
                <span className="translate-y-3 text-2xs leading-snug text-cream opacity-0 transition-all duration-600 ease-[var(--ease-expo)] group-hover:translate-y-0 group-hover:opacity-100">
                  {p.caption}
                </span>
              </span>
              <IconInstagram
                width={18}
                height={18}
                className="absolute right-3 top-3 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </a>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="shell mt-12 text-center">
        <a
          href={CONTACT.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 text-2xs uppercase tracking-[0.2em] text-forest link-underline"
        >
          <IconInstagram width={16} height={16} />
          Nous suivre sur Instagram
        </a>
      </div>
    </section>
  );
}
