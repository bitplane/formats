---
id: rad-icon-raw
name: "Rad-icon RAW"
also_known_as: ["RadIcon raw", "Rad-Xcam raw"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["raw"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "samples", "specification"]
---

# Rad-icon RAW

Raw pictures from flat X-ray detectors of the brand Rad-icon. They are used for diffraction patterns, among other things. Two quite different files carry the ending `.raw`: one is only the pixels, the other has a header in text and can hold many pictures.

## How to recognise it

- **With a header:** the file starts with the eight characters `02360052`.
- **Without a header:** nothing but the size of the file. See the list of sizes below.

## Versions and variants

- **Pixels only.**
- **With a header**, in use at the Photon Factory in Japan since 2020, according to the reader.

## What opens it

| Program | What it does |
|---|---|
| [IPAnalyzer and ReciPro](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs) (C#) | read both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source of the reader](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs), function `RadIcon`
- [IPAnalyzer README](https://github.com/seto77/IPAnalyzer/blob/314cdd6aed8206e8908cd6a95c567fa1c4b74244/README.md), which lists the detectors

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [IPAnalyzer IPA](../i/ipanalyzer-ipa.md), in which IPAnalyzer keeps the picture

## Technical specification

**Pixels only.** Signed numbers of 16 bits, high byte first, row by row. The reader knows these sizes, each written as width × height:

688 × 2064, 2048 × 2048, 2064 × 1548, 2064 × 2236, 2080 × 2238, 3096 × 3100, 1300 × 4608, 2940 × 4608, 5888 × 4608

The size of the file must be width × height × 2 exactly. The same file size also stands for the picture lying on its side. The reader tries both and keeps the one in which neighbouring rows fit together better.

**With a header.** All values in the header are text. A header of 184 bytes stands at the start:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | place of the first pixel, `0236` |
| 4 | 4 | bytes between two pictures, `0052` |
| 8 | 16 | program that wrote the file |
| 24 | 20 | type of the sensor |
| 44 | 2 | not used |
| 46 | 1 | which corrections were made |
| 47 | 1 | kind of picture |
| 48 | 1 | pixels joined in Y |
| 49 | 1 | pixels joined in X |
| 50 | 1 | direction of reading |
| 51 | 1 | number of bits: `7` for 8 bits. Anything else is read as 16 bits |
| 52 | 4 | number of exposures added up |
| 56 | 8 | exposure time in microseconds |
| 64 | 4 | interval in frames |
| 68 | 4 | number of pictures |
| 72 | 32 | name of the file with the bad pixels |
| 104 | 32 | name of the file with the dark picture |
| 136 | 32 | name of the file with the correction of sensitivity |
| 168 | 8 | width |
| 176 | 8 | height |

Each picture has 52 bytes before its pixels: a number (4 characters), the time (16) and a remark (32). So the first pixel is at 236, which is what the first field says. The pixels are bytes, or signed numbers of 16 bits with the low byte first.

## Open questions and notes

- The two kinds have opposite orders of bytes.
- The reader takes the two numbers at the start as a mark. It doesn't use them to find the pixels, so a file with other values there is refused.
- The reader's text for the user calls the exposure time microseconds and milliseconds in one line. Its comments say microseconds.
- Only this one reader was found.
- Still to find: a description by the maker of the detectors
- Still to find: the meaning of the codes in the header

## Sources

- Date: no source
- [Source of the reader](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs)
- [IPAnalyzer README](https://github.com/seto77/IPAnalyzer/blob/314cdd6aed8206e8908cd6a95c567fa1c4b74244/README.md)
