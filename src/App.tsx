import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";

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

      <Header />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pages/about" element={<Home />} />
          <Route path="/pages/competences" element={<Home />} />
          <Route path="/pages/portfolio" element={<Home />} />
          <Route path="/pages/defis" element={<Home />} />
        </Routes>
      </main>

      <Footer />

    </Router>
  );
}

export default App;
