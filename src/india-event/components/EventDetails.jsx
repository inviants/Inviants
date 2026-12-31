import { MapPin, CalendarDays, X } from "lucide-react";

export default function EventDetails({
  event,
  onClose,
}) {
  if (!event) return null;

  return (
    <div className="event-details">

      <div className="event-details-header">
        <div>
          <span className="event-label">
            SELECTED LOCATION
          </span>

          <h3>{event.city}</h3>

          <p>
            <MapPin size={14} />
            {event.state}
          </p>
        </div>

        <button onClick={onClose} aria-label="Close details">
          <X size={18} />
        </button>
      </div>

      <div className="event-count">
        <strong>{event.count}</strong>
        <span>Total Events</span>
      </div>

      <div className="event-list">

        <h4>Events in {event.city}</h4>

        {event.events.map((item) => (
          <div className="event-item" key={item.id}>

            <div className="event-item-icon">
              <CalendarDays size={18} />
            </div>

            <div className="event-item-content">
              <h5>{item.name}</h5>

              <span>
                {item.type} · {item.date}
              </span>
            </div>

            <span className="event-status">
              {item.status}
            </span>

          </div>
        ))}

      </div>
    </div>
  );
}