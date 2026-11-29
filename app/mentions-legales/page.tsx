import type { Metadata } from "next";
import { CONTACT, SITE } from "@/lib/nav";
import { Breadcrumbs } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Mentions légales & CGV",
  description:
    "Mentions légales, conditions générales de vente et politique de confidentialité d'Achraf Parfum.",
  robots: { index: false, follow: true },
};

const SECTIONS = [
  {
    id: "editeur",
    title: "Éditeur du site",
    body: [
      `${SITE.name} — commerce de détail de parfumerie.`,
      `Adresse : ${CONTACT.address}`,
      `Téléphone : ${CONTACT.phone} · E-mail : ${CONTACT.email}`,
      "Registre du commerce et identifiant fiscal : à compléter avant mise en production.",
      "Directeur de la publication : à compléter.",
    ],
  },
  {
    id: "hebergement",
    title: "Hébergement",
    body: [
      "Le site est hébergé sur une infrastructure d'hébergement web. Les coordonnées complètes de l'hébergeur sont à renseigner avant la mise en ligne.",
    ],
  },
  {
    id: "marques",
    title: "Marques citées & propriété intellectuelle",
    body: [
      "Le catalogue présente des parfums de plusieurs marques. La marque de chaque produit est indiquée sur sa fiche et les références proposées peuvent évoluer.",
      "Les marques de créateurs mentionnées sur les fiches produit (Dior, Chanel, Creed, Xerjoff, Parfums de Marly, Maison Francis Kurkdjian, et autres) le sont exclusivement à titre de référence olfactive descriptive, afin d'aider le client à situer un accord. Cette utilisation relève de l'usage nominatif à visée informative.",
      "Une comparaison olfactive ne désigne pas le fabricant de la référence vendue. Chaque marque citée demeure la propriété de son titulaire.",
      "L'ensemble des contenus de ce site — textes, photographies retouchées, identité visuelle, code — est protégé. Toute reproduction sans autorisation écrite est interdite.",
    ],
  },
  {
    id: "cgv",
    title: "Conditions générales de vente",
    body: [
      "Prix — Les montants publiés sont indiqués en dirhams marocains (MAD). Le récapitulatif de commande affiche les frais de livraison applicables avant validation.",
      "Commande — La commande est enregistrée après validation du formulaire. Le récapitulatif et la référence s’affichent sur la page de confirmation.",
      "Paiement — Le paiement en espèces à la livraison est proposé pour une livraison à domicile ; le paiement en magasin est proposé pour un retrait. Le site ne propose pas de paiement par carte en ligne.",
      "Livraison — Les délais dépendent de la destination et du transporteur. Demandez une estimation à la boutique avant de commander. Les modalités détaillées figurent sur la page dédiée.",
      "Retours — Contactez la boutique avant tout renvoi. Les conditions propres aux parfums et décants doivent être confirmées. Les droits prévus par la législation marocaine restent applicables.",
      "Produits défectueux ou erronés — Signalez le problème avec le numéro de commande et des photos. La solution applicable sera confirmée après examen, sous réserve de vos droits légaux.",
      "Droits du consommateur — Les droits prévus par la législation marocaine restent applicables. Contactez la boutique pour signaler un produit non conforme ou défectueux.",
    ],
  },
  {
    id: "confidentialite",
    title: "Politique de confidentialité",
    body: [
      "Données collectées — Nous collectons uniquement les données nécessaires au traitement de vos commandes : nom, prénom, adresse de livraison, adresse e-mail et numéro de téléphone.",
      "Finalité — Ces données servent exclusivement à traiter, expédier et suivre votre commande, ainsi qu'à vous contacter en cas de difficulté. Avec votre accord explicite, votre adresse e-mail peut être utilisée pour l'envoi de la lettre d'information.",
      "Conservation — Les données de commande sont conservées le temps nécessaire aux obligations comptables et fiscales. Les données de la lettre d'information sont supprimées dès la désinscription.",
      "Partage — Vos données ne sont ni vendues, ni louées, ni cédées à des tiers à des fins commerciales. Elles sont transmises au transporteur uniquement pour permettre la livraison.",
      "Vos droits — Conformément à la loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, vous disposez d'un droit d'accès, de rectification et d'opposition. Pour l'exercer, écrivez-nous à " + CONTACT.email + ".",
      "Stockage local — Le site utilise le stockage local de votre navigateur pour conserver votre panier, vos favoris et vos comparaisons. Ces informations restent sur votre appareil et ne sont pas transmises à nos serveurs.",
      "Mesure d'audience — Avec votre accord, Google Analytics reçoit les pages consultées pour mesurer la fréquentation du site. Les données ne servent pas à la publicité personnalisée. Vous pouvez refuser ou retirer votre accord via « Choix de confidentialité » en bas de chaque page.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies & mesure d'audience",
    body: [
      "Ce site n'utilise pas de cookies publicitaires ni de traceurs tiers à des fins de profilage.",
      "Le stockage local nécessaire au panier et aux favoris fonctionne sans consentement préalable. Votre choix de mesure d'audience est aussi conservé sur votre appareil.",
      "Google Analytics n'est chargé qu'après votre accord. Il peut alors déposer des cookies de mesure d'audience. Le refus n'empêche pas l'utilisation du site ; vous pouvez modifier votre choix à tout moment via « Choix de confidentialité » en bas de page.",
    ],
  },
  {
    id: "litiges",
    title: "Droit applicable & litiges",
    body: [
      "Les présentes conditions sont soumises au droit marocain.",
      "En cas de litige, une solution amiable sera recherchée en priorité. À défaut d'accord, les tribunaux compétents de Casablanca seront seuls compétents.",
    ],
  },
];

export default function MentionsPage() {
  return (
    <>
      <div className="shell pt-8">
        <Breadcrumbs
          items={[{ label: "Accueil", href: "/" }, { label: "Mentions légales" }]}
        />
      </div>

      <section className="shell pb-[var(--spacing-section)] pt-12">
        <Reveal>
          <p className="eyebrow">Informations légales</p>
          <h1 className="mt-4 max-w-3xl text-d2">
            Mentions légales, CGV &{" "}
            <span className="display-italic text-gold-dark">confidentialité</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted">
            Dernière mise à jour&nbsp;: novembre 2026. Certaines mentions sont à compléter avant
            la mise en production du site.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Sommaire</p>
            <nav aria-label="Sommaire des mentions légales">
              <ul className="mt-5 space-y-2.5">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-sm text-ink-soft transition-colors duration-400 hover:text-gold-dark"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="max-w-[44rem] space-y-14">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-32">
                <h2 className="font-display text-[1.75rem] font-light">{s.title}</h2>
                <div className="mt-5 space-y-4">
                  {s.body.map((p, i) => (
                    <p key={i} className="text-base leading-relaxed text-ink-soft">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
