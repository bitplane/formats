---
id: kern-cam
name: "Kern CAM"
also_known_as: ["KERN MAPS 200"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Kern & Co."]
first_released: "<=1987"
date_basis: "sourced limit: Laser-Scan's description names a user's guide for the format, printed in June 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["Kern's own guide", "samples", "second reader", "platform"]
---

# Kern CAM

A text format for maps, from the Swiss maker of surveying instruments Kern. Its mapping system MAPS 200 used it. The file is a list of commands that change the pen, the symbol or the style, with lines of coordinates between them.

## How to recognise it

A text file with many lines that begin with `CHANGE TO`. A line `START` stands before the first feature and `QUIT` ends the file. Laser-Scan's converters use the file name `KERNCAM.DAT` when none is given.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [KERNCAM2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/KERNCAM2I/SRC/READ_KERN_MAIN.SRC) (Fortran, VAX/VMS) | reads it into Laser-Scan's own format |
| [I2KERNCAM](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2KERNCAM/SRC/CAM_FEATURE.SRC) (Fortran, VAX/VMS) | writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KERN CAM format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/KERNCAM_FORMAT.RNO) by Laser-Scan, with the manuals of the two converters, [KERNCAM2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/KERNCAM_KERNCAM2I.RNO) and [I2KERNCAM](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/KERNCAM_I2KERNCAM.RNO)
- The description names Kern's own document, "KERN MAPS 200 - User's Guide" (June 1987). It was not found.

## Samples

None recorded yet.

## Original software

KERN MAPS 200, by Kern & Co. in Aarau, Switzerland.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) is the format on the other side of the two converters.

## Technical specification

From Laser-Scan's description and converters.

**Head.** It can be left out. The converter then takes the scale as 1 and the origin as 0.

| Line | Values |
|---|---|
| `CHANGE TO MAP SCALE` | the scale in x and in y, 14 characters each |
| `CHANGE TO MAP ROTATION` | two numbers in radians. The converters write 0 and don't use it when reading |
| `CHANGE TO MAP INDEX` | the next line has x and y of the map's origin |

Then come `START`, the features in any order, and `QUIT`.

**A line.** The parts in brackets can be missing.

```
(CHANGE TO NETWORK)
(CHANGE TO SCALE 1.000000)
CHANGE TO LINETYPE 12 name
CHANGE TO STRAIGHT
(CHANGE TO HOUR 0.00)
CHANGE TO PEN UP
 easting northing height (text)
CHANGE TO PEN DOWN
 easting northing height
 ...
```

The fourth command is `STRAIGHT`, `CURVE`, `CONTOUR` or `ARC`. With `ARC` the points lie on a circle; if the first and the last are the same, it is a full circle. `NETWORK` puts a symbol on every point of the line as well.

**A point.**

```
(CHANGE TO SCALE 1.000000)
CHANGE TO SYMBOL 12 name
(CHANGE TO SYMBOL ROTATION 0.000000)
(CHANGE TO TEXT ROTATION 0.000000)
CHANGE TO OBJECT
(CHANGE TO HOUR 0.00)
 easting northing height (text)
```

`SPOT HEIGHT` can stand in the place of `OBJECT`. Rotations are in radians. In the manual's example the numbers of line types and symbols have up to three digits; the reader takes up to 4 characters for a line type and 6 for a symbol. Names have up to 16 characters.

**Coordinates** have three decimals and count from the zero of the grid, not from the map's origin: the reader takes the origin away. The text after them, up to 16 characters, describes the point or labels a contour.

**Other lines.** Between `CHANGE TO START HATCHING` and `CHANGE TO END HATCHING` stand the lines of a hatching, drawn one by one. `CLIP POINT`, `CLIP LINE`, `GROUP ON`, `GROUP OFF`, `SAME SEGMENT`, `MARKER ROTATION`, `MARKER HEIGHT`, `PEN` and `SQUARE` only matter to Kern's own system. Any other line is a message of 40 characters for the user.

## Open questions and notes

- What `HOUR` means isn't explained.
- The description gives the widths of the fields only as a guide and points to Kern's manual for the exact ones.
- No second reader was found by a web search.

## Sources

- [KERN CAM format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/KERNCAM_FORMAT.RNO)
- [KERNCAM2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/KERNCAM_KERNCAM2I.RNO)
- [I2KERNCAM](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/KERNCAM_I2KERNCAM.RNO)
