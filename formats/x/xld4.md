---
id: xld4
name: "XLD4"
also_known_as: []
kinds: ["raster"]
extensions: ["q4", "q4d"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "XLD4"
  pronom: ["fmt/1447", "fmt/1448"]
  wikidata: []
  loc: []
  dexvert: ["q4"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# XLD4

XLD4 (maybe also called Q4) is a raster graphics format that was used mainly in Japan. An image consists of two files: a .q4 file, and a .q4d file.

## How to recognise it

Q4 files have ASCII "`MAJYO`" at offset 11.

Q4D files begin with the ASCII "===============>>>>> XLD4 GRAPHIC DATA  DOCUMENT <<<<<===============" and are in character encoding IBM-932/IBM-943

Names other tools give it: `XLD4 bitmap`, `XLD4(Q4) picture`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| XLD4 (Bitmap Image) | not given | [fmt/1447](https://pronom.nationalarchives.gov.uk/fmt/1447) |
| XLD4 (Graphic Data Document) | not given | [fmt/1448](https://pronom.nationalarchives.gov.uk/fmt/1448) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header MAJYO, packed 16 colours; only .q4 is listed, not .q4d |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [q4toppm](https://sourceforge.net/p/recoil/bugs/14/attachment/q4toppm.zip)

## Documentation

### More links

- <https://sourceforge.net/p/recoil/bugs/14/>

## Samples

- [XLD4_images.zip](https://sourceforge.net/p/recoil/bugs/14/attachment/XLD4_images.zip)
- [dexvert samples: q4](https://sembiance.com/fileFormatSamples/image/q4/)
- [dexvert samples: q4d](https://sembiance.com/fileFormatSamples/text/q4d/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XLD4), CC0
- [dexvert: `src/format/image/q4.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/q4.js)
- [recoil: `recoil.fu` line 9891](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9891)
