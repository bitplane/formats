---
id: div-games-studio
name: "DIV Games Studio"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["map", "fpg", "pal", "fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Hammer Technologies"]
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "DIV Games Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["divGamesStudioMap"]
opened_by: "open tool"
status: researched
needs: []
---

# DIV Games Studio

DIV Games Studio is a program for making games, originally for DOS, by Hammer Technologies. It has its own formats for single pictures (`.map`), sets of pictures (`.fpg`), palettes (`.pal`) and fonts (`.fnt`).

## How to recognise it

Most of the formats start with three lowercase ASCII characters, usually reflecting the filename extension. Refer to the table above.

In most cases, at offset 3 are bytes `1a 0d 0a 00`, then a one-byte version number that's often `00`.

Exception: For DCB format, the bytes at offset 3 start with `0d 0a 1f`.

Names other tools give it: `DIV Games Studio Map`, `deark: div_map (DIV MAP)`, `DIV Game Studio Map :map:`.

## Versions and variants

| Kind | Signature | Contents |
|---|---|---|
| `.map` | `map` | one picture in 256 colours |
| `.fpg` | `fpg` | up to 999 pictures sharing one palette |
| `.fpg`, 16-bit | `f16` | the same with 16-bit pixels |
| `.pal` | `pal` | palette |
| `.fnt` | `fnt` | font in 256 colours |
| `.ifs` | `IFS` and a zero byte | outlines for the font maker |

Later systems such as Fenix and BennuGD have variants with more colours and compression; see [Fenix / BennuGD map](../f/fenix-bennugd-map.md). Signatures are from TrID.

## What opens it

| Program | What it does |
|---|---|
| DIV Games Studio | original program: reads and writes; source code published |
| deark | decodes the picture: `.map` only |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File formats](https://github.com/vii1/DIV/wiki/Formatos-de-archivo) (in Spanish), with pages for [MAP](https://github.com/vii1/DIV/wiki/Formato-MAP), [FPG](https://github.com/vii1/DIV/wiki/Formato-FPG), [FNT](https://github.com/vii1/DIV/wiki/Formato-FNT) and others
- [DIV-Arena](https://div-arena.co.uk/)

## Samples

- [ART1.MAP](https://discmaster.textfiles.com/view/22690/joycd123_2.iso/Data/sharewares/Utilitaires/div_trial.zip/div%20installer/Data/MAP/BACKGRN/ART1.MAP)
- [INSTALL.FPG](https://discmaster.textfiles.com/view/22690/joycd123_2.iso/Data/sharewares/Utilitaires/div_trial.zip/div%20installer/Data/INSTALL.FPG) (fpg)
- [powerups.fpg](https://discmaster.textfiles.com/view/16445/Retro%20Gamer%2009.iso/Remakes%20Competition%202004/battle_city_remake.zip/RELEASE/FPG/powerups.fpg) (f16)
- [DIV.PAL](https://discmaster.textfiles.com/view/22690/joycd123_2.iso/Data/sharewares/Utilitaires/div_trial.zip/div%20installer/Data/PAL/DIV.PAL)
- [INSTALL1.FNT](https://discmaster.textfiles.com/view/22690/joycd123_2.iso/Data/sharewares/Utilitaires/div_trial.zip/div%20installer/Data/INSTALL1.FNT)
- [SESSION.DTF](https://discmaster.textfiles.com/view/12544/PCMania%20CD84_1.iso/Div2/Data/system/SESSION.DTF)
- [battlecity.dcb](https://discmaster.textfiles.com/view/16445/Retro%20Gamer%2009.iso/Remakes%20Competition%202004/battle_city_remake.zip/RELEASE/battlecity.dcb)
- [dexvert samples: divGamesStudioMap](https://sembiance.com/fileFormatSamples/image/divGamesStudioMap/)
- [dexvert samples: divGamesStudioGraphicsLibrary](https://sembiance.com/fileFormatSamples/archive/divGamesStudioGraphicsLibrary/)

## Original software

- [DIV Games Studio](https://winworldpc.com/product/div-games-studio/1x) at WinWorld, and [versions 1 and 2](https://archive.org/details/div-games-studio) on archive.org; write the formats
- Source code: [DIVGAMES/DIV-Games-Studio](https://github.com/DIVGAMES/DIV-Games-Studio), [vii1/DIV](https://github.com/vii1/DIV)

## Related formats

- [Fenix / BennuGD map](../f/fenix-bennugd-map.md): later variants

## Technical specification

What the ArchiveTeam wiki says:

### Formats

Some native formats that all have a similar signature style are listed below. "ID" refers to the bytes at the start of the file.

| ID | Fmt. type | Remarks |
|---|---|---|
| `map` | single image |  |
| `fpg` | image archive |  |
| `f16` | image archive | 16 bits/pixel variant of FPG. Possibly a third-party extension. |
| `fnt` | font |  |
| `pal` | color palette |  |
| `dtf` | ? |  |
| `dcb` | Fenix bytecode (?) | Third-party extension. |

From the DIV wiki, for `.map`: little-endian. A 7-byte signature (`map 1A 0D 0A 00`), a version, width, height, a number and a 32-byte description. Then 256 colours of 3 bytes each, with values up to 63, and 16 groups of 36 bytes that describe colour ranges. Next come the number of control points (2 bytes) and 4 bytes for each, and then one byte per pixel without packing.

In `.fpg` the palette and the colour ranges follow at offset 8; `f16` has neither. Then come the pictures: number (4), length of the whole entry (4), description (32), file name (12), width, height and number of control points (4 each), the points, and the pixels. In `f16` a pixel has 2 bytes, 5-6-5 bits with red highest.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DIV_Games_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DIV_Games_Studio), CC0
- [deark: `modules/divgs.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/divgs.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 108
- vii1/DIV wiki: [MAP](https://github.com/vii1/DIV/wiki/Formato-MAP), [FPG](https://github.com/vii1/DIV/wiki/Formato-FPG), [FNT](https://github.com/vii1/DIV/wiki/Formato-FNT)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DIV Games Studio Map)
