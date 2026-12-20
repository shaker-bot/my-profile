/*
  Fixed page light: one cool light from the upper left, one warm light
  from the upper right, and a little grain so the dark never bands.
  Pure CSS, decorative only.
*/
export default function SystemBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      <div className="backdrop-light" />
      <div className="backdrop-grain" />
    </div>
  );
}
