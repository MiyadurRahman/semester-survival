import { ICON_SIZE, pixelsOf } from "../game/itemIcons.js";

/** A shop item's pixel icon. `size` is in screen pixels; each icon pixel becomes a sharp square. */
export default function ItemIcon({ id, colour, size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${ICON_SIZE} ${ICON_SIZE}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      {pixelsOf(id, colour).map(({ x, y, colour: fill }) => (
        <rect key={`${x},${y}`} x={x} y={y} width="1" height="1" fill={fill} />
      ))}
    </svg>
  );
}
