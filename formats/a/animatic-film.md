---
id: animatic-film
name: "Animatic Film"
also_known_as: []
kinds: ["animation"]
extensions: ["flm"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Kinetic Microsystems"]
first_released: "?1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Animatic Film"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Animatic Film

Animatic Film (FLM) is an Atari animation format associated with the Animatic Animation System software by Kinetic Microsystems.

## How to recognise it

FLM files have bytes `0x27 0x18 0x28 0x18` at offset 48.

## Versions and variants

The header has room for a version number; the known description covers versions below 2.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Animatic Animation System](http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/UTILITY/ANIMATIC/)

## Documentation

- [Atari Forum Wiki: Animatic Film](https://temlib.org/AtariForumWiki/index.php/Animatic_Film_file_format)

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/UTILITY/ANIMATIC/> → *.FLM
- [dexvert samples: animaticFilm](https://sembiance.com/fileFormatSamples/video/animaticFilm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the Atari Forum Wiki. Numbers are 2 bytes, big-endian, unless noted. The format is for the 16-colour low resolution only.

| Offset | Content |
|---|---|
| 0 | number of frames |
| 2 | 16 colours |
| 34 | speed, 0 to 99; higher is faster |
| 36 | direction: 0 forwards, 1 backwards |
| 38 | what to do at the end: 0 wait and repeat, 1 repeat, 2 turn round |
| 40, 42 | width, height |
| 44, 46 | version, two parts |
| 48 | `27 18 28 18` |
| 52 | 12 bytes, zero |
| 64 | the frames, one after another, as screen memory, not compressed |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Animatic_Film), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [Atari Forum Wiki: Animatic Film](https://temlib.org/AtariForumWiki/index.php/Animatic_Film_file_format)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Animatic Film`, from 14 files
