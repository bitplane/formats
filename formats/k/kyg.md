---
id: kyg
name: "KYG"
also_known_as: []
kinds: ["raster"]
extensions: ["kyg"]
mime_types: []
platforms: ["FM Towns"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "KYG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kyssKYG"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# KYG

KYG is an image file format found on the FM Towns computers.

## How to recognise it

Names other tools give it: `KYG bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| wuimg | decodes the picture: a full decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)

## Documentation

C code that describes and parses this format: <https://gist.github.com/Sembiance/2ee395b8d3ebf5e6bfce12918c6aceb4>

## Samples

- [dexvert samples: kyssKYG](https://sembiance.com/fileFormatSamples/image/kyssKYG/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files start with ASCII `KYGformat ver`

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KYG), CC0
- [dexvert: `src/format/image/kyssKYG.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kyssKYG.js)
- [wuimg: `src/lib/kyg.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/kyg.c)
