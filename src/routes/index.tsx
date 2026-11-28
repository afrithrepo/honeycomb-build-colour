import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { HeroSection } from "@/components/site/HeroSection";
import { BusinessIntroduction } from "@/components/site/BusinessIntroduction";
import { ConstructionSection } from "@/components/site/ConstructionSection";
import { HexBridge } from "@/components/site/HexBridge";
import { PaintsSection } from "@/components/site/PaintsSection";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Showcase } from "@/components/site/Showcase";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";

const title = "Honey Comb Construction | Manavai Paints & Chemicals";
const description =
  "Explore Honey Comb Construction and Manavai Paints & Chemicals – construction, engineering, quality paints and related product solutions.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <BusinessIntroduction />
        <ConstructionSection />
        <HexBridge />
        <PaintsSection />
        <WhyChooseUs />
        <Showcase />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
