---
id: escape-from-hell-images
name: "Escape from Hell image sets"
also_known_as: ["IMAGESET"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Electronic Arts"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Escape from Hell image sets

The picture files of the role-playing game Escape from Hell (1990). Each file, named `imageset.` with a number, is a packed list of pictures in 16 colours: tiles, portraits and frames of animations.

## How to recognise it

The first 16-bit number is the size of the packed data that follow, so it is the size of the file less 2. After unpacking, the file starts with the two sizes of the first picture. The name is the best sign.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`files.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/efh/files.cpp) for the list, [`utils.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/efh/utils.cpp) for the packing and [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/efh/graphics.cpp) for the pixels and the palette
- One search for another description found none.

## Samples

None recorded yet.

## Original software

Escape from Hell (also Richard & Alan's Escape from Hell), DOS, 1990.

## Related formats

None known.

## Technical specification

All numbers are 16 bits, little-endian.

**Packing.** The file starts with a 16-bit size, the number of packed bytes that follow. In the data after it, the byte 0xC3 is special: if 0 follows, it stands for itself; otherwise the next byte is a count and the one after it the byte to repeat. All other bytes are copied.

**After unpacking** the pictures follow one another, and a 0 where the next one would start, or the end of the data, ends the list:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height |
| 2 | 2 | bytes a row, half the width |
| 4 | height × bytes a row | pixels, 4 bits each, high half first |

Colour 10 is clear. ScummVM uses the usual 16 colours of the EGA, with the clear one in the place of light green.

## Open questions and notes

- ScummVM names the first number the width in one place and the height in another. The drawing routine, followed here, takes it as the height.
- ScummVM's authors note that they don't know whether the palette is exact.

## Sources

- <https://wiki.scummvm.org/index.php/Escape_From_Hell>
- [`files.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/efh/files.cpp)
- [`utils.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/efh/utils.cpp)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/efh/graphics.cpp)
