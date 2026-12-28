---
id: avatar
name: "AVATAR"
also_known_as: ["AVT", "AVT/0", "oANSI"]
kinds: ["text or character art"]
extensions: ["avt"]
mime_types: []
platforms: []
developers: ["George A. Stanislav", "Wynn Wagner III"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "AVATAR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["avatar"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# AVATAR

AVATAR (Advanced Video Attribute Terminal Assembler and Recreator) is a set of control codes for specifying such things as color changes, part-screen scrolling, and pattern compression in text to be displayed on a terminal, similar in concept to the [ANSI codes](https://fileformats.archiveteam.org/wiki/ANSI_escape_code), but somewhat more compact. They were introduced in the [Opus-CBCS](https://fileformats.archiveteam.org/wiki/Opus-CBCS) bulletin board system software (as a subset of its [Opus Embedded Commands](https://fileformats.archiveteam.org/wiki/Opus_Embedded_Commands)), and later standardized in FidoNet protocol documents. This system got some use in BBSs, but didn't reach the degree of popularity of ANSI.

Files sometimes were stored with .avt extensions, but could be found in other extensions (including .bbs) when used in conjunction with a BBS.

Wynn Wagner III, the author of Opus-CBCS, devised the codes, and George A. Stanislav named and extended them.

## How to recognise it

There is no signature. dexvert looks for the byte `16` followed by `01`, `05`, `06` or `08` near the start of the file. The extension is `.avt`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Basic AVATAR | 23 August 1988 | Colours, moving the cursor, clearing, repeated characters | [FSC-0025](http://ftsc.org/docs/fsc-0025.001) |
| AVT/0 | 1 May 1989, revised 25 November 1989 | Adds scrolling, filled areas, insert mode and repeated groups | [FSC-0037](http://ftsc.org/docs/fsc-0037.001) |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list, as level 0 (AVT/0) |
| textmode2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FSC-0025: AVATAR](http://ftsc.org/docs/fsc-0025.001), 1988
- [FSC-0037: extensions, AVT/0](http://ftsc.org/docs/fsc-0037.001), 1989

## Samples

- [dexvert samples: avatar](https://sembiance.com/fileFormatSamples/image/avatar/)

## Original software

- [Structures of Opus](https://archive.org/details/OSTRUCT_ZIP), 1987, part of the source of Opus, the mailbox program of Wynn Wagner III
- [RemoteAccess 2.62.1](https://archive.org/details/ra_262sw), 2000, a mailbox program. Whether it writes AVATAR was not checked

Opus itself was not found. In December 2026 archive.org was searched for it.

## Related formats

- [ANSI Art](../a/ansi-art.md): does the same with longer codes

## Technical specification

From FSC-0025. Everything that is not a command is text to show. The commands are:

| Bytes | Meaning |
|---|---|
| `0C` | clear the screen and go back to the normal colour |
| `19`, character, count | show the character so many times |
| `16 01`, colour | set the colour, as in the text mode of the PC |
| `16 02` | blink |
| `16 03` to `16 06` | move the cursor up, down, left, right |
| `16 07` | clear the rest of the line |
| `16 08`, row, column | move the cursor to a place |

## Open questions and notes

None recorded yet.

## Sources

- Date: [FSC-0025](http://ftsc.org/docs/fsc-0025.001) (23 August 1988)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AVATAR), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/avatar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/avatar.js)
- [FSC-0025](http://ftsc.org/docs/fsc-0025.001), [FSC-0037](http://ftsc.org/docs/fsc-0037.001)
- [dexvert: `avatar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/avatar.js)
