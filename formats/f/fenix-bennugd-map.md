---
id: fenix-bennugd-map
name: "Fenix / BennuGD map"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["map", "fpg"]
mime_types: []
platforms: []
developers: ["Fenix Team", "SplinterGU"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fenixMap"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Fenix / BennuGD map

The picture files of Fenix and BennuGD, two free languages for writing games. They grew out of [DIV Games Studio](../d/div-games-studio.md) and use its layout, but allow more colours than DIV's 256.

## How to recognise it

Extension `.map` for one picture and `.fpg` for a collection. The files are often packed with gzip.

Names other tools give it: `Fenix Map :map:`.

## Versions and variants

The first 8 bytes tell how many bits a pixel has: 1, 8, 16 or 32. DIV's own files have 8.

## What opens it

| Program | What it does |
|---|---|
| BennuGD, and PixTudio, made from it (C, open source) | reads and writes `.map`, 1, 8, 16 and 32 bits a pixel |
| deark | reads DIV's own files, with 8 bits a pixel; not checked for the others |
| PNGCrushCS (C#) | reads the first picture of a DIV `.fpg` file; gives no source for its layout |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PixTudio: `file_map.c`](https://github.com/panreyes/pixtudio/blob/90ab09c83c81ba78cca47f58dde9c68a6388e814/modules/mod_map/file_map.c), source code
- [DIV: MAP format](https://github.com/vii1/DIV/wiki/Formato-MAP) (in Spanish): the original layout
- The BennuGD wiki no longer exists

## Samples

- [dexvert samples: fenixMap](https://sembiance.com/fileFormatSamples/image/fenixMap/)
- compressed with gzip

## Original software

- [BennuGD 2](https://github.com/SplinterGU/BennuGD2), source code

## Related formats

- [DIV Games Studio](../d/div-games-studio.md): the original format

## Technical specification

From the source of PixTudio: an 8-byte signature, width and height (2 bytes each), a number (4 bytes) and a name (32 bytes). A palette follows if the picture has 256 colours. Next come the control points, which mark places on the picture, and then the pixels without packing.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 153
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/DivGameMap`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/DivGameMap)
- [PixTudio: `file_map.c`](https://github.com/panreyes/pixtudio/blob/90ab09c83c81ba78cca47f58dde9c68a6388e814/modules/mod_map/file_map.c)
- [vii1/DIV wiki: MAP format](https://github.com/vii1/DIV/wiki/Formato-MAP)
