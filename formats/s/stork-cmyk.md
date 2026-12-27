---
id: stork-cmyk
name: "Stork proofing image"
also_known_as: ["Stork", "Stork CMYK"]
kinds: ["raster"]
extensions: ["pre", "idx", "tab"]
mime_types: []
platforms: ["printers"]
developers: ["Stork Colorproofing B.V."]
first_released: "<=1998"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification", "documentation", "original software"]
---

# Stork proofing image

The picture format of the colour proofing printers of Stork Colorproofing B.V., a Dutch maker of machines for the printing trade. A picture is made of two or three files: a header, the pixels in CMYK, and sometimes a colour table.

## How to recognise it

Files with the same name and the endings `.idx`, `.pre` and sometimes `.tab`. No signature is described.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Type 100 | 32 bits per pixel: black, cyan, magenta, yellow | [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf) |
| Type 101 | The same, run-length packed | [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf) |
| Type 300 | 16 bits per pixel, numbers in a colour table | [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf) |
| Type 301 | The same, run-length packed | [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf) |

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy | reads and writes it, by Handmade Software |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Image Alchemy manual, version 1.11](http://tex.imm.uran.ru/alchemy.pdf): the three files and the four types, page 223.
- The same manual [at the Internet Archive](https://archive.org/details/manualzilla-id-5894277)
- [Image Alchemy 1.10 for Linux](https://archive.org/details/alchemy.1.10.tar), Handmade Software: not opened for this page, so it isn't known whether this version has the format

## Samples

None recorded yet.

## Original software

Not known: no program by Stork was found.

## Related formats

- [Scitex CT](../s/scitex-ct.md) and [IRIS CMYK Front End Processor CT](../i/iris-cmyk-front-end-processor-ct.md), other CMYK formats of the printing trade.

## Technical specification

| File | Contents |
| --- | --- |
| `.idx` | Header |
| `.pre` | Pixels |
| `.tab` | Colour table, only for types 300 and 301 |

In types 100 and 101 a pixel has four parts of 8 bits in the order black, cyan, magenta, yellow. In types 300 and 301 a pixel is a number of 16 bits into the colour table.

The layout of the header and the way of the run-length packing aren't described.

## Open questions and notes

- Image Alchemy writes at most 256 colours in a table. It reads pictures with larger tables as true colour.

## Sources

- [Image Alchemy manual, version 1.11](http://tex.imm.uran.ru/alchemy.pdf)
