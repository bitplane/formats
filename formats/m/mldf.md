---
id: mldf
name: "MLDF"
also_known_as: []
kinds: ["raster"]
extensions: ["mld", "cma"]
mime_types: []
platforms: ["Amiga"]
developers: ["Access Software"]
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MLDF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mldf"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "documentation"]
---

# MLDF

Pictures from the video game Mean Streets by Access Software. It is a kind of [IFF](../i/ilbm.md) file.

## How to recognise it

Begins with `FORM`, four bytes of size and `MLDF`. After that usually comes `BMHD`. The extension is `.mld`.

Names other tools give it: `MLDF BMHD file`, `IFF MLDF bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture, at least when the file has its colours inside |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: mldf](https://sembiance.com/fileFormatSamples/image/mldf/)
- [Mean Streets demo](https://discmaster.textfiles.com/browse/2463/UGASpectrum.cdr/demo/meandemo.exe): has `.mld` and `.cma` files
- [Example of a CMA file](https://discmaster.textfiles.com/browse/2463/UGASpectrum.cdr/demo/meandemo.exe/IMAGE.ZIP) on DiscMaster, from the ArchiveTeam wiki; not checked

## Original software

- [Mean Streets demo](https://discmaster.textfiles.com/browse/2463/UGASpectrum.cdr/demo/meandemo.exe): the game, which only reads the files

## Related formats

- [ILBM](../i/ilbm.md): a close relative

## Technical specification

The file is made of IFF chunks: `BMHD` for the size, `CMAP` for the colours and `BODY` for the pixels. Some files have no colours. They are probably in a separate `.cma` file, but how to find the right one is not known.

## Open questions and notes

- The game came out in 1989, says Wikipedia. That gives an earliest date, but no source gives one for the format.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MLDF), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
