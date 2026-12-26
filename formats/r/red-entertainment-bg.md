---
id: red-entertainment-bg
name: "Kita he. Diamond Dust background"
also_known_as: ["BG"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2003"
date_basis: "sourced limit: [Wikipedia, Kita e](https://en.wikipedia.org/wiki/Kita_e): the first PlayStation 2 game of the series came out on 30 October 2003"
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

# Kita he. Diamond Dust background

Background pictures of the PlayStation 2 games Kita he. Diamond Dust and Kita he. Diamond Dust+ Kiss is Beginning. They lie in files such as `BG000.BIN`. Each picture has 256 colours and is cut into parts that lie one below the other.

## How to recognise it

No signature is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/redEntertainment.gd) (GDScript) | unpacks the `.BIN` files and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `redEntertainment.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/redEntertainment.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Entry.** Each entry of a `.BIN` file begins with a list of places, 4 bytes each, with 0 at the end. At each place starts a packed picture. The places of the entries themselves are in another file of the game, `ACCESSDB`.

**Unpacked picture**

| Offset | Size | Meaning |
|---|---|---|
| 4 | 4 | number of colours |
| 8 | 4 | where the palette starts |
| 12 | 4 | number of parts |
| 16 | 4 each | where each part starts |

| Offset in the part | Size | Meaning |
|---|---|---|
| 0x30 | 4 | width |
| 0x34 | 4 | height |
| 0x70 | | pixels, one byte each |

The palette has red, green, blue and alpha for each colour. In the palette the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**Packing.** A flag byte, lowest bit first, says for eight items whether each is a plain byte (0) or begins with a code byte (1):

| Code byte | Meaning |
|---|---|
| 0x00 to 0x7F | copy; the length is the upper 6 bits + 3; the distance back is the low 2 bits (high part) and the next byte |
| 0x80 to 0xBF | copy; the length is bits 4 and 5, plus 2; the distance is the low half + 1 |
| 0xC0 to 0xFE | the low 6 bits + 8 plain bytes follow |
| 0xFF | end |

## Open questions and notes

- The reader takes the number of colours from the file but always reads 256.
- It skips entries whose third number isn't 0. What they hold isn't known.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- [PS2 Visual Novel Tool, `redEntertainment.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/redEntertainment.gd)
