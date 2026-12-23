---
id: electronika-bk-screen
name: "Electronika BK screen"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "bks"]
mime_types: []
platforms: ["Electronika BK"]
developers: []
first_released: "1985"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["electronikaBKPIC", "electronikaBKS"]
opened_by: "open tool"
status: researched
needs: []
---

# Electronika BK screen

Copies of the screen memory of the Electronika BK, a Soviet home computer sold from 1985. The screen is 512 by 256 in black and white, or 256 by 256 in 4 colours.

## How to recognise it

There is no signature. The size gives the kind; see below.

## Versions and variants

| Extension | Size | Picture | Source |
|---|---|---|---|
| `.pic`, `.bks` | 16,384 bytes | 512 by 256, black and white | RECOIL |
| `.bks` | 16,385 bytes | 256 by 256, 4 colours; the last byte chooses one of 16 palettes | RECOIL |
| `.bks` | 32,768 bytes | two black-and-white screens shown in turn | RECOIL |
| `.bks` | 32,770 bytes | two colour screens shown in turn, and two palette numbers | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: all the kinds above; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Electronika BK](https://en.wikipedia.org/wiki/Electronika_BK): the computer

## Samples

- [dexvert samples: electronikaBKPIC](https://sembiance.com/fileFormatSamples/image/electronikaBKPIC/)
- [dexvert samples: electronikaBKS](https://sembiance.com/fileFormatSamples/image/electronikaBKS/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 64 bytes for each line. Colour pixels take 2 bits each, with the leftmost pixel in the lowest bits. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Electronika_BK>
- [recoil: `recoil.fu` line 20816](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20816)
- [Wikipedia: Electronika BK](https://en.wikipedia.org/wiki/Electronika_BK)
