import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Features } from "./sections/Features";
import { SocialBand } from "./sections/SocialBand";
import { Waitlist } from "./sections/Waitlist";
import { Footer } from "./sections/Footer";
import "./styles/sections.css";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <SocialBand />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
