---
id: kings-of-the-beach-pak
name: "Kings of the Beach PAK"
also_known_as: ["PAK"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pak"]
mime_types: []
platforms: ["DOS"]
developers: ["Electronic Arts"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Kings of the Beach PAK

Pictures with 16 colours from Kings of the Beach (1988), a volleyball game for DOS published by Electronic Arts. `.pak` has many other meanings; most are archives, but this one holds a single picture.

## How to recognise it

There is no signature. The last 2 bytes of the file are the unpacked size, so unpacking and comparing is a good test.

## Versions and variants

Some files are cut short on purpose. The pictures of the beaches say that they are 320 × 200, but hold only the top 85 lines; the game draws them over `RIOCOURT.PAK`, which is whole.

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) | reads and writes. Lines that are missing become black |
| [kotbpak.py](https://github.com/vs-sr-dev/pc-themepark-doc/blob/c581fb9d36767b0ef318f3937d2f73abe9938d1b/tools/kotbpak.py) | reads. The commits of its repository are marked as written with Claude, an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Kings of the Beach PAK Format](https://moddingwiki.shikadi.net/wiki/Kings_of_the_Beach_PAK_Format)
- [`kotbpak.py`](https://github.com/vs-sr-dev/pc-themepark-doc/blob/c581fb9d36767b0ef318f3937d2f73abe9938d1b/tools/kotbpak.py): a second reader, worked out from the 36 pictures of the game alone, without the wiki page. It agrees on the packing, the size at the end and the order of the planes, and counts four pictures of courts with 85 lines
- Source: Engie File Converter's [`FileImgKotBPak.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/EA/FileImgKotBPak.cs)

## Samples

None recorded yet.

## Original software

Kings of the Beach by Electronic Arts.

## Related formats

None known.

## Technical specification

**Packing.** The whole file but its last 2 bytes is packed. Each run starts with a byte whose low 7 bits are a length. With the top bit set, that many bytes follow and are copied; with the top bit clear, one byte follows and is repeated. The last 2 bytes of the file give the unpacked size, little-endian.

**Unpacked**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width divided by 8 |
| 1 | 1 | height |
| 2 | | pixels |

Each row has four parts of width/8 bytes, one for each bit of the colour number, lowest bit first. The top bit of a byte is the leftmost pixel. The colours are the standard ones of EGA.

## Open questions and notes

- The wiki page and the converter come from the same person. The third source was written with an AI tool, but it was checked against all pictures of the game.

## Sources

- Date: <https://en.wikipedia.org/wiki/Kings_of_the_Beach>
- [`kotbpak.py`](https://github.com/vs-sr-dev/pc-themepark-doc/blob/c581fb9d36767b0ef318f3937d2f73abe9938d1b/tools/kotbpak.py)
- [ModdingWiki: Kings of the Beach PAK Format](https://moddingwiki.shikadi.net/wiki/Kings_of_the_Beach_PAK_Format)
- [`FileImgKotBPak.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/EA/FileImgKotBPak.cs)
