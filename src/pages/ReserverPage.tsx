import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import TeamOverlayCardsGrid from '@/components/sections/team/TeamOverlayCardsGrid';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ReserverPage() {
  return (
    <>
  <div id="reservation" data-section="reservation">
    <SectionErrorBoundary name="reservation">
          <FaqTwoColumn
      tag="Réserver"
      title="Réserver une table"
      description="Veuillez noter que les réservations concernent uniquement les places à l'intérieur."
      items={[
        {
          question: "Comment réserver ?",
          answer: "Utilisez notre formulaire pour choisir date et convives.",
        },
        {
          question: "Places en terrasse ?",
          answer: "Les demandes de terrasse ne peuvent être honorées.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="team" data-section="team">
    <SectionErrorBoundary name="team">
          <TeamOverlayCardsGrid
      tag="Notre équipe"
      title="Rencontrez nos chefs"
      description="L'équipe passionnée qui donne vie à vos plats."
      members={[
        {
          name: "Marie",
          role: "Chef Exécutif",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-tobacco-pita-bread-with-onions-sauce-with-salad-olives_141793-5139.jpg",
        },
        {
          name: "Jean",
          role: "Sommelier",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-orange-juice-garnished-with-strawberry-orange-slice-cherry_140725-2618.jpg",
        },
        {
          name: "Sophie",
          role: "Responsable Salle",
          imageSrc: "http://img.b2bpic.net/free-photo/cannabis-cookies-cannabis-leaf-put-black-plate_1150-27994.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
