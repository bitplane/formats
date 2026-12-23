---
id: drazlace
name: "Drazlace"
also_known_as: []
kinds: ["raster"]
extensions: ["drl", "dlp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Drazlace"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drazlace"]
opened_by: "open tool"
status: researched
needs: []
---

# Drazlace

Drazlace is a graphics program for the Commodore 64. Its pictures show two multicolour frames in turn, and the second can be moved sideways by a small step, so that they look finer and have more colours.

## How to recognise it

`.drl` files begin with `0x00 XDRAZLACE!`

Names other tools give it: `Drazlace bitmap`.

## Versions and variants

Files are plain (18,242 bytes) or packed, with the text `DRAZLACE! 1.0`. RECOIL treats the extensions `.drl` and `.dlp` the same.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed and plain; read only |
| view64 | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: drazlace](https://sembiance.com/fileFormatSamples/image/drazlace/)

## Original software

- [Drazlace 1.0](https://csdb.dk/release/?id=48353), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Drazpaint](../d/drazpaint.md): single-frame format, packed the same way

## Technical specification

From RECOIL: a 2-byte load address. In a packed file, 13 characters of signature and an escape byte follow; in the data, the escape byte is followed by a count and a value. Unpacked, the file has 18,242 bytes: 1,000 bytes of colours, 1,000 of screen colours, a bitmap of 8,000 bytes for each frame, the background colour, and a byte that says whether the second frame is shifted (0 or 1).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=48353>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Drazlace), CC0
- [dexvert: `src/format/image/drazlace.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drazlace.js)
- [recoil: `recoil.fu` line 11085](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11085)
- [RECOIL: `recoil.fu` line 1093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1093) (packing)
