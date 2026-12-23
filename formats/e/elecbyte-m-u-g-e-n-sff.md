---
id: elecbyte-m-u-g-e-n-sff
name: "Elecbyte M.U.G.E.N. SFF"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sff"]
mime_types: []
platforms: ["DOS", "Linux", "Windows"]
developers: ["Elecbyte"]
first_released: "1999"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["elecbyteMUGENSprites"]
opened_by: "open tool"
status: researched
needs: []
---

# Elecbyte M.U.G.E.N. SFF

SFF is the sprite file of M.U.G.E.N, a free program for making fighting games, by Elecbyte. One file holds all the pictures of a character or a stage.

## How to recognise it

Names other tools give it: `Elecbyte M.U.G.E.N. sprites`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | 1999 | each sprite is a PCX picture; it can share the first sprite's palette | wuimg |
| 2 | not found | several kinds of packing, or PNG; separate palettes | wuimg |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: versions 1 and 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SFFv2](https://web.archive.org/web/20150510210608/http://elecbyte.com:80/wiki/index.php/SFFv2) and [LZ5](https://web.archive.org/web/20141230125932/http://elecbyte.com/wiki/index.php/LZ5), Elecbyte (archived; addresses from wuimg, not opened)
- [sffextract 0.93 source](https://network.mugenguild.com/winane/software/sffextract-0.93-src.zip): its `doc/formats.txt` describes version 1, according to wuimg

## Samples

- [dexvert samples: elecbyteMUGENSprites](https://sembiance.com/fileFormatSamples/image/elecbyteMUGENSprites/)

## Original software

- M.U.G.E.N, Elecbyte; DOS, Linux and Windows; free. Elecbyte's site has been closed since 2015

## Related formats

None recorded yet.

## Technical specification

From wuimg: in version 2 a sprite can be plain, run-length packed for 32 colours (`RLE5`) or 256 colours (`RLE8`), packed with Elecbyte's own `LZ5`, or be a PNG with 8, 24 or 32 bits per pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Mugen_(game_engine)>
- [wuimg: `src/lib/elecbyte.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/elecbyte.c)
- [Wikipedia: Mugen (game engine)](https://en.wikipedia.org/wiki/Mugen_%28game_engine%29)
