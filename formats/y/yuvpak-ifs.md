---
id: yuvpak-ifs
name: "YuvPak fractal image"
also_known_as: ["IFS", "YUVPAK"]
kinds: ["raster"]
extensions: ["ifs"]
mime_types: []
platforms: ["DOS"]
developers: ["W. D. Young"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# YuvPak fractal image

The output of YUVPAK, an early program for fractal compression by W. D. Young, for DOS on a 386. Its version 2.0, of January 1993, packs only pictures of 256 × 256 pixels in 24-bit colour, given as Targa files.

## How to recognise it

No signature is described. The file begins with a header of 12 bytes.

## Versions and variants

The text describes version 2.0, "Color Targa version". It doesn't say how the files of an earlier version differ.

## What opens it

| Program | What it does |
|---|---|
| YUVPAK 2.0 | the program itself, for DOS; it came with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [YUVPAK on the Atari Forum wiki's mirror](http://temlib.org/AtariForumWiki/index.php/YUVPAK): the text that came with the program, with the method and the size of the parts.

## Samples

None recorded yet.

## Original software

- YUVPAK for DOS, with its source in C, as `YUV20.ZIP` (31 January 1993) in the folder `PROGRAMM/DOS_GRAF` of the disc [Pegasus Grafik 2.0](https://archive.org/details/pegasus_grafik_2) (1994). By its name this is version 2.0; the list on the disc says 2.1
- `YUV20.ZIP` was also on the disc of the book [Visual C++ Power Toolkit](https://archive.org/details/visualcpowertool0000lein) (1995); only the book is on archive.org

None of them was opened for this page.

## Related formats

- [Fractal Image Format](../f/fractal-image-format.md), the format of Iterated Systems, which sold the method.

## Technical specification

Only the outline is described:

- The header of 12 bytes holds the time that the packing took, the allowed error and room for later use. A reader doesn't need it.
- The picture is cut into blocks of 8 × 8 pixels. A block that can't be matched well enough is cut again into four blocks of 4 × 4.
- For each block the file has 40 bits, of which 34 are used. In this method such a record says which larger part of the picture, shrunk and turned, comes closest to the block, and how its brightness and contrast are changed.
- To show the picture, a reader starts with any picture and applies all records again and again.

The text gives sizes of a tenth to a 45th of the original. The method follows a paper by Yuval Fisher.

## Open questions and notes

- The order of the values within the 40 bits, and how the colours are split, aren't in the text. They would have to be taken from the program's source, which is linked above and wasn't opened for this page.

## Sources

- [YUVPAK on the Atari Forum wiki's mirror](http://temlib.org/AtariForumWiki/index.php/YUVPAK)
- [Pegasus Grafik 2.0](https://archive.org/details/pegasus_grafik_2), list of what is on the disc
- [Visual C++ Power Toolkit](https://archive.org/details/visualcpowertool0000lein), list of what is on the disc
- [DP Tool, catalogue 22](https://archive.org/details/dp-tool-22-decembre-1993) (December 1993, in French), page 85: version 2.0 with source, program and a short text
