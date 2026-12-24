---
id: proartisan-compressed
name: "ProArtisan compressed picture"
also_known_as: ["Pro-Artisan compressed screen", "XarcPic"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Clares"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# ProArtisan compressed picture

Packed screen pictures of ProArtisan, a paint program by Clares for Acorn's RISC OS computers. The picture is a screen of 640 × 256 pixels with 256 colours.

## How to recognise it

On RISC OS the file type is &DE2, named `ProArt` or `XarcPic`. No mark inside the file is described.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |
| Translator (John Kortink) | uses the file type for it, says the file type list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): size, colours and file type

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Watford Video Digitiser picture](../w/watford-digitiser.md): another packed picture that ChangeFSI reads
- [Acorn Sprite](../a/acorn-sprite.md): the usual picture format of RISC OS

## Technical specification

The picture is a screen of mode 15: 640 × 256 pixels, one byte per pixel with the fixed 256 colours of the Archimedes. ChangeFSI's document calls the data "mildly" compressed and doesn't say how. It names Clares as its source.

## Open questions and notes

- The packing is not known.

## Sources

- Date: no source
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
