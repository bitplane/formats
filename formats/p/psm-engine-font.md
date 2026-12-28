---
id: psm-engine-font
name: "PSM Engine font"
also_known_as: []
kinds: ["font", "game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["The Art Department"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game Skyworker"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation", "samples", "date"]
---

# PSM Engine font

Fonts of games made with the PSM Engine, such as Dunkle Schatten and Captain Zins.

## How to recognise it

`FONT`, with zero bytes at 6, 7, 9 and 11, by a TrID definition made from 4 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| games with the PSM Engine | the programs themselves |

## Documentation

- [TrID: `fnt-psm`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-psm.trid.xml): the first bytes
- [MultimediaWiki: PSM](https://wiki.multimedia.cx/index.php/Engines/PSM): lists the games of the engine, but does not describe the fonts

## Samples

`DS2/000.FNT` (1,082 bytes) on [Dunkle Schatten 1 & 2](https://archive.org/details/dunkle-schatten-1-2), by its ending and place. It is not proven that it is of the kind on this page, see below.

## Original software

Games in the list of the engine at MultimediaWiki, by The Art Department:

- [Dunkle Schatten 1 & 2](https://archive.org/details/dunkle-schatten-1-2) (1996, DOS), a German CD-ROM. The folder of the first game has the driver of the engine, `PSMDRV.DAT`, and that of the second a font, `000.FNT` (1,082 bytes). The list names only the first game, so it is not proven that this font is of the kind on this page
- [Captain Zins](https://archive.org/details/001897-CaptainZins) (1994, DOS), a floppy disk
- [Skyworker](https://archive.org/details/skyworker) (1994, DOS)
- [Bi-Fi Roll: Action in Hollywood](https://archive.org/details/bifi-2-action-in-hollywood-ms-dos) (1994, DOS)
- [Die Enviro-Kids greifen ein](https://archive.org/details/die-enviro-kids-greifen-ein) (1996)
- [Captain Gysi und das Raumschiff Bonn](https://archive.org/details/000010-CaptainGysiunddasRaumschiffBonn) (1997), a floppy disk

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- What is said of the bytes rests on TrID alone. Searches in public source code and in the software collections of archive.org gave no description.

## Sources

- Date: [Skyworker](https://archive.org/details/skyworker)
- [TrID: `fnt-psm`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-psm.trid.xml)
- [MultimediaWiki: PSM](https://wiki.multimedia.cx/index.php/Engines/PSM)
- [Skyworker](https://archive.org/details/skyworker)
- [Dunkle Schatten 1 & 2](https://archive.org/details/dunkle-schatten-1-2)
