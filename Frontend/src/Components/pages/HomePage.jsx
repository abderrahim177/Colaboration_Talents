import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import HomeHero from "../Home/HomeHero";
import HowItWorks from "../Home/HowItWorks";
import Disciplines from "../Home/Disciplines";
import PartnerLogos from "../Home/PartnerLogos";
import ClosingCta from "../Home/ClosingCta";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface">
      <Header theme="dark" />

      <main>
        <HomeHero />
        <HowItWorks />
        <Disciplines />
        <PartnerLogos />
        <ClosingCta />
      </main>

      <Footer />
    </div>
  );
}
