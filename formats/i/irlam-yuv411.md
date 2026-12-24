---
id: irlam-yuv411
name: "Irlam YUV 411 picture"
also_known_as: ["Irlam Instruments YUV 411"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Irlam Instruments"]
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

# Irlam YUV 411 picture

Pictures of the video digitisers of Irlam Instruments for Acorn computers, with full brightness for every pixel and colour for every fourth.

## How to recognise it

The file starts with `IRLAM YUV 411`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark and the number of bits
- [Irlam 24i16 user guide](https://chrisacorns.computinghistory.org.uk/docs/Irlam/Irlam_24i16UG.pdf): the digitiser's video types, among them YUV 4:1:1 with 20,480 bytes for 160 × 128 pixels; it doesn't describe this file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Irlam scanner picture](../i/irlam-scanner.md): another picture format of the maker

## Technical specification

After the mark come pixels with 7 bits of brightness (Y) and up to 7 bits each for the two colour differences (U and V). The name says 4:1:1, so four pixels in a row share one U and one V. The rest of the header, the order of the samples and the packing of the bits were not found.

## Open questions and notes

- That the file belongs to the digitisers and not to the scanners of the maker is a conclusion from the YUV pixels; the document doesn't say it.

## Sources

- Date: no source
- [Chris's Acorns: Irlam 24i16](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Irlam_24i16.html)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Irlam 24i16 user guide](https://chrisacorns.computinghistory.org.uk/docs/Irlam/Irlam_24i16UG.pdf)
