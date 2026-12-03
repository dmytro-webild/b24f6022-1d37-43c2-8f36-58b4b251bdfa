import { Outlet } from "react-router-dom";
import NavbarCartWordmark from "@/components/navbars/NavbarCartWordmark";
import FooterFizzWordmark from "@/components/sections/footer/FooterFizzWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header" data-section="navbar" className="contents">
        <NavbarCartWordmark
          brand="Weeby"
          logoSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-logo-white.png"
          homeHref="#hero"
          shopItem={{
            name: "Shop",
            href: "#products"
          }}
          products={[
            {
              name: "Red Berry",
              description: "Raspberry, red berry and blueberry in one juicy, fizzy sip. 5g sugar, 2g prebiotic fiber and a splash of apple cider vinegar.",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-berry-card.webp",
              imageAlt: "Can of Red Berry soda",
              href: "#products"
            },
            {
              name: "Guava Kiwi",
              description: "Pink guava and ripe kiwi in a sunny, tropical fizz. Lightly sweet, gut-friendly, vacation in a can.",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-guava-card.webp",
              imageAlt: "Can of Guava Kiwi soda",
              href: "#products"
            },
            {
              name: "Lemon Lime",
              description: "Zesty lemon meets bright lime for the crispest sip in the fridge. Tart, sparkly and seriously refreshing.",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-lemon-card.webp",
              imageAlt: "Can of Lemon Lime soda",
              href: "#products"
            },
            {
              name: "Variety Pack",
              description: "All three flavours: 4 cans each of Red Berry, Guava Kiwi and Lemon Lime. One box, every mood covered.",
              price: "$47.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-variety-card.webp",
              imageAlt: "Variety pack box",
              href: "#products",
              tag: "Best Seller"
            }
          ]}
          shopButton={{
            text: "All products",
            href: "#products"
          }}
          navItems={[
            {
              name: "For Teams",
              href: "#contact"
            }
          ]}
          accountItem={{
            name: "Account",
            href: "#"
          }}
          cartText="Cart"
          cartCount={0}
          cartHref="#products"
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFizzWordmark
          columns={[
            {
              title: "Shop",
              items: [
                {
                  text: "All products",
                  href: "#products"
                },
                {
                  text: "Bundles",
                  href: "#products"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  text: "Delivery & Returns",
                  href: "#faq"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Support",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Stay in touch",
              items: [
                {
                  text: "Instagram",
                  href: "#",
                  arrow: true
                },
                {
                  text: "TikTok",
                  href: "#",
                  arrow: true
                },
                {
                  text: "Facebook",
                  href: "#",
                  arrow: true
                },
                {
                  text: "Linkedin",
                  href: "#",
                  arrow: true
                }
              ]
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-logo-cream.png"
          logoAlt="Weeby"
          copyright="© 2026 Weeby. All rights reserved."
          creditsLink={{
            text: "3D credits",
            href: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/credits.txt"
          }}
        />
      </footer>
    </div>
  );
}
