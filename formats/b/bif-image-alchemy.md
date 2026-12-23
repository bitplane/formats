---
id: bif-image-alchemy
name: "BIF (Image Alchemy)"
also_known_as: []
kinds: ["raster"]
extensions: ["bif"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "sourced"
registry_ids:
  just_solve: "BIF (Image Alchemy)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "samples", "reverse engineering"]
---

# BIF (Image Alchemy)

BIF (Binary Information File) is a text-based file format associated with [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) v1.5+. A BIF file references and describes the format of a particular [raw bitmap](../r/raw-bitmap.md) file. Assuming the raw bitmap file is also present, a BIF file can be treated as if it were an image file.

## How to recognise it

The first line of the file consists of the signature "`BIF`".

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf), Appendix E
See [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) for other versions.

- Notes: Image Alchemy manual, appendix E: a text description of a raw bitmap

## Samples

None recorded yet.

## Original software

- Image Alchemy; DOS, Linux; converter; the format owner's own
- Where: Image Alchemy 1.10 for Linux and the user manual on archive.org
- Best starting point available: only a viewer or converter
- Remark: the file is a short text description, so test files can be typed by hand

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #1051 (BIF (Image Alchemy binary information file))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BIF_(Image_Alchemy)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BIF_(Image_Alchemy)), CC0
- <http://tex.imm.uran.ru/alchemy.pdf>
- <https://archive.org/details/alchemy.1.10.tar>
