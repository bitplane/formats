---
id: interpaint
name: "Interpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["iph", "ipt"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Interpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["interpaint"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Interpaint

Interpaint is a raster image format associated with the Interpaint drawing program for Commodore 64 computers. 

This is an uncompressed format. On platforms that use filename extensions, uncompressed files use extension .iph or .ipt.

## How to recognise it

Uncompressed files begin with `00 40`. Size is always 9002 bytes.

Names other tools give it: `Interpaint bitmap`, `Interpaint (Hires) :ciph:`, `InterPaint Multicolor :cipt:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: hires .iph and multicolour .ipt |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

None found yet.

## Samples

- [dexvert samples: interpaint](https://sembiance.com/fileFormatSamples/image/interpaint/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Interpaint), CC0
- [dexvert: `src/format/image/interpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/interpaint.js)
- [recoil: `recoil.fu` line 10710](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10710)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 213
