---
id: ninell-naf-animation
name: "Ninell NAF"
also_known_as: []
kinds: ["animation"]
extensions: ["naf"]
mime_types: []
platforms: []
developers: ["Ninell"]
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
needs: ["date", "samples", "original software"]
---

# Ninell NAF

Plain animations with 256 colours by a company or group called Ninell. They were found on the disks of games magazines in Central Europe, such as Secret Service and Score. [Ninell graphic](../n/ninell-graphic.md) is the same for single pictures.

## How to recognise it

Begins with `4E 41 46 01 00` (`NAF`, then 1 and 0). Most files are packed with gzip, and then the text appears only after unpacking.

## Versions and variants

The two bytes after `NAF` may be a version number. They are always 1 and 0.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | reads the animations and the single pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: NAF](https://wiki.multimedia.cx/index.php/NAF)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Ninell graphic](../n/ninell-graphic.md)
- [Hamamatsu Aquacosmos NAF](../h/hamamatsu-aquacosmos-naf.md): another format with this extension

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `NAF` |
| 3 | 2 | 1 and 0 |
| 5 | 2 | width |
| 7 | 2 | height |
| 9 | 768 | VGA palette, 256 colours |
| 777 | width × height for each frame | the pixels, not packed |

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.multimedia.cx/index.php/NAF>
- Date: no source
