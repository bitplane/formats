---
id: aipd
name: "AIPD"
also_known_as: ["APD"]
kinds: ["scientific or geospatial"]
extensions: ["apd", "aipd"]
mime_types: []
platforms: ["Windows"]
developers: ["National Instruments"]
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: perhaps 1995"
registry_ids:
  just_solve: "AIPD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aipdNI"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# AIPD

The internal picture format of National Instruments' vision software for LabVIEW. It holds any kind of picture that software can handle, together with its calibration.

## How to recognise it

The first four bytes are `AIPD`. TrID confirms this from 11 files. National Instruments gives the extension as `.apd`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: grey or colour; its list calls the colour order "uncertain" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [National Instruments: Reading and writing image files](https://www.ni.com/en/support/documentation/supplemental/06/reading-and-writing-image-files.html): describes the purpose, not the layout

## Samples

- [dexvert samples: aipdNI](https://sembiance.com/fileFormatSamples/image/aipdNI/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

National Instruments says the data is not compressed. The rest is from wuimg's source, which reads only two kinds. Numbers are big-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `AIPD` |
| 4 | 4 | skipped |
| 8 | 2 | bits per pixel: 8 for grey, 32 for colour |
| 10 | about 8 | fixed values |
| after | 2 + 2 | width, height |
| 512 | | pixels; colour ones are alpha, red, green, blue |

wuimg notes that it is not sure of the colour order.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AIPD), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- [National Instruments: Reading and writing image files](https://www.ni.com/en/support/documentation/supplemental/06/reading-and-writing-image-files.html)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AIPD bitmap`
