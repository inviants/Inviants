import { Plus, Minus, RotateCcw } from "lucide-react";

export default function MapControls({
  onZoomIn,
  onZoomOut,
  onReset,
}) {
  return (
    <div className="map-controls">
      <button onClick={onZoomIn} aria-label="Zoom in">
        <Plus size={16} />
      </button>

      <button onClick={onZoomOut} aria-label="Zoom out">
        <Minus size={16} />
      </button>

      <button
        onClick={onReset}
        className="reset-button"
        aria-label="Reset map"
      >
        <RotateCcw size={14} />
        <span>RESET</span>
      </button>
    </div>
  );
}