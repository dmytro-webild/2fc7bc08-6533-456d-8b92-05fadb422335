import AboutText from '@/components/sections/about/AboutText';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesAlternatingSplit from '@/components/sections/features/FeaturesAlternatingSplit';
import HeroBrand from '@/components/sections/hero/HeroBrand';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBrand
      brand="VOTRE ÉVASION VERS LES ÎLES COMMENCE ICI"
      description="Plongez dans l'âme vibrante des Antilles françaises. Une cuisine créole authentique et chaleureuse vous attend."
      primaryButton={{
        text: "VOIR LE MENU",
        href: "/menu",
      }}
      secondaryButton={{
        text: "RÉSERVER",
        href: "/reserver",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/aerial-view-maldives-island_1203-2582.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="GOÛTEZ AUX SAVEURS DES ÎLES"
      primaryButton={{
        text: "EXPLORER LE MENU",
        href: "/menu",
      }}
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesAlternatingSplit
      tag="Pourquoi nous ?"
      title="L'expérience créole"
      description="Une immersion totale dans les traditions culinaires des Antilles."
      items={[
        {
          title: "Produits frais",
          description: "Nous privilégions les arrivages locaux et les produits de saison.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-delicious-mexican-food-with-chilli_23-2148614435.jpg",
        },
        {
          title: "Savoir-faire",
          description: "Nos chefs maîtrisent les techniques ancestrales de la cuisine au feu de bois.",
          imageSrc: "http://img.b2bpic.net/free-photo/sauteed-chicken-with-potatoes-oily-broth_114579-2367.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Informations"
      title="Questions fréquentes"
      description="Tout savoir sur La Belle Créole."
      items={[
        {
          question: "Proposez-vous des options végétariennes ?",
          answer: "Oui, notre menu inclut des plats aux légumes locaux comme le giraumon ou la christophine.",
        },
        {
          question: "Acceptez-vous les groupes ?",
          answer: "Nous accueillons les groupes sur réservation préalable par téléphone.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="Nos partenaires"
      title="Ils nous font confiance"
      description="Travailler avec les meilleurs producteurs locaux est notre fierté."
      names={[
        "Marché de Fort-de-France",
        "Pêcheries des Îles",
        "Plantations de Basse-Terre",
        "Épices de Saint-Barth",
        "Café Créole Select",
      ]}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
