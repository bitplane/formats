---
id: imaging-technology-img
name: "Imaging Technology IMG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: ["DOS"]
developers: ["Imaging Technology"]
first_released: "<=1988"
date_basis: "sourced limit: the date of a thesis that describes the functions"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Imaging Technology IMG

A picture format that XnView lists under the name Imaging Technology. Imaging Technology, Inc. made picture boards for the PC. Its library ITEX stored pictures as files with the ending `.IMG`, so these are very probably the files that XnView means.

## How to recognise it

Extension `.img`. No signature was found.

## Versions and variants

The library could store a picture packed or not packed, with a comment of up to 200 characters.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Image Alchemy | writes it, says its manual (closed) |
| XnView | named in its format list, depth unknown |

## Documentation

- [Code optimization of speckle reduction algorithms for image processing of rocket motor holograms](https://archive.org/details/codeoptimization00kaes), Naval Postgraduate School, December 1988: programs in C for the board PCVISION with the library ITEX/PC
- [Implementation of ImageActionplus software for improved image analysis of solid propellant combustion holograms](https://archive.org/details/implementationof00hock), Naval Postgraduate School, September 1989: the same programs for the board PCVISIONplus. It describes the functions `SAVIM` and `READIM`, which store and read a picture
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998, page 172: the pixels are 8-bit greys, and "little is known about this format"

## Samples

None recorded yet.

## Original software

- ImageAction, the program for the PCVISION boards, and the libraries ITEX/PC and ITEX/PCplus; Imaging Technology, DOS. No copy was found, and no copy of their manuals

## Related formats

- [Hamamatsu HiPic image](../h/hamamatsu-hipic.md): the readers of that format call it ITEX too. It also has a comment of free length and a packed form, so the two are probably related, but no source says so

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [thesis of December 1988](https://archive.org/details/codeoptimization00kaes)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 210
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998
- The two theses above
