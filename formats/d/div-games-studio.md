---
id: div-games-studio
name: "DIV Games Studio"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["map", "fpg", "pal", "fnt"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "DIV Games Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["divGamesStudioMap"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# DIV Games Studio

DIV Games Studio is a video game creation application originally developed by Hammer Technologies. It has a number of native data file formats.

It was originally for DOS. Later versions support other platforms.

## How to recognise it

Most of the formats start with three lowercase ASCII characters, usually reflecting the filename extension. Refer to the table above.

In most cases, at offset 3 are bytes `1a 0d 0a 00`, then a one-byte version number that's often `00`.

Exception: For DCB format, the bytes at offset 3 start with `0d 0a 1f`.

Names other tools give it: `DIV Games Studio Map`, `deark: div_map (DIV MAP)`, `DIV Game Studio Map :map:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental; the notes name only the .map picture, not .fpg libraries, .pal or .fnt |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

DIV Games Studio:
- [DIV Games Studio](https://winworldpc.com/product/div-games-studio/1x), at WinWorld
- [Joystick 123](https://archive.org/details/Joystick_Magazine_-_Numero_CD_123_-_Fevrier_2001) → joycd123_2.iso → Data/sharewares/Utilitaires/div_trial.zip
Other:
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

- <https://github.com/vii1/DIV/wiki/Formatos-de-archivo> (in Spanish)

### More links

- [DIV-Arena](https://div-arena.co.uk/)
- <https://github.com/DIVGAMES/DIV-Games-Studio>
- <https://github.com/vii1/DIV>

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

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DIV_Games_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DIV_Games_Studio), CC0
- [deark: `modules/divgs.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/divgs.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 108
