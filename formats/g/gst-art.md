---
id: gst-art
name: "GST ART"
also_known_as: []
kinds: ["vector"]
extensions: ["art"]
mime_types: []
platforms: []
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "GST ART"
  pronom: ["fmt/1877", "fmt/1878"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# GST ART

GST Technology based in the United Kingdom, developed drawing software in the early 1990's to be a companion to its DTP software. GST Designworks, 1st Design, then PressworksDraw. (source: <https://ia800907.us.archive.org/view_archive.php?archive=/22/items/PUBSUITE99/PUBSUITE99.ISO&file=GSTABOUT.HTM)> Software engine was licensed to other distributors using names like, GSP DesignWorks, IMSI TurboDraw, NEBS DesignMagic, WizardWorks CompuWorks Designer.  (source: <https://web.archive.org/web/19970222164645/http://www.gstsoft.com/drawlist.htm)> Later in 2001 GST merged with eGames of Europe to form Greenstreet Software, where they released Greenstreet Draw,  (source: <http://www.bmsoftware.com/greenstreetdraw3.htm)>

## How to recognise it

Drawing software for these titles produce a vector based drawing file format with the .ART extension. Early versions were a binary format with the header `47 53 54 3A 41 52 54 00`  starting at byte 16. This is `GST:ART` in ascii. Later the software was updated to include OLE support and the file format changed to an OLE2 [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File). The contents of the container have the same header information.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| GST Art File | 1 | [fmt/1877](https://pronom.nationalarchives.gov.uk/fmt/1877) |
| GST Art File | 2 | [fmt/1878](https://pronom.nationalarchives.gov.uk/fmt/1878) |

## What opens it

No open reader for the full picture was found.

## Documentation

- Notes: none found; PRONOM fmt/1877 and fmt/1878 have signatures

## Samples

None recorded yet.

## Original software

- GSP DesignWorks 3.5, Greenstreet Publishing Suite 99, Draw 4; Windows; full program
- Where: no copy found (archive.org title search: 1st design OR "gst")
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Software & Samples

- [Greenstreet Publishing Suite 99](https://archive.org/details/PUBSUITE99)
- [GSP DesignWorks 3.5](https://archive.org/details/GSPVarietyPack)
- [Greenstreet Draw 4](https://archive.org/details/draw-4_202403)

## Open questions and notes

- Other work: PNGCrushCS open issue #923 (GST ART)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GST_ART>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GST_ART), CC0
- <https://pronom.nationalarchives.gov.uk/fmt/1877>
- `sources/p2/orig.json` (survey file; public link needed)
