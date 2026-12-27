---
id: mysewnet-cross-stitcher-krz
name: "mySewnet Cross Stitcher design (KRZ)"
also_known_as: ["KRZ"]
kinds: ["vector"]
extensions: ["krz"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["mySewnet"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the oldest samples"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# mySewnet Cross Stitcher design (KRZ)

The working file of mySewnet Cross Stitcher, a program that makes cross stitch designs for embroidery machines. The stitches for the machine are saved in another format, for which the program prefers VP4.

## How to recognise it

Only the ending is known.

## Versions and variants

The older 6D Embroidery software had `.krz` files too. Files made by older versions of the program load, and their thread colours are matched to the threads of the newer one. Nothing is said about how the files differ.

## What opens it

| Program | What it does |
|---|---|
| [mySewnet Cross Stitcher](https://softwarehelp.mysewnet.com/MSW/140/CrossStitcher/Topics/File_Formats.htm) (Windows, Mac) | reads and writes |

Ursa Software, the maker of WinStitch and MacStitch, [offers to convert](https://sites.fastspring.com/ursasoftware/product/WinPrem) the files for its customers.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mySewnet Cross Stitcher: file formats](https://softwarehelp.mysewnet.com/MSW/140/CrossStitcher/Topics/File_Formats.htm)

One search found no layout and no open reader.
- [mySewnet Cross Stitcher, reference guide](https://download.mysewnet.com/Education/MSW/140/PDF/mySewnetCrossStitcher_RefGuide_Win140.pdf), 2024, 165 pages

## Samples

- [mySewnet samples](https://download.mysewnet.com/Samples/mySewnetSamples_120.zip), a ZIP file of 159 MB from the maker, for the exercises in the guides. It has 421 `.krz` files, from 149 bytes to nearly 2 MB, dated 2004 to 2019. Only its list of contents was read.

## Original software

- [CREATIVATE Embroidery Software](https://www.creativate.com/pages/get-software), the new name of mySewnet's software, version 1.10.0, for Windows 10 or later and macOS 10.15 or later. It needs a [free account](https://www.creativate.com/pages/faqs) before it runs

It was not opened for this page.

## Related formats

- [VP4 embroidery](../v/vp4-embroidery.md): the format it saves stitches in
- [mySewnet Digitizing EDO design](../m/mysewnet-edo-embroidery.md): the working file of another program of the same maker

## Technical specification

No description of the layout was found.

## Open questions and notes

- [Krita](../k/krita.md) also uses the ending `.krz`, for a painting. The two have nothing in common. A Krita file is a ZIP file, and what this one starts with isn't known.

## Sources

- Date: the oldest of the maker's samples are dated April 2004 in their ZIP file
- [mySewnet Cross Stitcher for Windows: file formats](https://softwarehelp.mysewnet.com/MSW/140/CrossStitcher/Topics/File_Formats.htm)
- [mySewnet Cross Stitcher for Mac: file formats](https://softwarehelp.mysewnet.com/MSM/120/CrossStitcher/Topics/File_Formats.htm)
- [Ursa Software: conversion service](https://sites.fastspring.com/ursasoftware/product/WinPrem)
- [mySewnet Cross Stitcher, reference guide](https://download.mysewnet.com/Education/MSW/140/PDF/mySewnetCrossStitcher_RefGuide_Win140.pdf)
- [6D Embroidery: questions and answers](https://softwarehelp.mysewnet.com/FAQ/6d_embroidery_faq.html)
- [CREATIVATE: get the software](https://www.creativate.com/pages/get-software)
- [CREATIVATE: questions and answers](https://www.creativate.com/pages/faqs)
- [mySewnet samples](https://download.mysewnet.com/Samples/mySewnetSamples_120.zip): list of contents
