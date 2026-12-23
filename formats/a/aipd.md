---
id: aipd
name: "AIPD"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["aipd"]
mime_types: []
platforms: []
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AIPD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aipdNI"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# AIPD

AIPD is a proprietary raster image format associated with National Instruments products such as LabVIEW.

## How to recognise it

Files apparently begin with the ASCII signature "`AIPD`".

Names other tools give it: `AIPD bitmap`, `AIPD :aipd:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: grey or colour; its list calls the colour order "uncertain" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [wuimg](https://codeberg.org/kaleido/wuimg)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [National Instruments web site](http://www.ni.com/)

## Samples

- [dexvert samples: aipdNI](https://sembiance.com/fileFormatSamples/image/aipdNI/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

At least some AIPD files appear to have a 512-byte header, followed by uncompressed image data with 4 bytes/pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AIPD), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
