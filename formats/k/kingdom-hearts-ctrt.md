---
id: kingdom-hearts-ctrt
name: "Kingdom Hearts 3D texture (CTT, CTRT)"
also_known_as: ["CTRT", "CTT"]
kinds: ["texture"]
extensions: ["ctt"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Square Enix"]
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
needs: ["date", "samples", "documentation"]
---

# Kingdom Hearts 3D texture (CTT, CTRT)

Textures of the game Kingdom Hearts 3D: Dream Drop Distance on the Nintendo 3DS. They are files of their own, or lie inside the models and maps of the game.

## How to recognise it

`CTRT`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [noclip.website](https://noclip.website/) (source on GitHub) | shows the rooms of the game with these textures |

## Documentation

- [noclip.website, `bin.ts`](https://github.com/magcius/noclip.website/blob/d62b865da008443708cf4a90c0d94eaf5d11890f/src/KingdomHeartsDDD/bin.ts): reads the header
- [noclip.website, `texture.ts`](https://github.com/magcius/noclip.website/blob/d62b865da008443708cf4a90c0d94eaf5d11890f/src/KingdomHeartsDDD/texture.ts): the kinds of pixel

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TXA texture animation (Kingdom Hearts)](../k/kingdom-hearts-txa.md): moving textures of the same game
- [IMGD picture (Kingdom Hearts II)](../k/kingdom-hearts-2-imgd.md): textures of another game of the series

## Technical specification

From the source of noclip.website. Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CTRT` |
| 12 | 4 | where the pixels start |
| 20 | 4 | length of the pixels |
| 28 | 4 | kind of pixel |
| 32 | 2 | width |
| 34 | 2 | height |

The reader skips the other fields. Kinds of pixel, counted from 0: RGBA8888, RGB888, RGBA5551, RGB565, RGBA4444, LA8, HILO8, L8, A8, LA4, L4, A4, ETC1, ETC1A4. Notes in the source say that HILO8, LA4, L4 and A4 are not used.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [noclip.website, `bin.ts`](https://github.com/magcius/noclip.website/blob/d62b865da008443708cf4a90c0d94eaf5d11890f/src/KingdomHeartsDDD/bin.ts)
- [noclip.website, `texture.ts`](https://github.com/magcius/noclip.website/blob/d62b865da008443708cf4a90c0d94eaf5d11890f/src/KingdomHeartsDDD/texture.ts)
