import FeaturesAttributeCards from '@/components/sections/features/FeaturesAttributeCards';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import { Flame, Anchor } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function MenuPage() {
  return (
    <>
  <div id="menu-grid" data-section="menu-grid">
    <SectionErrorBoundary name="menu-grid">
          <FeaturesImageBento
      tag="Nos Délices"
      title="Notre menu des îles"
      description="Une sélection inspirée de Martinique, Guadeloupe et Haïti."
      items={[
        {
          title: "Accras de Morue",
          description: "Authentiques et croustillants.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-sauce-with-bell-pepper-herbs_141793-3976.jpg",
        },
        {
          title: "Colombo de Poulet",
          description: "Épices et saveurs douces.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-fried-chicken-with-pepper-dark-purple-space_140725-75659.jpg",
        },
        {
          title: "Poulet Boucané",
          description: "Fumé traditionnellement.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-slices-apricot-with-apples-peach-plate-blue-surface_141793-18041.jpg",
        },
        {
          title: "Bananes Plantains",
          description: "L'accompagnement parfait.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-recipe-with-plantain_23-2151062785.jpg",
        },
        {
          title: "Poisson grillé",
          description: "Pêche du jour épicée.",
          imageSrc: "http://img.b2bpic.net/free-photo/baked-pumpkin-with-chicken-paprika_2829-13658.jpg",
        },
        {
          title: "Salade tropicale",
          description: "Fruits frais et croquants.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-fresh-tropical-fruit-cocktail_23-2147876612.jpg",
        },
        {
          title: "Cocktails Exotiques",
          description: "Le goût du paradis.",
          imageSrc: "http://img.b2bpic.net/free-photo/plate-with-meat-tomatoes_23-2147717010.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="product" data-section="product">
    <SectionErrorBoundary name="product">
          <FeaturesAttributeCards
      tag="Spécialités"
      title="Nos plats signatures"
      description="Le meilleur de nos cuisines traditionnelles."
      items={[
        {
          title: "Langouste Grillée",
          tags: "Mer",
          details: [
            {
              icon: Anchor,
              label: "Provenance",
              value: "Locale",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/baked-salmon-fillet-with-potatoes-cheese-rolls-vegetables-mix_114579-223.jpg",
        },
        {
          title: "Colombo Cabri",
          tags: "Tradition",
          details: [
            {
              icon: Flame,
              label: "Épices",
              value: "Fortes",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-tasty-meat-soup-with-potatoes-greens-dark-floor-meat-dish-sauce-meal_140725-79120.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
