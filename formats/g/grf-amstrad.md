---
id: grf-amstrad
name: "GRF (Amstrad)"
also_known_as: []
kinds: ["raster"]
extensions: ["grf"]
mime_types: []
platforms: ["Amstrad PCW"]
developers: ["Database Software"]
first_released: "<=1988"
date_basis: "sourced limit: The Desktop Publisher in a magazine"
registry_ids:
  just_solve: "GRF (Amstrad)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software"]
---

# GRF (Amstrad)

GRF is a simple black-and-white picture format of The Desktop Publisher, a program for the Amstrad PCW computers.

## How to recognise it

Extension `.grf`. There is no signature; the size of the file must fit the width and height.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads and writes; made from the description below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The GRF image format](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html#grf): worked out by experiment, says its author
- [8000 Plus 20, May 1988](https://archive.org/details/8000-plus-magazine-20): a short test of The Desktop Publisher, by Database Software. It says nothing about the format

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. No page of the maker about it is known.

## Related formats

None recorded yet.

## Technical specification

From the description: width and height (2 bytes each), then one bit per pixel, line by line. Each line fills whole bytes. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: [8000 Plus 19, April 1988](https://archive.org/details/8000-plus-magazine-19), where the program is on sale
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GRF_(Amstrad)), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MicroDesignGrf>
- <http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html>
- [8000 Plus 20, May 1988](https://archive.org/details/8000-plus-magazine-20)
