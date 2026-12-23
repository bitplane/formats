---
id: picasso-64
name: "Picasso 64"
also_known_as: []
kinds: ["raster"]
extensions: ["p64"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Picasso 64"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["p64"]
opened_by: "open tool"
status: researched
needs: []
---

# Picasso 64

Picasso 64 is a graphics program for the Commodore 64.

## How to recognise it

Files start with `0x00 0x18` and are exactly 10050 bytes long.

Names other tools give it: `Picasso 64 Image`, `Picasso 64 :p64:`.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | reads the one size; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- <https://csdb.dk/release/?id=57825>

## Samples

- [dexvert samples: p64](https://sembiance.com/fileFormatSamples/image/p64/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A Commodore 64 multicolour picture, 320x200 on screen, not compressed. After the two-byte load address come the colour memory at offset 2, the screen memory at 0x402, the background colour at 0x801 and the bitmap at 0x802. From [RECOIL's `recoil.fu`, line 22446](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L22446).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Picasso_64>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Picasso_64), CC0
- [dexvert: `src/format/image/p64.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/p64.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 342
