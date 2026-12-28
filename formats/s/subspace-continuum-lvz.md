---
id: subspace-continuum-lvz
name: "SubSpace Continuum LVZ"
also_known_as: ["LVZ"]
kinds: ["document, catalogue or container", "game graphics, sprite or bitmap font"]
extensions: ["lvz"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "developer", "samples", "software that opens it"]
---

# SubSpace Continuum LVZ

A package of the game client Continuum for SubSpace. It changes the look of one arena. It can hold pictures and sounds, and lists of pictures that are to be shown at a place on the map or on the screen.

## How to recognise it

The first four bytes are `CONT`, and the same four bytes come again at offset 8. The extension is `.lvz`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| LVZ Toolkit | the usual program to make the files, according to the wiki |

## Documentation

- [ASSS Wiki: LVZ](http://wiki.minegoboom.com/index.php/LVZ): what the files are for
- [ASSS Wiki: LVZ Format](http://wiki.minegoboom.com/index.php/LVZ_Format): the whole format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the wiki. The file starts with `CONT` and a 32-bit count of sections. Each section has a header and packed data:

| Size | Meaning |
|---|---|
| 4 | `CONT` |
| 4 | length of the unpacked data |
| 4 | time of the file in seconds since 1970, or 0 for the list of objects |
| 4 | length of the packed data |
| varies | file name, ended by a zero byte; empty for the list of objects |
| varies | data packed with zlib |

The list of objects starts with `CLV1` (Continuum 0.37 and later) or `CLV2` (0.38 and later), then the count of objects and the count of pictures, 32 bits each. Every object has 10 bytes: whether it belongs to the map or the screen, its number, x, y, number of the picture, layer from 0 to 7, time to show it in tenths of a second, and when to show it. Every picture has the number of columns and rows of animation frames, the time of the whole animation in hundredths of a second, and a file name.

## Open questions and notes

- The client can use at most 256 pictures from all packages together.
- The pictures inside are BMP, PNG, GIF or JPEG files. The client's own pictures are BMP files with the extension `.bm2`, for example `ship1.bm2`.
- The program was not opened for this page.

## Sources

- Date: no source
- [ASSS Wiki: LVZ](http://wiki.minegoboom.com/index.php/LVZ)
- [ASSS Wiki: LVZ Format](http://wiki.minegoboom.com/index.php/LVZ_Format)
