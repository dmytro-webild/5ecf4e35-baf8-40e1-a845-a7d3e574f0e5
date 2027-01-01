import HeroArchPosterMedia from "@/components/sections/hero/HeroArchPosterMedia";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import CtaPosterPhoto from "@/components/sections/statement/CtaPosterPhoto";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactVisitArch from "@/components/sections/contact/ContactVisitArch";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPosterMedia" data-webild-section-id="HeroArchPosterMedia-1" data-section="hero" className="contents" data-scene>
        <HeroArchPosterMedia
          eyebrow="Bespoke residential architecture"
          title={"Architecture\nBeyond Ordinary."}
          italicWord="Beyond"
          supportingText="Exceptional custom residences, thoughtfully designed around the way you live."
          imageSrc="photo://extraordinary contemporary luxury custom home architecture limestone glass twilight pool warm lighting"
          imageAlt="Extraordinary contemporary custom residence with limestone walls, expansive floor-to-ceiling glass, and warm interior architectural lighting at dusk"
          primaryCta={{
            text: "DISCOVER OUR APPROACH",
            href: "#about"
          }}
          secondaryCta={{
            text: "EXPLORE OUR WORK",
            href: "#gallery"
          }}
          scrollLabel="Scroll"
          scrollHref="#about"
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Crafted to endure"
          label="Our architectural philosophy"
          placeTitle="Stone and light"
          description="True luxury is built from natural materials, quiet precision, and daylight shaped for daily life."
          note="Bespoke residential architecture"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/sunlit-minimalist-room-meditation-space_23-2151935115.jpg",
              imageAlt: "Sunlit minimalist room meditation space"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/textured-stone-wall-background_58702-24444.jpg",
              imageAlt: "Textured Stone Wall Background"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="Residences"
          quote="Every site dictates the frame, drawing natural light deep into rooms built to endure."
          credit="Natalie Kelly, Principal Architect"
          imageSrc="https://img.b2bpic.net/free-photo/photorealistic-wooden-house-with-timber-structure_23-2151302616.jpg"
          imageAlt="Photorealistic wooden house with timber structure"
          items={[
            {
              title: "The Valley Estate",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-lounge-room-interior-office-building_1262-12374.jpg",
              imageAlt: "Modern lounge room interior in office building. "
            },
            {
              title: "Riverside Villa",
              imageSrc: "https://img.b2bpic.net/free-photo/contrast-wood-stone-modern-furniture-premium-textures_169016-71185.jpg",
              imageAlt: "Contrast of wood and stone in modern furniture premium textures"
            },
            {
              title: "Highland Retreat",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-kitchen-interior-design_23-2150976545.jpg",
              imageAlt: "Beautiful kitchen interior design"
            },
            {
              title: "Urban Masterpiece",
              imageSrc: "https://img.b2bpic.net/free-photo/interior-modern-kitchen-minimalist-style_169016-20010.jpg",
              imageAlt: "Interior of a modern kitchen in a minimalist style"
            },
            {
              title: "Coastline Residence",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-luxury-white-bathtub-decoration_1203-3390.jpg",
              imageAlt: "Beautiful luxury white bathtub decoration"
            },
            {
              title: "Modern Classic",
              imageSrc: "https://img.b2bpic.net/free-photo/village-landscape_1182-948.jpg",
              imageAlt: "village landscape"
            },
            {
              title: "Desert Pavilion",
              imageSrc: "https://img.b2bpic.net/free-photo/old-brick-wall-crop_1194-7458.jpg",
              imageAlt: "Old brick wall in crop"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="process">
        <ProcessRouteLine
          aside="Our process"
          items={[
            {
              title: "Discovery",
              description: "Site study",
              imageSrc: "https://img.b2bpic.net/free-photo/open-portal-brick-road_1182-935.jpg",
              imageAlt: "Open portal and brick road."
            },
            {
              title: "Spatial plan",
              description: "Form",
              imageSrc: "https://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692309.jpg",
              imageAlt: "Ai generated of modern styled entryway"
            },
            {
              title: "Materials",
              description: "Craft",
              imageSrc: "https://img.b2bpic.net/free-photo/natural-sandstone-wall-background-texture-wallpaper-wall-masonry-facade-house-building-design-interior-space_166373-2549.jpg",
              imageAlt: "Natural sandstone wall background or texture for wallpaper Wall masonry for the facade of a house or building design and interior space"
            },
            {
              title: "Final build",
              description: "Finishes",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-kitchen-system-with-open-drawers_169016-72726.jpg",
              imageAlt: "Modern kitchen system with open drawers"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Estate Design",
              description: "Ground-up homes conceived for natural light, privacy, and seamless indoor-outdoor flow.",
              imageSrc: "https://img.b2bpic.net/free-photo/classic-inviting-front-porch-with-beautiful-plants-traditional-design_23-2151974393.jpg",
              imageAlt: "classic front porch with plants"
            },
            {
              title: "Living Spaces",
              description: "Calm interior volumes balanced by crisp millwork, natural textures, and tailored proportions.",
              imageSrc: "https://img.b2bpic.net/free-photo/minimalist-spacious-interior-design_23-2150378907.jpg?_wi=2",
              imageAlt: "minimalist and spacious interior design"
            },
            {
              title: "Custom Kitchens",
              description: "Architectural kitchens uniting honed stone counters, concealed storage, and enduring timber cabinetry.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-kitchen-interior-design_23-2150976523.jpg",
              imageAlt: "modern luxury kitchen interior"
            },
            {
              title: "Private Baths",
              description: "Quiet bathing rooms crafted with monolithic stone, warm fixtures, and soft indirect light.",
              imageSrc: "https://img.b2bpic.net/free-photo/digital-lavender-interior-design_23-2151561174.jpg",
              imageAlt: "modern bathroom interior"
            },
            {
              title: "Entry Courts",
              description: "Covered thresholds, timber gates, and serene planted approaches guiding arrival to the home.",
              imageSrc: "https://img.b2bpic.net/free-photo/house-entrance-old-japan-building_23-2149301117.jpg",
              imageAlt: "traditional Japanese house entrance"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/view-light-lamp-with-futuristic-design_23-2151037603.jpg"
          imageAlt="View of light lamp with futuristic design"
          cta={{
            text: "Private inquiry",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="Quiet permanence"
          title="We shape private estates where proportion, raw texture, and landscape come together as one."
          description="Sterling Custom Homes creates calm, generous residences rooted in their site, designed to deepen in character with every passing season."
        />
      </div>

      <div id="cta" data-webild-section="CtaPosterPhoto" data-webild-section-id="CtaPosterPhoto-1" data-section="cta" data-scene>
        <CtaPosterPhoto
          title={"BEGIN YOUR\nNEW HOME"}
          script="Sterling"
          description="Private consultations by request"
          imageSrc="https://img.b2bpic.net/free-photo/minimalist-interior-with-wooden-accents-natural-light_23-2152016397.jpg"
          imageAlt="Minimalist interior with wooden accents and natural light"
          primaryButton={{
            text: "Inquire now",
            href: "#contact-visit-arch"
          }}
          secondaryButton={{
            text: "View portfolio",
            href: "#gallery"
          }}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Common questions."
          script="Before you inquire"
          items={[
            {
              title: "How do we start a project?",
              description: "Send us a message to arrange a private consultation and initial site conversation."
            },
            {
              title: "How long does a custom home take?",
              description: "Timelines depend on the scale of the estate, site conditions, and design complexity."
            },
            {
              title: "What architectural style do you work in?",
              description: "Each residence is designed around its site, light, and brief rather than a fixed house style."
            }
          ]}
          cta={{
            text: "Request a consultation",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="contact-visit-arch" data-webild-section="ContactVisitArch" data-webild-section-id="ContactVisitArch-1" data-section="contact-visit-arch">
        <ContactVisitArch
          title="Private consultation"
          script="enquire"
          openTitle="We confirm each request"
          nameLabel="Name"
          emailLabel="Email"
          dayLabel="Preferred day"
          timeLabel="Preferred time"
          messageLabel="Tell us about your site"
          submitText="Request consultation"
          sentText="Thank you, we will confirm soon"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          address=""
          phone=""
          email=""
          hours={[]}
          askTime
        />
      </div>
    </>
  );
}
