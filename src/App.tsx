import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import Header from "./components/app/Header";
import Footer from "./components/app/Footer";
import About from "./pages/About";
import ParticlesBackground from "./components/app/ParticlesBackground";
import Competences from "./pages/Competences";
import Portfolio from "./pages/Portfolio";
import Projects from "./pages/portfolio/Projects";
import Job from "./pages/portfolio/Job";
import School from "./pages/portfolio/School";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ParticlesBackground />

      <Header />

      <main className="app-main">
        <Routes>
          <Route path="/" element={ <Home /> } />
          <Route path="/about" element={ <About /> } />
          <Route path="/competences" element={ <Competences /> } />
          <Route path="/portfolio" element={<Portfolio />}>
            <Route index element={<Navigate to="projects" replace />} />
            <Route path="projects" element={<Projects />} />
            <Route path="jobs" element={<Job />} />
            <Route path="school" element={<School />} />
          </Route>
          <Route path="/defis" element={ <div></div> } />
        </Routes>
      </main>

      <Footer />

    </Router>
  );
}

export default App;
