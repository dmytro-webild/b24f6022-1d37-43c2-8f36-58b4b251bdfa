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
      <CanFlavourStage
        flavours={[
          {
            name: "Red Berry",
            labelSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/textures/weeby-berry.webp",
            fruitSrcs: [
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/blueberry.glb",
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/raspberry.glb",
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/blackberry.glb"
            ]
          },
          {
            name: "Guava Kiwi",
            labelSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/textures/weeby-guava.webp",
            fruitSrcs: [
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/kiwi.glb",
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/kiwi-half.glb",
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/guava.glb"
            ]
          },
          {
            name: "Lemon Lime",
            labelSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/textures/weeby-lemon.webp",
            fruitSrcs: [
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/lemon.glb",
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/lime.glb",
              "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/fruit/lime-half.glb"
            ]
          }
        ]}
        canSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/AnimCan.glb"
        paperSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/Paper.glb"
        envSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/env/hdr.ktx2"
        pourCanSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/models/CanWater.glb"
        pourLabelSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/textures/weeby-lemon.webp"
        pourVideoSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/video/SodaLoop.webm"
      />

      <LoaderScribbleUnwind
        logoSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-logo-white.png"
        logoAlt="Weeby"
      />

      <div id="hero" data-webild-section="HeroCanStage" data-webild-section-id="HeroCanStage-1" data-section="hero" className="contents" data-scene>
        <HeroCanStage
          title="Sip happy."
          titleSecond="Stay Weeby."
          card={{
            name: "Variety Pack",
            pack: "12 pack",
            price: "$47.99",
            imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-variety-card.webp",
            imageAlt: "Weeby variety pack",
            href: "#products"
          }}
          cardButtonText="Buy Now"
          offer={{
            text: "Join Weeby and enjoy 10% off your first order",
            closeText: "Close",
            placeholder: "YOUR EMAIL ADDRESS",
            buttonText: "Submit"
          }}
        />
      </div>

      <div id="flavours" data-webild-section="ProductFlavourSlider" data-webild-section-id="ProductFlavourSlider-1" data-section="product" data-scene>
        <ProductFlavourSlider
          items={[
            {
              title: "Red Berry",
              pack: "12 pack",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-berry-card.webp",
              imageAlt: "Can of Red Berry soda",
              href: "#products"
            },
            {
              title: "Guava Kiwi",
              pack: "12 pack",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-guava-card.webp",
              imageAlt: "Can of Guava Kiwi soda",
              href: "#products"
            },
            {
              title: "Lemon Lime",
              pack: "12 pack",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-lemon-card.webp",
              imageAlt: "Can of Lemon Lime soda",
              href: "#products"
            }
          ]}
          label="Prebiotic Soda"
          logoSrc="https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-logo-white.png"
          logoAlt="Weeby"
          taglineLines={[
            "Gut-friendly",
            "Soda Pop"
          ]}
          details={[
            {
              title: "Real fruit juice",
              description: "Made with apple cider vinegar"
            },
            {
              title: "2g prebiotic fiber",
              description: "Only 5g sugar and 25 calories"
            }
          ]}
          buttonText="Buy Now"
        />
      </div>

      <div id="products" data-webild-section="ProductCardCarousel" data-webild-section-id="ProductCardCarousel-1" data-section="products">
        <ProductCardCarousel
          label="3 Flavours"
          title="Fresh fizz delivered monthly. Your fridge, fully Weeby"
          items={[
            {
              title: "Red Berry",
              size: "355ml",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-berry-studio.webp",
              imageAlt: "Red Berry can with fresh berries",
              hoverImageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-berry-ice.webp",
              hoverImageAlt: "Red Berry can on ice",
              href: "#products"
            },
            {
              title: "Guava Kiwi",
              size: "355ml",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-guava-studio.webp",
              imageAlt: "Guava Kiwi can with guava and kiwi",
              hoverImageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-guava-ice.webp",
              hoverImageAlt: "Guava Kiwi can on ice",
              href: "#products"
            },
            {
              title: "Lemon Lime",
              size: "355ml",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-lemon-studio.webp",
              imageAlt: "Lemon Lime can with lemons and limes",
              hoverImageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-lemon-ice.webp",
              hoverImageAlt: "Lemon Lime can on ice",
              href: "#products"
            },
            {
              title: "Variety Pack",
              size: "355ml",
              price: "$47.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-variety-studio.webp",
              imageAlt: "Weeby variety pack",
              hoverImageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-variety-ice.webp",
              hoverImageAlt: "Weeby variety pack on ice",
              tag: "Best Seller",
              href: "#products"
            }
          ]}
          previousText="Prev"
          nextText="Next"
        />
      </div>

      <div id="features" data-webild-section="FeaturesPourStage" data-webild-section-id="FeaturesPourStage-1" data-section="features" data-scene>
        <FeaturesPourStage
          title="Real Ingredients."
          titleSecond="Real Good Fizz."
          primaryButton={{
            text: "Get in touch",
            href: "#contact"
          }}
          items={[
            {
              title: "Real fruit juice",
              description: "Pressed from raspberries, guavas, kiwis, lemons and limes."
            },
            {
              title: "Prebiotic fiber",
              description: "2g of agave inulin in every can to keep your gut happy."
            },
            {
              title: "Apple cider vinegar",
              description: "A tangy splash of the classic gut-friendly tonic, for that bright, crisp bite."
            },
            {
              title: "Less sugar",
              description: "Just 5g of sugar and 25 calories. All the pop, none of the crash."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialStickyPhotos" data-webild-section-id="TestimonialStickyPhotos-1" data-section="testimonial">
        <TestimonialStickyPhotos
          stickyTitle="Good Gut Soda"
          title="They can confirm."
          items={[
            {
              name: "Lexie D.",
              quote: "I love that it's only 5g of sugar. Tastes like a treat, feels like a good decision.",
              role: "Lawyer, Los Angeles",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-testimonial-h1.webp",
              imageAlt: "Lexie holding a can of Weeby",
              backgroundSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-testimonial-bg3.webp"
            },
            {
              name: "Peter C.",
              quote: "Weeby is the only soda I don't feel weird about cracking open at 3pm.",
              role: "VP Sales, San Francisco",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-testimonial-h2.webp",
              imageAlt: "Peter holding a can of Weeby",
              backgroundSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-testimonial-bg2.webp"
            },
            {
              name: "Jordan W.",
              quote: "Weeby is basically a personality trait at our office now. The fridge never stays stocked for long.",
              role: "Founder, New York",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-testimonial-h3.webp",
              imageAlt: "Jordan holding a can of Weeby",
              backgroundSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-testimonial-bg1.webp"
            }
          ]}
          products={[
            {
              name: "Red Berry",
              pack: "6 pack",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-berry-card.webp",
              imageAlt: "Can of Red Berry soda",
              href: "#products"
            },
            {
              name: "Guava Kiwi",
              pack: "6 pack",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-guava-card.webp",
              imageAlt: "Can of Guava Kiwi soda",
              href: "#products"
            },
            {
              name: "Lemon Lime",
              pack: "6 pack",
              price: "$45.99",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/prebiotic-soda/img/weeby-lemon-card.webp",
              imageAlt: "Can of Lemon Lime soda",
              href: "#products"
            }
          ]}
          productButtonText="Buy Now"
        />
      </div>

      <div id="faq" data-webild-section="FaqLineAccordion" data-webild-section-id="FaqLineAccordion-1" data-section="faq">
        <FaqLineAccordion
          title="Some answers"
          primaryButton={{
            text: "Get in touch",
            href: "#contact"
          }}
          items={[
            {
              title: "How do I contact Weeby customer service?",
              description: "You can reach the Weeby team via the contact form at DrinkWeeby.com or by emailing hello@drinkweeby.com. For subscription questions, like editing, skipping or canceling, you can manage everything directly in your account dashboard at DrinkWeeby.com."
            },
            {
              title: "Can I purchase a large quantity for a conference or other event?",
              description: "Certainly! Fill out the contact form on our website or email hello@drinkweeby.com to connect with our team."
            },
            {
              title: "How does the subscription work?",
              description: "Subscribe at DrinkWeeby.com and save 15% on every order plus get free shipping. You can choose your delivery frequency (every 30, 60, or 90 days), swap flavours, skip a shipment, or cancel anytime, no fees, no hoops. Manage everything directly through your account dashboard at DrinkWeeby.com/account. The easiest way to keep your fridge stocked."
            },
            {
              title: "Why is there apple cider vinegar in my soda?",
              description: "A splash of apple cider vinegar gives Weeby its bright, tangy bite, and it is a classic gut-friendly ingredient. We keep it light, so it tastes like soda, not salad dressing."
            },
            {
              title: "What makes Weeby a prebiotic soda?",
              description: "Every can has 2g of prebiotic fiber from agave inulin, which feeds the good bacteria in your gut."
            },
            {
              title: "How much sugar is in a can of Weeby?",
              description: "Just 5g of sugar and 25 calories per can, sweetened with cane sugar and a touch of stevia. No artificial sweeteners and no weird aftertaste."
            },
            {
              title: "Is there caffeine in Weeby?",
              description: "Nope. Weeby is caffeine-free, so you can crack one open at breakfast, after the gym or at midnight."
            },
            {
              title: "What is Weeby?",
              description: "Weeby is a bright, bubbly prebiotic soda made with real fruit juice, apple cider vinegar and prebiotic fiber. All the fun of soda pop, way less sugar."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactEmailLine" data-webild-section-id="ContactEmailLine-1" data-section="contact">
        <ContactEmailLine
          title="Subscribe and save"
          description="New flavors, limited releases and restocks"
          placeholder="YOUR EMAIL ADDRESS"
          buttonText="Submit"
          successText="You're on the list. Stay bubbly!"
        />
      </div>
    </>
  );
}
