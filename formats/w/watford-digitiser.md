---
id: watford-digitiser
name: "Watford Video Digitiser picture"
also_known_as: ["Watford digitiser picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Watford Electronics"]
first_released: "<=1988"
date_basis: "sourced limit: the date of an update for its program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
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
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): the run length codes

## Samples

None recorded yet.

## Original software

- [Archimedes Digitiser Utilities Disc](https://chrisacorns.computinghistory.org.uk/Software/WE_Digitiser.zip), Watford Electronics, in [Chris's Acorns' list of software](https://chrisacorns.computinghistory.org.uk/Software.html)
- [Archimedes Image Manager 3.00](https://archive.org/download/cdrom-riscos-br2-cd1/BikeRide2Cd1.iso/HENSA/GRAPHICS/AIM.ARC), Delft University of Technology, 1993: its [description](https://archive.org/download/cdrom-riscos-br2-cd1/BikeRide2Cd1.iso/HENSA/GRAPHICS/AIM.TXT) says that it works with the digitisers of Watford and Wild Vision

None of the programs was opened for this page.

## Related formats

- [Pineapple digitiser picture](../p/pineapple-digitiser.md), [Wild Vision Hawk V9 picture](../w/wild-vision-hawk-v9.md): pictures of other digitisers for the same computers

## Technical specification

The picture has 512 × 256 pixels with 64 levels of grey, packed with run lengths. A pixel is drawn half as wide as it is high. There is no header, and the rows go from top to bottom.

By ChangeFSI's source code the upper two bits of each byte are a code and the lower six bits a number:

| Code | Meaning |
|---|---|
| 0 | one pixel with the number as its grey level |
| 1 | the level of the last pixel less one, as often as the number says |
| 2 | the level of the last pixel again, as often as the number says |
| 3 | the level of the last pixel plus one, as often as the number says |

A run can go on in the next row.

For a colour picture there are three such files in one folder, with the names `red`, `green` and `blue`.

## Open questions and notes

- ChangeFSI's document warns that pictures should be saved "un-dithered", and that automatic brightness spoils a set of three.

## Sources

- [List of the files in the Penultimate RISC OS Archive](https://archive.org/download/riscos-penultimate-archive/The_Penultimate_RISC_OS_Archive.7z/): update files for the digitiser's program, dated December 1988, among the discs of RISC OS 2 (`Support/Watford/Digitiser`)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [Chris's Acorns: Watford digitiser](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/WE_Digitiser.html): the hardware
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
