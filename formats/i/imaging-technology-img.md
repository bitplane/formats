---
id: imaging-technology-img
name: "Imaging Technology IMG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: ["DOS"]
developers: ["Imaging Technology"]
first_released: "<=1986"
date_basis: "sourced limit: a thesis of June 1986 that saves and reads the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Imaging Technology IMG

A picture format that XnView lists under the name Imaging Technology. Imaging Technology, Inc. made picture boards for the PC. Its program ImageAction and its library ITEX stored pictures as files with the ending `.IMG`, so these are very probably the files that XnView means.

## How to recognise it

Extension `.img`. No signature was found.

A thesis of 1986 says how files of ImageAction are built: a header of 64 bytes, then the comment, if there is one, then the pixels as bytes from 0 to 255. A picture of 256 by 256 pixels without a comment is 65,600 bytes long.

## Versions and variants

The library could store a picture packed or not packed, with a comment of up to 200 characters.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Image Alchemy | writes it, says its manual (closed) |
| XnView | named in its format list, depth unknown |

## Documentation

- [Image analysis of solid propellant combustion holograms using an ImageAction software package](https://archive.org/details/imageanalysisofs00redm), Naval Postgraduate School, June 1986: pages 24 and 64 describe the file, and a short BASIC program there reads it. The thesis names the maker's own manual, "The ImageAction Users Guide", version 2.0, May 1985; no copy of that was found
- [Code optimization of speckle reduction algorithms for image processing of rocket motor holograms](https://archive.org/details/codeoptimization00kaes), Naval Postgraduate School, December 1988: programs in C for the board PCVISION with the library ITEX/PC
- [Implementation of ImageActionplus software for improved image analysis of solid propellant combustion holograms](https://archive.org/details/implementationof00hock), Naval Postgraduate School, September 1989: the same programs for the board PCVISIONplus. It describes the functions `SAVIM` and `READIM`, which store and read a picture
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998, page 172: the pixels are 8-bit greys, and "little is known about this format"

## Samples

None recorded yet.

## Original software

Floppy images of the libraries. By their labels, four are source code, which should show how the pictures are stored. The disks were not opened for this page:

- [ITEX PCplus Source Version 1.6](https://archive.org/details/itex-pcplus-source-version-1.6), 1996, two disks: the library for the PCVISIONplus board
- [ITEX 100 Source Version 2.3](https://archive.org/details/itex-100-source-version-2.3), 1990
- [CFG ITEX Source Version 2.0](https://archive.org/details/cfg-itex-source-version-2.0), 1994, two disks
- [ITEX OFG Source Version 2.0](https://archive.org/details/itex-ofg-source-version-2.0), 1996, and a [demo of ITEX OFG 2.0](https://archive.org/details/itex-ofg-demo-version-2.0), 1991

The years are those given on archive.org. No copy was found of ImageAction, of ITEX/PC, or of the manuals.

## Related formats

- [Hamamatsu HiPic image](../h/hamamatsu-hipic.md): the readers of that format call it ITEX too. It also has a header of 64 bytes, a comment of free length and a packed form, so the two are probably related, but no source says so

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [thesis of June 1986](https://archive.org/details/imageanalysisofs00redm)
- [Thesis of December 1988](https://archive.org/details/codeoptimization00kaes)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 210
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998
- The thesis of September 1989 above
