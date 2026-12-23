---
id: sith-engine-texture-mat-bm
name: "Sith engine texture MAT / BM"
also_known_as: []
kinds: ["texture"]
extensions: ["mat", "bm"]
mime_types: []
platforms: []
developers: ["LucasArts"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sithEngineTexture"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Sith engine texture MAT / BM

Pictures from the Sith engine, used in the game Star Wars Jedi Knight: Dark Forces II of 1997. `.mat` files hold surfaces of 3D objects.

## How to recognise it

| File | Start |
|---|---|
| `.mat` | `MAT 2` (`4D 41 54 20 32 00 00 00`) |
| `.bm`, `.zbm` | `42 4D 20 20 46 00 00 00` (`BM  F`) |

From TrID.

## Versions and variants

`.mat` and `.bm` are two different layouts. TrID says that a `.bm` file can hold depth values (Z-buffer) with the picture.

## What opens it

| Program | What it does |
|---|---|
| gameextractor | reads `.mat` files, but in grey, because the colours are in another file; `.bm` is not covered by this reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor's reader for `.mat`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_GOB_GOB_2_MAT_MAT.java)
- [Wikipedia: Jedi Knight: Dark Forces II](https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight:_Dark_Forces_II)

## Samples

- [dexvert samples: sithEngineTexture](https://sembiance.com/fileFormatSamples/image/sithEngineTexture/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. A `.mat` file starts with the signature, a type and the number of pictures, given twice. The number of bits for each pixel is at 24. More fields follow, most of them not known, then the width, the height and the number of smaller copies. Each pixel is one byte that points into a palette. The palette is in a separate `.cmp` file. No layout of `.bm` was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight:_Dark_Forces_II>
- [Game Extractor: `Viewer_GOB_GOB_2_MAT_MAT.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_GOB_GOB_2_MAT_MAT.java)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
