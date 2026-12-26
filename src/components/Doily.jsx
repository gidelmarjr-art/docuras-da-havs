/* A toalhinha recortada do selo da Hav's, usada como forma da marca. */
const POINTS = 22;

function scallops() {
  const r = 86;
  const step = (Math.PI * 2) / POINTS;
  const bump = r * Math.sin(step / 2) * 1.06;
  let d = '';
  for (let i = 0; i <= POINTS; i += 1) {
    const x = (100 + r * Math.cos(i * step)).toFixed(2);
    const y = (100 + r * Math.sin(i * step)).toFixed(2);
    d += i === 0 ? `M${x} ${y}` : `A${bump.toFixed(2)} ${bump.toFixed(2)} 0 0 1 ${x} ${y}`;
  }
  return `${d}Z`;
}

const PATH = scallops();

export default function Doily({ className = '' }) {
  return (
    <svg className={`doily ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <path d={PATH} fill="currentColor" />
    </svg>
  );
}
