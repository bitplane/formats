---
id: quest-for-glory-5-img
name: "Quest for Glory V room background"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["img", "nod", "zzz"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Yosemite Entertainment"]
first_released: "1998"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Quest_for_Glory_V:_Dragon_Fire)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "documentation"]
---

# Quest for Glory V room background

Background of a room in the game Quest for Glory V: Dragon Fire, in three files. The `.IMG` file has the pixels of a wide panorama, the `.NOD` file its palette, and the `.ZZZ` file the distance of each point, so that figures can walk behind things. The game shows the picture as if it were painted on the inside of a cylinder.

## How to recognise it

- `.NOD` starts with the letters `QFG5`, followed by the length of the file in four bytes.
- `.IMG` has no signature. Its first 32 bytes and the next 32 hold the same four numbers, first with the high byte first, then with the low byte first.
- `.ZZZ` has no header at all.

## Versions and variants

The files of the demo differ from the full game. There the value 85 has to be taken from each pixel of the `.IMG` file. The reader tells them apart by the byte at offset 6 of the `.NOD` file, which it takes to be 0 in the demo and 4 in the full game.

## What opens it

| Program | What it does |
|---|---|
| [QFG5Extractor](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/README.md) (C#) | Turns an `.IMG` file with its `.NOD` file into a BMP and back. |
| [jragonfire](https://github.com/sje-mse/jragonfire/blob/88e5814f1d22368e4d92d2bf203e630df4589bb8/scripts/rippanoramas.py) (Python) | turns the backgrounds into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [re-notes.MD](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/re-notes.MD) in the same repository sums up the posts on codecs.multimedia.cx, a second source for the format, and lists all sixteen kinds of files of the game.
- [PanoConverter.cs](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/src/Resources/Panorama/PanoConverter.cs) is the reader and writer.

## Samples

None recorded yet.

## Original software

Quest for Glory V: Dragon Fire. At the Internet Archive: [the two CDs](https://archive.org/details/quest-for-glory-v-sierra-1998) and [the demo](https://archive.org/details/QuestForGloryVDragonFireDemo), both of 1998. They were not opened for this page.

## Related formats

- [Quest for Glory V GRA sprite](../q/quest-for-glory-5-gra.md) is the sprite format of the same game.
- [Sierra SCI picture](../s/sierra-sci-picture.md) was used for the backgrounds of earlier games of the series.

## Technical specification

**`.NOD`.** The palette starts at offset 168 and has 256 entries of four bytes: red, green, blue and one unused byte.

**`.IMG` header, 64 bytes**

| Offset | Type | Meaning |
|---|---|---|
| 0 | 32 bits, high byte first | Length of a stored line, which is the height of the picture |
| 4 | 32 bits, high byte first | Number of stored lines, which is the width of the picture |
| 8 | 64-bit float, high byte first | Seems to be the angle at which the panorama starts |
| 16 | 64-bit float, high byte first | Seems to be the angle at which it ends |
| 32 | | The same four numbers again, low byte first |

**Pixels.** From offset 64 the pixels follow in packed form, one byte each. A stored line is a column of the picture, from the top down. The first line is the column at the right edge, the last one the column at the left edge.

Each step of the packing starts with a signed byte n:

| n | Meaning |
|---|---|
| 1 to 127 | The next byte is repeated n times |
| −1 to −128 | The next −n bytes are pixels as they are |
| 0 | End of the line |

The notes say that the stored height is twice the useful height and that the lower half isn't used.

**`.ZZZ`.** The distances are packed in the same way and have the same size as the picture; 0 is near and 255 is far. The size has to be taken from the `.IMG` file. The notes describe them as lines "from the right edge" and mirrored against the background, without giving more detail.

## Open questions and notes

- The reader simply skips the zero bytes and counts pixels. That gives the right picture only when each line is stored in full. Its writer leaves the zero bytes out altogether, so its files may not work with a reader that needs them.
- The byte at offset 6 of the `.NOD` file lies inside the field that the notes call the length of the file. It may be the third byte of that length and not a version number.
- Room 900, the map, has a normal [BMP](../b/bmp.md) file as background, according to the notes.
- Still to find: exact meaning of the two floats
- Still to find: the original posts on codecs.multimedia.cx, which didn't answer
- Still to find: first half of the NOD header

## Sources

- [jragonfire, `rippanoramas.py`](https://github.com/sje-mse/jragonfire/blob/88e5814f1d22368e4d92d2bf203e630df4589bb8/scripts/rippanoramas.py)
- [re-notes.MD](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/re-notes.MD) in the repository of QFG5Extractor
- [PanoConverter.cs](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/src/Resources/Panorama/PanoConverter.cs)
