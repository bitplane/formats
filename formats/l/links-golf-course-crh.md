---
id: links-golf-course-crh
name: "Links 386 Pro golf course (CRH)"
also_known_as: ["Microsoft Golf course", "Links course"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["crh"]
mime_types: []
platforms: ["DOS", "Windows", "OS/2"]
developers: ["Access Software"]
first_released: "~1992"
date_basis: "estimate: Links 386 Pro came out in 1992; no source names the year of the first course file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "software that opens it"]
---

# Links 386 Pro golf course (CRH)

One golf course for the games Links 386 Pro and Microsoft Golf 2.0, with the pictures the game needs to draw it. Its pictures are in high resolution. The older games Links and Microsoft Golf 1.0 use low-resolution courses with the ending `.crs`.

## How to recognise it

The file begins with the text `MDmd`. At byte 6 stands `7A 00 00 00`, and at byte 42 the text `~INDEX~`. This comes from TrID's list, from 20 files.

## Versions and variants

- `.crs`: the low-resolution course of Links and Microsoft Golf 1.0. Microsoft Golf 2.0 has a tool that converts it. Microsoft writes that some courses are not recognised even after that and have to be installed again from the original disks as courses for Links 386 Pro.

## What opens it

| Program | What it does |
|---|---|
| Links 386 Pro | the game of Access Software for DOS |
| Microsoft Golf 2.0 | the game for Windows |
| Links for OS/2 | the game for OS/2; a magazine calls the courses fully compatible with it |

## Documentation

- [Microsoft: "Golf 2.0: Some Links Courses Not Recognized"](https://github.com/jeffpar/kbarchive/blob/e92bde762b1e21a563dceee279473b0a44eb8075/txt/126/Q126846.TXT): the two endings, and how to bring old courses over
- [Extended Attributes, March 1998](https://archive.org/details/ExtendedAttributesMagazines): a review of Links for OS/2 that names the ending

## Samples

- On the CD of [Microsoft Golf 2.0](https://archive.org/details/golf-2): [`FIRESTON.CRH`](https://archive.org/download/golf-2/GOLF2.ISO/COURSES/FIRESTON/FIRESTON.CRH) (1,406,720 bytes), [`TORREY_P.CRH`](https://archive.org/download/golf-2/GOLF2.ISO/COURSES/TORREY_P/TORREY_P.CRH) (1,733,389 bytes)
- With [Links for OS/2](https://archive.org/details/Links2ForOS2NativeGame): [`BANFF_SP.CRH`](https://archive.org/download/Links2ForOS2NativeGame/LINKS.ISO/BANFF_SP/BANFF_SP.CRH) (2,433,616 bytes), a file of March 1993

## Original software

- [Links 386 Pro](https://archive.org/details/001287-Links386Pro) (1992), four floppy disks for DOS
- [Links 386 CD](https://archive.org/details/msdos_Links_386_CD_1995) (1995), DOS
- [Microsoft Golf 2.0](https://archive.org/details/ms_golf_2.0) (1994), three floppy disks for Windows 3.1
- [Microsoft Golf 2.0](https://archive.org/details/golf-2), CD
- [Demo of Microsoft Golf 2.0](https://archive.org/details/MicrosoftGolf2.0_1020) (1995)
- [Links for OS/2](https://archive.org/details/Links2ForOS2NativeGame) (1997)
- [Bountiful Golf Club](https://archive.org/details/002997-LinksChampionshipCourseBountifulGolfClub) (1990), an add-on course for Links; the notes there name Links 386 Pro and Microsoft Golf too

## Related formats

- [Access Software game graphics](../a/access-software-graphics.md): pictures in other games of the same maker

## Technical specification

No description was found. TrID's list gives only the first bytes above.

## Open questions and notes

- TrID's list also shows names that often stand in these files, such as `PALETTE.COL`, `TOPVIEW.DAT`, `COURSE.HDR`, `GREEN.CEL` and `SAND.CEL`. So the file seems to be a container for palettes, pictures and data of the course. No description of its parts was found.

## Sources

- Date: [Wikipedia: Links (series)](https://en.wikipedia.org/wiki/Links_%28series%29)
- [TrID's list](https://mark0.net/soft-trid-deflist.html): Links 386 Pro / Microsoft Golf Course
- [Microsoft: "Golf 2.0: Some Links Courses Not Recognized"](https://github.com/jeffpar/kbarchive/blob/e92bde762b1e21a563dceee279473b0a44eb8075/txt/126/Q126846.TXT)
- [Extended Attributes, March 1998](https://archive.org/details/ExtendedAttributesMagazines)
