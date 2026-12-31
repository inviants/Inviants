import { useCallback, useEffect, useRef, useState } from "react";
import * as d3 from "d3";

import indiaGeoJSONRaw from "../assets/india.geojson?raw";
import { events } from "../data/events";
import MapMarkers from "./MapMarkers";
import EventDetails from "./EventDetails";

const PHONE = "(max-width: 639px)";

const STATE_BASE =
  "map-state cursor-pointer stroke-[#4A4D47] outline-none transition-colors duration-150";
const STATE_IDLE = "fill-[#262927] hover:fill-[#6B3220]";
const STATE_ACTIVE = "fill-[#9A3512]";

const stateName = (f) =>
  f.properties?.ST_NM ||
  f.properties?.st_nm ||
  f.properties?.NAME_1 ||
  f.properties?.name ||
  "";

// Adjust if your events use a different name field
const eventName = (e, i) =>
  e.city || e.name || e.location || e.title || `Location ${i + 1}`;

const MOTION_CSS = `
@keyframes mapIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes riseIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes slideIn { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: none; } }
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes glow { 0%, 100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.15); } }
.im .map-state, .im .map-outline, .im .map-markers, .im .rise { opacity: 0; }
.im.live .map-state { animation: mapIn .6s ease both; }
.im.live .map-outline { animation: mapIn 1s .5s ease both; }
.im.live .map-markers { animation: mapIn .6s 1.2s ease both; }
.im.live .rise { animation: riseIn .6s ease both; }
.im.live .bar { animation: grow .9s .4s cubic-bezier(.2,.8,.2,1) both; }
.im .panel { animation: slideIn .35s ease both; }
.im .glow { animation: glow 7s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .im * { animation: none !important; }
  .im .map-state, .im .map-outline, .im .map-markers, .im .rise { opacity: 1 !important; }
}
`;

function CountUp({ value, start }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame;
    const began = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - began) / 1200);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, start]);
  return shown;
}

