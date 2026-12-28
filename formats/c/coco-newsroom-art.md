---
id: coco-newsroom-art
name: "CoCo Newsroom clip art"
also_known_as: ["The Newspaper clip art"]
kinds: ["raster"]
extensions: ["art"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: []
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
needs: ["date", "samples", "documentation"]
---

# CoCo Newsroom clip art

Small black and white pictures for CoCo Newsroom and The Newspaper, two programs for making newsletters on the TRS-80 Color Computer.

## How to recognise it

There is no signature. The first byte is the width in steps of 8 pixels and the second one the height, so an unpacked file should have 2 + first byte × second byte bytes. The reader doesn't check that.

## Versions and variants

None are known.

## What opens it

| Program | What it does |
|---|---|
| maxtoppm of coco-tools | converts the picture to PPM, with the option `-newsroom` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [coco-tools: `maxtoppm.py`](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/maxtoppm.py): the reader's source

## Samples

None recorded yet.

## Original software

In the [list of applications](https://colorcomputerarchive.com/repo/Disks/Applications/) of the Color Computer Archive, all for the Color Computer 3:

- Coco Newsroom (Spectrum Projects)
- Newspaper (Spectrum Projects)
- Newspaper 09 (CoCoPRO!)
- The Newspaper Plus Final Edition (Wolf Software)

None of them was opened for this page.

## Related formats

- [The Newsroom](../t/the-newsroom.md): a different program for other computers, with its own files
- [TRS-80 Color Computer CLP / MAX / P11](../t/trs-80-color-computer-clp-max-p11.md): CocoMax pictures, which the same tool reads

## Technical specification

As maxtoppm reads it:

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 1 | width in bytes, 8 pixels each |
| 1 | 1 | height in rows |
| 2 | width × height | pixels, row by row from the top, not packed |

The leftmost pixel is the highest bit. 0 is black and 1 is white.

The tool can also show the picture in the false colours of an American television, where two neighbouring pixels make one coloured one. That is a choice of the user; nothing in the file asks for it.

## Open questions and notes

- The tool gives the names of the two programs and nothing more about them. One web search and one code search found no second description of the format.
- `maxtoppm` was first written in Ruby by Mathieu Bouchard (2018); Jamie Cho translated it to Python. Some later commits in the repository are marked as written with an AI assistant.

## Sources

- Date: no source
- [coco-tools: `maxtoppm.py`](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/maxtoppm.py)
