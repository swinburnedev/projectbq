import { MARATHON_KM } from "@/lib/progress";
import { cn } from "@/lib/utils";

/** Approximate Boston course profile: [km, metres above sea level]. */
const PROFILE = [
  [0, 149], [1.6, 110], [3.2, 98], [5, 85], [6.4, 60], [10, 55], [13, 54], [16, 50], [19, 46],
  [21.1, 43], [23, 52], [25, 30], [26, 18], [28, 42], [30, 36], [31, 46], [32.3, 44], [33.5, 72],
  [35, 48], [37, 34], [39, 16], [42.2, 4],
];
const FINISH = PROFILE[PROFILE.length - 1];

export function elevation(km: number): number {
  const i = Math.max(1, PROFILE.findIndex(([at]) => at >= km));
  const [k0, m0] = PROFILE[i - 1];
  const [k1, m1] = PROFILE[i];
  const t = (km - k0) / (k1 - k0);
  return m0 + (m1 - m0) * t * t * (3 - 2 * t);
}

function hill(width: number, height: number, y: number, amplitude: number, waves: number, phase: number) {
  let path = `M0 ${height}`;
  for (let x = 0; x <= width + 10; x += 10) {
    const a = (x / width) * waves;
    const rise = amplitude * (Math.sin(a + phase) + 0.4 * Math.sin(a * 2.3 + phase));
    path += `L${x} ${(y - rise).toFixed(1)}`;
  }
  return `${path}L${width} ${height}Z`;
}

/** [x, width, height] of each building, left to right. */
const TOWERS = [[0, 26, 52], [30, 22, 78], [56, 34, 150], [96, 24, 66], [124, 30, 172], [158, 28, 88], [190, 24, 56]];

type Flag = { km: number; label: string };
type Props = { km: number; flag?: Flag };

function Scene({ km, flag, width, height, className }: Props & { width: number; height: number; className: string }) {
  const small = width < 700;
  const left = small ? 18 : width * 0.05;
  const right = width - (small ? 30 : width * 0.09);
  const x = (at: number) => left + (at / 42.2) * (right - left);
  const y = (metres: number) => height - 34 - (metres / 149) * height * 0.36;

  let road = `M0 ${y(149)}`;
  for (let at = 0; at <= 42.2; at += 0.2) road += `L${x(at).toFixed(1)} ${y(elevation(at)).toFixed(1)}`;
  road += `L${width} ${y(FINISH[1])}`;

  const scale = small ? 0.62 : 1;
  const cityX = right - (small ? 62 : 120);
  const names: [number, string][] = small
    ? [[21.1, "Halfway"], [33.5, "Heartbreak Hill"]]
    : [[10, "Framingham"], [21.1, "Wellesley, halfway"], [33.5, "Heartbreak Hill"]];
  const label = small ? 13 : 15;
  const flagAt = flag && { x: x(flag.km), y: y(elevation(flag.km)) };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("-mb-px block w-full font-semibold", className)}
      role="img"
      aria-label={`Boston Marathon course profile with the runner ${km.toFixed(1)} km in`}
    >
      <circle cx={width * 0.62} cy={height * 0.2} r={small ? 24 : 38} fill="var(--sun)" />
      <path d={hill(width, height, height * 0.5, 18, 7, 1)} fill="var(--hill-far)" />
      <g transform={`translate(${cityX} ${y(FINISH[1]) + 3}) scale(${scale})`}>
        {TOWERS.map(([tx, tw, th]) => (
          <g key={tx} transform={`translate(${tx} ${-th})`}>
            <rect width={tw} height={th} fill="var(--tower)" />
            <rect width={tw * 0.35} height={th} fill="var(--tower-lit)" />
          </g>
        ))}
        <path d="M71-150V-178" stroke="var(--tower)" strokeWidth="3" />
        <path d="M56-140H90V-135H56Z M124-172L154-164V-172Z" fill="var(--sky-bottom)" />
      </g>
      <path d={hill(width, height, height * 0.68, 16, 9, 3.4)} fill="var(--hill-near)" opacity="0.9" />
      <path d={`${road}V${height}H0Z`} fill="var(--ground)" />
      <path d={road} fill="none" stroke="var(--ground-deep)" strokeWidth="11" />
      <path d={road} fill="none" stroke="var(--highlight)" strokeWidth="2.5" strokeDasharray="14 9" />

      <g transform={`translate(${x(42.2)} ${y(FINISH[1])})`}>
        <path d={`M-1 2V-46M${small ? 22 : 34} 2V-46`} stroke="var(--foreground)" strokeWidth="3" />
        <rect x="-5" y="-56" width={small ? 32 : 44} height="16" fill="var(--highlight)" />
        <text x={small ? 11 : 17} y="-44" textAnchor="middle" fontSize={small ? 11 : 13} fill="var(--highlight-foreground)">
          Finish
        </text>
      </g>

      <text x={x(0)} y={height - 9} fontSize={label} fill="#fff">
        Hopkinton
      </text>
      {names.map(([at, name]) => (
        <text key={name} x={x(at)} y={height - 9} textAnchor="middle" fontSize={label} fill="#fff">
          {name}
        </text>
      ))}

      {flag && flagAt && (
        <g transform={`translate(${flagAt.x} ${flagAt.y})`}>
          <path d="M0-5V-62" stroke="var(--foreground)" strokeWidth="3" />
          <path d="M0-62l22 8-22 8Z" fill="var(--highlight)" />
          <text y="-72" textAnchor="middle" fontSize={label} fill="var(--foreground)">
            {flag.label}
          </text>
        </g>
      )}

      <g
        transform={`translate(${x(Math.min(km, MARATHON_KM))} ${y(elevation(km)) - 5})`}
        fill="none"
        stroke="var(--foreground)"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1-24L9-14L4-1M1-24L-6-14L-16-15" strokeWidth="5" />
        <path d="M4-41L-6-33L-12-39M4-41L12-32L19-37" strokeWidth="4" />
        <path d="M4-42L1-26" stroke="var(--highlight)" strokeWidth="10" />
        <circle cx="8" cy="-54" r="6.5" fill="var(--foreground)" stroke="none" />
      </g>
    </svg>
  );
}

/** Drawn for three widths so the labels stay readable without any client code. */
export function Course(props: Props) {
  return (
    <>
      <Scene {...props} width={400} height={270} className="sm:hidden" />
      <Scene {...props} width={840} height={300} className="max-sm:hidden lg:hidden" />
      <Scene {...props} width={1280} height={330} className="max-lg:hidden" />
    </>
  );
}
