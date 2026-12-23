---
id: advanced-art-studio
name: "Advanced Art Studio"
also_known_as: []
kinds: ["raster"]
extensions: ["ocp", "scr", "win", "pal"]
mime_types: []
platforms: ["C64, Atari ST, Amstrad CPC, ZX Spectrum"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Advanced Art Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["advancedArtStudio"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Advanced Art Studio

Advanced Art Studio is a graphics program for the Commodore 64, Atari ST, Amstrad CPC and ZX Spectrum. It is also known as OCP Art Studio or simply Art Studio

## How to recognise it

`.ocp` files are self contained and are 10018 bytes long.

`.scr` and `.win` files both require a corresponding `.pal` file.

Names other tools give it: `Advanced Art Studio :ocp:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: C64 files of 10,018 bytes, and Amstrad windows plain or packed |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Advanced Art Studio v1.3](https://csdb.dk/release/?id=132468)
- [Wikipedia Article](https://en.wikipedia.org/wiki/OCP_Art_Studio)

## Samples

- [dexvert samples: advancedArtStudio](https://sembiance.com/fileFormatSamples/image/advancedArtStudio/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Advanced_Art_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Advanced_Art_Studio), CC0
- [dexvert: `src/format/image/advancedArtStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/advancedArtStudio.js)
- [recoil: `recoil.fu` line 6224](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6224)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 33
