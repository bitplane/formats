---
id: gst-art
name: "GST ART"
also_known_as: []
kinds: ["vector"]
extensions: ["art"]
mime_types: []
platforms: ["Windows"]
developers: ["GST Technology", "Greenstreet Software"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "GST ART"
  pronom: ["fmt/1877", "fmt/1878"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# GST ART

ART is the drawing format of programs by GST, a British company: GST DesignWorks, 1st Design and PressworksDraw. GST later became Greenstreet Software.

## How to recognise it

Drawing software for these titles produce a vector based drawing file format with the .ART extension. Early versions were a binary format with the header `47 53 54 3A 41 52 54 00`  starting at byte 16. This is `GST:ART` in ascii. Later the software was updated to include OLE support and the file format changed to an OLE2 [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File). The contents of the container have the same header information.

## Versions and variants

| Version | How to tell | Source |
|---|---|---|
| 1 | `GST:ART` at offset 16 | [PRONOM fmt/1877](https://pronom.nationalarchives.gov.uk/fmt/1877) |
| 2 | Microsoft compound file | [PRONOM fmt/1878](https://pronom.nationalarchives.gov.uk/fmt/1878) |

The second kind has its own page: [Greenstreet drawing](../g/greenstreet-drawing.md).

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [Greenstreet Publishing Suite 99](https://archive.org/details/PUBSUITE99), Windows, archive.org
- [GSP DesignWorks 3.5](https://archive.org/details/GSPVarietyPack), Windows, archive.org
- [Greenstreet Draw 4](https://archive.org/details/draw-4_202403), Windows, archive.org

## Related formats

- [Greenstreet drawing](../g/greenstreet-drawing.md): the second kind

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #923 (GST ART)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GST_ART>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GST_ART), CC0
- <https://pronom.nationalarchives.gov.uk/fmt/1877>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Greenstreet Art drawing (old))
