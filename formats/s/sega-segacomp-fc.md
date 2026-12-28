---
id: sega-segacomp-fc
name: "Sega packed texture or model (FC, SEGACOMP)"
also_known_as: ["SEGACOMP"]
kinds: ["texture", "3D model or scene"]
extensions: ["fc"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Sega"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Sega packed texture or model (FC, SEGACOMP)

Packed textures and models of the game Love and Berry: Dress Up and Dance! for the Nintendo DS. Unpacked, a texture is a [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md) and a model is a Ninja model (`.nj`).

## How to recognise it

`SEGACOMP`, then the number 1 in 4 bytes, little-endian.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [QuickBMS script by Bartłomiej Duda](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Love%20and%20Berry%20Dress%20Up%20and%20Dance/Love_and_Berry_FC_script.bms) | unpacks the file, by its own text |

## Documentation

- [TrID: `fc-sega`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fc-sega.trid.xml): the first bytes
- [XentaxWiki: Love and Berry, FC](https://web.archive.org/web/2022/http://wiki.xentax.com/index.php/Love_and_Berry:_Dress_Up_and_Dance!_FC): describes the header

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no copy of the game for the Nintendo DS, only advertisements and the DVD of a book.

## Related formats

None known.

## Technical specification

From XentaxWiki and the script. Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `SEGACOMP` |
| 8 | 4 | 1, perhaps the version |
| 12 | 4 | size after unpacking |
| 16 | to the end | data packed with MSLZSS |

The script looks for `PVRT` in the data to find a texture and for `NJCM` to find a model.

## Open questions and notes

- The game was not looked for in this search.

## Sources

- Date: no source
- [TrID: `fc-sega`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fc-sega.trid.xml)
- [XentaxWiki: Love and Berry, FC](https://web.archive.org/web/2022/http://wiki.xentax.com/index.php/Love_and_Berry:_Dress_Up_and_Dance!_FC)
