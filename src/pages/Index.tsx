import { ConfettiOnLoad } from "@/components/birthday/ConfettiOnLoad";
import { MusicToggle } from "@/components/birthday/MusicToggle";
import { Hero } from "@/components/birthday/Hero";
import { EnvelopeWall } from "@/components/birthday/EnvelopeWall";
import { Cake } from "@/components/birthday/Cake";
import { Footer } from "@/components/birthday/Footer";
import { CopenhagenAccents } from "@/components/birthday/CopenhagenAccents";

const Index = () => (
  <main className="min-h-screen">
    <ConfettiOnLoad />
    <MusicToggle />
    <CopenhagenAccents />
    <Hero />
    <EnvelopeWall />
    <Cake />
    <Footer />
  </main>
);

export default Index;
