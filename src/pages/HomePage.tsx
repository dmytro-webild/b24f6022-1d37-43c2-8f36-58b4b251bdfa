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

      <LoaderScribbleUnwind logoAlt="RuffleScrub 2-in-1 Loofah" />

      <div id="hero" data-webild-section="HeroCanStage" data-webild-section-id="HeroCanStage-1" data-section="hero" data-model='[{"x":0.36,"y":0,"scale":0.95,"ry":-15}]' className="contents" data-scene>
        <HeroCanStage
          title="2-in-1 Lather."
          titleSecond="Full Back Scrubber."
          heroImageSrc="https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg"
          heroImageAlt="2-In-1 Bath Ball Towel Loofah in soft pastel mesh with dual handles"
          card={{
            name: "Matcha 2-in-1 Towel Loofah",
            pack: "1 Towel Loofah",
            price: "$9.99",
            imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=6",
            imageAlt: "Matcha green 2-in-1 bath ball towel loofah with woven back scrubber handles",
            href: "#products",
          }}
          cardButtonText="Shop Now"
          offer={{
            text: "Join RuffleScrub Club & save 15% on your first 2-in-1 Towel Loofah",
            closeText: "Close",
            placeholder: "YOUR EMAIL ADDRESS",
            buttonText: "Submit",
          }}
        />
      </div>

      <div id="flavours" data-webild-section="ProductFlavourSlider" data-webild-section-id="ProductFlavourSlider-1" data-section="product" data-model='[{"x":-0.34,"y":0,"scale":0.9,"ry":35}]' data-scene>
        <ProductFlavourSlider
          items={[
            {
              title: "Matcha Mint",
              pack: "1 Towel Loofah",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=6",
              imageAlt: "Matcha Mint 2-in-1 Bath Ball Towel Loofah with back scrubber handles",
              color: "#688b72",
              href: "#products",
            },
            {
              title: "Lavender Bloom",
              pack: "1 Towel Loofah",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=10",
              imageAlt: "Lavender Bloom 2-in-1 Bath Ball Towel Loofah back scrubber",
              color: "#9e7f8e",
              href: "#products",
            },
            {
              title: "Vanilla Cream",
              pack: "1 Towel Loofah",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=6",
              imageAlt: "Vanilla Cream 2-in-1 Bath Ball Towel Loofah set",
              color: "#a89f91",
              href: "#products",
            },
          ]}
          label="2-In-1 Bath Ball Towel Loofah"
          logoAlt="RuffleScrub"
          taglineLines={["2-In-1 Bath Ball", "Towel Loofah"]}
          details={[
            {
              title: "Rich Mesh Pouf & Towel",
              description: "Combines a dense center loofah ball for rich foam with an extended back-scrubbing towel strap.",
            },
            {
              title: "Dual Woven Handles",
              description: "Comfortable loop handles give full leverage to cleanse and exfoliate your entire back with ease.",
            },
          ]}
          buttonText="Shop Now"
        />
      </div>

      <div id="products" data-webild-section="ProductCardCarousel" data-webild-section-id="ProductCardCarousel-1" data-section="products" data-model='[{"x":0.35,"y":0,"scale":0.85,"ry":80}]'>
        <ProductCardCarousel
          label="Shower Essentials"
          title="Fluffy loofah ball meets full back scrubber towel. Pick your favourite shade."
          items={[
            {
              title: "Matcha Mint 2-in-1 Towel Loofah",
              size: "Standard 32-inch Strap",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=7",
              imageAlt: "Matcha Mint 2-in-1 Bath Ball Towel Loofah",
              hoverImageSrc: "photo://pastel green bath loofah towel back scrubber in clean shower",
              hoverImageAlt: "Matcha green towel loofah back scrubber in shower",
              href: "#products",
            },
            {
              title: "Lavender Bloom 2-in-1 Towel Loofah",
              size: "Standard 32-inch Strap",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=12",
              imageAlt: "Lavender Bloom 2-in-1 Bath Ball Towel Loofah",
              hoverImageSrc: "photo://lavender bath loofah towel back scrubber in bathroom",
              hoverImageAlt: "Lavender towel loofah scrubber",
              href: "#products",
            },
            {
              title: "Vanilla Cream 2-in-1 Towel Loofah",
              size: "Standard 32-inch Strap",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=7",
              imageAlt: "Vanilla Cream 2-in-1 Bath Ball Towel Loofah",
              hoverImageSrc: "photo://cream bath loofah towel scrubber product display",
              hoverImageAlt: "Vanilla cream towel loofah",
              href: "#products",
            },
            {
              title: "Pastel 3-Piece 2-in-1 Towel Loofah Set",
              size: "3 Towel Loofahs",
              price: "$24.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=8",
              imageAlt: "Pastel 3-piece 2-in-1 bath ball towel loofah set in basket",
              hoverImageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg",
              hoverImageAlt: "Pastel towel loofah set flat lay",
              tag: "Best Seller",
              href: "#products",
            },
          ]}
          previousText="Prev"
          nextText="Next"
        />
      </div>

      <div id="features" data-webild-section="FeaturesPourStage" data-webild-section-id="FeaturesPourStage-1" data-section="features" data-model='[{"x":-0.35,"y":0,"scale":0.9,"ry":140}]' data-scene>
        <FeaturesPourStage
          title="Full-Body Scrub."
          titleSecond="Effortless Reach."
          primaryButton={{
            text: "Shop 2-in-1 Loofahs",
            href: "#products",
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=8"
          imageAlt="Matcha mint 2-in-1 bath ball towel loofah with dual back scrubber handles"
          items={[
            {
              title: "2-in-1 Dual Action Design",
              description: "Combines a plush center loofah ball for dense lather with an extended mesh towel strap for back scrubbing.",
            },
            {
              title: "Ergonomic Dual Loop Handles",
              description: "Strong woven end handles provide full reach and leverage across your back, shoulders, and feet.",
            },
            {
              title: "Gentle Exfoliating Mesh",
              description: "Multi-layered 3D mesh gently buffs away dead skin cells while generating rich, velvety foam.",
            },
            {
              title: "Fast-Draining & Hygienic",
              description: "High-airflow mesh design drains rapidly when hung, preventing shower soap mush and mildew.",
            },
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialStickyPhotos" data-webild-section-id="TestimonialStickyPhotos-1" data-section="testimonial" data-model='[{"opacity":0}]'>
        <TestimonialStickyPhotos
          stickyTitle="Shower Rituals"
          title="Loved in every shower."
          items={[
            {
              name: "Lexie D.",
              quote: "The 2-in-1 design is genius! I can scrub my back easily with the towel strap and use the bath ball for rich lather.",
              role: "Los Angeles, CA",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-doing-her-selfcare-ritual_23-2149186887.jpg",
              imageAlt: "Woman doing her selfcare ritual",
              backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg",
            },
            {
              name: "Peter C.",
              quote: "The dual handles make reaching my upper back so easy. Produces huge amounts of foam with very little body wash.",
              role: "San Francisco, CA",
              imageSrc: "https://img.b2bpic.net/free-photo/body-care-concept-happy-guy-takes-shower-relaxes-after-stressed-work-has-wet-skin-with-foam-rubs-chest-with-sponge-looks-joyfully-aside-isolated-pink-wall_273609-27407.jpg",
              imageAlt: "Body care concept. Happy guy takes shower, relaxes after stressed work, has wet skin with foam, rubs chest with sponge, ",
              backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg",
            },
            {
              name: "Jordan W.",
              quote: "Got the 3-piece pastel set for the family. Soft on sensitive skin and dries so quickly when hung in the shower.",
              role: "New York, NY",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-logo-white.png",
              imageAlt: "smiling woman in bathroom with bath loofah",
              backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg",
            },
          ]}
          products={[
            {
              name: "Matcha Mint 2-in-1 Towel Loofah",
              pack: "1 Towel Loofah",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=9",
              imageAlt: "Matcha Mint 2-in-1 Towel Loofah",
              href: "#products",
            },
            {
              name: "Lavender Bloom 2-in-1 Towel Loofah",
              pack: "1 Towel Loofah",
              price: "$9.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=14",
              imageAlt: "Lavender Bloom 2-in-1 Towel Loofah",
              href: "#products",
            },
            {
              name: "Pastel 3-Piece Towel Loofah Set",
              pack: "3 Towel Loofahs",
              price: "$24.99",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=8",
              imageAlt: "Pastel 3-piece 2-in-1 towel loofah set",
              href: "#products",
            },
          ]}
          productButtonText="Shop Now"
        />
      </div>

      <div id="faq" data-webild-section="FaqLineAccordion" data-webild-section-id="FaqLineAccordion-1" data-section="faq" data-model='[{"opacity":0}]'>
        <FaqLineAccordion
          title="Got questions?"
          primaryButton={{
            text: "Get in touch",
            href: "#contact",
          }}
          items={[
            {
              title: "What makes the 2-in-1 Bath Ball Towel Loofah different from regular loofahs?",
              description: "It combines a thick center mesh bath ball for targeted lathering with an extended 32-inch towel strap and woven handles so you can scrub your entire back comfortably without straining.",
            },
            {
              title: "How do I use the 2-in-1 Bath Ball Towel Loofah?",
              description: "Wet the loofah, apply your favourite body wash or bar soap, lather between hands, and hold the dual woven handles to gently scrub your back, shoulders, and legs.",
            },
            {
              title: "Is the mesh gentle on sensitive skin?",
              description: "Yes, our multi-layered nylon mesh is engineered for soft daily exfoliation that effectively removes dry skin cells without scratching.",
            },
            {
              title: "How do I dry and care for the towel loofah?",
              description: "After showering, rinse off all soap foam and hang it by its loop handles in a dry, ventilated shower area. The high-airflow mesh dries quickly to maintain hygiene.",
            },
            {
              title: "How long does each 2-in-1 towel loofah last?",
              description: "With regular daily use and proper hanging, each durable 2-in-1 towel loofah lasts 6 to 12 months.",
            },
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactEmailLine" data-webild-section-id="ContactEmailLine-1" data-section="contact" data-model='[{"x":0.35,"y":0,"scale":0.8,"ry":200}]'>
        <ContactEmailLine
          title="Join the Lather Club"
          description="Get 15% off your first 2-in-1 Bath Ball Towel Loofah order plus exclusive pastel drop updates."
          placeholder="YOUR EMAIL ADDRESS"
          buttonText="Submit"
          successText="Welcome! Check your email for your 15% off code."
        />
      </div>
    </>
  );
}
