---
id: cut-amstrad
name: "CUT (Amstrad)"
also_known_as: ["Stop Press CUT"]
kinds: ["raster"]
extensions: ["cut"]
mime_types: []
platforms: ["Amstrad CPC", "Amstrad PCW"]
developers: []
first_released: "<=1988"
date_basis: "sourced limit: Stop Press in a magazine"
registry_ids:
  just_solve: "CUT (Amstrad)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "original software"]
---

# CUT (Amstrad)

Black and white pictures from Stop Press, a program for making pages on the Amstrad CPC and PCW computers. Later programs such as MicroDesign also use it. It has nothing to do with the [CUT format of Dr. Halo](../d/dr-halo-cut.md).

## How to recognise it

There is no signature.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: "experimentally reconstructed" layout, in its own words; not independently checked |

PNGCrushCS says its layout came from: published spec (a third-party description, itself "experimentally reconstructed").

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The CUT image format](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html#cut)
- [8000 Plus 19, April 1988](https://archive.org/details/8000-plus-magazine-19): a short test of Stop Press, by AMS
- [8000 Plus 20, May 1988](https://archive.org/details/8000-plus-magazine-20): has a tip for turning a full screen of Stop Press, a `.SPC` file, into the picture that shows at the start

## Samples

- [mdaspec.com](http://www.classiccmp.org/cpmarchives/cpm/mirrors/ftp.demon.com/pub/cpm/mdaspec.com) ([PMA](https://fileformats.archiveteam.org/wiki/PMA) format) → diagram.cut

## Original software

None recorded yet.

## Related formats

- [Dr. Halo CUT](../d/dr-halo-cut.md): another format with the same extension

## Technical specification

From the [description](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html) linked above, which was worked out by trying and is not official. The file starts with a code for the height and a code for the width, 2 bytes each. The height is the code plus 3, divided by 2; the width is the code plus 2. The pixels follow row by row, one bit each, with the leftmost pixel in the highest bit. A row takes the width plus 8, divided by 8 and rounded down, in bytes, so there is one unused byte when the width is a multiple of 8.

## Open questions and notes

None recorded yet.

## Sources

- Date: [8000 Plus 19, April 1988](https://archive.org/details/8000-plus-magazine-19), which calls Stop Press for the PCW new
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CUT_(Amstrad)), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/MicroDesignCut>
- <http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html>
