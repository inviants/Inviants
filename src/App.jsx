import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

import Home from "./Pages/Home";
import JoinForm from "./Pages/JoinForm";
import Contact from "./Pages/Contact";
import Events from "./Pages/Events";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { getDSARoutes } from "./dsaprob";

import "./App.css";
import Careers from "./components/Careers/Careers";
import CareerForm from "./components/Careers/Components/CareerForm";
import MakeImpact from "./components/Impact/MakeImpact";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();

  const isCodeStudio = location.pathname.startsWith("/code-studio");

  return (
    <>
      {/* Scroll to top on route change */}
      <ScrollToTop />

      {/* Navbar */}
      {!isCodeStudio && (
        <div className="fixed top-0 left-0 w-full z-[9999]">
          <Navbar />
        </div>
      )}

      {/* Main Content */}
      <div className={isCodeStudio ? "" : "pt-14"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/join" element={<JoinForm />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/events" element={<Events />} />
          <Route path="/careers" element={<Careers/>}/>
          <Route path="/careers/apply" element={<CareerForm />}/>
          <Route path="/make_an_impact" element={<MakeImpact/>}/>

          {getDSARoutes()}
        </Routes>
      </div>

      {/* Footer */}
      {!isCodeStudio && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;