---
id: ap
name: "AP*"
also_known_as: []
kinds: ["raster"]
extensions: ["256", "ap2", "apa", "apc", "plm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AP*"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["apStar"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# AP*

AP* is a set of similar graphics formats for the Atari with unknown origin.

`.plm` files may be from a program called Plasma 256.

`.apc` files may be from something called Any Point, Any Color.

## How to recognise it

Files are exactly 7684, 7680, or 7720 bytes long. (source: [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL) source → recoil.ci → Decode256 and DecodeApc)

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: brightness and hue lines mixed; two sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: apStar](https://sembiance.com/fileFormatSamples/image/apStar/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AP%2A), CC0
- [recoil: `recoil.fu` line 17678](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17678)
