---
id: fastspr-sprite-file
name: "FastSpr sprite file"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Andy Southgate"]
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "FastSpr sprite file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fastSprSprite"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# FastSpr sprite file

FastSpr sprite file is a raster graphics data format associated with the FastSpr module of Gamesuite. Gamesuite is a library for RISC OS, developed by Andy Southgate.

Some FastSpr files are compressed with [Hammer](https://fileformats.archiveteam.org/wiki/Hammer_(compression)), which evidently has a special compression mode just for FastSpr.

## How to recognise it

FastSpr files start with ASCII "`FSP1`" or "`FSP2`".

(Hammer-compressed FastSpr files start with "`Hmr`", followed by a `0x01` byte -- see [Hammer (compression)](https://fileformats.archiveteam.org/wiki/Hammer_(compression)).)

Names other tools give it: `FastSpr sprite`.

## Versions and variants

| Signature | Difference | Source |
|---|---|---|
| `FSP1` | sprites only | Gamesuite notes |
| `FSP2` | adds animation frames and copies shifted for speed | Gamesuite notes |

## What opens it

| Program | What it does |
|---|---|
| [nobrainer](http://asylum.acornarcade.com/a_nobrainer.php) (RISC OS; source code runs elsewhere) | converts to [Acorn Sprite](../a/acorn-sprite.md) |
| [Gamesuite](http://asylum.acornarcade.com/g_download.php) (RISC OS) | original library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FastSpr file format](http://asylum.acornarcade.com/fspnotes.txt), notes from the [Gamesuite documentation](http://asylum.acornarcade.com/g_docs.php); some fields are marked as unknown

## Samples

- [Gamesuite](http://asylum.acornarcade.com/g_download.php) → [gs3.arc](http://asylum.acornarcade.com/files/gs3.arc) ([Spark](https://fileformats.archiveteam.org/wiki/Spark) archive) → GameSuite/Examples/... (e.g. ...!ScrlText/{FSPChars,FSPExplo})
- [dexvert samples: fastSprSprite](https://sembiance.com/fileFormatSamples/image/fastSprSprite/)

## Original software

- [Gamesuite](http://asylum.acornarcade.com/g_download.php), RISC OS

## Related formats

- [Acorn Sprite](../a/acorn-sprite.md): the normal sprite format of RISC OS

## Technical specification

From the notes: a signature, the number of sprites and where each one starts. Each sprite has its size and centre, a table of rows, and pieces of pixel data. Each piece gives its position on the screen, so gaps between pieces are see-through.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FastSpr_sprite_file), CC0
- [FastSpr file format](http://asylum.acornarcade.com/fspnotes.txt)
- [nobrainer](http://asylum.acornarcade.com/a_nobrainer.php)
