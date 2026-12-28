---
id: harvard-spotlight
name: "Harvard Spotlight presentation"
also_known_as: ["PLY"]
kinds: ["document, catalogue or container"]
extensions: ["ply", "dtp"]
mime_types: []
platforms: ["Windows"]
developers: ["Software Publishing Corporation"]
first_released: "1994"
date_basis: "release year on WinWorld; PC Computing of December 1995 says it shipped last year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "software that opens it"]
---

# Harvard Spotlight presentation

Shows for a speaker, made with Harvard Spotlight for Windows. The slides are not drawn there. They are taken over from Harvard Graphics, Microsoft PowerPoint or Lotus Freelance, or caught from the screen. The speaker sees notes, the time and the next slide on one screen, and the audience sees the slides on another. Not to be confused with the 3D format PLY.

## How to recognise it

From TrID's sample files:

- `.ply`, the show: a RIFF file with the form type `SPCR` and `SPCI` as its first part
- `.dtp`, the arrangement of the speaker's screen: text that begins with `[Desktop]` and then `Description=`. Other names in it are `CURRENTSLIDEPOS`, `TIMINGBARPOS` and `SLIDELOCATOR`

## Versions and variants

| Version | Year | |
|---|---|---|
| 1.0 | 1994 | Windows 3.1, two disks |
| 2.0 | 1995 | announced in July 1995 as a 32-bit program for Windows 95, and for Windows 3.1 with Win32s |
| 2.01 | 1995 | |

Whether the files of 1.0 and 2.0 differ is not known.

## What opens it

| Program | What it does |
|---|---|
| Harvard Spotlight 1.0, 2.0 | makes and opens the files. It can also pack a show and send it by mail |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bit, July 1995](https://archive.org/details/Bit_173), page 116: a long test in Italian, with pictures of the screens
- [Super PC 18](https://archive.org/details/Super_PC_18): a test in Spanish
- [PC Computing, December 1995](https://archive.org/details/pc-computing-magazine-v8i12), page 225: short test of version 2.0
- [TrID's list for P](https://mark0.net/soft-trid-deflist-p.html) and [for D](https://mark0.net/soft-trid-deflist-d.html)

## Samples

None found on their own. A picture in Super PC 18 shows the program with a show named `SAMPLE.PLY`, so a sample seems to come with the program.

## Original software

- [WinWorld: Harvard Spotlight 1.0](https://winworldpc.com/product/harvard-spotlight)
- [Harvard Spotlight for Windows](https://archive.org/details/HSPOTLT), 1994, at archive.org: the two disks in one ZIP file
- [Harvard Spotlight 2.01](https://archive.org/details/harvard-spotlight-2), 1995, at archive.org: four disk images, with pictures of the disks
- None of them was opened for this page.

## Related formats

- [Harvard Graphics](../h/harvard-graphics.md)

## Technical specification

No description of the layout was found. The names in TrID's sample files show how a show is built as RIFF: parts named `SPCI`, `SLDI`, `BGID`, `BMIF`, `BITS`, `FRHG`, `HLNK` and `HSKY`, and lists named `PRES`, `SLYD`, `BGND`, `BGRI` and `FGRI`.

## Open questions and notes

None recorded yet.

## Sources

- [TrID's list for P](https://mark0.net/soft-trid-deflist-p.html)
- [for D](https://mark0.net/soft-trid-deflist-d.html)
- [Definitions of TrID](https://mark0.net/soft-trid-e.html)
- [Bit, July 1995](https://archive.org/details/Bit_173)
- [Super PC 18](https://archive.org/details/Super_PC_18)
- [PC Computing, December 1995](https://archive.org/details/pc-computing-magazine-v8i12)
- [Computerworld, 17 July 1995](https://archive.org/details/sim_computerworld_1995-07-17_29_29)
- <https://winworldpc.com/product/harvard-spotlight>
