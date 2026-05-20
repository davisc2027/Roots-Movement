import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VerseBanner from "@/components/VerseBanner";
import Listen from "@/components/Listen";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <VerseBanner />
        <Listen />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
