import { useState } from "react";

export default function Counter({ initial = 0, step = 1 }) {
  const [count, setCount] = useState(initial);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => c - step);
  const reset = () => setCount(initial);

  return (
    <div style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
      <button aria-label="decrement" onClick={decrement}>
        -
      </button>
      <output aria-live="polite" style={{ minWidth: 32, textAlign: "center" }}>
        {count}
      </output>
      <button aria-label="increment" onClick={increment}>
        +
      </button>
      <button aria-label="reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}
