---
id: zx-paintbrush
name: "ZX-Paintbrush"
also_known_as: []
kinds: ["raster"]
extensions: ["zxp"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Claus Jahn"]
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ZX-Paintbrush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxp"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ZX-Paintbrush

Pictures from ZX-Paintbrush, a Windows program by Claus Jahn for drawing ZX Spectrum graphics. The files are plain text.

## How to recognise it

The text `ZX-Paintbrush image` or `ZX-Paintbrush extended image` at the start.

## Versions and variants

| First line | Picture |
|---|---|
| `ZX-Paintbrush image` | a colour pair for 8x8 pixels, or for each line of 8 pixels |
| `ZX-Paintbrush extended image` | the same, according to RECOIL |

Either can end with a list of 64 colours, for [ULAplus](../z/zx-spectrum-ulaplus.md).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ZX-Paintbrush](https://sourcesolutions.itch.io/zx-paintbrush)

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [dexvert samples: zxp](https://sembiance.com/fileFormatSamples/image/zxp/)

## Original software

- [ZX-Paintbrush](https://sourcesolutions.itch.io/zx-paintbrush) for Windows, the last version

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

After the first line and an empty line come the pixels, one character each: `0` or `1`. An empty line ends them. The colours follow as pairs of hex digits, in the form that the ZX Spectrum uses. From [RECOIL's `recoil.fu`, line 6982](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6982).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZX-Paintbrush), CC0
- [recoil: `recoil.fu` line 6982](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6982)
