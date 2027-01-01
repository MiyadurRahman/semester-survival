/**
 * Draws a pixel picture given as rows of letters (one letter per pixel, "." see-through) as sharp SVG squares.
 * @param colours a colour for each letter
 * @param width   how wide to draw it, in screen pixels; the height follows
 */
export default function PixelArt({ rows, colours, width, className = "" }) {
  const columns = rows[0].length;
  return (
    <svg
      width={width}
      height={(width * rows.length) / columns}
      viewBox={`0 0 ${columns} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {rows.flatMap((row, y) =>
        [...row].map((letter, x) =>
          letter === "." ? null : <rect key={`${x},${y}`} x={x} y={y} width="1" height="1" fill={colours[letter]} />,
        ),
      )}
    </svg>
  );
}
