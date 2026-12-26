---
id: quest-for-glory-5-gra
name: "Quest for Glory V GRA sprite"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["gra"]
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

# Quest for Glory V GRA sprite

Sprites of the game Quest for Glory V: Dragon Fire. One file has a palette of 256 colours and one or more groups of frames. The game uses it for moving things in its rooms, for faces in conversations and for the parts of its windows.

## How to recognise it

There is no signature. The first number is the coding, 0 to 4, the second the number of groups. The palette ends at offset 520, and the first group must lie after the list of places that starts there.

## Versions and variants

| Coding | Pixels |
|---|---|
| 0 | One byte per pixel, not packed |
| 1 | Two bytes per pixel: colour, then depth |
| 2 | Packed in runs |
| 3 | As 2; colour 255 is transparent |
| 4 | As 2; at colour 255 the game puts the background back |

## What opens it

| Program | What it does |
|---|---|
| [QFG5Extractor](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/README.md) (C#) | Shows and exports the frames of the first group of a file. |
| [jragonfire](https://github.com/sje-mse/jragonfire/blob/88e5814f1d22368e4d92d2bf203e630df4589bb8/scripts/ripviews.py) (Python) | turns the pictures of GRA files into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [re-notes.MD](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/re-notes.MD) in the same repository sums up the posts on codecs.multimedia.cx, a second source for the format, and lists all sixteen kinds of files of the game.
- [GraConverter.cs](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/src/Resources/Gra/GraConverter.cs) is the reader.

## Samples

None recorded yet.

## Original software

Quest for Glory V: Dragon Fire. At the Internet Archive: [the two CDs](https://archive.org/details/quest-for-glory-v-sierra-1998) and [the demo](https://archive.org/details/QuestForGloryVDragonFireDemo), both of 1998. They were not opened for this page.

## Related formats

- [Quest for Glory V room background](../q/quest-for-glory-5-img.md) is the format of the backgrounds and shares the packing.
- [Sierra SCI view](../s/sierra-sci-view.md) was used for the sprites of the earlier games of the series.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | Coding, 0 to 4 |
| 4 | 4 | Number of groups |
| 8 | 512 | Palette: 256 colours of 16 bits, with red in bits 10 to 14, green in 5 to 9, blue in 0 to 4 |
| 520 | 4 each | Places of the groups, counted from the start of the file |

**Group.** Seven 32-bit numbers: x, y, width, height, number of frames, delay between frames, flags. Then one 32-bit place for each frame, counted from the start of the group. The size is the same for all frames of a group.

**Packing (codings 2, 3 and 4).** The picture is packed line by line. Each step starts with a signed byte n:

| n | Meaning |
|---|---|
| 1 to 127 | The next byte is repeated n times |
| −1 to −128 | The next −n bytes are pixels as they are |
| 0 | End of the line |

Every line starts at its own first pixel; nothing carries over from the line before.

**Direction.** The notes say that sprites for rooms are stored turned by 90 degrees, apart from the marks on the map, and that sprites for windows are not turned. In the reader the user can choose whether the lines are rows or columns. It suggests columns when bit 0 of the flags is set or when the height is more than four times the width.

## Open questions and notes

- The reader treats coding 4 like coding 3 and shows colour 255 as transparent.
- For files with several frames it shows the last one first, because the first can be empty.
- The files lie in the game's `.SPK` archives.
- Still to find: meaning of the flags
- Still to find: order of rows and columns for each kind of sprite
- Still to find: the original posts on codecs.multimedia.cx, which didn't answer

## Sources

- [jragonfire, `ripviews.py`](https://github.com/sje-mse/jragonfire/blob/88e5814f1d22368e4d92d2bf203e630df4589bb8/scripts/ripviews.py)
- [re-notes.MD](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/re-notes.MD) in the repository of QFG5Extractor
- [GraConverter.cs](https://github.com/sariousness/QFG5Extractor/blob/f6643ebcdf142a97ed86e3185b60631abaeb135c/src/Resources/Gra/GraConverter.cs)
