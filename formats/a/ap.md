---
id: ap
name: "AP*"
also_known_as: ["APAC", "Any Point Any Color", "Plasma 256"]
kinds: ["raster"]
extensions: ["256", "ap2", "apa", "apc", "plm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AP*"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["apStar"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# AP*

A set of closely related picture formats for Atari 8-bit computers, with 80 × 96 large pixels in 256 colours. The page's name stands for extensions that begin with `.ap`. Where they come from is mostly unknown.

## How to recognise it

Files are exactly 7684, 7680, or 7720 bytes long. (source: [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL) source → recoil.ci → Decode256 and DecodeApc)

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.256`, `.ap2` | not found | 7,680 or 7,684 bytes; colours in the first half, brightness in the second | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.apc`, `.apa`, `.plm` | not found | 7,680 or 7,720 bytes; lines of colour and brightness in turn | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: brightness and hue lines mixed; two sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `Decode256` and `DecodeApc`

## Samples

- [dexvert samples: apStar](https://sembiance.com/fileFormatSamples/image/apStar/)

## Original software

None recorded yet.

## Related formats

- [Apac3 APP](../a/apac3-app.md): the same pictures, packed

## Technical specification

From RECOIL's source. The picture is 96 rows. Each row has 40 bytes that give 80 pixels one of 16 brightness levels, and 40 bytes that give them one of 16 colours. The computer shows the two on lines next to each other, so the eye mixes them.

In `.256` and `.ap2` files all colour rows come first and the brightness rows start at offset 3,840. In the other files a colour row and a brightness row alternate.

## Open questions and notes

- The wiki connects `.plm` with a program called Plasma 256 and `.apc` with "Any Point, Any Color". RECOIL's list calls `.256` and `.ap2` "Paint 256".

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AP%2A), CC0
- [recoil: `recoil.fu` line 17678](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17678)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `Decode256` and `DecodeApc`
