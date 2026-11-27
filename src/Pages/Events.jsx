import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import EventsHero from "../components/Events/EventsHero";
import FeaturedEvent from "../components/Events/FeaturedEvent";
import UpcomingEvents from "../components/Events/UpcomingEvents";
import PastEvents from "../components/Events/PastEvents";


export default function Events() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#191919]">
       

      {/* Hero */}
      <EventsHero />

      {/* Events Sections */}
      <FeaturedEvent />

      <UpcomingEvents />

      <PastEvents />

    </main>
  );
}