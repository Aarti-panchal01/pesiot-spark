import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Courses from "@/components/Courses";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import ResearchGrants from "@/components/ResearchGrants";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Courses />
        <Projects />
        <Publications />
        <ResearchGrants />
        <Team />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
