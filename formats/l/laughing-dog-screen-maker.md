---
id: laughing-dog-screen-maker
name: "Laughing Dog Screen Maker"
also_known_as: []
kinds: ["text or character art"]
extensions: ["dog"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Laughing Dog Screen Maker"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["laughingDog"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Laughing Dog Screen Maker

Laughing Dog Screen Maker (sometimes abbreviated LDOG) is a character graphics screen editor for DOS. It was developed by Jeff Sloan and Yardbird Software.

It can save or export to a number of formats, including its native .DOG format (described in this article), and its [self-displaying COM format](../l/laughing-dog-screen-maker-com-file.md).

## How to recognise it

More research may be needed. DOG files usually start with bytes `ea 03 50 19 00 00 00 00 00 00`. But variations are possible, for example if the software was running in 80x50 screen mode.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| laughingDog (run by dexvert, dos) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Laughing Dog Screen Maker
  - v1.00: [LDOG100.ARJ](http://cd.textfiles.com/mhblackbox4/ANSI/LDOG100.ARJ)
  - v1.11: [ldog111.zip](http://cd.textfiles.com/pier01/007a/ldog111.zip)
  - v1.14: [LDOG114.ZIP](http://cd.textfiles.com/psl/pslv2nv06/PRGMMING/DOS/GEN_VID/LDOG114.ZIP)

## Documentation

None found yet.

## Samples

- Some samples are included with the software.
- [HDISP13A.ZIP](http://cd.textfiles.com/ftp.wwiv.com/pub/ANSI/HDISP13A.ZIP) → EXAMPLE.DOG
- [dexvert samples: laughingDog](https://sembiance.com/fileFormatSamples/image/laughingDog/)

## Original software

- LDOG 1.00, 1.11 and 1.14; DOS; shareware
- Where: the program folder LAUGHDOG is in dexvert's repository; LDOG 1.00, 1.11 and 1.14 at textfiles.com
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #1026 (Self-displaying DOS text screens (ACiDDraw COM, Laughing Dog .DOG/COM, P-Screen, OPTIKS, P)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker), CC0
- [dexvert: `src/format/image/laughingDog.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/laughingDog.js)
- [dexvert: `dos/LAUGHDOG`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/LAUGHDOG)
