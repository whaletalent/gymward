import { PageFx } from "./components/PageFx";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { HowItWorks } from "./sections/HowItWorks";
import { Recursos } from "./sections/Recursos";
import { Features } from "./sections/Features";
import { Ranking } from "./sections/Ranking";
import { Waitlist } from "./sections/Waitlist";
import { Footer } from "./sections/Footer";
import "./styles/sections.css";
import "./styles/v1.css";

export default function App() {
  return (
    <>
      <PageFx />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <HowItWorks />
        <Recursos />
        <Features />
        <Ranking />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
