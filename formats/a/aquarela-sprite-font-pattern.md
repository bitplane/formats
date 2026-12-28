---
id: aquarela-sprite-font-pattern
name: "Aquarela sprites, fonts and patterns"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr", "fnt", "prd"]
mime_types: []
platforms: ["MSX"]
developers: ["Paulisoft"]
first_released: "1989"
date_basis: "sourced"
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

# Aquarela sprites, fonts and patterns

Small pictures from Aquarela, a drawing program for MSX computers written by Luis Carlos Barbosa de Oliveira and sold by Paulisoft in Brazil. Its whole pictures are ordinary [screen dumps](../m/msx-basic-graphics.md) (`.grp`).

## How to recognise it

Files start with the header of MSX binary files, whose first byte is `FE`. Only the size and the extension tell these files apart.

## Versions and variants

| Extension | Contents | Size of the data |
|---|---|---|
| `.spr` | 64 sprites of 16 × 16 pixels, of which the program shows 32 | 2,048 bytes |
| `.fnt` | 46 letters of 16 × 16 pixels | 1,473 bytes, the last one not used |
| `.prd` | 16 fill patterns of 8 × 8 pixels | 128 bytes, from offset 103 |

## What opens it

| Program | What it does |
|---|---|
| [MSX Sketch Tools](https://github.com/MarMSX/Sketch) (Java, GPL-3.0; [its website](https://marmsx.msxall.com/projetos/sketch/english.php)) | converts all three kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MarMSX: Aquarela](https://marmsx.msxall.com/projetos/sketch/aquarela_en.php)

## Samples

None found yet.

## Original software

In the [TOSEC set for the MSX](https://archive.org/details/MSX_MSX_TOSEC_2012_04_23) at the Internet Archive:

- Aquarela (1989), by Paulisoft: [disk 1](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FAquarela%20%281989%29%28Paulisoft%20Informatica%29%28BR%29%28Disk%201%20of%202%29.zip) and [disk 2](https://archive.org/download/MSX_MSX_TOSEC_2012_04_23/MSX_MSX_TOSEC_2012_04_23.zip/MSX%20MSX%20%5BTOSEC%5D%2FMSX%20MSX%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FAquarela%20%281989%29%28Paulisoft%20Informatica%29%28BR%29%28Disk%202%20of%202%29.zip)

None of them was opened for this page.

## Related formats

- [MSX Graphos III](../m/msx-graphos-iii.md): the other drawing program popular in Brazil

## Technical specification

A letter or sprite takes 32 bytes, one bit for each pixel. The first 16 bytes are the left half from top to bottom, and the next 16 the right half. This is the order in which the MSX video chip keeps its sprites, so a BASIC program can load a `.spr` file straight into the chip.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://msxall.com/articles/aquarela> (the program is from 1989)
- <https://marmsx.msxall.com/projetos/sketch/aquarela_en.php>
- <https://marmsx.msxall.com/projetos/sketch/formats.php>
- [MSX Sketch Tools: README](https://github.com/MarMSX/Sketch/blob/5cf5b6929f6f2a19ba6666ae8133c2280ca9cd57/README.md)
- [TOSEC set for the MSX](https://archive.org/details/MSX_MSX_TOSEC_2012_04_23): list of its files
