/** Original engraving-style line art. Interpretations, not architectural records. */

const stroke = { fill: "none", stroke: "#343D2C", strokeWidth: 1, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const gold = { ...stroke, stroke: "#AC8952" };

export function AhmedabadArt({ className = "" }: { className?: string }) {
  const jali: React.ReactNode[] = [];
  for (let y = 66; y <= 96; y += 6) for (let x = 44; x <= 76; x += 6) jali.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={0.9} fill="#AC8952" />);
  return (
    <svg viewBox="0 0 120 140" className={className} role="img" aria-label="Line drawing of a carved jharokha balcony window">
      <g {...stroke}>
        <path d="M60 10V3" />
        <circle cx="60" cy="12" r="2" />
        <path d="M16 40Q60 4 104 40" />
        <path d="M10 40H110M14 46H106" />
        <path d="M22 46V102M98 46V102" />
        <path d="M34 102V70C34 62 38 58 42 57C42 51 48 47 53 48C55 43 65 43 67 48C72 47 78 51 78 57C82 58 86 62 86 70V102" />
        <path d="M12 102H108M16 110H104" />
        <path d="M24 102v8M34 102v8M44 102v8M54 102v8M66 102v8M76 102v8M86 102v8M96 102v8" strokeWidth="0.7" />
        <path d="M22 110q0 14 12 18M98 110q0 14-12 18M44 110q3 9 9 11M76 110q-3 9-9 11" />
        <path d="M60 110v12" />
      </g>
      <g {...gold}><circle cx="60" cy="125" r="2.2" /></g>
      {jali}
    </svg>
  );
}

export function MumbaiArt({ className = "" }: { className?: string }) {
  const turret = (x: number) =>
    `M${x} 48V32H${x + 10}V48M${x - 1} 32H${x + 11}M${x} 32Q${x + 5} 18 ${x + 10} 32M${x + 5} 23V17`;
  return (
    <svg viewBox="0 0 160 140" className={className} role="img" aria-label="Line drawing of a grand seaside arch gateway">
      <g {...stroke}>
        <path d={turret(30) + turret(56) + turret(94) + turret(120)} />
        <path d="M66 48V40H94V48M70 40q10-7 20 0" />
        <path d="M26 54H134M28 48H132" />
        <path d="M30 122V54M130 122V54" />
        <path d="M62 122V80C62 66 72 58 80 52C88 58 98 66 98 80V122" />
        <path d="M38 122V98C38 92 42 88 46 86C50 88 54 92 54 98V122M106 122V98C106 92 110 88 114 86C118 88 122 92 122 98V122" />
        <path d="M40 78V70C40 67 43 64 46 63C49 64 52 67 52 70V78M108 78V70C108 67 111 64 114 63C117 64 120 67 120 70V78" />
        <path d="M14 122H146M8 128H152" />
      </g>
      <g {...gold} strokeWidth="0.8">
        <path d="M14 135q6-3 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0" />
      </g>
    </svg>
  );
}

export function VadodaraArt({ className = "" }: { className?: string }) {
  const arcade = [26, 45, 64, 83, 102, 121, 140]
    .map((x) => `M${x} 122V106C${x} 101 ${x + 3} 98 ${x + 6} 97C${x + 9} 98 ${x + 12} 101 ${x + 12} 106V122`)
    .join("");
  const upper = [30, 52, 74, 96, 140]
    .map((x) => `M${x} 92V84C${x} 81 ${x + 2} 79 ${x + 4} 78C${x + 6} 79 ${x + 8} 81 ${x + 8} 84V92`)
    .join("");
  const chhatri = (x: number) =>
    `M${x} 64V56H${x + 12}V64M${x - 1} 56C${x} 48 ${x + 3} 45 ${x + 6} 43C${x + 9} 45 ${x + 12} 48 ${x + 13} 56M${x + 6} 43V38`;
  return (
    <svg viewBox="0 0 180 140" className={className} role="img" aria-label="Line drawing of a domed royal palace">
      <g {...stroke}>
        <path d="M72 64V54H108V64" />
        <path d="M70 54C70 34 82 26 90 22C98 26 110 34 110 54" />
        <path d="M90 22V13" />
        <path d={chhatri(26) + chhatri(148)} />
        <path d="M124 64V30H136V64M122 30H138M124 30C124 22 128 18 130 16C132 18 136 22 136 30M130 16V9" />
        <circle cx="130" cy="41" r="3" />
        <path d="M16 70H164M18 64H162" />
        <path d="M20 122V70M160 122V70" />
        <path d={upper} strokeWidth="0.85" />
        <path d={arcade} />
        <path d="M10 122H170M6 128H174" />
      </g>
      <g {...gold}>
        <circle cx="90" cy="11" r="2" />
      </g>
    </svg>
  );
}
