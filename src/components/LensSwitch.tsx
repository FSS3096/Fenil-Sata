import { useLens } from "../lens/lensContext";
import { lenses, lensOrder } from "../lens/lenses";

/** Reorders the portfolio for the role being hired. The facts stay the same. */
export function LensSwitch() {
  const { lens, setLens } = useLens();

  return (
    <div className="lens-switch" role="group" aria-label="Order this portfolio for a role">
      <span className="lens-label">
        <span className="lens-label-long">Same work, ordered for</span>
        <span className="lens-label-short">Ordered for</span>
      </span>
      <div className="lens-options">
        {lensOrder.map((id) => (
          <button
            key={id}
            type="button"
            className="lens-chip"
            aria-pressed={lens.id === id}
            onClick={() => setLens(id)}
          >
            {lenses[id].label}
          </button>
        ))}
      </div>
    </div>
  );
}
