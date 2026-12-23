---
id: reko-cardset
name: "REKO Cardset"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["reko", "rkp"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "REKO Cardset"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rekoCardset"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# REKO Cardset

REKO Cardset is a family of file formats containing images used for a deck of cards. It has been used by various software for playing card games.

## How to recognise it

Amiga: Files start with ASCII "`REKO`".

RKP 8: Files start with ASCII "`PCREKO`", followed by bytes `0x44 0x20`. Byte `0x08` (the bit depth) appears at offset 20.

RKP 16: Files start with ASCII "`PCREKO`", followed by bytes `0x00 0x00`. Byte `0x10` appears at offset 20.

RKP 24: Files apparently start with ASCII "`PCRKP`", followed by byte `0x00`. If the four bytes at offset 8 are all `0x00` (meaning the card size is variable), the cards use JPEG format. Otherwise, the cards use BMP format.

Names other tools give it: `Reko CardSet`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: Amiga and PC kinds; unknown versions refused |
| reko2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)
- [reko2png](https://github.com/Sembiance/reko2png)

## Documentation

- [sdiREKO-DT.lha](http://aminet.net/package/util/dtype/sdiREKO-DT) → DataFormat.TXT - Amiga cardset structure, by Dirk Stöcker

## Samples

- [RekoNet](https://www.rekonet.org/index.html)
- [dexvert samples: rekoCardset](https://sembiance.com/fileFormatSamples/image/rekoCardset/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

There are three main REKO cardset formats, each of which has subtypes.

- The original Amiga format, and its derivatives. May be subclassified into "Type I" (having 55 cards), "Type II" (59 cards), and "Type III" (68 cards). Some files use Amiga's special "HAM" graphics mode; others do not.
- RKP 8/16: a pair of PC-centric formats. "RKP 8" is a 256-color paletted format. "RKP 16" is a 15-bit "high color" format.
- RKP 24: A PC/Windows-centric format containing images in either [JPEG](../j/jpeg.md) or [BMP](../b/bmp.md) format.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset), CC0
- [deark: `modules/reko.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/reko.c)
- [dexvert: `src/format/image/rekoCardset.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rekoCardset.js)
