---
id: spooky-sprites
name: "Spooky Sprites"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["trs", "trp", "tre", "tru"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "<=1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Spooky Sprites"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rleTRE", "trs"]
opened_by: "open tool"
status: researched
needs: []
---

# Spooky Sprites

This article describes several raster graphics formats associated with Spooky Sprites, a graphics editor for Atari Falcon computers.

## How to recognise it

Names other tools give it: `Run length encoded True Colour Picture bitmap`, `True Colour Sprites bitmap`.

## Versions and variants

| Kind | Signature | What it holds |
|---|---|---|
| TRS | `TCSF` | many sprites |
| TRP | `tru?` | one picture |
| TRE | `tre1` | one picture, run-length coded |

The manual calls the TRS layout version 1.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads all three kinds; no writing |
| RECOIL | reads `.trp` and `.tre`; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Spooky Sprites 4](http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/SPOOKY4/)
- [spooky5.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/spooky5.zip) - Spooky Sprites 5
- [TRS_extraction](https://github.com/ArguablyUseful/TRS_extraction)
- [dump-trs-data](https://github.com/dominions-tools/dominions-tools/blob/63dfdaabdb7a9caa0ba392161d61b840c973dbbf/dump-trs-data)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [SPOOKY.TXT](http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/SPOOKY4/SPOOKY.TXT)
- [spooky5.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/spooky5.zip) → doc/*
- [Atari-Forum Wiki: Spooky Sprites](https://temlib.org/AtariForumWiki/index.php/Spooky_Sprites_file_format): TRP and TRE

## Samples

Note that some of the image files are compressed with [Pack-Ice](https://fileformats.archiveteam.org/wiki/Pack-Ice).
- [SPRITES.TRP](http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/SPOOKY4/SPRITES.TRP)
- [coe_v1.zip](http://no-fragments.atari.org/no_fragments_04/archive/games/sharewar/coe_v1.zip)
- [coe_2_0.zip](http://no-fragments.atari.org/no_fragments_04/archive/games/sharewar/coe_2_0.zip)
- [dexvert samples: rleTRE](https://sembiance.com/fileFormatSamples/image/rleTRE/)
- [dexvert samples: trs](https://sembiance.com/fileFormatSamples/image/trs/)
- [dexvert samples: eggPaint](https://sembiance.com/fileFormatSamples/image/eggPaint/)

## Original software

None recorded yet.

## Related formats

- [EggPaint](../e/eggpaint.md) and [IndyPaint](../i/indypaint.md): similar formats for the same computer

## Technical specification

High byte first. A pixel has 16 bits, as on the Atari Falcon. In TRP and TRE files, the width and height follow the signature. A TRE file then has the number of runs (4 bytes). Runs of new pixels and counts that repeat the last pixel take turns, starting with new pixels. Each has a count of 1 byte; if it is 255, a 2-byte number follows and the count is that number + 255. A TRS file has the number of sprites, a version and the width of the screen that the packed sprites were made for (2 bytes each). A table follows with 10 bytes for each sprite: width and height (1 byte each), and the places of its plain and its packed pixels (4 bytes each, from the start of the file, 0 if there are none). The packed kind leaves out black pixels. It has the number of pieces (2 bytes), and for each piece the distance to add to the place on the screen, the number of pixels - 1 (2 bytes each) and the pixels. From the program's manual, dated 11 August 1995.

What the ArchiveTeam wiki says:

### Formats

#### True Colour Sprites (TRS)

A TRS file begins with the ASCII signature "`TCSF`". It can contain multiple images.

#### True Colour Picture (TRP)

A TRP file begins with the ASCII signature "`tru?`" (`74 72 75 3f`).

Except for the different signature, this format seems to be identical to [EggPaint](../e/eggpaint.md) .trp format.

The expected filename extension is .trp, but .tru has also been observed. This is not to be confused with the similar [IndyPaint](../i/indypaint.md) .tru format.

#### Run length encoded True Colour Picture (TRE)

A TRE file begins with the ASCII signature "`tre1`".

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Spooky_Sprites>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Spooky_Sprites), CC0
- [dexvert: `src/format/image/rleTRE.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rleTRE.js)
- [recoil: `recoil.fu` line 14837](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14837)
- <http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/SPOOKY4/SPOOKY.TXT>
- [spooky5.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/spooky5.zip)
- [Atari-Forum Wiki: Spooky Sprites](https://temlib.org/AtariForumWiki/index.php/Spooky_Sprites_file_format)
