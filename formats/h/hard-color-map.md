---
id: hard-color-map
name: "Hard Color Map (HCM)"
also_known_as: []
kinds: ["raster"]
extensions: ["hcm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Sandor Teli"]
first_released: "<=2017"
date_basis: "sourced limit: the author's description lies with the source of the demo Reharden, December 2017"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hcm"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Hard Color Map (HCM)

Hard Color Map is a picture mode for the Atari 8-bit computers. It lays sprites over the picture to get more colours in each place.

## How to recognise it

Files are exactly 8,208 bytes long and begin with `HCMA8` and the byte `01`.

Names other tools give it: `Hard Color Map bitmap`.

## Versions and variants

RECOIL knows two arrangements of the sprites. The byte at offset 6 is 0 or 2.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The author's description was at [bitbucket.org](https://bitbucket.org/sandor-hard/reharden/src/master/HCM.md) (address from TrID); the repository was gone on 28 December 2026
- [hcm2.pas](https://github.com/tebe6502/Mad-Pascal/blob/d66f569a36cf0bc32d10c14405ba2f47c6d852f0/lib/hcm2.pas), Mad Pascal, by Sandor Teli and Tomasz Biela: the display of the mode on the computer itself

## Samples

- [dexvert samples: hcm](https://sembiance.com/fileFormatSamples/image/hcm/)

## Original software

The author's converter was at [bitbucket.org](https://bitbucket.org/sandor-hard/hcm-converter/src/master/), an address from the source of Mad Pascal. It was gone on 28 December 2026, and no copy was found on GitHub. The demo by the same author, with whose source the description lay:

- [Reharden](https://archive.org/details/REHARDEN), Atari 8-bit, HARD Software, December 2017

It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a 16-byte header with the arrangement and the colours at offsets 7 to 10 and on, then the sprites and the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Reharden at archive.org](https://archive.org/details/REHARDEN)
- Maker: [`hcm2.pas`](https://github.com/tebe6502/Mad-Pascal/blob/d66f569a36cf0bc32d10c14405ba2f47c6d852f0/lib/hcm2.pas)
- [recoil: `recoil.fu` line 20051](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20051)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Hard Color Map bitmap)
