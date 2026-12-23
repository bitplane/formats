---
id: olympus-fluoview-image
name: "Olympus FluoView Image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["oib", "oif"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Olympus FluoView Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# Olympus FluoView Image

Olympus FluoView Images are created for confocal microscopy (source: <https://github.com/cgohlke/oiffile/)>
 (source: <https://docs.openmicroscopy.org/bio-formats/5.8.2/formats/olympus-fluoview-fv1000.html)>

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: its source reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

- OIF files or “Original Imaging Format” are settings files for a multi-part format.
- OIB files or "Olympus Image Binary" are single files in a [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. They contain a ASCII text file within the container named "OibInfo.txt"

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Olympus_FluoView_Image), CC0
- `sources/p3/bf/FV1000Reader.java` (survey file; public link needed) (github.com/ome/bioformats)
