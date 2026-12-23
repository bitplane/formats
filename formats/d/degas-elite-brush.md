---
id: degas-elite-brush
name: "DEGAS Elite brush"
also_known_as: []
kinds: ["raster"]
extensions: ["bru"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DEGAS Elite brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["degasEliteBrush"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# DEGAS Elite brush

DEGAS Elite brush is a raster format associated with the DEGAS Elite paint program for Atari ST computers.

For other DEGAS formats, see [DEGAS image](../d/degas-image.md).

## How to recognise it

Files are exactly 64 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: 64 bytes, 8 by 8 pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/806atari/401-500/438/DEGELITE/BRUSHES/>
- [dexvert samples: degasEliteBrush](https://sembiance.com/fileFormatSamples/image/degasEliteBrush/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DEGAS_Elite_brush), CC0
- [dexvert: `src/format/image/degasEliteBrush.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/degasEliteBrush.js)
- [recoil: `recoil.fu` line 5026](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5026)
