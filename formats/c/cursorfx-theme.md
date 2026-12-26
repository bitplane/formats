---
id: cursorfx-theme
name: "CursorFX theme"
also_known_as: ["Stardock CursorFX theme"]
kinds: ["icon or cursor", "animation", "document, catalogue or container"]
extensions: ["cursorfx"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "effects and trails"]
---

# CursorFX theme

A set of mouse pointers for Stardock's CursorFX. One file holds up to twenty pointers in two states, each a strip of pictures with transparency and a small script for the movement, and may add effects for clicks and trails.

## How to recognise it

There is no fixed mark. The first number is a version, the second the size of the header, the third the size of what follows once unpacked. Behind the header starts a zlib stream.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [cfx2xc](https://github.com/coolwanglu/cfx2xc/blob/c026a2ae25b5897865d1be20ee84549d520183be/cfx2xc.py) (Python) | turns the pointers into Xcursor files for Linux |
| [xcursor-converter](https://github.com/sahwar/xcursor-converter/tree/30a10efa8615aec00b4db8b4e1290f5552b35cc9) (Perl) | does the same and also takes CursorXP themes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- cfx2xc, [CursorFX file format](https://github.com/coolwanglu/cfx2xc/blob/c026a2ae25b5897865d1be20ee84549d520183be/CursorFXFileFormat.md), worked out by the author of the tool

## Samples

None recorded yet.

## Original software

- CursorFX

## Related formats

- [CursorXP theme](../c/cursorxp-theme.md)

## Technical specification

All numbers have four bytes, low byte first.

**Header**

| Place | Meaning |
|---|---|
| 0 | version |
| 4 | size of the header |
| 8 | size of the rest after unpacking |
| 12 | kind of theme |
| last four bytes of the header | size of the text part |

The rest of the file is one zlib stream. Unpacked, it begins with the text part: name, author and more, each in UTF-16 with the low byte first and a zero at the end. After it come the blocks.

**Block**

| Number | Meaning |
|---|---|
| 1 | kind: 2 pointer, 4 effect, 8 trail |
| 2 | size of the block header without the script |
| 3 | size of the whole block |

In a pointer block sixteen more numbers follow:

| Number | Meaning |
|---|---|
| 1 | not known |
| 2 | which pointer, 0 to 19 |
| 3 | state: 1 normal, 2 mouse button pressed |
| 4 | not known |
| 5 | number of frames |
| 6, 7 | width and height of the picture |
| 8 | time between frames |
| 9 | movement: 0 none, 2 in a loop, 3 to and fro |
| 10 | not known |
| 11, 12 | the point that clicks, x and y |
| 13 | size of header and script |
| 14 | size of the picture |
| 15 | size of the header |
| 16 | size of the script |

- Pointers: 0 standard, 1 help, 2 working in the background, 3 busy, 4 precision, 5 text, 6 handwriting, 7 unavailable, 8 to 11 resize north, south, west, east, 12 to 15 resize north-west, south-east, north-east, south-west, 16 move, 17 alternate, 18 hand, 19 button.
- The script is UTF-16 text with `;` between its parts. A part names frames and a time, for instance `1-5,40`. Frames are counted from 1.
- The picture is stored raw with four bytes for each pixel: blue, green, red, transparency. The bottom row comes first. The frames lie side by side.

## Open questions and notes

- The description of cfx2xc calls the pixel order red, green, blue, transparency. The code of both tools treats the first byte as blue.
- Effects and trails are not described. Both tools leave them out.

## Sources

- Date: no source
- [cfx2xc, CursorFXFileFormat.md](https://github.com/coolwanglu/cfx2xc/blob/c026a2ae25b5897865d1be20ee84549d520183be/CursorFXFileFormat.md)
- [cfx2xc, cfx2xc.py](https://github.com/coolwanglu/cfx2xc/blob/c026a2ae25b5897865d1be20ee84549d520183be/cfx2xc.py)
- [xcursor-converter](https://github.com/sahwar/xcursor-converter/tree/30a10efa8615aec00b4db8b4e1290f5552b35cc9)
