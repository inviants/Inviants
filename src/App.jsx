import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./Pages/Home";
import JoinForm from "./Pages/JoinForm";
import Contact from "./Pages/Contact";
import Events from "./Pages/Events";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { getDSARoutes } from "./dsaprob";

import "./App.css";

function AppContent() {
  const location = useLocation();

  const isCodeStudio = location.pathname.startsWith("/code-studio");

  return (
    <>
      {!isCodeStudio && (
        <div className="fixed top-0 left-0 w-full z-[9999]">
          <Navbar />
        </div>
      )}

      <div className={isCodeStudio ? "" : "pt-14"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/join" element={<JoinForm />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/events" element={<Events />} />

          {getDSARoutes()}
        </Routes>
      </div>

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