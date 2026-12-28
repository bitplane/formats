---
id: uskcg-user-characters
name: "USKCG user characters"
also_known_as: ["USKCG.SYS", "USKCG16.SYS", "USKCG24.SYS"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sys"]
mime_types: []
platforms: ["NEC PC-98", "Sharp X68000"]
developers: ["NEC", "Sharp"]
first_released: "<=1989"
date_basis: "sourced limit: the copyright line in [NEC's manual of MS-DOS 3.3C](https://archive.org/details/PC9800MSDOS3.3CS3.3C_201506)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# USKCG user characters

Characters that a user drew for a Japanese computer, because its own set did not have them. NEC's MS-DOS for the PC-98 kept them in this file, and so did Human68k, the system of the Sharp X68000. The characters are bitmaps of 16 x 16 or 24 x 24 dots.

## How to recognise it

By the name of the file, `USKCG.SYS`, `USKCG16.SYS` or `USKCG24.SYS`, in the root folder of the disk that the computer starts from. In spite of the ending it is not a driver. No mark is known.

## Versions and variants

| File | What is known |
|---|---|
| `USKCG.SYS` on the PC-98 | from versions of the editor USKCGM before 4.00. Later versions read it but save in the newer files |
| `USKCG16.SYS` on the PC-98 | 16 x 16 dots, for the screen in normal mode |
| `USKCG24.SYS` on the PC-98 | 24 x 24 dots, for the screen in high resolution mode and for the printer |
| `USKCG.SYS` on the X68000 | characters of 16 x 16 and 24 x 24 dots |

Whether the files of the two computers have the same layout is not known.

## What opens it

| Program | What it does |
|---|---|
| USKCGM (part of MS-DOS for the PC-98) | makes and changes the files, and loads them into the computer or the printer |
| USKCGM (part of Human68k) | the same for the X68000 |
| [USKCGLD 1.00](https://www.vector.co.jp/soft/dos/writing/se005796.html) by noe (DOS on the PC-98, 1990) | loads `USKCG.SYS` and `USKCG24.SYS` into the computer and the printer |

## Documentation

- [MS-DOS 3.3C for the PC-9800, user's reference manual](https://archive.org/details/PC9800MSDOS3.3CS3.3C_201506), NEC, in Japanese: section 8.3 is about USKCGM
- [Human68k 2.0, user's manual](https://archive.org/details/sharp-x-68000-human-68k-ver-2.0), Sharp, in Japanese: pages 170 to 174 and 236. Page 174 gives the layout of its file

## Samples

None recorded yet.

## Original software

- [MS-DOS 5.0A for the PC-98](https://archive.org/details/nec-msdos50ar5), 1992. Whether these disks hold USKCGM was not checked
- [System disks of the X68000 XVI](https://archive.org/details/X68000XVISystemDisk) with Human68k 2.0, 1991, and [of the X68030](https://archive.org/details/X68030SystemDisk), 1993

## Related formats

- [ATOK user characters](../a/atok-user-characters.md): the same for the program ATOK
- [Sharp X68000 user fonts](../x/x68000-user-fonts.md)

## Technical specification

**X68000.** The layout is from Sharp's manual, read from a scan:

| Part | Contents |
|---|---|
| 34 bytes | reserved |
| characters of 16 x 16 dots | for each one its code, then its dots |
| `FFFF` hex | end of this part |
| characters of 24 x 24 dots | for each one its code, then its dots |
| `FFFF` hex | end |

| Code (hex) | Bytes for 16 x 16 | Bytes for 24 x 24 |
|---|---|---|
| 8000 to EFFF | 32 | 72 |
| F400 to F5FF, characters of half width | 16 | 36 |

The manual does not give the order of the dots.

**PC-98.** No description was found. NEC's manual gives the codes that the characters can have: from 7621 hex on in JIS, and up to 7674 hex (84 characters) for the printer.

## Open questions and notes

None recorded yet.

## Sources

- Date and the files of the PC-98: [MS-DOS 3.3C, user's reference manual](https://archive.org/details/PC9800MSDOS3.3CS3.3C_201506)
- The X68000: [Human68k 2.0, user's manual](https://archive.org/details/sharp-x-68000-human-68k-ver-2.0)
- [USKCGLD at Vector](https://www.vector.co.jp/soft/dos/writing/se005796.html)
