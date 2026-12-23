---
id: mapletown-network
name: "Mapletown Network"
also_known_as: ["ML1", "NL3"]
kinds: ["raster"]
extensions: ["ml1", "mx1", "nl3"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Mapletown Network"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mapletownNetwork"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Mapletown Network

Pictures from Mapletown Network, a Japanese online message board. They were posted there as text or as files, and seen on NEC PC-98 computers. There are several kinds: NL3 is an early one with 160×100 pixels, and ML1 allows other sizes.

## How to recognise it

| Extension | Begins with |
|---|---|
| `.ml1` | `100`, then `1A` |
| `.mx1` | `@@@` and a space |
| `.nl3` | `20 20 78 25` |

Names other tools give it: `Mapletown Network bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| NL1, "SHINOBU LOADER", NL2 | not found | Other kinds seen on the board | [emk.name](https://emk.name/2015/04/ml1.html) |
| NL3 | not found | 160×100 pixels, 64 colours | [RECOIL](https://github.com/pfusik/recoil) |
| ML1 | not found | Up to 128 colours. MX1 is the same data written as text, and can hold several pictures | [RECOIL](https://github.com/pfusik/recoil) |

## What opens it

| Program | What it does |
|---|---|
| [HTML5 ML1 viewer](https://emk.name/2015/04/ml1.html) (web page, in Japanese) | shows ML1, MX1 and NL3; its bookmark version also NL1, SHINOBU LOADER and NL2 |
| RECOIL | decodes ML1, MX1 and NL3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HTML5 ML1 viewer](https://emk.name/2015/04/ml1.html): has technical notes, in Japanese

## Samples

- [dexvert samples: mapletownNetwork](https://sembiance.com/fileFormatSamples/image/mapletownNetwork/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

**ML1** is a stream of bits: the four bytes above, position and size, then a mode, the palette and the pixels. Colours come from a set of 729 (nine steps for each of red, green and blue). The pixels are stored as chains, as in [PIC](../p/pic-yanagisawa.md) pictures: how far to the next colour change, the new colour, and how that edge runs down through the rows below.

**NL3** has 64 colours of two bytes, then 160×100 pixels as run lengths, stored column by column.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mapletown_Network), CC0
- [recoil: `recoil.fu` line 9733](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9733)
- <https://emk.name/2015/04/ml1.html>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
