---
id: laughing-dog-screen-maker
name: "Laughing Dog Screen Maker"
also_known_as: ["LDOG"]
kinds: ["text or character art"]
extensions: ["dog"]
mime_types: []
platforms: ["DOS"]
developers: ["Jeff Sloan", "Yardbird Software"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Laughing Dog Screen Maker"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["laughingDog"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Laughing Dog Screen Maker

The text screen file of Laughing Dog Screen Maker, a text screen editor for DOS by Jeff Sloan and Yardbird Software. The program can also save a [`.com` file that shows itself](../l/laughing-dog-screen-maker-com-file.md).

## How to recognise it

More research may be needed. DOG files usually start with bytes `ea 03 50 19 00 00 00 00 00 00`. But variations are possible, for example if the software was running in 80x50 screen mode.

## Versions and variants

No versions of the file were found. Program versions 1.00, 1.11 and 1.14 are known.

## What opens it

No reader other than the program itself was found.

## Documentation

None found.

## Samples

- Some samples are included with the software.
- [HDISP13A.ZIP](http://cd.textfiles.com/ftp.wwiv.com/pub/ANSI/HDISP13A.ZIP) → EXAMPLE.DOG
- [dexvert samples: laughingDog](https://sembiance.com/fileFormatSamples/image/laughingDog/)

## Original software

The program writes the format.

- [1.00](http://cd.textfiles.com/mhblackbox4/ANSI/LDOG100.ARJ), [1.11](http://cd.textfiles.com/pier01/007a/ldog111.zip), [1.14](http://cd.textfiles.com/psl/pslv2nv06/PRGMMING/DOS/GEN_VID/LDOG114.ZIP); shareware

## Related formats

- [Laughing Dog COM file](../l/laughing-dog-screen-maker-com-file.md)

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #1026 (Self-displaying DOS text screens (ACiDDraw COM, Laughing Dog .DOG/COM, P-Screen, OPTIKS, P)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker), CC0
- [dexvert: `src/format/image/laughingDog.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/laughingDog.js)
- [dexvert: `dos/LAUGHDOG`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/LAUGHDOG)
