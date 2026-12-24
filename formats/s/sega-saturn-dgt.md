---
id: sega-saturn-dgt
name: "Sega Saturn DGT and DGT2"
also_known_as: ["DGT", "DGT2", "Sega DIGITIZER 3"]
kinds: ["raster image"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "Sega Saturn"]
developers: ["Sega"]
first_released: "<=1997"
date_basis: "sourced limit: Sega's Graphic Tools Guide, 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "software that opens it", "second reader"]
---

# Sega Saturn DGT and DGT2

Two picture formats of Sega's own Macintosh tools for makers of Saturn games. DGT is the older one with a header of 256 bytes. DGT2 has only a few bytes before the picture and also holds 16-colour and run-length pictures.

## How to recognise it

- DGT: the text `DIGITIZER 3 Ver2` at offset 16.
- DGT2: two letters at the start, one of `PP`, `DC`, `RL`, `FP`, `FC`, `pp` and `fp`. That is a weak sign, so check the size of the file too.

## Versions and variants

DGT2 has seven modes:

| Letters | Picture | Palette |
|---|---|---|
| `PP` | 256 colours, 1 byte per pixel | 256 entries of 2 bytes |
| `pp` | 16 colours, 4 bits per pixel | 16 entries of 2 bytes |
| `FP` | 256 colours, 1 byte per pixel | 256 entries of 4 bytes |
| `fp` | 16 colours, 4 bits per pixel | 16 entries of 4 bytes |
| `RL` | 256 colours, run-length packed | 256 entries of 2 bytes |
| `DC` | 32,768 colours, 2 bytes per pixel | none |
| `FC` | 16.7 million colours, 4 bytes per pixel | none |

## What opens it

No program for current systems was found.

## Documentation

- [DGT data format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_dgt.htm) and [DGT2 data format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_dgt2.htm), Sega's descriptions of 1997, translated from Japanese by machine

## Samples

None recorded yet.

## Original software

Sega's Macintosh tools: [SEGA Converter](https://www.infochunk.com/saturn/segahtml_en/grph/mac/conv/hon/p01_10.htm) reads and writes DGT, [Sega Painter](https://www.infochunk.com/saturn/segahtml_en/grph/mac/paint/hon/p01_10.htm) reads DGT2, and the [Sprite Editor](https://www.infochunk.com/saturn/segahtml_en/grph/mac/sprite/hon/p04_10.htm) saves single sprites as DGT2.

## Related formats

- [Sega Saturn Sprite Editor file](../s/sega-saturn-sprite-editor.md) holds many sprites in one file.
- [SEGA2D (Sega Saturn scroll data)](../s/sega2d-saturn-scroll.md) holds backgrounds made of tiles.

## Technical specification

The descriptions do not name the byte order. Their drawings put the high byte first.

### Colours

A colour of 2 bytes, from the highest bit: 1 free bit (normally 1), 5 bits blue, 5 bits green, 5 bits red.

A colour of 4 bytes, from the highest bit: 1 free bit (normally 1), 7 unused bits, 8 bits blue, 8 bits green, 8 bits red.

### DGT2

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | mode, two letters |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | varies | palette, if the mode has one |
| after it | varies | pixels |

With 4 bits per pixel the high half of the byte is the pixel with the even x. In `RL` mode the pixels are runs of 2 bytes: first the length of the run, then the palette index.

### DGT

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the header, 256 |
| 7 | 1 | number of directory entries, 1 |
| 8 | 4 | size of the file without the header |
| 16 | 16 | `DIGITIZER 3 Ver2` |
| 32 | 224 | zeros |
| 256 | 4 | 32 + size of the palette |
| 260 | 2 | horizontal position on the screen, normally 0 |
| 262 | 2 | vertical position on the screen, normally 0 |
| 264 | 2 | width |
| 266 | 2 | height |
| 272 | 16 | zeros |
| 288 | varies | palette |
| after it | 2 per pixel | pixels, each a palette number |

A palette entry has 4 bytes: 2 bytes with the palette number and 2 bytes with the colour. The colour bits stand in another order than in DGT2. From the highest bit they are: 1 unused, lowest bit of blue, lowest bit of green, lowest bit of red, then the upper 4 bits of blue, of green and of red.

Entries come in groups of 16, even if only one colour of the group is used. An entry that no pixel uses has the colour FFFF hexadecimal.

## Open questions and notes

- What a run length of 0 means in `RL` mode is not said, nor whether a run may go on into the next row.
- The DGT description mentions a directory name padded with spaces, but does not say where it stands.
- All of this comes from one source. No file and no second reader was seen.

## Sources

- [DGT data format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_dgt.htm)
- [DGT2 data format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_dgt2.htm)
