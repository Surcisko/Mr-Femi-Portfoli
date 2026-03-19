import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Services } from "./pages/Services";
import { About } from "./pages/About";
import { Blog } from "./pages/Blog";
import { Impact } from "./pages/Impact";
import { Contact } from "./pages/Contact";
// import { Nav } from "./components/Nav";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./pages/LandingPage";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen">
      <Router>
        <Navbar />

        <div className="w-full max-w-7xl mx-auto px-6 md:px-0 mb-0">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
