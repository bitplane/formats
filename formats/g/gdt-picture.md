---
id: gdt-picture
name: "GDT picture (PC-98)"
also_known_as: ["GDT", "P40"]
kinds: ["raster"]
extensions: ["gdt", "p40"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: GDTDSP at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "reverse engineering"]
---

# GDT picture (PC-98)

Pictures of GDT, a paint program for the PC-98, NEC's Japanese computer. They are saved in what the program calls its image mode.

## How to recognise it

Only the endings `.gdt` and `.p40` are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GDTDSP and GDTSV](https://www.vector.co.jp/soft/dos/art/se012091.html) by Nob (PC-98, closed) | show pictures and simple animations, and save the screen |

## Documentation

No description was found.

- [GDTDSP at Vector](https://www.vector.co.jp/soft/dos/art/se012091.html), in Japanese

## Samples

None recorded yet.

## Original software

No copy of the paint program was found at the Internet Archive or on the web.

## Related formats

- [CsWare GDT](../c/csware-gdt.md): a game format with the same ending, not related

## Technical specification

Nothing is known about the layout. The loader's page tells the format apart from plain screen data, which it reads as well.

## Open questions and notes

- What the difference between `.gdt` and `.p40` is

## Sources

- Date: [GDTDSP 2.10 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se012091.html), whose file `gdtd210.lzh` is of 31 August 1993
- [GDTDSP at Vector](https://www.vector.co.jp/soft/dos/art/se012091.html)
