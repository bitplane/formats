---
id: ezcad-ezd
name: "EzCad laser marking job (EZD)"
also_known_as: ["EzCad2 drawing"]
kinds: ["vector"]
extensions: ["ezd"]
mime_types: []
platforms: ["Windows"]
developers: ["Beijing JCZ Technology"]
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
needs: ["date", "samples", "versions"]
---

# EzCad laser marking job (EZD)

Drawings and text for marking and engraving with a laser, made with the program EzCad.

## How to recognise it

`EZCADUNI` in UTF-16, 16 bytes: `45 00 5A 00 43 00 41 00 44 00 55 00 4E 00 49 00`.

## Versions and variants

- After the mark come two numbers, usually 0 and 2001. The settings for hatching have an older and a newer layout. No list of versions was found.

## What opens it

| Program | What it does |
|---|---|
| MeerK40t | open source program for laser cutters; reads the file |
| EZD Studio | open source, for macOS; reads and writes it. Its author had not yet tried the written files in EzCad |
| EzCad (closed) | the original program |

## Documentation

- [ezd.py of MeerK40t](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/extra/ezd.py): the reader, with a description of the layout at the top
- [EZD Studio](https://github.com/byellokore/ezd-studio/blob/4bd73168560254394e635efea75ab224294fb9a6/README.md)
- [EzCad .ezd, parsing the pens](https://charliex2.wordpress.com/2022/01/24/ezcad-ezd-parsing-the-pens/): notes on the table of pens
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-e.html)

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://www.ezcad.com/download/), Beijing JCZ: several versions of EzCad 2, and drivers, for Windows

It was not opened for this page.

## Related formats

- [Vectric VCarve and Aspire job (CRV, CRV3D)](../v/vectric-crv.md) is a job for a milling machine
- [Nanosurf NID and EZD](../n/nanosurf-nid.md) is listed with the same ending and has nothing to do with this

## Technical specification

From these programs, not from the makers:

- After the header comes a table with the places of the parts: a small picture, the pens, the fonts, the drawing and others.
- There are 256 pens. Each has a name, a colour, and the speed, power and frequency of the laser.
- The drawing is packed with a Huffman code. Unpacked, it is a list of objects: curves, rectangles, circles, text and so on.
- Two checksums are CRC-16/X-25.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ezd.py of MeerK40t](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/extra/ezd.py)
- [EZD Studio](https://github.com/byellokore/ezd-studio/blob/4bd73168560254394e635efea75ab224294fb9a6/README.md)
- [EzCad .ezd, parsing the pens](https://charliex2.wordpress.com/2022/01/24/ezcad-ezd-parsing-the-pens/)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-e.html)
