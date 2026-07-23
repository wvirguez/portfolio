import Image from "next/image";
import Hero from "@/components/Hero"
import Skills from "@/components/Skills"
import AboutMe from "@/components/AboutMe";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import WhatsappButton from '@/components/WhatsappButton';


export default function Home() {
  return (
    <>
     <Hero />
     <Skills />
     <AboutMe />
     <Services />
     <Projects />
     <Contact />

     <WhatsappButton />
    </>
  );
}