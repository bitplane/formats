---
id: g9b
name: "G9B"
also_known_as: []
kinds: ["raster"]
extensions: ["g9b"]
mime_types: []
platforms: ["MSX V9990 VDP"]
developers: ["Team Bomba"]
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "G9B"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["g9b"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# G9B

G9B is a raster graphics format associated with the GFX9000 a.k.a. GFX9k library for MSX computers.

## How to recognise it

Files begin with `G9B` and the bytes `0B 00`.

Names other tools give it: `G9B graphics format bitmap`.

## Versions and variants

| Bits per pixel | Colours | Source |
|---|---|---|
| 2, 4 | 4 or 16, chosen freely | RECOIL |
| 8 | 64 chosen freely, 256 fixed, or two kinds of packed colour (YJK, YUV) | RECOIL |
| 16 | not checked | |

Files can be plain or packed.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: several depths, packed or not; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GFX9k Library](http://www.teambomba.net/gfx9klib.html) → G9B format

### More links

- [GFX9k Library](http://www.teambomba.net/gfx9klib.html)

## Samples

- [g9bdemo.zip](http://www.teambomba.net/download/g9bdemo.zip)
- [dexvert samples: g9b](https://sembiance.com/fileFormatSamples/image/g9b/)

## Original software

- The [GFX9k Library](http://www.teambomba.net/gfx9klib.html) for MSX, by Team Bomba

## Related formats

None recorded yet.

## Technical specification

From RECOIL: little-endian. The number of bits per pixel is at offset 5, the kind of colours at 6 and the number of palette colours at 7. Width and height follow. The palette starts at offset 16, with 3 bytes per colour, and then the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/G9B), CC0
- [recoil: `recoil.fu` line 8298](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8298)
