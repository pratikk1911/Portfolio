import React from "react";

/** A spider that lowers itself as the page scrolls. Purely decorative. */
export default function SpiderThread() {
  return <div className="thread" aria-hidden="true">
    <div className="thread__line">
      <svg viewBox="0 0 60 64" width="46" height="49">
        <g className="thread__legs">
          <path d="M26 30Q12 26 8 8M26 33Q8 32 3 22M26 36Q9 40 5 54M27 39Q16 46 16 62"/>
          <path d="M34 30Q48 26 52 8M34 33Q52 32 57 22M34 36Q51 40 55 54M33 39Q44 46 44 62"/>
        </g>
        <ellipse cx="30" cy="22" rx="9.5" ry="12.5"/><circle cx="30" cy="39" r="7"/>
      </svg>
    </div>
  </div>;
}
