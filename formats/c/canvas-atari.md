---
id: canvas-atari
name: "Canvas (Atari)"
also_known_as: ["Canvas"]
kinds: ["raster"]
extensions: ["cpt", "ful", "cnv", "img", "pal", "hbl"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Kingfisher Software", "Microdeal"]
first_released: "~1989"
date_basis: "estimate, with a sourced limit of <=1990"
registry_ids:
  just_solve: "Canvas (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["canvasAtari"]
opened_by: "open tool"
status: researched
needs: []
---

# Canvas (Atari)

Pictures from Canvas, a drawing program for the Atari ST by John Gymer (Kingfisher Software), published by Microdeal in 1990. It has a packed format of its own and several plain ones. A second file can hold extra colours for each part of the screen.

## How to recognise it

There is no signature. The kinds are told apart by extension.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.cpt` | the picture, packed, with its 16 colours |
| `.hbl` | extra colours for parts of the screen; goes with a `.cpt` file |
| `.ful` | `.hbl`, animation list and `.cpt` in one file |
| `.cnv` | 16 colours of 3 bytes, then the plain screen of 32,000 bytes |
| `.img` | only the plain screen of 32,000 bytes |
| `.pal` | only the colours |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads `.cpt`, with or without `.hbl`, and `.ful` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Canvas v1.17 manual](http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/manual.txt), section "File Formats"
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCpt` and `DecodeFul`
- [Atari-Forum Wiki: Canvas](https://temlib.org/AtariForumWiki/index.php/Canvas_file_format): the plain `.cnv` and the packed `.cpt`

## Samples

- <http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/_picture/>
- [dexvert samples: canvasAtari](https://sembiance.com/fileFormatSamples/image/canvasAtari/)

## Original software

- [Canvas v1.17](http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/) for the Atari ST; writes all these files

## Related formats

- [DEGAS](../d/degas-image.md): Canvas also reads and writes it
- [GEM Raster](../g/gem-raster.md): another format with the extension `.img`

## Technical specification

From the manual and RECOIL's source. A `.cpt` file starts with 16 colours (2 bytes each) and the screen mode (2 bytes): 0 has 16 colours, 1 has 4, 2 has 2. The packed screen follows. It is made of groups of 16 pixels, which take 8, 4 or 2 bytes. Numbers have the high byte first. First come runs: a count (2 bytes), the place of the first group (2 bytes, counted in groups), and the data of one group, which is used count + 1 times. A count of −1 ends the list. This last entry has the full size as well, with a place and data that mean nothing. The groups that are still missing follow one after the other.

The `.hbl` file starts with a table of 50 numbers of 2 bytes, one for every four lines. `FFFF` means no new colours. For every other entry there is a set of 16 colours, 3 bytes each (red, green, blue, 3 bits used). The sets begin at offset 896 and stand in reverse order: the one for the top of the screen is the last.

A plain `.cnv` file, by the Atari-Forum Wiki, has 16 colours of 3 bytes (red, green, blue, each 0 to 7) and then 32,000 bytes of screen memory. Its colours are in the order of the Atari's VDI graphics library, not in that of the hardware. It doesn't say which screen mode it is for.

## Open questions and notes

None recorded yet.

## Sources

- Date: [manual of version 1.17](http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/manual.txt) (written from January 1988, named Canvas in December 1989, copyright 1990)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Canvas_(Atari)), CC0
- [recoil: `recoil.fu` line 13496](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13496)
- [Canvas v1.17 manual](http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/manual.txt)
- [Atari-Forum Wiki: Canvas](https://temlib.org/AtariForumWiki/index.php/Canvas_file_format)
