---
id: packard-instantimager
name: "Packard InstantImager image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Packard"]
first_released: "<=2005"
date_basis: "year of the ImageJ plug-in that reads it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "second reader"]
---

# Packard InstantImager image

Pictures from Packard's InstantImager, a machine that counts the radiation from gels and similar samples. Each pixel is a count.

## How to recognise it

- The file starts with the bytes `KAJ` and 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [InstantImager Reader for ImageJ](https://imagej.net/ij/plugins/iireader.html) | Opens the picture and lists the settings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [InstantImager Reader](https://imagej.net/ij/plugins/iireader.html), by George H. Silva; he worked out the layout with a hex editor and, in his words, some guess work
- [InstantImager_Reader.java](https://imagej.net/ij/plugins/download/InstantImager_Reader.java), the plug-in's source, the only one used here

## Samples

None recorded yet.

## Original software

- The program that ran the machine, on Windows 3.x or 95

## Related formats

- [PerkinElmer Densitometer PDS](../p/perkinelmer-densitometer-pds.md): PerkinElmer later bought Packard
- [Fuji BAS image plate scan (IMG and INF)](../f/fuji-bas-img-inf.md): another scanner for radioactive samples whose files end in `.img`

## Technical specification

| Offset | Type | Content |
| --- | --- | --- |
| 0 | 4 bytes | `KAJ`, 0 |
| 9 | uint16, low byte first | Offset of the settings |
| 26 | uint16, low byte first | Offset of the picture; the pixels start one byte after it |

The settings come in this order, numbers with the low byte first:

| Size | Content |
| --- | --- |
| 17 | User |
| 33 | Project |
| 2 + 2 | Width and height |
| 10 | Not known |
| 2 | Largest count |
| 42 | Not known |
| 2 | Count at which the machine was set to stop |
| | Not known |
| 2 x 4 | Left, top, width and height of the region to watch, each stored doubled |
| 134 | Not known |
| 4 | Time after which the machine was set to stop, in seconds |
| 3 | Not known |
| 11 | Serial number |
| 6 | Date: second, minute, hour, day, month, year less 1900 |
| 1 | Not known |
| 4 | Time taken, in seconds |

The pixels are 16-bit unsigned counts, row by row. Zero is shown white.

## Open questions and notes

- The plug-in hands the pixels to ImageJ without choosing a byte order. ImageJ then takes the high byte first, although the numbers in the header are the other way round. This looks odd and wasn't tested.

## Sources

- [InstantImager Reader](https://imagej.net/ij/plugins/iireader.html)
- [InstantImager_Reader.java](https://imagej.net/ij/plugins/download/InstantImager_Reader.java)
