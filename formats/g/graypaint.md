---
id: graypaint
name: "GrayPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["pdb"]
mime_types: []
platforms: ["Palm OS"]
developers: []
first_released: "<=2001"
date_basis: "estimate, with a sourced limit of <=2001"
registry_ids:
  just_solve: "GrayPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# GrayPaint

GrayPaint is a paint program for Palm OS pocket computers. Its pictures have 16 shades of grey. They are kept together in one database file, `GrayPaintDB.pdb`.

## How to recognise it

Based on the demo GrayPaintDB.pdb file, we're assuming that GrayPaint PDB files have ASCII "`DATAGrP?`" at offset 60. (The last character is a literal question mark, not a wildcard.)

## Versions and variants

Versions 2.0 (2001), 2.1 and 2.2.3 of the program are known.

## What opens it

No open reader for the full picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| GraphicConverter (Macintosh, commercial) | said to import it, according to the ArchiveTeam wiki |

## Documentation

- [GrayPaint 2.2.3 documentation](http://www.questions.cz/download/GrayPaint2.txt)
- [GrayPaint 2.1 website](https://web.archive.org/web/20020202212637/http://questions.hyperlink.cz/release.html#%23GrayPaint2) (2002 archive)

## Samples

None recorded yet.

## Original software

- [Gray Paint 2.0](https://archive.org/details/tucows_171527_Gray_Paint) (2001), Palm OS, archive.org

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #820 (GrayPaint (Palm OS))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GrayPaint), CC0
- Date limit: [archive.org: Gray Paint](https://archive.org/details/tucows_171527_Gray_Paint) (catalogue entry)
