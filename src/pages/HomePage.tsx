import HeroCanStage from "@/components/sections/hero/HeroCanStage";
import ProductFlavourSlider from "@/components/sections/product/ProductFlavourSlider";
import ProductCardCarousel from "@/components/sections/product/ProductCardCarousel";
import FeaturesPourStage from "@/components/sections/features/FeaturesPourStage";
import TestimonialStickyPhotos from "@/components/sections/testimonial/TestimonialStickyPhotos";
import FaqLineAccordion from "@/components/sections/faq/FaqLineAccordion";
import ContactEmailLine from "@/components/sections/contact/ContactEmailLine";
import CanFlavourStage from "@/components/kit/CanFlavourStage";
import LoaderScribbleUnwind from "@/components/loaders/LoaderScribbleUnwind";

export default function HomePage() {
  return (
    <>
      <CanFlavourStage />

      <LoaderScribbleUnwind logoAlt="RuffleScrub" />

      <div id="hero" data-webild-section="HeroCanStage" data-webild-section-id="HeroCanStage-1" data-section="hero" className="contents" data-scene>
        <HeroCanStage
          title="Rich Lather."
          titleSecond="Zero Waste."
          heroImageSrc="https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg"
          heroImageAlt="Soft ruffled soap saver pouches in matcha green, lavender, and cream"
          card={{
            name: "Pastel Set 4-Pack",
            pack: "4 Pouches",
            price: "$18.99",
            imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=6",
            imageAlt: "Pastel ruffled soap saver pouches in wire basket",
            href: "#products",
          }}
          cardButtonText="Shop Now"
          offer={{
            text: "Join RuffleScrub Club & save 15% on your first set",
            closeText: "Close",
            placeholder: "YOUR EMAIL ADDRESS",
            buttonText: "Submit",
          }}
        />
      </div>

      <div id="flavours" data-webild-section="ProductFlavourSlider" data-webild-section-id="ProductFlavourSlider-1" data-section="product" data-scene>
        <ProductFlavourSlider
          items={[
            {
              title: "Matcha Green",
              pack: "1 Pouch",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=6",
              imageAlt: "Hand placing soap bar inside Matcha Green ruffled pouch",
              color: "#688b72",
              href: "#products",
            },
            {
              title: "Lavender Bloom",
              pack: "1 Pouch",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=10",
              imageAlt: "Lavender Bloom ruffled soap saver pouch",
              color: "#9e7f8e",
              href: "#products",
            },
            {
              title: "Vanilla Cream",
              pack: "1 Pouch",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=11",
              imageAlt: "Vanilla Cream soft mesh bath pouch",
              color: "#a89f91",
              href: "#products",
            },
          ]}
          label="Exfoliating Soap Pouches"
          logoAlt="RuffleScrub"
          taglineLines={["3D Ruffled Mesh", "Soap Saver Pouch"]}
          details={[
            {
              title: "Rich Foam Lather",
              description: "Double-layered 3D mesh generates thick, velvety foam with minimal soap.",
            },
            {
              title: "Drawstring Hang-Dry",
              description: "Hangs in your shower to keep soap clean, dry, and lasting twice as long.",
            },
          ]}
          buttonText="Shop Now"
        />
      </div>

      <div id="products" data-webild-section="ProductCardCarousel" data-webild-section-id="ProductCardCarousel-1" data-section="products">
        <ProductCardCarousel
          label="Bath Essentials"
          title="Soft on skin, tough on dry patches. Pick your daily pouch shade."
          items={[
            {
              title: "Matcha Green Pouch",
              size: "Standard Fit",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=7",
              imageAlt: "Hand inserting soap bar into Matcha Green ruffled pouch",
              hoverImageSrc: "photo://soft green bath loofah mesh scrubber in clean shower",
              hoverImageAlt: "Matcha green ruffled pouch in shower",
              href: "#products",
            },
            {
              title: "Lavender Bloom Pouch",
              size: "Standard Fit",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=12",
              imageAlt: "Lavender Purple ruffled bath mesh pouch",
              hoverImageSrc: "photo://lavender bath loofah mesh scrubber in bathroom",
              hoverImageAlt: "Lavender loofah pouch",
              href: "#products",
            },
            {
              title: "Vanilla Cream Pouch",
              size: "Standard Fit",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=13",
              imageAlt: "Vanilla Cream soft ruffled bath scrubber",
              hoverImageSrc: "photo://cream bath loofah pouch product display",
              hoverImageAlt: "Vanilla cream loofah pouch",
              href: "#products",
            },
            {
              title: "Pastel 4-Piece Set",
              size: "4 Pouches",
              price: "$18.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=7",
              imageAlt: "Pastel soap saver pouches in wire basket",
              hoverImageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg",
              hoverImageAlt: "Ruffled soap saver pouches flat lay",
              tag: "Best Seller",
              href: "#products",
            },
          ]}
          previousText="Prev"
          nextText="Next"
        />
      </div>

      <div id="features" data-webild-section="FeaturesPourStage" data-webild-section-id="FeaturesPourStage-1" data-section="features" data-scene>
        <FeaturesPourStage
          title="Gentle Exfoliation."
          titleSecond="Luxurious Lather."
          primaryButton={{
            text: "Shop All Pouches",
            href: "#products",
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=8"
          imageAlt="Hand inserting bar soap into matcha green ruffled soap saver pouch"
          items={[
            {
              title: "3D Ruffled Mesh Texture",
              description: "Multi-layered soft ruffles create thick, cloud-like foam with minimal soap friction.",
            },
            {
              title: "Zero-Waste Soap Saver",
              description: "Holds full bar soaps or gathers small leftover soap slivers so no soap ever gets wasted.",
            },
            {
              title: "Fast-Drying & Hygienic",
              description: "High-airflow mesh design allows quick draining and drying to prevent soap mush.",
            },
            {
              title: "Soft Drawstring Design",
              description: "Convenient loop to cinch soap tight and hang on shower hooks for a clean bath setup.",
            },
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialStickyPhotos" data-webild-section-id="TestimonialStickyPhotos-1" data-section="testimonial">
        <TestimonialStickyPhotos
          stickyTitle="Bath Rituals"
          title="Loved in the shower."
          items={[
            {
              name: "Lexie D.",
              quote: "I used to waste so many tiny soap slivers. This pouch turns every single piece into amazing rich lather!",
              role: "Los Angeles, CA",
              imageSrc: "https://img.b2bpic.net/free-photo/blonde-woman-looking-coffee-cup-dark-background-high-quality-photo_114579-52806.jpg",
              imageAlt: "Blonde woman looking at coffee cup on dark background. High quality photo",
              backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg",
            },
            {
              name: "Peter C.",
              quote: "The ruffles make so much foam with my bar soap! Plus hanging it in the shower keeps my soap dry and lasting longer.",
              role: "San Francisco, CA",
              imageSrc: "https://img.b2bpic.net/free-photo/funny-beautiful-boy-shows-bottle_8353-10115.jpg",
              imageAlt: "Funny beautiful boy shows a bottle",
              backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg",
            },
            {
              name: "Jordan W.",
              quote: "Bought the 4-pack set for our family. Gorgeous pastel colors and super soft on sensitive skin.",
              role: "New York, NY",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-logo-white.png",
              imageAlt: "woman smiling in luxury bathroom with bath product",
              backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg",
            },
          ]}
          products={[
            {
              name: "Matcha Green Pouch",
              pack: "1 Pouch",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=9",
              imageAlt: "Matcha green soap saver pouch",
              href: "#products",
            },
            {
              name: "Lavender Bloom Pouch",
              pack: "1 Pouch",
              price: "$6.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=14",
              imageAlt: "Lavender bloom soap saver pouch",
              href: "#products",
            },
            {
              name: "Pastel 4-Piece Set",
              pack: "4 Pouches",
              price: "$18.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=8",
              imageAlt: "Pastel 4-piece soap saver set",
              href: "#products",
            },
          ]}
          productButtonText="Shop Now"
        />
      </div>

      <div id="faq" data-webild-section="FaqLineAccordion" data-webild-section-id="FaqLineAccordion-1" data-section="faq">
        <FaqLineAccordion
          title="Got questions?"
          primaryButton={{
            text: "Get in touch",
            href: "#contact",
          }}
          items={[
            {
              title: "How do I use the RuffleScrub Soap Saver Pouch?",
              description: "Place your favorite bar of soap inside the pouch, cinch the drawstring using the wooden toggle, wet with warm water, and gently massage between hands for instant rich foam lather.",
            },
            {
              title: "Can I put small leftover soap slivers inside?",
              description: "Yes! RuffleScrub is designed to gather all small leftover soap pieces that are usually hard to hold, turning them into a rich lathering experience with zero waste.",
            },
            {
              title: "How do I wash and maintain the pouch?",
              description: "After showering, rinse off any remaining lather and hang the pouch by its drawstring in a dry, well-ventilated area so it dries quickly between uses.",
            },
            {
              title: "What size soap bars fit in the pouch?",
              description: "Our flexible 3D ruffled mesh stretches easily to accommodate all standard rectangular, oval, and handmade artisan bar soaps up to 4 inches.",
            },
            {
              title: "Is the mesh gentle on sensitive skin?",
              description: "Yes, our multi-layered nylon mesh is ultra-soft and engineered for gentle daily exfoliation without scratching or skin irritation.",
            },
            {
              title: "How long does a pouch last?",
              description: "With normal daily use and proper hang-drying, each pouch is durable, mold-resistant, and reusable for 6 to 12 months.",
            },
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactEmailLine" data-webild-section-id="ContactEmailLine-1" data-section="contact">
        <ContactEmailLine
          title="Join the Lather Club"
          description="Get 15% off your first order plus exclusive pastel color drop updates."
          placeholder="YOUR EMAIL ADDRESS"
          buttonText="Submit"
          successText="Welcome! Check your email for your 15% off code."
        />
      </div>
    </>
  );
}
