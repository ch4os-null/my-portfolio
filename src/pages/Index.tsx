import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Projects from "@/components/site/Projects";
import SecurityNotes from "@/components/site/SecurityNotes";
import Services from "@/components/site/Services";
import Process from "@/components/site/Process";
import WhyMe from "@/components/site/WhyMe";
import About from "@/components/site/About";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import SEO from "@/components/site/SEO";
import AmbientBackground from "@/components/site/AmbientBackground";
import ScrollProgress from "@/components/site/ScrollProgress";

const Index = () => (
  <>
    <SEO />
    <ScrollProgress />
    <AmbientBackground />
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
    >
      Skip to content
    </a>
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main id="main" className="relative z-10 min-w-0 bg-transparent">
        <Hero />
        <Projects />
        <SecurityNotes />
        <Services />
        <Process />
        <WhyMe />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  </>
);

export default Index;
