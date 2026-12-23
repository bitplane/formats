---
id: xl-paint
name: "XL-Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["xlp", "max", "raw"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Stanley"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "XL-Paint"
  pronom: ["fmt/1658", "fmt/1659"]
  wikidata: []
  loc: []
  dexvert: ["xlPaint"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# XL-Paint

XL-Paint and XL-Paint MaX are graphics programs for the Atari line of computers.

## How to recognise it

| Extension | Start of the file | Size |
|---|---|---|
| `.xlp` | `XLPC`, or nothing fixed | any |
| `.max` | `XLPM` | any |
| `.raw` | `XLPB` | 15372 or 792 bytes |

Names other tools give it: `XL-Paint MAX bitmap`.

## Versions and variants

| Extension | Picture |
|---|---|
| `.xlp` | 160x192 or 160x200, two pictures shown in turn |
| `.max` | 160x192, two pictures, with other colours on every line |
| `.raw` | 160x192, two pictures, not packed; the kind with 792 bytes is for the ZX81 |

PRONOM has [fmt/1658](https://pronom.nationalarchives.gov.uk/fmt/1658) and [fmt/1659](https://pronom.nationalarchives.gov.uk/fmt/1659).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all of these; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

## Samples

- [dexvert samples: xlPaint](https://sembiance.com/fileFormatSamples/image/xlPaint/)

## Original software

- [XL-Paint 2.3 MaX](https://archive.org/details/a8b_XL_Paint_v2.3MaX_2003_06_08_Stanley_TeBe_pl) (2003), on archive.org

## Related formats

None known.

## Technical specification

Each of the two pictures has four colours, and the eye mixes them into more. In `.xlp` and `.max` files the pixels are packed as runs that go down the columns. `.xlp` files have four colours before the pixels. `.max` files have nine colours for each of the 192 lines. From [RECOIL's `recoil.fu`, line 17584](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17584).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XL-Paint), CC0
- [recoil: `recoil.fu` line 17584](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17584)
