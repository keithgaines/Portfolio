import "./App.css";
import Intro from "./components/Intro";
import ProjectsList from "./components/ProjectsList";
import CaseStudies from "./components/CaseStudies";
import Capabilities from "./components/Capabilities";
import Certifications from "./components/Certifications";
import ContactForm from "./components/Form";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="portfolio">
      <Intro />
      <ProjectsList />
      <CaseStudies />
      <Capabilities />
      <Certifications />
      <ContactForm />
      <Footer />
    </main>
  );
}

export default App;
