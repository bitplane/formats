---
id: tiemu-skin
name: "TiEmu skin"
also_known_as: []
kinds: ["raster"]
extensions: ["skn"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["The TiEmu team"]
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
needs: ["date", "samples"]
---

# TiEmu skin

The look of TiEmu, an open program that copies pocket calculators of Texas Instruments. A JPEG picture shows the calculator, a header tells where the screen and the keys are.

## How to recognise it

The file starts with `TiEmu v2.00`, filled up with zeros to 16 bytes. The next four bytes are the number FEEDBABE (hexadecimal).

## Versions and variants

The version of the format is 2.00. It took the place of the older form of [Virtual TI](../v/virtual-ti-skin.md), which TiEmu still reads.

## What opens it

| Program | What it does |
|---|---|
| [TiEmu](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/src/gui/calc/skinops.c) | reads them |
| SkinEdit | makes and changes them; its source lies beside that of TiEmu |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- TiEmu, [description of its skin format](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/docs/TiEmu_skin_format.txt), by Julien Blache

## Samples

- The [TiEmu sources](https://github.com/debrouxl/tiemu/tree/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/skins) contain the skins of the program

## Original software

- TiEmu
- SkinEdit

## Related formats

- [Virtual TI skin](../v/virtual-ti-skin.md)

## Technical specification

The parts follow each other without gaps. Numbers have four bytes in the byte order of the machine that wrote the file. The number at 16 shows which: if it does not read as FEEDBABE, all numbers have to be turned round.

| Part | Size | Meaning |
|---|---|---|
| mark | 16 | `TiEmu v2.00`, then zeros |
| byte order | 4 | FEEDBABE |
| picture | 4 | where the JPEG starts |
| name | 4 + n | length, then the text |
| author | 4 + n | length, then the text |
| kind of screen colours | 4 | as in Virtual TI |
| light, dark | 4 + 4 | the two screen colours, 24 bits of red, green and blue each |
| calculator | 8 | a text such as `TI-73`, `TI-83+`, `Ti-89`, `TI-92+` or `V200PLT` |
| screen | 16 | left, top, right, bottom |
| number of keys | 4 | at most 80 |
| keys | 16 each | rectangles in the same order of sides |
| picture | to the end | a JPEG file |

## Open questions and notes

- The reader in TiEmu does not jump to the place of the picture given in the header. It goes on reading where the key rectangles end.
- Both sources used here come from the same project.

## Sources

- Date: no source
- [TiEmu, TiEmu_skin_format.txt](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/docs/TiEmu_skin_format.txt)
- [TiEmu, skinops.c](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/src/gui/calc/skinops.c)
