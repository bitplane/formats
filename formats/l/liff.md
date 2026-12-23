---
id: liff
name: "LIFF"
also_known_as: ["Openlab LIFF", "Layered Image File Format"]
kinds: ["scientific or geospatial"]
extensions: ["liff"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "LIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# LIFF

LIFF (Layered Image File Format) is the file of Openlab, a program for microscope pictures. One file holds many pictures, or layers. The ArchiveTeam wiki says the name was apparently inspired by the book The Meaning of Liff. Openlab was later on PerkinElmer's website.

## How to recognise it

Begins with `00 00 FF FF`, then `impr`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2 | not found | Pixels stored plain or as Macintosh PICT | [Bio-Formats source](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/OpenlabReader.java) |
| 5 | 2009 or earlier | Longer file positions; pixels packed with LZO, or as PICT | [Bio-Formats source](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/OpenlabReader.java) |

Version 5 goes with Openlab 5.

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/supported-formats.html) | reads versions 2 and 5; refuses some kinds of layer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The Wikipedia article and the Openlab product page that the ArchiveTeam wiki links are gone.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PICT](../p/pict.md): used for the pixels of some layers

## Technical specification

From Bio-Formats' source. After the signature come the version, the number of layers and the place of the first one. The file is then a chain of tagged blocks, each saying where the next one is. Positions are 4 bytes in version 2 and 8 bytes in version 5. A picture block has the size, the pixel type and a name; others hold colour tables, sizes in real units and user notes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LIFF), CC0
- [Bio-Formats: `OpenlabReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/OpenlabReader.java)
