/** Vertex mark (blue agency variant). Swap the polygons for the original brand SVG. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <polygon points="18,16 38,16 58,60 47,74" fill="#E5E7EB" />
      <polygon points="41,82 50,64 58,72 50,88" fill="#E5E7EB" />
      <polygon points="52,62 78,26 88,12 84,30 62,68" fill="#3B82F6" />
      <polygon points="78,26 88,12 70,18" fill="#60A5FA" />
      <polygon points="52,62 62,68 58,76 48,72" fill="#1D4ED8" />
    </svg>
  );
}
