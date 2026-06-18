import React from "react";
import { routes } from "@/routes";
import NavbarCentered from "@/components/ui/NavbarCentered";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import PricingSimpleCards from "@/components/sections/pricing/PricingSimpleCards";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import RadialGradientBackground from "@/components/ui/RadialGradientBackground";

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <RadialGradientBackground position="fixed" />
      
      <NavbarCentered
        logo="La Belle Créole"
        navItems={routes.map((r) => ({ name: r.label, href: r.path }))}
        ctaButton={{ text: "Réserver", href: "/contact" }}
      />

      <main className="relative z-10">
        <HeroBillboard
          tag="Gastronomie Tropicale"
          title="Notre Carte d'Exception"
          description="Découvrez les saveurs authentiques et raffinées de La Belle Créole. Trois menus soigneusement élaborés pour éveiller vos sens, disponibles en portions adaptées à vos envies."
          primaryButton={{ text: "Réserver une table", href: "/contact" }}
          secondaryButton={{ text: "Notre Histoire", href: "/about" }}
          imageSrc="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
        />

        <PricingSimpleCards
          tag="Dégustation"
          title="Nos Menus Signatures"
          description="Choisissez votre voyage culinaire. Chaque plat est proposé en trois formats : Petit (P), Moyen (M) ou Grand (G) pour s'adapter à votre appétit."
          plans={[
            {
              tag: "Menu 1 : Saveurs d'Alizés",
              price: "Dès 25€",
              description: "Une introduction douce et parfumée aux classiques de la cuisine caribéenne.",
              features: [
                "Accras de Morue croustillants (P: 8€ | M: 12€ | G: 16€)",
                "Colombo de Poulet fermier (P: 15€ | M: 20€ | G: 25€)",
                "Blanc Manger Coco et coulis mangue (P: 6€ | M: 9€ | G: 12€)",
                "Accompagnement : Riz créole ou gratin de christophine"
              ],
              primaryButton: { text: "Choisir ce menu", href: "/contact" }
            },
            {
              tag: "Menu 2 : Épices & Lagons",
              price: "Dès 35€",
              description: "Un équilibre parfait entre les produits de la mer et les épices locales.",
              features: [
                "Boudin Antillais maison (P: 9€ | M: 14€ | G: 18€)",
                "Fricassée de Chatrou au vin rouge (P: 18€ | M: 24€ | G: 30€)",
                "Flan au Coco caramélisé (P: 7€ | M: 10€ | G: 14€)",
                "Accompagnement : Ignames bouillies ou bananes pesées"
              ],
              primaryButton: { text: "Choisir ce menu", href: "/contact" }
            },
            {
              tag: "Menu 3 : Prestige Créole",
              price: "Dès 45€",
              description: "L'expérience ultime de la haute gastronomie tropicale pour les fins gourmets.",
              features: [
                "Crabe Farci aux herbes fraîches (P: 12€ | M: 18€ | G: 24€)",
                "Demi-Langouste Grillée sauce chien (P: 30€ | M: 45€ | G: 60€)",
                "Tourment d'Amour traditionnel (P: 8€ | M: 12€ | G: 16€)",
                "Accompagnement : Purée de patates douces ou riz djon djon"
              ],
              primaryButton: { text: "Choisir ce menu", href: "/contact" }
            }
          ]}
        />
      </main>

      <FooterSimple
        brand="La Belle Créole"
        columns={[
          {
            title: "Informations",
            items: [
              { label: "Horaires", href: "/about" },
              { label: "Accès", href: "/contact" }
            ]
          }
        ]}
        copyright="© 2024 La Belle Créole. Tous droits réservés."
        links={[
          { label: "Mentions légales", href: "#" },
          { label: "Politique de confidentialité", href: "#" }
        ]}
      />
    </div>
  );
}