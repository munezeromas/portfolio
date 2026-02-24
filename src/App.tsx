import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Background3D from './components/Background3D';
import Hero from './components/Hero';
import Skills3D from './components/Skills3D';
import Vision from './components/Vision';
import Footer from './components/Footer';
import YouTubeGallery from './components/YouTubeGallery';

import Journey from './pages/Journey';
import Projects from './pages/Projects';
import Achievements from './pages/Achievements';

const Home = () => (
  <main>
    <Hero />
    <Skills3D />
    <Vision />
    <YouTubeGallery />
  </main>
);

const Contact = () => <div className="min-h-screen pt-32 text-center text-4xl font-display font-bold">Let's Connect</div>;

function App() {
  return (
    <Router>
      <div className="relative min-h-screen selection:bg-accent/30">
        <Background3D />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
