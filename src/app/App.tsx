import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { Work } from "@/app/components/Work";
import { About } from "@/app/components/About";
import { Skills } from "@/app/components/Skills";
import { Contact } from "@/app/components/Contact";

export default function App() {
  return (
    <div className="size-full bg-black">
      <Header />
      <Hero />
      <Work />
      <About />
      <Skills />
      <Contact />
    </div>
  );
}