---
id: tamtam-packed-bmp
name: "TamTam packed bitmap"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bmp"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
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
needs: ["date", "developer", "second reader"]
---

# TamTam packed bitmap

Packed bitmaps from the PlayStation 2 visual novels Ouka: Kokoro Kagayakaseru Sakura and White Clarity: And, the Tears Became You. They have the head of a Windows bitmap without the letters `BM`, and the pixels are packed as run lengths of whole pixels. The reader files the games under the name TamTam.

## How to recognise it

The width, the height and the number of bits stand where a Windows bitmap has them, but the first two bytes aren't `BM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tamTam.gd) (GDScript) | converts to PNG or writes a normal bitmap |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `tamTam.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tamTam.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [BMP](../b/bmp.md): the format of Windows it comes from

## Technical specification

Numbers have the low byte first. The width is at 18, the height at 22 and the number of bits for each pixel at 28 (2 bytes each). The pixels start at 54.

With 8 bits the file is a normal bitmap; only the letters `BM` at the start are missing.

With 24 and 32 bits each step begins with a control byte. If its highest bit is set, the next pixel is repeated as often as the low 7 bits say. If not, as many different pixels follow. The rows go from the bottom up. With 24 bits a pixel is red, green, blue. With 32 bits it is alpha, red, green, blue, and an alpha of 128 is solid.

## Open questions and notes

- The files keep the ending `.bmp` when they are packed. Normal bitmaps occur in the same games.
- Five more games that the reader files under TamTam, such as Men at Work! 3 and Dear My Friend, have a container with a list of files called `BIND.TBL`. The reader only unpacks it.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `tamTam.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tamTam.gd)
