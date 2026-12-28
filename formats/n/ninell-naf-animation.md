---
id: ninell-naf-animation
name: "Ninell NAF"
also_known_as: []
kinds: ["animation"]
extensions: ["naf"]
mime_types: []
platforms: []
developers: ["Ninell"]
first_released: "<=1997"
date_basis: "sourced limit: the date of a file on a cover disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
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

- [Secret Service, cover disc 59A](https://archive.org/details/secretservice_cdrom_59a), June 1998: `Cd/Ninell/MOVIE.NAF`
- [Secret Service, cover disc 63](https://archive.org/details/secretservice_cdrom_63), November 1998: `Cd/Ninell/MOVIE.NAF`, with the same date and size

## Original software

The program that made the animations was not found. The sources name no program.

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
- Date: the file list of [Secret Service disc 59A](https://archive.org/details/secretservice_cdrom_59a) gives 12 September 1997 for `MOVIE.NAF`
