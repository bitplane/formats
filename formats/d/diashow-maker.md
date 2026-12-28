---
id: diashow-maker
name: "Diashow Maker"
also_known_as: ["DiaShow-Maker picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1992"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Diashow Maker

A frozen screen of a Commodore 64, saved by a cartridge for freezing and printing. The file holds what is needed to show the picture again: the bitmap or character set, the colours, the sprites and the registers of the video chip.

## How to recognise it

The file name begins with a special mark, "Bnr" (the first letter is PETSCII code 191). In the file, the load address `00 40` ($4000) comes first. If the next byte isn't 0, the file begins with a small program that shows the picture; the packed data then start at offset 277.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| plain | packed data from offset 2 | [GoDot: l_Diashow.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_Diashow.a) |
| with a display program | 275 more bytes after the load address, then the same data | the same |

Version 1.3 of Diashow Maker saves files that need another loader, says [GoDot's page](https://www.godot64.de/german/l_diash.htm).

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads hires pictures, multicolour pictures and plain text screens; its "Autoplay" saver writes files with the display program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: Diashow loader](https://www.godot64.de/german/l_diash.htm): the parts of a file and the packing (in German)
- [GoDot: l_Diashow.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_Diashow.a): the loader's source

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title.

## Related formats

- [GoDot](../g/godot.md): the program that reads these files

## Technical specification

After unpacking there are 13,632 bytes:

| Size | Address in GoDot's list | Content |
|---|---|---|
| 512 | $0A00 | sprites |
| 1,024 | $0C00 | video RAM; the sprite pointers are at its end |
| 1,024 | $1000 | colour RAM |
| 3,072 | $1400 | the area with the registers of the video chip |
| 8,000 | $2000 | bitmap; for a text screen, a character set of 1,024 bytes |

GoDot's page gives 8,192 bytes for the bitmap, but its loader stops after 13,632 bytes in all, which leaves 8,000.

The register area begins with the registers in the order of the chip. Three of them say what the picture is: bit 5 of register $11 is set for a bitmap, bit 4 of register $16 is set for multicolour, and the low four bits of register $21 are the background colour.

The packing works on bytes. `CF n` stands for n + 1 zero bytes and `BF n v` for n + 1 times the value v. If n is 0, the pair stands for the byte `CF` or `BF` itself. Every other byte stands for itself.

The bitmap is stored as in the computer's memory: 25 rows of 40 cells from the top left, eight bytes for each cell from top to bottom. In a multicolour picture two bits make a pixel: 00 is the background, 01 the high half of the cell's byte in the video RAM, 10 its low half, and 11 the colour RAM. In a hires picture a set bit takes the high half and a clear bit the low half of the video RAM byte.

## Open questions and notes

- GoDot ignores the sprites, and it can't show text in multicolour.
- The maker of the cartridge isn't named in GoDot's source. A web search didn't find it either.
- The date limit is the oldest dated version of GoDot's loader, February 1992.

## Sources

- [GoDot: Diashow loader](https://www.godot64.de/german/l_diash.htm)
- [GoDot: l_Diashow.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_Diashow.a)
