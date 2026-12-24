---
id: atari-8-bit-envisionpc
name: "Atari 8-bit EnvisionPC"
also_known_as: ["EnvisionPC map"]
kinds: ["raster"]
extensions: ["map"]
mime_types: []
platforms: ["Atari 8-bit", "Windows", "DOS", "Linux"]
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit EnvisionPC

Maps made of character tiles for Atari 8-bit games, from EnvisionPC, an editor for PCs modelled on the Atari program Envision.

## How to recognise it

There is no signature. The extension is `.map`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; it checks further parts after the font but doesn't use them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EnvisionPC 0.5](https://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/index.html), what the program does
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEnvisionPC`
- [envision.txt](http://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/envision.txt), Mark Schmelzenbach, 1997–98: the manual of version 0.5, with a short description of the map file

## Samples

None recorded yet.

## Original software

- [EnvisionPC 0.5](https://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/index.html), for Windows, DOS and Linux, with source; it edits these maps

## Related formats

- [Envision](../e/envision.md): the Atari program that this one copies; its files have another layout. In the manual the author asks for a description of it.

## Technical specification

From the manual of version 0.5 and RECOIL's source (`DecodeEnvisionPC`). There is no gap between the parts.

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | screen mode of the Atari (ANTIC), 2 to 7 |
| 1 | 2 | width in characters, low byte first |
| 3 | 2 | height in characters, low byte first |
| 5 | 5 | colours |
| 10 | width × height | the map, one character per byte, row by row |
| | 1,024 | the font: 128 characters of 8 bytes |

After the font RECOIL also takes further parts, each with a number in front:

| Number | Size of the part | Content |
|---|---|---|
| 0 | 0 | empty |
| 1 | 6 + tiles | tile width, tile height and number of tiles less one (2 bytes each, low byte first), then width × height bytes for each tile |
| 2 | width × height | not known |
| 3 | 3 + 1,024 | not known; the size suggests a further font |

RECOIL checks the sizes of these parts and doesn't use them. The manual of version 0.5 doesn't name them.

The mode sets how large a character is drawn: 8×8 pixels in modes 2 and 4, 8×10 in mode 3, 8×16 in mode 5, 16×8 in mode 6 and 16×16 in mode 7. Modes 4 and 5 have two bits per pixel, the others one.

The program can also write the map alone, without anything else, and the font as program text for several assemblers and languages.

## Open questions and notes

- The manual gives the five colours as PF0, PF1, PF2, PF3, PF4. RECOIL reads the background first and then PF0 to PF3.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 18900](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18900)
- [EnvisionPC 0.5](https://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/index.html)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEnvisionPC`
- [envision.txt](http://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/envision.txt)
