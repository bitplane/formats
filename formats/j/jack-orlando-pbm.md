---
id: jack-orlando-pbm
name: "Jack Orlando BM and PBM image"
also_known_as: ["Jack Orlando PM image"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bm", "pm", "pbm"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["Toontraxx"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Jack Orlando BM and PBM image

Pictures of the adventure game Jack Orlando by Toontraxx. BM holds backgrounds and other pictures without packing. PBM holds sprites and animation frames with 128 colours and a simple packing.

## How to recognise it

There is no signature. The file starts with width and height, two bytes each. A plain picture has exactly 4 + 2 × width × height bytes with 16-bit pixels, or 260 + width × height bytes with a palette. The other PBM of this collection starts with `P1` or `P4`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| BM, 16-bit | One 16-bit colour for each pixel | jack-orlando-re |
| BM, 8-bit | 128 colours and one byte for each pixel | jack-orlando-re |
| PBM | The 8-bit form with packed pixels | jack-orlando-re |

## What opens it

| Program | What it does |
|---|---|
| jack-orlando-re | reads all three forms |
| Jack Orlando PBM Tool | converts PM and PBM |
| OpenJack | reads the 16-bit form (its repository is gone) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BM](https://github.com/nprocakprocak/jack-orlando-re/blob/d57f8080fa278ccde653555149fe0e68b3ce923c/docs/dev/formats/bm.md) and [PBM](https://github.com/nprocakprocak/jack-orlando-re/blob/d57f8080fa278ccde653555149fe0e68b3ce923c/docs/dev/formats/pbm.md), notes of the project jack-orlando-re: the layout, checked by the author on all files of the game, with the exceptions. The repository has instruction files for coding assistants; no commit is marked as written with one.
- [The reader for BM](https://github.com/nprocakprocak/jack-orlando-re/blob/d57f8080fa278ccde653555149fe0e68b3ce923c/packages/engine/src/formats/bm.ts) of the same project.
- [Jack Orlando PBM Tool](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Jack%20Orlando/Jack_Orlando_PBM_Tool.py): a second reader, which agrees.
- OpenJack's reader (`src/graphics/media.cpp`): the 16-bit form. Its repository (`lenny892/OpenJack` on GitHub) was read for this page and has since been taken down.
- [A thread of the XeNTaX forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Jack%20Orlando%20graphics%20PMPBM%20format_23840.md) about PM and PBM.
- [The RE wiki's page](https://rewiki.miraheze.org/wiki/Jack_Orlando_PM_PBM) (not checked: the site refuses automated readers).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [AVX film (Jack Orlando)](../j/jack-orlando-avx.md), the animations of the same game.
- [PBM / PGM / PPM (Netpbm)](../p/pbm-pgm-ppm.md) shares the ending `.pbm` and nothing else.

## Technical specification

Numbers have the low byte first. Rows go from the top down.

| Offset | Bytes | Meaning |
| --- | --- | --- |
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 256 | only with 8-bit pixels: 128 colours of 16 bits |
| 4 or 260 | | pixels |

Colours have 5 bits red (highest), 6 bits green and 5 bits blue. Nothing in the file says which form it is. The game knows it from the use, and a reader can tell from the size. A colour with the value 0 is transparent, and the first colour of the palette is always 0.

An 8-bit pixel is not the number of a colour but its byte offset in the palette. It is therefore always even, and the colour number is half of it.

**Packing of PBM.** The pixels use the free lowest bit of the byte:

- An even byte is one pixel.
- An odd byte starts a run. The pixel value is the byte minus 1, and the next byte is the number of times, with nothing added. The number may be 0.

Unpacking ends after width × height pixels. Runs may go on into the next row.

## Open questions and notes

- In 16 files of the game some bytes follow the last pixel. They are valid runs for a few more pixels, and the game ignores them.
- Two files named `PUSTY.PBM` have only one byte (91 hexadecimal) and stand for an empty frame.
- [ExtractCLUT](https://github.com/ogarvey/ExtractCLUT/blob/d649259b5c6176abfbb59315d0e12a2297b00c87/Games/PC/JackOrlando/PbmDecompressor.cs) has another method, where a byte FF is followed by a value and a number. It disagrees with the two readers above and with the check on all files, so it is probably not right for these pictures.

## Sources

- Date: [Jack Orlando in Wikipedia](https://en.wikipedia.org/wiki/Jack_Orlando).
- [BM](https://github.com/nprocakprocak/jack-orlando-re/blob/d57f8080fa278ccde653555149fe0e68b3ce923c/docs/dev/formats/bm.md)
- [PBM](https://github.com/nprocakprocak/jack-orlando-re/blob/d57f8080fa278ccde653555149fe0e68b3ce923c/docs/dev/formats/pbm.md)
- [The reader for BM](https://github.com/nprocakprocak/jack-orlando-re/blob/d57f8080fa278ccde653555149fe0e68b3ce923c/packages/engine/src/formats/bm.ts)
- [Jack Orlando PBM Tool](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Jack%20Orlando/Jack_Orlando_PBM_Tool.py)
- OpenJack's reader, `src/graphics/media.cpp` in `lenny892/OpenJack` (read in December 2026; the repository is gone)
- [A thread of the XeNTaX forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Jack%20Orlando%20graphics%20PMPBM%20format_23840.md)
- [The RE wiki's page](https://rewiki.miraheze.org/wiki/Jack_Orlando_PM_PBM)
