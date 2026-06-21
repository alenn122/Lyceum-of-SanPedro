import Navigation from './components/Navigation';
import Home from './components/Home';
import About from './components/About';
import Admission from './components/Admission';
import Scholarships from './components/Scholarships';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="admission">
          <Admission />
        </section>
        <section id="scholarships">
          <Scholarships />
        </section>
        <section id="footer">
          <Footer />
        </section>
      </main>
    </div>
  );
}

export default App;