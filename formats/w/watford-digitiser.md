---
id: watford-digitiser
name: "Watford Video Digitiser picture"
also_known_as: ["Watford digitiser picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Watford Electronics"]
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

# Watford Video Digitiser picture

Pictures with 64 levels of grey from the Archimedes Video Digitiser of Watford Electronics. A colour picture is made from three files, taken with a colour converter.

## How to recognise it

On RISC OS the file type is &DFA, named `Picture`. No mark inside the file is described. The digitiser also has "lookup" files of type &DFB.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads single pictures, and a folder with three files as one colour picture |
| Translator (John Kortink) | uses the file type for it, says the file type list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): size, greys, file type and the three files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Pineapple digitiser picture](../p/pineapple-digitiser.md), [Wild Vision Hawk V9 picture](../w/wild-vision-hawk-v9.md): pictures of other digitisers for the same computers

## Technical specification

The picture has 512 × 256 pixels with 64 levels of grey, packed with run lengths. A pixel is drawn half as wide as it is high. The run length codes are not described.

For a colour picture there are three such files in one folder, with the names `red`, `green` and `blue`.

## Open questions and notes

- ChangeFSI's document warns that pictures should be saved "un-dithered", and that automatic brightness spoils a set of three.

## Sources

- Date: no source
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [Chris's Acorns: Watford digitiser](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/WE_Digitiser.html): the hardware
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
