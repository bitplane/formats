---
id: multicolor
name: "Multicolor (ZX Spectrum)"
also_known_as: []
kinds: ["raster"]
extensions: ["ifl", "mc", "mlt"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Multicolor (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["multiColor"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# Multicolor (ZX Spectrum)

Screens for the ZX Spectrum in which the colours can change on every row, or on every second row, and not only every eight rows as usual.

## How to recognise it

There is no signature. `.mc` and `.mlt` files are 12,288 bytes long, and `.ifl` files are 9,216 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: multiColor](https://sembiance.com/fileFormatSamples/image/multiColor/)

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the normal screen, with colours for every eight rows

## Technical specification

From RECOIL's source. The picture is 256×192. There are 6,144 bytes of pixels, and 32 bytes of colours for each row (`.mc`, `.mlt`) or for every two rows (`.ifl`). The order of the two parts and of the pixel rows depends on the extension.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Multicolor_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 6705](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6705)
