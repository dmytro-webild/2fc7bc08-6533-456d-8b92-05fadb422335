import FooterSimpleMedia from '@/components/sections/footer/FooterSimpleMedia';
import NavbarInline from '@/components/ui/NavbarInline';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Menu",
    "href": "/menu"
  },
  {
    "name": "Commander",
    "href": "/commander"
  },
  {
    "name": "Réserver",
    "href": "/reserver"
  },
  {
    "name": "Connexion",
    "href": "#"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "About",
    "href": "#about"
  },
  {
    "name": "Features",
    "href": "#features"
  }
];

  return (
    <StyleProvider buttonVariant="arrow" siteBackground="gridDots" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarInline
      logo="La Belle Créole"
      ctaButton={{
        text: "Réserver",
        href: "/reserver",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimpleMedia
      brand="La Belle Créole"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Nos plats",
              href: "/menu",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Facebook",
              href: "#",
            },
            {
              label: "Instagram",
              href: "#",
            },
          ],
        },
        {
          title: "Légal",
          items: [
            {
              label: "Confidentialité",
              href: "#",
            },
            {
              label: "Mentions légales",
              href: "#",
            },
          ],
        },
      ]}
      copyright="© 2019 La Belle Créole. Tous droits réservés."
      links={[
        {
          label: "FAQ",
          href: "#",
        },
        {
          label: "Carrières",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/view-breathtaking-beach-nature-landscape_23-2151682962.jpg"
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
