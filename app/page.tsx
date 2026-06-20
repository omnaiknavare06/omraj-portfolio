'use client';
import LoadingScreen from '@/components/ui/LoadingScreen';
import CustomCursor from '@/components/ui/CustomCursor';
import ScrollProgress from '@/components/ui/ScrollProgress';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
// TODO: Achievements section temporarily disabled — uncomment when achievements & certifications are ready
// import Achievements from '@/components/sections/Achievements';
// TODO: Testimonials section temporarily disabled — uncomment when testimonials are collected
// import Testimonials from '@/components/sections/Testimonials';
// TODO: GitHub section temporarily disabled — uncomment when GitHub API integration is configured
// import GitHub from '@/components/sections/GitHub';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        {/* TODO: Achievements section temporarily disabled — uncomment when achievements & certifications are ready */}
        {/* <Achievements /> */}
        {/* TODO: Testimonials section temporarily disabled — uncomment when testimonials are collected */}
        {/* <Testimonials /> */}
        {/* TODO: GitHub section temporarily disabled — uncomment when GitHub API integration is configured */}
        {/* <GitHub /> */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}

