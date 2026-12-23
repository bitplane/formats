---
id: mldf
name: "MLDF"
also_known_as: []
kinds: ["raster"]
extensions: ["mld", "cma"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MLDF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mldf"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# MLDF

MLDF is a graphics format in an [IFF](https://fileformats.archiveteam.org/wiki/IFF) file. It was used by the video game Mean Streets, by Access Software.

## How to recognise it

`.mld` files begin with `'F' 'O' 'R' 'M' ?? ?? ?? ?? 'M' 'L' 'D' 'F'`.

They also tend to have `BMHD` chunks.

Names other tools give it: `MLDF BMHD file`, `IFF MLDF bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Mean Streets Demo](https://discmaster.textfiles.com/browse/2463/UGASpectrum.cdr/demo/meandemo.exe)
- [abydos](https://snisurset.net/code/abydos/) (at least supports files with a palette)
- [deark](https://entropymine.com/deark/) (at least supports files with a palette)

## Documentation

None found yet.

## Samples

- Example of a CMA file: <https://discmaster.textfiles.com/browse/2463/UGASpectrum.cdr/demo/meandemo.exe/IMAGE.ZIP>
- [dexvert samples: mldf](https://sembiance.com/fileFormatSamples/image/mldf/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

MLDF is similar to [IFF-PBM](../i/ilbm.md).

Some files contain an image, and a palette. Others contain a paletted image, but no palette. The palette must presumably be read from a separate .CMA file, but it's not obvious how to find the correct file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MLDF), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
