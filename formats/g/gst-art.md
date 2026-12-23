---
id: gst-art
name: "GST ART"
also_known_as: ["Greenstreet drawing"]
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
  dexvert: ["greenstreetDrawing"]
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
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

The second kind belongs to the later programs of GST and Greenstreet Software, such as Draw 3 (2001) and DesignWorks. It begins, like all compound files, with `D0 CF 11 E0`. TrID calls it "Greenstreet Art drawing".

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies the second kind only |

## Documentation

None found yet.

## Samples

- [dexvert samples: greenstreetDrawing](https://sembiance.com/fileFormatSamples/image/greenstreetDrawing/)
- dexvert's author found only a handful of different files, all inside compound files

## Original software

- [Greenstreet Publishing Suite 99](https://archive.org/details/PUBSUITE99), Windows, archive.org
- [GSP DesignWorks 3.5](https://archive.org/details/GSPVarietyPack), Windows, archive.org
- [Greenstreet Draw 4](https://archive.org/details/draw-4_202403), Windows, archive.org
- [Draw 3](https://archive.org/details/draw-3-greenstreet-2001) (2001), Windows, archive.org

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 923](https://github.com/Hawkynt/PNGCrushCS/issues/923)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GST_ART>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GST_ART), CC0
- <https://pronom.nationalarchives.gov.uk/fmt/1877>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Greenstreet Art drawing (old))
- Date of Greenstreet drawing: <https://archive.org/details/draw-3-greenstreet-2001>
- [dexvert: `src/format/image/greenstreetDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/greenstreetDrawing.js)
- <https://pronom.nationalarchives.gov.uk/fmt/1878>
- <https://archive.org/details/draw-3-greenstreet-2001>
- [PRONOM: GST Art File 2](https://pronom.nationalarchives.gov.uk/fmt/1878)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Greenstreet Art drawing)
