---
id: fastspr-sprite-file
name: "FastSpr sprite file"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "FastSpr sprite file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fastSprSprite"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# FastSpr sprite file

FastSpr sprite file is a raster graphics data format associated with the FastSpr module of Gamesuite. Gamesuite is a library for RISC OS, developed by Andy Southgate.

Some FastSpr files are compressed with [Hammer](https://fileformats.archiveteam.org/wiki/Hammer_(compression)), which evidently has a special compression mode just for FastSpr.

## How to recognise it

FastSpr files start with ASCII "`FSP1`" or "`FSP2`".

(Hammer-compressed FastSpr files start with "`Hmr`", followed by a `0x01` byte -- see [Hammer (compression)](https://fileformats.archiveteam.org/wiki/Hammer_(compression)).)

Names other tools give it: `FastSpr sprite`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| nobrainer | decodes the picture: "takes a FastSpr file ... and converts it into a multi-sprite spritefile" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [nobrainer](http://asylum.acornarcade.com/a_nobrainer.php) - Can convert FastSpr files to [Acorn Sprite](../a/acorn-sprite.md). Includes RISC OS binary, and portable source code.
- [Gamesuite](http://asylum.acornarcade.com/g_download.php)

## Documentation

- [Gamesuite Documentation](http://asylum.acornarcade.com/g_docs.php) → [FastSpr file format](http://asylum.acornarcade.com/fspnotes.txt)

## Samples

- [Gamesuite](http://asylum.acornarcade.com/g_download.php) → [gs3.arc](http://asylum.acornarcade.com/files/gs3.arc) ([Spark](https://fileformats.archiveteam.org/wiki/Spark) archive) → GameSuite/Examples/... (e.g. ...!ScrlText/{FSPChars,FSPExplo})
- [dexvert samples: fastSprSprite](https://sembiance.com/fileFormatSamples/image/fastSprSprite/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FastSpr_sprite_file), CC0
- `sources/p3/misc/nobrainer.html` (survey file; public link needed)
