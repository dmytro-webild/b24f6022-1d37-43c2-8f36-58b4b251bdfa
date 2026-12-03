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
              name: "Matcha Mint 2-in-1 Towel Loofah",
              description: "Ultra-soft 3D mesh loofah ball with extended 32-inch towel back scrubber strap.",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=1",
              imageAlt: "Matcha Mint 2-in-1 Bath Ball Towel Loofah",
              href: "#products",
            },
            {
              name: "Lavender Bloom 2-in-1 Towel Loofah",
              description: "Soft pastel purple 2-in-1 bath loofah ball and back scrubber with dual woven handles.",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=1",
              imageAlt: "Lavender Bloom 2-in-1 Bath Ball Towel Loofah",
              href: "#products",
            },
            {
              name: "Vanilla Cream 2-in-1 Towel Loofah",
              description: "Aesthetic cream ivory bath mesh loofah ball towel back scrubber for full body exfoliation.",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=2",
              imageAlt: "Vanilla Cream 2-in-1 Bath Ball Towel Loofah",
              href: "#products",
            },
            {
              name: "Pastel 3-Piece Towel Loofah Set",
              description: "Complete bath set with 3 soft pastel 2-in-1 towel loofahs (Matcha, Lavender, Vanilla).",
              price: "$24.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=1",
              imageAlt: "Pastel 3-piece 2-in-1 towel loofah set",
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
                  text: "2-in-1 Towel Loofahs",
                  href: "#products",
                },
                {
                  text: "Pastel Sets",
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
