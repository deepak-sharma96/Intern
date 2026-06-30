import Navbar from "./Navbar";
import Services from "./Services";
import Experience from "./Experience";
import HireMe from "./HireMe";
import Projects from "./Projects";
import Testimonials from "./Testimonials";
import Footer from "./Footer";
import "./index.css";
import "./App.css";

function App() {
  return (
    <div className="portfolio-app">

      <div className="portfolio-stack">

        <section className="portfolio-section portfolio-section--dark portfolio-section--hero">
          <Navbar />
        </section>
        <section className="portfolio-section portfolio-section--dark portfolio-section--services">
          <Services />
        </section>

        <section className="portfolio-section portfolio-section--light">
          <Experience />
        </section>

        <section className="portfolio-section portfolio-section--dark">
          <HireMe />
        </section>

        <section className="portfolio-section portfolio-section--dark">
          <Projects />
        </section>

        <section className="portfolio-section portfolio-section--light portfolio-section--testimonials">
          <Testimonials />
        </section>

        <section className="portfolio-section portfolio-section--dark">
          <Footer />
        </section>

      </div>

    </div>
  );
}

export default App;
