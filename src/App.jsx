import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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
        Alex content goes here
      </main>
      <Footer name="Alex Reillo" />
    </div>
  );
}

export default App;
