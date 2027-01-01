import { iconFor } from "../game/itemIcons.js";
import PixelArt from "./PixelArt.jsx";

/** A shop item's pixel icon. `size` is in screen pixels; each icon pixel becomes a sharp square. */
export default function ItemIcon({ id, colour, size = 36 }) {
  const { rows, colours } = iconFor(id, colour);
  return <PixelArt rows={rows} colours={colours} width={size} />;
}
