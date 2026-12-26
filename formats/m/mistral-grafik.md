---
id: mistral-grafik
name: "Mistral Grafik"
also_known_as: ["Mistral"]
kinds: ["raster"]
extensions: ["mig", "sym", "mst"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Software Plantage"]
first_released: "<=1987"
date_basis: "sourced limit: a picture dated 15 January 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: []
---

# Mistral Grafik

Black and white pictures of Mistral Grafik, a German paint program for the Atari ST. The program also saves cut-out parts of a picture and patterns, each in a file of its own.

## How to recognise it

None of the three kinds has a mark at the start. A picture (`.mig`) is 32,000 bytes long, and a pattern (`.mst`) is 32 bytes long. A cut-out part (`.sym`) can be told by its size, see the specification.

## Versions and variants

Version 1.0, which is free, works in black and white only. Its text announces a version 2.0 with colour. Whether version 2.0 came out, and how it saves pictures in colour, isn't known.

## What opens it

| Program | What it does |
|---|---|
| Mistral Grafik (Atari ST) | the program itself |
| Konvertor (Windows, closed) | reads the pictures, by its own list |

The files were read for this page with the layouts below.

## Documentation

No description of the files was found. The layouts below come from the files themselves.

- [Text of version 1.0](http://cd.textfiles.com/crawlycrypt2/graphics/mistral/mistral.txt), in German: what the program does, and what was planned for version 2.0
- [List of the Crawly Crypt Collection, volume 2](http://cd.textfiles.com/crawlycrypt2/master.lst), which describes the program
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the pictures

## Samples

- [Folder of Mistral Grafik 1.0](http://cd.textfiles.com/crawlycrypt2/graphics/mistral/): five pictures (`edika.mig`, `escher.mig`, `mixed.mig`, `zero.mig`, `zerren.mig`) and two cut-out parts (`bogey.sym`, `freddy.sym`)
- [Patterns](http://cd.textfiles.com/crawlycrypt2/graphics/mistral/muster/) of the same program: 24 files such as `adler.mst`

## Original software

- [Mistral Grafik 1.0](http://cd.textfiles.com/crawlycrypt2/graphics/mistral/) for the Atari ST, on the disc Crawly Crypt Collection, volume 2. The same disc is at the [Internet Archive](https://archive.org/details/crawlyvol2)

The program was not run for this page.

## Related formats

- [Doodle](../d/doodle-atari.md): another Atari ST picture of 32,000 bytes without a head

## Technical specification

Tested on all five pictures, both parts and three of the patterns. All of them come out right.

**Picture, `.mig`.** The screen memory of the Atari ST in its high resolution: 640 x 400 dots, 1 bit each, 80 bytes per row, 32,000 bytes. The highest bit of a byte is the leftmost dot. 1 is black. Nothing is packed.

**Cut-out part, `.sym`.** The numbers have the high byte first.

| Offset | Bits | What it is |
|---|---|---|
| 0 | 16 | width in dots, less 1 |
| 2 | 16 | height in dots, less 1 |
| 4 | 16 | 1, probably the number of planes |
| 6 | | rows, 1 bit per dot, 1 is black |

A row is filled up to an even number of bytes. So `bogey.sym` with 112 x 122 dots has 14 bytes per row, and `freddy.sym` with 236 x 119 dots has 30.

**Pattern, `.mst`.** 16 x 16 dots, 1 bit each, 2 bytes per row, 32 bytes. 1 is black.

## Open questions and notes

- Find version 2.0, and see how it saves colours

## Sources

- Date: the picture [zero.mig](http://cd.textfiles.com/crawlycrypt2/graphics/mistral/zero.mig), which has the date 15.1.1987 drawn in its corner
- The layouts: the files in the [folder of version 1.0](http://cd.textfiles.com/crawlycrypt2/graphics/mistral/)
- [Text of version 1.0](http://cd.textfiles.com/crawlycrypt2/graphics/mistral/mistral.txt)
- [List of the Crawly Crypt Collection, volume 2](http://cd.textfiles.com/crawlycrypt2/master.lst)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
