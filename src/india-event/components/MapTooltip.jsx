export default function MapTooltip({ event }) {
  if (!event) return null;

  return (
    <g
      className="map-tooltip"
      transform={`translate(0, 0)`}
      pointerEvents="none"
    >
      <rect
        x="0"
        y="0"
        width="150"
        height="75"
        rx="12"
        className="tooltip-background"
      />

      <text
        x="15"
        y="27"
        className="tooltip-city"
      >
        {event.city}
      </text>

      <text
        x="15"
        y="51"
        className="tooltip-count"
      >
        {event.count} EVENTS
      </text>
    </g>
  );
}