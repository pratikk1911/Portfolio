import React from "react";

const far = [90, 150, 120, 205, 135, 178, 98, 160, 228, 140, 112, 190, 150, 215, 105, 170, 130, 200];
const near = [70, 118, 92, 60, 140, 84, 110, 66, 128, 96, 74, 134, 88, 62, 120, 80];

function Block({ heights, className, windows }) {
  const width = 1440 / heights.length;
  return <g className={className}>
    {heights.map((height, i) => {
      const x = i * width;
      const y = 260 - height;
      return <g key={i}>
        <path d={`M${x - 1} 260V${y}H${x + width + 1}V260Z`}/>
        {i % 3 === 1 && <path d={`M${x + width * 0.3} ${y}v-16h${width * 0.4}v16ZM${x + width * 0.48} ${y - 16}v-26h3v26Z`}/>}
        {windows && Array.from({ length: Math.floor((height - 22) / 20) * 4 }, (_, n) => (i * 7 + n * 5) % 9 < 3 && <rect
          key={n}
          className="skyline__window"
          x={x + 13 + (n % 4) * ((width - 26) / 4) + 3}
          y={y + 14 + Math.floor(n / 4) * 20}
          width="8"
          height="10"
        />)}
      </g>;
    })}
  </g>;
}

/** The near row of buildings is the colour of the next section, so the city turns into the page. */
export default function Skyline() {
  return <svg className="skyline" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <Block heights={far} className="skyline__far"/>
    <Block heights={near} className="skyline__near" windows/>
  </svg>;
}
