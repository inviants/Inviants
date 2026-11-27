import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import JoinForm from "./Pages/JoinForm";
import Contact from "./Pages/Contact";
import Events from "./Pages/Events";
import Navbar from "./components/Navbar";

import "./App.css";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 w-full z-[9999]">
        <Navbar />
      </div>

      {/* Page Content */}
      <div className="pt-14">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/join" element={<JoinForm />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/events" element={<Events />} />
        </Routes>
      </div>

      <Footer/>
    </BrowserRouter>
  );
}

export default App;