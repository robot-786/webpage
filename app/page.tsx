"use client";

import Hero from "@/components/Hero/Hero";
import Projects from "@/components/Projects/Projects";
import Skills from "@/components/Skills/Skills";
import Contact from "@/components/Contact/Contact";
import Navigation from "@/components/Navigation/Navigation";
import EasterEggs from "@/components/EasterEggs/EasterEggs";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <EasterEggs />
      
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p className="mb-2">
            Built with Next.js, TypeScript, Tailwind CSS, and GSAP
          </p>
          <p>
            © {new Date().getFullYear()} John Doe. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
