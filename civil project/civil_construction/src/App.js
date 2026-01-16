import logo from './logo.svg';
import './App.css';
import { Header } from './Component/Header';
import { Hero } from './Component/Hero';
import { Services } from './Component/Services.2';
import { Projects } from './Component/Projects';
import { About } from './Component/About';
import { Testimonials } from './Component/Testimonials';
import { Contact } from './Component/Contact';
import { Footer } from './Component/Footer';

function App() {
  return (
    <div className="App">
           <Header/>
           <main>
        <Hero/>
        <Services/>
        <Projects />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
