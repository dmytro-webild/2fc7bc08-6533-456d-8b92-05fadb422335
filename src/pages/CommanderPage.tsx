import ContactCta from '@/components/sections/contact/ContactCta';
import ContactSplitFormParallax from '@/components/sections/contact/ContactSplitFormParallax';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function CommanderPage() {
  return (
    <>
  <div id="order-page" data-section="order-page">
    <SectionErrorBoundary name="order-page">
          <ContactCta
      tag="Commander"
      text="Choisissez votre restaurant pour commencer votre commande."
      primaryButton={{
        text: "COMMANDER À EMPORTER",
        href: "#",
      }}
      secondaryButton={{
        text: "Nous trouver",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactSplitFormParallax
      tag="Service client"
      title="Une question sur votre commande ?"
      description="Contactez notre équipe de support pour toute assistance concernant vos commandes."
      inputs={[
        {
          name: "email",
          type: "email",
          placeholder: "Votre email",
          required: true,
        },
        {
          name: "orderId",
          type: "text",
          placeholder: "Numéro de commande",
          required: false,
        },
      ]}
      buttonText="Envoyer"
      imageSrc="http://img.b2bpic.net/free-photo/crepe-with-meat-table_140725-2370.jpg"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
