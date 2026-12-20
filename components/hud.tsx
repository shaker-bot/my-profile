/*
  Small presentational primitives. The dark premium design drops the
  old HUD chrome, so Corners and RegMark render nothing; they stay
  exported so pages that still import them keep working.
*/

export function Corners() {
  return null;
}

export function RegMark(_props: { className?: string }) {
  return null;
}

/** A quiet sage dot, used to mark something as current. */
export function StatusDot({ live = true }: { live?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-1.5 w-1.5 rounded-full"
      style={{ background: live ? "var(--online)" : "var(--muted-2)" }}
    />
  );
}
