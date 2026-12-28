---
id: ivy-arts-ivi
name: "Ivy Arts IVI"
also_known_as: ["IPK1"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["ivi", "ipk"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2006"
date_basis: "sourced limit: [Wikipedia, Black Cat (manga)](https://en.wikipedia.org/wiki/Black_Cat_%28manga%29): the game on the PlayStation 2 came out on 30 March 2006"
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

# Ivy Arts IVI

Pictures from the PlayStation 2 game Black Cat: Kikai-jikake no Tenshi, with palettes or in full colour. They lie in a container that begins with `IPK1`. The reader files the game under the name Ivy Arts.

## How to recognise it

The container begins with `IPK1`. No signature of the picture itself is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ivyArts.gd) (GDScript) | unpacks the container and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `ivyArts.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ivyArts.gd)

## Samples

None recorded yet.

## Original software

The game itself.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 4 | 4 | where the palette starts, or the pixels if there is no palette; counted from 32 |
| 8 | 4 | size of that part |
| 0x14 | 4 | where the indexed picture starts, counted from 32 |
| 0x18 | 1 | kind |
| 0x1A | 2 | width |
| 0x1C | 2 | height |

| Kind | Pixels |
|---|---|
| 0 | red, green, blue, alpha |
| 1 | red, green, blue |
| 0x13 | one byte, with a palette of 256 colours |
| 0x14 | 4 bits, with a palette of 16 colours; left pixel in the low half |

An indexed picture has a small head of its own: width (2 bytes) at 10, height (2 bytes) at 12, and the pixels from 16.

The palettes have red, green, blue and alpha for each colour. In a palette of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**Container.** `IPK1`, the number of files at 8, the size of the container at 12. The entries start at 16 and take 80 bytes: name (68 bytes), size, start, size again.

## Open questions and notes

- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- [PS2 Visual Novel Tool, `ivyArts.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ivyArts.gd)
