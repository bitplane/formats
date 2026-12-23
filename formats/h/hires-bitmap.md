---
id: hires-bitmap
name: "Hires-Bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["hbm", "hir", "hpi", "gih", "fgs"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Hires-Bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["c64HiRes"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Hires-Bitmap

Hires-Bitmap is a graphics format for the Commodore 64.

`.fgs` files are created by Fun Graphics Machine.

`.gih` files are created by Gigapaint.

## How to recognise it

Files begin are exactly 8002 bytes long.

Names other tools give it: `C64 Hires bitmap`, `Koala Paint`, `Hires C64 :hir:`, `Fun Graphics Machine Hires :fgs:`, `GigaPaint Hi-res :gih:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: .hbm, .fgs, .gih and .hpi, one-colour |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: c64HiRes](https://sembiance.com/fileFormatSamples/image/c64HiRes/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Hires-Bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hires-Bitmap), CC0
- [dexvert: `src/format/image/c64HiRes.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/c64HiRes.js)
- [recoil: `recoil.fu` line 10699](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10699)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 193
