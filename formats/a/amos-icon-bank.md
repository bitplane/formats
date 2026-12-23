---
id: amos-icon-bank
name: "AMOS Icon Bank"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["abk"]
mime_types: []
platforms: ["Amiga"]
developers: ["François Lionet", "Europress Software"]
first_released: "1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "AMOS Icon Bank"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amosIcons"]
opened_by: "library"
status: researched
needs: []
---

# AMOS Icon Bank

A set of small pictures for games written in AMOS BASIC on the Amiga. Icons are drawn on the screen as fixed blocks. Except for its first four bytes the format is the same as [AMOS Sprite Bank](../a/amos-sprite-bank.md).

## How to recognise it

Files begin with ASCII characters "`AmIc`".

Names other tools give it: `AMOS Icons Bank`, `AMOS Basic icon bank`, `deark: abk (AMOS Icon Bank)`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| [amos-abk](https://pypi.org/project/amos-abk/) (Pillow plugin) | reads |
| deark | decodes the picture |
| RECOIL | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AMOS Professional manual: Memory bank structures](https://www.ultimateamiga.com/HostedProjects/AMOSFactory/AMOSProManual/14/1431.html)

## Samples

- <http://sourceforge.net/projects/javaamosabk/files/abk/> (e.g. 3dSIco.abk)
- [icons2.abk](http://cd.textfiles.com/zoom2/graphics/misc/paintit/banks/icons2.abk)
- [dexvert samples: amosIcons](https://sembiance.com/fileFormatSamples/image/amosIcons/)

## Original software

None recorded yet.

## Related formats

- [AMOS Sprite Bank](../a/amos-sprite-bank.md): the same layout with another signature
- [AMOS Picture Bank](../a/amos-picture-bank.md): whole pictures, in a different layout

## Technical specification

See [AMOS Sprite Bank](../a/amos-sprite-bank.md). The hot spot is stored for icons too.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AMOS_(programming_language)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AMOS_Icon_Bank), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 31
- [AMOS Professional manual: Memory bank structures](https://www.ultimateamiga.com/HostedProjects/AMOSFactory/AMOSProManual/14/1431.html)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAbk`
