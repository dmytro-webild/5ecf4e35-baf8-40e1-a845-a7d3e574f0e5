import { Outlet } from "react-router-dom";
import NavbarSealCornerMedia from "@/components/navbars/NavbarSealCornerMedia";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="hairlines">
      <header data-webild-section="Header">
        <NavbarSealCornerMedia
          brand="Sterling Custom Homes"
          cta={{
            text: "Schedule a consultation",
            href: "#contact-visit-arch"
          }}
          delay={0.25}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/5ecf4e35-baf8-40e1-a845-a7d3e574f0e5-1798817051447.svg"
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="hairlines">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Sterling Custom Homes"
          phone="+00 000 000 000"
          email="hello@example.com"
          address={[]}
          columns={[
            {
              title: "Studio",
              links: [
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Our process",
                  href: "#process"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Portfolio",
                  href: "#gallery"
                },
                {
                  text: "Questions",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Consultation",
                  href: "#contact-visit-arch"
                }
              ]
            },
            {
              title: "Follow",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2027 Sterling Custom Homes. All rights reserved."
          toTopText="To top"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/5ecf4e35-baf8-40e1-a845-a7d3e574f0e5-1798817051447.svg"
        />
      </footer>
    </div>
  );
}
