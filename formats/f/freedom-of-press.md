---
id: freedom-of-press
name: "Freedom of Press"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["001", "fop"]
mime_types: []
platforms: []
developers: []
first_released: "<=1988"
date_basis: "sourced"
registry_ids:
  just_solve: "Freedom of Press"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# Freedom of Press

Freedom of Press was an application for interpreting and rasterizing [PostScript](https://fileformats.archiveteam.org/wiki/PostScript) files. It was developed by a company named Custom Applications. This article describes its native raster graphics format.

## How to recognise it

A Freedom of Press raster "file" consists of two files: a text-based file named info.* containing image attributes, and another file usually named output.* containing the [raw bitmap](../r/raw-bitmap.md). The two filenames have the same extension, which can be anything, but is usually .001, .002, etc.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

- Notes: a text info.* file plus a raw output.* bitmap

## Samples

None recorded yet.

## Original software

- Freedom of Press 3.0; classic Mac
- Where: user manual for version 3.0 on archive.org; no program copy found
- Best starting point available: nothing found yet
- Remark: only the manual was found

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Here is an example of an info file, as produced by [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy):

 Information about OUTPUT.001 for device Raster-BW-1bit
  72.000000 : X resolution
  72.000000 : Y resolution
 1 : bits per color
 1 : colors per pixel
 0040 : bytes per scan line
 00001 : First scanline
 00200 : Last scanline

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Freedom_of_Press>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Freedom_of_Press), CC0
- <https://archive.org/details/freedom-of-press-3.0-user-manual>
