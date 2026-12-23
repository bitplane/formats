---
id: print-technik
name: "Print-Technik"
also_known_as: []
kinds: ["raster"]
extensions: ["pir"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Print-Technik"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hir"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Print-Technik

Print-Technik was a company that produced scanner and digitizer hardware and software for the Atari line of computers.

## How to recognise it

`.pir` files begin with `0x0F0F0001`.

Names other tools give it: `Print-Technik/PRO89xx Raw data bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header with size, plain greys |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: hir](https://sembiance.com/fileFormatSamples/image/hir/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Atari_Falcon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Print-Technik), CC0
- [dexvert: `src/format/image/hir.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hir.js)
- [recoil: `recoil.fu` line 14567](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14567)
