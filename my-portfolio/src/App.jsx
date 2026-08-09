import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TechStack />
      <Projects />
      <Certifications />
    </>
  );
}

export default App;