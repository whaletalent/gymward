import { Header } from "./sections/Header";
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
        <section id="lista" />
      </main>
      <Footer />
    </>
  );
}
