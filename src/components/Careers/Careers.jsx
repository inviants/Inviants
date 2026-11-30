import { motion } from "framer-motion";
import CareersHero from "./Components/CareersHero";
import OpenPositions from "./Components/OpenPositions";


const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function Careers() {
  const applyLink = (position) =>
    `mailto:inviants@gmail.com?subject=${encodeURIComponent(
      `Application for ${position}`
    )}`;

  return (
    <main className="min-h-screen overflow-hidden bg-[#F0EFE5] text-[#111111]">

    

      {/* HERO */}
     <CareersHero/>

      

      {/* OPEN POSITIONS */}
      <OpenPositions/>
      

     

     

    </main>
  );
}