export default function IndiaMap() {
  const svgRef = useRef(null);
  const statesRef = useRef(null);
  const markersRef = useRef(null);
  const boxRef = useRef(null);
  const zoomRef = useRef(null);
  const asideRef = useRef(null);
  const sectionRef = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const [isPhone, setIsPhone] = useState(() => window.matchMedia(PHONE).matches);
  // A taller canvas on phones so India fills the screen width
  const WIDTH = isPhone ? 700 : 1000;
  const HEIGHT = isPhone ? 760 : 700;

  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const update = () => setIsPhone(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const [selected, setSelected] = useState(null);
  const [projection, setProjection] = useState(null);
  const [mapError, setMapError] = useState("");
  const [tooltip, setTooltip] = useState(null);
  const [scale, setScale] = useState(1);
  const [query, setQuery] = useState("");

  const totalEvents = events.reduce((sum, e) => sum + (e.count || 0), 0);

  const maxCount = Math.max(1, ...events.map((e) => e.count || 0));

  const visible = events
    .map((e, i) => ({ event: e, name: eventName(e, i) }))
    .filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (b.event.count || 0) - (a.event.count || 0));

  const run = (duration = 250) =>
    d3.select(svgRef.current).transition().duration(duration);

  const zoomBy = (k) => zoomRef.current && run().call(zoomRef.current.scaleBy, k);

  const resetMap = useCallback(() => {
    if (!zoomRef.current) return;
    d3.select(svgRef.current)
      .transition()
      .duration(400)
      .call(zoomRef.current.transform, d3.zoomIdentity);
    d3.select(statesRef.current)
      .selectAll("path.map-state")
      .attr("class", `${STATE_BASE} ${STATE_IDLE}`);
    setSelected(null);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && resetMap();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resetMap]);

  useEffect(() => {
    try {
      const geo = JSON.parse(indiaGeoJSONRaw);
      if (!geo?.features?.length) throw new Error("Invalid India GeoJSON data.");

      const svg = d3.select(svgRef.current);
      const layer = d3.select(statesRef.current);
      const proj = d3.geoMercator().fitExtent(
        [[30, 60], [WIDTH - 30, HEIGHT - 20]],
        geo
      );
      const path = d3.geoPath(proj);

      const zoom = d3
        .zoom()
        .scaleExtent([1, 8])
        .translateExtent([[0, 0], [WIDTH, HEIGHT]])
        .on("zoom", ({ transform }) => {
          layer.attr("transform", transform);
          d3.select(markersRef.current).attr("transform", transform);
          setScale(transform.k);
          setTooltip(null);
        });

      const showTooltip = (event, f) => {
        const box = boxRef.current.getBoundingClientRect();
        setTooltip({
          name: stateName(f),
          x: event.clientX - box.left,
          y: event.clientY - box.top,
        });
      };

      // Drawn beneath the states: their fills hide the inner lines,
      // so only the country's outer edge stays dark
      layer
        .selectAll("path.map-outline")
        .data(geo.features)
        .join("path")
        .attr("class", "map-outline pointer-events-none fill-none stroke-[#F0EEE3]")
        .attr("d", path)
        .attr("stroke-width", 4)
        .attr("stroke-linejoin", "round")
        .attr("vector-effect", "non-scaling-stroke");

      layer
        .selectAll("path.map-state")
        .data(geo.features)
        .join("path")
        .attr("class", `${STATE_BASE} ${STATE_IDLE}`)
        .attr("d", path)
        .attr("vector-effect", "non-scaling-stroke")
        .style("animation-delay", (f) => `${Math.max(0, path.centroid(f)[1] || 0) * 1.3}ms`)
        .on("mousemove", showTooltip)
        .on("mouseleave", () => setTooltip(null))
        .on("click", function (_, f) {
          layer.selectAll("path.map-state").attr("class", `${STATE_BASE} ${STATE_IDLE}`);
          d3.select(this).attr("class", `${STATE_BASE} ${STATE_ACTIVE}`);

          const [[x0, y0], [x1, y1]] = path.bounds(f);
          const k = Math.min(6, 0.8 / Math.max((x1 - x0) / WIDTH, (y1 - y0) / HEIGHT));
          svg
            .transition()
            .duration(600)
            .call(
              zoom.transform,
              d3.zoomIdentity
                .translate(WIDTH / 2, HEIGHT / 2)
                .scale(Math.max(1, k))
                .translate(-(x0 + x1) / 2, -(y0 + y1) / 2)
            );
        });

      zoomRef.current = zoom;
      svg.call(zoom).on("dblclick.zoom", null);
      svg.call(zoom.transform, d3.zoomIdentity);
      setProjection(() => proj);

      return () => {
        svg.interrupt();
        svg.on(".zoom", null);
        layer.selectAll("*").remove();
      };
    } catch (error) {
      console.error("India map error:", error);
      setMapError("Unable to load India map data. Please refresh the page.");
    }
  }, [WIDTH, HEIGHT]);

  // On stacked layouts, bring the chosen event's details into view
  useEffect(() => {
    if (selected && window.matchMedia("(max-width: 1023px)").matches) {
      asideRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selected]);

  if (mapError) {
    return (
      <p role="alert" className="m-8 bg-red-950 p-6 text-red-200">
        {mapError}
      </p>
    );
  }

  const controlClass =
    "h-11 min-w-11 px-3 sm:h-9 sm:min-w-9 text-sm font-medium text-[#F0EEE3] hover:bg-[#262927] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F0440A] disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <>
      {/* 100vw includes the scrollbar, so clip the few extra pixels */}
      <style>{MOTION_CSS}</style>
      <style>{"html, body { overflow-x: clip; } html { scrollbar-width: none; } html::-webkit-scrollbar { display: none; }"}</style>
      <section
        ref={sectionRef}
        className={`im ${live ? "live" : ""} ml-[calc(50%-50vw)] flex min-h-screen w-screen flex-col bg-[#161817] px-4 py-8 text-[#F0EEE3] sm:px-6 lg:h-screen lg:min-h-[640px] lg:px-10 lg:py-6`}
      >
        <div className="flex w-full flex-1 flex-col lg:min-h-0">
          <header className="mb-5 flex flex-wrap border-b border-[#33352F] pb-4 items-end justify-between gap-4">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#A5A398]">
                <span className="h-2.5 w-2.5 animate-pulse bg-[#F0440A]" aria-hidden="true" />
                Discover events
              </p>
              <h2 className="text-4xl font-semibold tracking-tighter sm:text-6xl">
                Explore <span className="text-[#F0440A]">India.</span>
              </h2>
              <p className="mt-2 text-[#A5A398]">
                Find INVIANTS events and communities across the country.
              </p>
            </div>
            <dl className="flex gap-8">
              {[
                ["Active locations", events.length],
                ["Total events", totalEvents],
              ].map(([label, value]) => (
                <div key={label} className="rise flex flex-col-reverse">
                  <dt className="text-sm text-[#A5A398]">{label}</dt>
                  <dd className="text-3xl font-semibold tabular-nums text-[#F0440A]">
                  <CountUp value={value} start={live} />
                  </dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="grid gap-6 lg:min-h-0 lg:flex-1 lg:grid-rows-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26rem]">
            <div
              ref={boxRef}
              className="relative min-w-0 self-start overflow-hidden lg:flex lg:min-h-0 lg:flex-col lg:self-stretch border border-[#33352F] bg-[#161817]"
            >
            <div
              aria-hidden="true"
              className="glow pointer-events-none absolute left-1/4 top-1/4 h-1/2 w-1/2 bg-[radial-gradient(closest-side,rgba(240,68,10,0.16),transparent)]"
            />
            <div className="absolute right-3 top-3 z-10 flex divide-x divide-[#33352F] overflow-hidden border border-[#33352F] bg-[#161817]">
                <button type="button" className={controlClass} onClick={() => zoomBy(1 / 1.4)} disabled={scale <= 1} aria-label="Zoom out">
                  −
                </button>
                <button type="button" className={`${controlClass} tabular-nums`} onClick={resetMap} aria-label="Reset map">
                  {Math.round(scale * 100)}%
                </button>
                <button type="button" className={controlClass} onClick={() => zoomBy(1.4)} disabled={scale >= 8} aria-label="Zoom in">
                  +
                </button>
              </div>

              <svg
                ref={svgRef}
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                className="relative block h-auto max-h-[80vh] w-full lg:max-h-none lg:min-h-0 lg:flex-1 cursor-grab touch-none active:cursor-grabbing"
                role="group"
                aria-label="Interactive map of India showing INVIANTS events"
              >
                <g ref={statesRef} />
                <g ref={markersRef} className="map-markers">
                  {projection && (
                    <MapMarkers
                      events={events}
                      projection={projection}
                      onSelect={setSelected}
                      selected={selected}
                    />
                  )}
                </g>
              </svg>

              {tooltip?.name && (
                <div
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap bg-[#F0EEE3] px-2.5 py-1 text-xs font-medium text-[#161817]"
                  style={{ left: tooltip.x, top: tooltip.y - 10 }}
                >
                  {tooltip.name}
                </div>
              )}

              <p className="border-t border-[#33352F] px-4 py-3 text-sm text-[#A5A398]">
                Select a state to zoom in, or a marker to see its events.
              </p>
            </div>

            <aside ref={asideRef} className="min-w-0 lg:min-h-0 lg:overflow-y-auto border border-[#33352F] bg-[#161817] p-5">
            {selected ? (
              <div key={eventName(selected, events.indexOf(selected))} className="panel">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="mb-4 text-sm font-medium text-[#F0440A] hover:underline"
                  >
                    Back to all locations
                  </button>
                  <EventDetails event={selected} onClose={() => setSelected(null)} />
              </div>
            ) : (
                <>
                  <label htmlFor="location-search" className="text-lg font-semibold">
                    Find your city
                  </label>
                  <input
                    id="location-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search locations"
                    className="mt-3 w-full border border-[#33352F] bg-[#161817] px-3 py-2 text-base sm:text-sm placeholder:text-[#85837B] focus:border-[#F0440A] focus:outline-none focus:ring-2 focus:ring-[#F0440A]/25"
                  />
                  <ul className="mt-3 divide-y divide-[#33352F]">
                    {visible.map(({ event, name }, i) => (
                    <li key={name} className="rise" style={{ animationDelay: `${300 + i * 70}ms` }}>
                        <button
                          type="button"
                          onClick={() => setSelected(event)}
                          className="group relative flex w-full items-center justify-between gap-3 px-2 py-4 text-left transition-colors hover:bg-[#262927] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F0440A]"
                        >
                          <span className="font-medium transition-transform duration-200 group-hover:translate-x-2">{name}</span>
                          <span className="text-sm tabular-nums text-[#A5A398]">
                            {event.count || 0} {event.count === 1 ? "event" : "events"}
                        </span>
                        <span
                          aria-hidden="true"
                          className="bar absolute bottom-1 left-2 h-0.5 origin-left bg-[#F0440A]"
                          style={{ width: `calc(${((event.count || 0) / maxCount) * 100}% - 1rem)` }}
                        />
                      </button>
                      </li>
                    ))}
                  </ul>
                  {visible.length === 0 && (
                    <p className="py-6 text-sm text-[#A5A398]">
                      No location matches “{query}”. Try another city name.
                    </p>
                  )}
                </>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}