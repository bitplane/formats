---
id: monster-bash-tileset
name: "Monster Bash tileset"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tbg", "tfg", "tbn", "pbg", "pfg", "pbn"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Apogee Software"]
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["monsterBashTile"]
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Monster Bash tileset

Pictures of 16×16 pixels ("tiles") that make up the levels of Monster Bash, a game for DOS. The game Scubaventure uses the same format.

## How to recognise it

There is no signature. The files are inside the game's `.dat` archive.

| Extension | What it holds |
|---|---|
| `.tbg` | background tiles |
| `.tfg` | foreground tiles |
| `.tbn` | bonus items |
| `.pbg`, `.pfg` | what each tile does in the game; no pictures |

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [libgamegraphics](https://github.com/Malvineous/libgamegraphics) (C++) | reads the tiles, says its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Monster Bash Tileset Format](https://moddingwiki.shikadi.net/wiki/Monster_Bash_Tileset_Format), ModdingWiki

## Samples

- [dexvert samples: monsterBashTile](https://sembiance.com/fileFormatSamples/image/monsterBashTile/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

The tiles follow one another without a header. The colours are the 16 standard EGA colours.

A background tile is 128 bytes: four planes of 32 bytes, two bytes per row. The planes are intensity, red, green and blue. Foreground tiles and bonus items have a fifth plane in front, for transparency.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Monster_Bash_Tileset_Format)
- [libgamegraphics](https://github.com/Malvineous/libgamegraphics)
