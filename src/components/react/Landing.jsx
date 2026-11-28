import {
  Nav,
  Hero,
  Ticker,
  Features,
  Gallery,
  RenderApi,
  QuickStart,
  Release,
  Panorama,
  Cta,
  Footer,
} from "./sections.jsx";
import { useRevealOnScroll } from "./ui/bits.jsx";

export default function Landing() {
  useRevealOnScroll();

  return (
    <>
      <a className="skipLink" href="#main">跳到主要内容</a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Features />
        <Gallery />
        <RenderApi />
        <QuickStart />
        <Release />
        <Panorama />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
