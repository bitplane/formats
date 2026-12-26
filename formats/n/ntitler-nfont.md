---
id: ntitler-nfont
name: "NTitler font"
also_known_as: ["NFont"]
kinds: ["vector", "font"]
extensions: ["nfont"]
mime_types: []
platforms: ["Amiga"]
developers: ["Michiel den Outer"]
first_released: "<=1996"
date_basis: "sourced limit: NTitler Pro 2.2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# NTitler font

Letters for NTitler, an Amiga program that moves titles through space. A letter is made of polygons, so that the program can turn it and give it depth. A tool makes such a font from a DXF drawing, for example to animate a logo.

## How to recognise it

The file begins as an Amiga program does, with `00 00 03 F3`. At offset 32 stands `NTitler Font 1.0`. Both are so in all four fonts of the package.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| NTitler Pro (Amiga, closed) | draws titles with it |
| DXFtoNFont 1.1 (Amiga, closed) | makes it from a DXF file |

## Documentation

No description was found.

- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) at Aminet: the guide `NT.English` in the package tells what can be set for the letters

## Samples

- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro): `Clear.NFont` (85,338 bytes), `Freaky.NFont` (42,124), `Plain.NFont` (150,088) and `Straight.NFont` (38,408) in the folder `Fonts` of the package. The folder `Logos` has a drawing to try the tool with, `Navigator.DXF`

## Original software

- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) (1996) at Aminet, with DXFtoNFont in the folder `Logos`, once for PAL and once for NTSC machines

## Related formats

- [NTitler animation](ntitler-animation.md): the titles that use these letters
- [DXF (Drawing Interchange Format)](../d/dxf-drawing-interchange-format.md): what DXFtoNFont starts from

## Technical specification

The order of the bytes isn't described. The messages in DXFtoNFont tell what it wants from the DXF file: it reads the part `3DFACE`, all y coordinates must be zero, and there is a limit to the number of polygons and to the size.

## Open questions and notes

None recorded yet.

## Sources

- Date: the history in the guide of [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) names DXFtoNFont for version 2.1 of August 1996
