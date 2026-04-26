import Nav from "@/components/navigation/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import CurrentWork from "@/components/sections/CurrentWork";
import Projects from "@/components/sections/Projects";
import CoffeeBlog from "@/components/sections/CoffeeBlog";
import Photography from "@/components/sections/Photography";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <CurrentWork />
        <Projects />
        <CoffeeBlog />
        <Photography />
      </main>
      <Contact />
    </>
  );
}
