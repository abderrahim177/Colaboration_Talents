import Header from "../layouts/Header";
import HomeHero from "../Home/HomeHero";
import PartnerLogos from "../Home/PartnerLogos";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-[68px]">
        <HomeHero />
        <PartnerLogos />
      </main>
    </div>
  );
}