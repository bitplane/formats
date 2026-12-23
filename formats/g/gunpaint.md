---
id: gunpaint
name: "Gunpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["gun", "ifl"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Gunpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gunpaint"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Gunpaint

Gunpaint is a graphics program for the Commodore 64.

## How to recognise it

`.gun` files are exactly 33603 bytes long and start with `0x0040`

Names other tools give it: `IFLI :gun:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: two blended FLI frames, two sizes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Gunpaint](https://csdb.dk/release/?id=182017)

## Samples

- [dexvert samples: gunpaint](https://sembiance.com/fileFormatSamples/image/gunpaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=182017>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gunpaint), CC0
- [dexvert: `src/format/image/gunpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gunpaint.js)
- [recoil: `recoil.fu` line 11308](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11308)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 179
