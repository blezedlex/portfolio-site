import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const links = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar name="Alex Reillo" links={links} />
      <main className="flex-1 max-w-5xl mx-auto w-full p-4">
        <Hero
          title="React Developer and GHL Automation Specialist"
          subtitle="Hi, I'm Alex. I bring 13 years of virtual assistant experience to every website and workflow I build."
        />
        <Services />
        <Projects />
        <Contact />
      </main>

      <Footer name="Alex Reillo" />
    </div>
  );
}

export default App;
