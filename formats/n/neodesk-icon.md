---
id: neodesk-icon
name: "NeoDesk icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["nic"]
mime_types: ["image/x-neodesk-icon"]
platforms: ["Atari ST"]
developers: ["Gribnif Software"]
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NeoDesk icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["neoDeskIcon"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# NeoDesk icon

Icons for NeoDesk, a replacement for the desktop of the Atari ST, by Gribnif Software. One file holds many icons.

## How to recognise it

Version 3 begins with the text `.NIC`. Versions 1 and 2 have no signature, and only their length helps. The first 4 bytes are often zero, because the first icon is mostly a disk drive that is wider than it is high.

The extension is `.nic`. Names other tools give it: `NeoDesk icon`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | 9 icons of 232 bytes; the file is exactly 2,088 bytes long | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NeoDesk_icon) |
| 2 | not found | Any number of icons of 244 bytes | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NeoDesk_icon) |
| 3 | not found | Packed; begins with `.NIC` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NeoDesk_icon), [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

| Program | What it does |
|---|---|
| [abydos](http://snisurset.net/code/abydos/) | decodes the icons |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found besides the [wiki page](https://fileformats.archiveteam.org/wiki/NeoDesk_icon). abydos's source would show the layout.

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/NEODESK/>
- [dexvert samples: neoDeskIcon](https://sembiance.com/fileFormatSamples/image/neoDeskIcon/)

## Original software

The program was not found. Archive.org has papers about it, but the titles searched there gave no disk. The address gribnif.com no longer exists, and the web archive lists no program from it.

- [NeoDesk 3 manual](https://archive.org/details/atari-neodesk-3-manuel-francais), 1991, in French
- [NeoDesk 3 flyer](https://archive.org/details/GribnifNeoDesk3Flyer1990Images), 1990

## Related formats

None recorded yet.

## Technical specification

Only the sizes given above are known here. How version 3 is packed was not looked up in abydos's source.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://fileformats.archiveteam.org/wiki/NeoDesk_icon>
- [abydos: supported formats](http://snisurset.net/code/abydos/supported.html)
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
- [dexvert: `src/format/image/neoDeskIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/neoDeskIcon.js)
