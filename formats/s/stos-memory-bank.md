---
id: stos-memory-bank
name: "STOS memory bank"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mbk", "mbs"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "STOS memory bank"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stosBank"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# STOS memory bank

STOS memory bank (MBK) is a file format associated with STOS: The Game Creator, a toolkit and programming language (STOS Basic) for creating games for Atari ST computers. It stores various types of resource data, primarily graphics and music.

## How to recognise it

Files begin the ASCII signature "`Lionpoubnk`".

Names other tools give it: `STOS Memory Bank`, `STOS data`, `deark: stos (STOS MBK)`, `deark: stos (STOS Sprite Bank)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| deark | decodes the picture: sprite, icon and packed-screen banks; other banks hold no pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)
- [deark](https://entropymine.com/deark/)

## Documentation

- [STOS User Guide](https://archive.org/details/STOS_The_Game_Creator_User_Guide_1988) → Appendix F: Structure of memory banks
- [Atari Forum Wiki: STOS.MBK](https://temlib.org/AtariForumWiki/index.php/STOS.MBK)
- [Atari Forum Wiki: STOS.MBS](https://temlib.org/AtariForumWiki/index.php/STOS.MBS)

### More links

- [STOS User Guide](https://archive.org/details/STOS_The_Game_Creator_User_Guide_1988)
- [Atari Forum Wiki: STOS BASIC](https://temlib.org/AtariForumWiki/index.php/STOS_BASIC)
- [Atari Forum Wiki: STOS.BAS](https://temlib.org/AtariForumWiki/index.php/STOS.BAS)
- [STOS BASIC](https://en.wikipedia.org/wiki/STOS_BASIC)

## Samples

- <http://cd.textfiles.com/suzybatari2/stos/> ...
- [dexvert samples: stosBank](https://sembiance.com/fileFormatSamples/image/stosBank/)
- [dexvert samples: stosBAS](https://sembiance.com/fileFormatSamples/document/stosBAS/)

## Original software

None recorded yet.

## Related formats

- [Picture Packer](../p/picture-packer.md)
- [STOS packed screen](../s/stos-packed-screen.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/STOS_BASIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STOS_memory_bank), CC0
- [dexvert: `src/format/image/stosBank.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/stosBank.js)
- [deark: `modules/mbk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mbk.c)
