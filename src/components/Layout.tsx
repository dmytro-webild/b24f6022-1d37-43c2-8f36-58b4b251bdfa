import { Outlet } from "react-router-dom";
import NavbarCartWordmark from "@/components/navbars/NavbarCartWordmark";
import FooterFizzWordmark from "@/components/sections/footer/FooterFizzWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header" data-section="navbar" className="contents">
        <NavbarCartWordmark
          brand="RuffleScrub"
          logoSrc=""
          homeHref="#hero"
          shopItem={{
            name: "Shop",
            href: "#products",
          }}
          products={[
            {
              name: "Matcha Green Pouch",
              description: "Ultra-soft 3D mesh loofah pouch in Matcha Green. Holds bar soap securely for maximum rich lather.",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=1",
              imageAlt: "Matcha Green soap saver pouch",
              href: "#products",
            },
            {
              name: "Lavender Bloom Pouch",
              description: "Soft pastel purple ruffled soap saver pouch with adjustable wood-bead drawstring loop.",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=1",
              imageAlt: "Lavender Bloom soap saver pouch",
              href: "#products",
            },
            {
              name: "Vanilla Cream Pouch",
              description: "Aesthetic cream ivory bath mesh pouch for gentle daily skin exfoliation.",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=2",
              imageAlt: "Vanilla Cream soap saver pouch",
              href: "#products",
            },
            {
              name: "Pastel 4-Piece Set",
              description: "Complete bath set with 4 soft pastel ruffled pouches (Matcha, Lavender, Vanilla, Rose).",
              price: "$18.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=1",
              imageAlt: "Pastel 4-piece soap saver set",
              href: "#products",
              tag: "Best Seller",
            },
          ]}
          shopButton={{
            text: "All products",
            href: "#products",
          }}
          navItems={[
            {
              name: "Benefits",
              href: "#features",
            },
            {
              name: "Reviews",
              href: "#testimonial",
            },
            {
              name: "FAQ",
              href: "#faq",
            },
          ]}
          accountItem={{
            name: "Account",
            href: "#",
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
                  text: "All Pouches",
                  href: "#products",
                },
                {
                  text: "Bundles & Sets",
                  href: "#products",
                },
              ],
            },
            {
              title: "Company",
              items: [
                {
                  text: "How to Use",
                  href: "#features",
                },
                {
                  text: "FAQ",
                  href: "#faq",
                },
                {
                  text: "Contact Support",
                  href: "#contact",
                },
              ],
            },
            {
              title: "Social",
              items: [
                {
                  text: "Instagram",
                  href: "#",
                  arrow: true,
                },
                {
                  text: "TikTok",
                  href: "#",
                  arrow: true,
                },
                {
                  text: "Pinterest",
                  href: "#",
                  arrow: true,
                },
              ],
            },
          ]}
          logoSrc=""
          logoAlt="RuffleScrub"
          copyright="© 2026 RuffleScrub Bath & Body. All rights reserved."
        />
      </footer>
    </div>
  );
}
