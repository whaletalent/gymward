import { Header } from "./sections/Header";
import { Waitlist } from "./sections/Waitlist";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <section id="topo" />
        <section id="como" />
        <section id="recursos" />
        <section id="social" />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
