---
id: hgs-hg-picture
name: "HG picture"
also_known_as: ["HG"]
kinds: ["raster"]
extensions: ["hg"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["ちゃとら"]
first_released: "<=1995"
date_basis: "sourced limit: THGL at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering", "original software"]
---

# HG picture

Packed pictures with 16 colours for the NEC PC-98, a Japanese computer. The packer is `HGS.COM` by ちゃとら (Chatora), from the package `HG233.lzh`.

## How to recognise it

Only the ending `.hg` is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [THGL](https://www.vector.co.jp/soft/dos/art/se027436.html) by 鈴をつけた猫 (PC-98, closed) | packs and unpacks. It stays in memory, and other programs can call it through interrupt 0x7C |

## Documentation

No description was found.

- [THGL at Vector](https://www.vector.co.jp/soft/dos/art/se027436.html), in Japanese

## Samples

None recorded yet.

## Original software

No copy of `HG233.lzh` was found by its name at the Internet Archive or on the web.

## Related formats

- [FAR picture](../f/far-picture.md): another packed picture for the PC-98

## Technical specification

16 colours. Nothing more is known.

## Open questions and notes

None recorded yet.

## Sources

- Date: [THGL 2.10 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se027436.html), whose file `thgl210.lzh` is of 14 November 1995
- [THGL at Vector](https://www.vector.co.jp/soft/dos/art/se027436.html)
