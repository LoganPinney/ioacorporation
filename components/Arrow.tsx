export function Arrow({ direction = "right" }: { direction?: "right" | "up-right" | "down" | "up" }) {
  const angle = { right: 0, "up-right": -45, down: 90, up: -90 }[direction];
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 12h19m-8-8 8 8-8 8" transform={`rotate(${angle} 12 12)`} />
    </svg>
  );
}
