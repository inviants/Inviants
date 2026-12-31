export default function MapMarkers({
  events,
  projection,
  onSelect,
  selected,
}) {
  return (
    <>
      {events.map((event) => {
        const position = projection([
          event.longitude,
          event.latitude,
        ]);

        if (!position) return null;

        const isSelected = selected?.id === event.id;

        return (
          <g
            key={event.id}
            transform={`translate(${position[0]}, ${position[1]})`}
            className="event-marker"
            onClick={() => onSelect(event)}
            role="button"
            tabIndex={0}
            aria-label={`${event.city}, ${event.count} events`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(event);
              }
            }}
          >
            <circle
              r={isSelected ? 13 : 10}
              className="marker-pulse"
            />

            <circle
              r={isSelected ? 6 : 5}
              className="marker-outer"
            />

            <circle
              r="2.5"
              className="marker-inner"
            />
          </g>
        );
      })}
    </>
  );
}