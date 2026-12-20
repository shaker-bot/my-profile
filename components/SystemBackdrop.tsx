/*
  Still scanlines across the whole viewport — the site's one texture.
  Pure CSS, decorative, no motion.
*/
export default function SystemBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none bg-scan"
    />
  );
}
